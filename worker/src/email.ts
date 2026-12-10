/**
 * E-mail template for website leads.
 * Table layout + inline styles only: that is what e-mail clients (Gmail, Outlook, Apple Mail) render reliably.
 * Pure module (no Worker APIs) so it can also be rendered locally for previews.
 */

export interface LeadMail {
  kind: 'quote' | 'quick';
  fullName: string;
  phone: string;
  email: string;
  comment: string;
  details: [label: string, value: string][];
  hasPhoto: boolean;
  receivedAt: Date;
}

export const C = {
  page: '#eef1ef',
  card: '#ffffff',
  dark: '#121212',
  accent: '#36d084',
  accent2: '#9afc64',
  ink: '#0b131c',
  text: '#1d2125',
  muted: '#6b7378',
  line: '#e6eae8',
  soft: '#f6f8f7',
  whatsapp: '#25d366',
};

export const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

export function subjectFor(lead: LeadMail): string {
  if (lead.kind === 'quick') return `📞 Rückruf erbeten: ${lead.fullName}`;
  const service = lead.details.find(([label]) => label === 'Leistung')?.[1];
  return `📦 Neue Anfrage: ${lead.fullName}${service ? ` · ${service}` : ''}`;
}

export function renderText(lead: LeadMail): string {
  const lines = [
    lead.kind === 'quick' ? 'RÜCKRUF ERBETEN' : 'NEUE ANFRAGE',
    '',
    `Name:     ${lead.fullName}`,
    `Telefon:  ${lead.phone}`,
    `E-Mail:   ${lead.email || '–'}`,
    ...lead.details.map(([label, value]) => `${label}: ${value}`),
    '',
    `Kommentar:\n${lead.comment || '–'}`,
    '',
    lead.hasPhoto ? 'Foto: im Anhang' : '',
    `Eingegangen: ${formatDate(lead.receivedAt)} (Berlin)`,
    'moroz-logistik.com',
  ];
  return lines.filter((line, i, all) => line !== '' || all[i - 1] !== '').join('\n');
}

