/**
 * Moroz Logistik – form handler.
 *
 * Receives multipart/form-data from the website forms, validates it and
 * forwards it as an e-mail via the Resend API (https://resend.com).
 * If the visitor gave an e-mail address, they also get a "thank you" confirmation.
 */

import { site } from '../../src/config/site';
import {
  confirmationSubject,
  renderConfirmationHtml,
  renderConfirmationText,
} from './confirmation';
import { renderHtml, renderText, subjectFor, type LeadMail } from './email';

export interface Env {
  RESEND_API_KEY: string;
  MAIL_TO: string;
  MAIL_FROM: string;
  ALLOWED_ORIGINS: string;
  RATE_LIMITER: RateLimit;
}

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const PHONE_RE = /^\+?[0-9 ]{8,20}$/;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

const SOURCES = ['quote-form', 'quick-request'] as const;
type Source = (typeof SOURCES)[number];

/** Optional quote-form fields: form name → label in the e-mail */
const DETAIL_FIELDS: Record<string, string> = {
  size: 'Auftragsgröße',
  service: 'Leistung',
  property: 'Immobilie',
  elevator: 'Aufzug',
  floor: 'Stockwerk',
};

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const origin = request.headers.get('Origin') ?? '';
    const allowed = env.ALLOWED_ORIGINS.split(',').map((o) => o.trim());
    const cors = allowed.includes(origin) ? corsHeaders(origin) : null;

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: cors ? 204 : 403, headers: cors ?? {} });
    }
    if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405, cors);
    if (!cors) return json({ ok: false, error: 'origin' }, 403, null);

    if (!(await withinRateLimit(env, request))) {
      return json({ ok: false, error: 'rate_limited' }, 429, cors);
    }

    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return json({ ok: false, error: 'bad_request' }, 400, cors);
    }

    // Honeypot filled → silently accept, but don't send anything.
    if (text(form, 'website')) return json({ ok: true }, 200, cors);

    const result = validate(form);
    if ('error' in result) return json({ ok: false, error: result.error }, 422, cors);

    try {
      await sendMail(env, result);
    } catch (error) {
      console.error('Resend error', error);
      return json({ ok: false, error: 'mail_failed' }, 502, cors);
    }

    // Best effort, after the response: a failed confirmation must not fail the lead.
    if (result.email) {
      ctx.waitUntil(
        sendConfirmation(env, result).catch((error) => console.error('Confirmation error', error)),
      );
    }
    return json({ ok: true }, 200, cors);
  },
} satisfies ExportedHandler<Env>;

/* ------------------------------------------------------------------ */

interface Lead {
  source: Source;
  fullName: string;
  phone: string;
  email: string;
  comment: string;
  details: [label: string, value: string][];
  photo: File | null;
}

function validate(form: FormData): Lead | { error: string } {
  const source = text(form, 'source');
  if (!SOURCES.includes(source as Source)) return { error: 'source' };

  const fullName = text(form, 'fullName', 100);
  if (!fullName) return { error: 'fullName' };

  const phone = text(form, 'phone', 20);
  if (!PHONE_RE.test(phone)) return { error: 'phone' };

  const email = text(form, 'email', 200);
  if (email && !EMAIL_RE.test(email)) return { error: 'email' };

  const comment = text(form, 'comment', 2000);

  const details = Object.entries(DETAIL_FIELDS)
    .map(([name, label]) => [label, text(form, name, 200)] as [string, string])
    .filter(([, value]) => value);

  const file = form.get('photo');
  let photo: File | null = null;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_PHOTO_BYTES) return { error: 'photo_size' };
    if (!isImage(file)) return { error: 'photo_type' };
    photo = file;
  }

  return { source: source as Source, fullName, phone, email, comment, details, photo };
}

async function sendMail(env: Env, lead: Lead) {
  const mail: LeadMail = {
    kind: lead.source === 'quick-request' ? 'quick' : 'quote',
    fullName: lead.fullName,
    phone: lead.phone,
    email: lead.email,
    comment: lead.comment,
    details: lead.details,
    hasPhoto: lead.photo !== null,
    receivedAt: new Date(),
  };

  const body: Record<string, unknown> = {
    from: env.MAIL_FROM,
    to: env.MAIL_TO.split(',')
      .map((address) => address.trim())
      .filter(Boolean),
    subject: subjectFor(mail),
    text: renderText(mail),
    html: renderHtml(mail),
  };
  if (lead.email) body['reply_to'] = lead.email;
  if (lead.photo) {
    body['attachments'] = [
      {
        filename: safeFilename(lead.photo.name),
        content: toBase64(await lead.photo.arrayBuffer()),
      },
    ];
  }

  await resend(env, body);
}

async function sendConfirmation(env: Env, lead: Lead) {
  await resend(env, {
    from: env.MAIL_FROM.replace(/^[^<]*</, `${site.name} <`),
    to: [lead.email],
    reply_to: site.email,
    subject: confirmationSubject,
    text: renderConfirmationText(lead.fullName),
    html: renderConfirmationHtml(lead.fullName),
  });
}

async function resend(env: Env, body: Record<string, unknown>) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`${response.status} ${await response.text()}`);
  }
}

/* ------------------------------------------------------------------ */

/** Fail-open: a limiter outage must never cost us a real customer request. */
async function withinRateLimit(env: Env, request: Request): Promise<boolean> {
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  try {
    const { success } = await env.RATE_LIMITER.limit({ key: ip });
    return success;
  } catch (error) {
    console.warn('Rate limiter unavailable, allowing request', error);
    return true;
  }
}

function text(form: FormData, name: string, max = 500): string {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

/** Browsers sometimes send no MIME type (e.g. HEIC on Windows) – fall back to the extension. */
function isImage(file: File): boolean {
  if (file.type.startsWith('image/')) return true;
  const genericType = !file.type || file.type === 'application/octet-stream';
  return genericType && /\.(jpe?g|png|webp|gif|heic|heif|avif)$/i.test(file.name);
}

function safeFilename(name: string): string {
  const cleaned = name.replace(/[^\w.-]+/g, '_').slice(-80);
  return cleaned || 'foto.jpg';
}

function toBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function corsHeaders(origin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(data: unknown, status: number, cors: Record<string, string> | null): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...(cors ?? {}) },
  });
}
