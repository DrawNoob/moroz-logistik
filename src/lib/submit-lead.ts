import { site } from '@/config/site';

/**
 * Single entry point for sending form data (quote form + quick-request popup).
 * Data goes to the Cloudflare Worker in `worker/`, which e-mails it via Resend.
 */
export type LeadSource = 'quote-form' | 'quick-request';

export class LeadSubmitError extends Error {
  constructor(
    message: string,
    /** Error code returned by the worker, e.g. "phone", "rate_limited" */
    public readonly code: string,
  ) {
    super(message);
    this.name = 'LeadSubmitError';
  }
}

export async function submitLead(source: LeadSource, data: FormData): Promise<void> {
  if (!site.formEndpoint) {
    throw new LeadSubmitError('Form endpoint is not configured (src/config/site.ts).', 'config');
  }

  data.set('source', source);

  let response: Response;
  try {
    response = await fetch(site.formEndpoint, { method: 'POST', body: data });
  } catch {
    throw new LeadSubmitError('Network error', 'network');
  }

  const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!response.ok || !result.ok) {
    throw new LeadSubmitError(`Submit failed (${response.status})`, result.error ?? 'unknown');
  }
}