export function renderHtml(lead: LeadMail): string {
  const isQuick = lead.kind === 'quick';
  const badge = isQuick ? 'Rückruf erbeten' : 'Anfrage über Formular';
  const telHref = `tel:${lead.phone.replace(/[^\d+]/g, '')}`;
  const waHref = `https://wa.me/${toInternationalDigits(lead.phone)}`;
  const preheader = [lead.fullName, lead.phone, ...lead.details.map(([, v]) => v)].join(' · ');

  const buttons = [
    button(telHref, '📞 Anrufen', C.dark, '#ffffff'),
    button(waHref, 'WhatsApp', C.whatsapp, '#ffffff'),
    lead.email
      ? button(
          `mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent('Ihre Anfrage bei Moroz Logistik')}`,
          '✉️ Antworten',
          C.card,
          C.text,
          C.line,
        )
      : '',
  ].join('');

  const contactRows = [
    row(
      'Telefon',
      `<a href="${telHref}" style="color:${C.text};text-decoration:none">${esc(lead.phone)}</a>`,
    ),
    row(
      'E-Mail',
      lead.email
        ? `<a href="mailto:${esc(lead.email)}" style="color:${C.text}">${esc(lead.email)}</a>`
        : `<span style="color:${C.muted}">nicht angegeben</span>`,
    ),
  ].join('');

  const detailBlock = lead.details.length
    ? section(
        'Auftragsdetails',
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${lead.details
          .map(([label, value]) => row(label, esc(value)))
          .join('')}</table>`,
      )
    : '';

  const commentBlock = section(
    'Kommentar',
    lead.comment
      ? `<div style="background:${C.soft};border-left:4px solid ${C.accent};border-radius:8px;padding:14px 16px;font-size:15px;line-height:1.55;color:${C.text}">${esc(lead.comment).replace(/\n/g, '<br>')}</div>`
      : `<div style="font-size:14px;color:${C.muted}">Kein Kommentar</div>`,
  );

  const photoBlock = lead.hasPhoto
    ? `<tr><td style="padding:0 28px 8px"><div style="background:#fff8e6;border:1px solid #ffe2a3;border-radius:8px;padding:12px 14px;font-size:14px;color:#7a5a00">📎 <b>Foto im Anhang</b> – siehe unten.</div></td></tr>`
    : '';

  return `<!doctype html>
<html lang="de"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light">
<title>${esc(subjectFor(lead))}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};font-family:${FONT};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page}">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${C.card};border-radius:14px;overflow:hidden;border:1px solid ${C.line}">

  <!-- Header -->
  <tr><td style="background:${C.dark};padding:22px 28px 20px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td style="font-size:18px;font-weight:800;letter-spacing:3px;color:#ffffff">MOROZ <span style="color:${C.accent}">LOGISTIK</span></td>
      <td align="right"><span style="display:inline-block;background:${isQuick ? C.accent2 : C.accent};color:${C.ink};font-size:12px;font-weight:700;padding:6px 12px;border-radius:999px">${badge}</span></td>
    </tr></table>
  </td></tr>
  <tr><td style="height:4px;background:${C.accent};background-image:linear-gradient(90deg,${C.accent},${C.accent2});font-size:0;line-height:0">&nbsp;</td></tr>

  <!-- Hero -->
  <tr><td style="padding:26px 28px 6px">
    <div style="font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:${C.muted}">Neue Anfrage von</div>
    <div style="font-size:26px;font-weight:800;color:${C.text};margin-top:4px;line-height:1.25">${esc(lead.fullName)}</div>
  </td></tr>
  <tr><td style="padding:14px 28px 6px">${buttons}</td></tr>

  <!-- Contact -->
  <tr><td style="padding:10px 28px 4px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${contactRows}</table>
  </td></tr>

  ${detailBlock}
  ${commentBlock}
  ${photoBlock}
  <tr><td style="height:20px;font-size:0;line-height:0">&nbsp;</td></tr>

  <!-- Footer -->
  <tr><td style="padding:18px 28px 22px;border-top:1px solid ${C.line};font-size:12px;color:${C.muted};line-height:1.6">
    Eingegangen am <b style="color:${C.text}">${formatDate(lead.receivedAt)}</b> (Berlin)<br>
    Gesendet über das Formular auf <a href="https://moroz-logistik.com" style="color:${C.muted}">moroz-logistik.com</a>
  </td></tr>

</table>
</td></tr></table>
</body></html>`;
}

/* ------------------------------------------------------------------ */

function section(title: string, body: string): string {
  return `<tr><td style="padding:18px 28px 6px">
    <div style="font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${C.accent};margin-bottom:8px">${title}</div>
    ${body}
  </td></tr>`;
}

function row(label: string, valueHtml: string): string {
  return `<tr>
    <td style="padding:9px 0;border-bottom:1px solid ${C.line};font-size:14px;color:${C.muted};width:42%;vertical-align:top">${esc(label)}</td>
    <td style="padding:9px 0;border-bottom:1px solid ${C.line};font-size:15px;font-weight:600;color:${C.text}">${valueHtml}</td>
  </tr>`;
}

export function button(
  href: string,
  label: string,
  bg: string,
  color: string,
  border = bg,
): string {
  return `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:${color};border:1px solid ${border};font-size:15px;font-weight:700;text-decoration:none;padding:12px 18px;border-radius:999px;margin:0 8px 8px 0">${label}</a>`;
}

/** German numbers: 0157… → 49157…, +49 / 0049 kept. Used for wa.me links. */
function toInternationalDigits(phone: string): string {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');
  if (trimmed.startsWith('+')) return digits;
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.startsWith('0')) return `49${digits.slice(1)}`;
  return digits;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('de-DE', {
    timeZone: 'Europe/Berlin',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
