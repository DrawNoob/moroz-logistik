/**
 * "Thank you" e-mail sent to the customer when they entered an e-mail address.
 *
 * Contact data comes from the website config, so site and e-mail never disagree.
 *
 * Anti-abuse: anyone can type a stranger's address into the form, so this mail must
 * never carry text the sender controls (comment, details) – otherwise the form
 * becomes a free spam relay. Only a sanitised first name is echoed back.
 */

import { fullAddress, site } from '../../src/config/site';
import { C, FONT, button, esc } from './email';

export const confirmationSubject = 'Vielen Dank für Ihre Anfrage – Moroz Logistik';

/** Letters, spaces, hyphens, apostrophes only; anything else → generic greeting. */
export function greetingName(fullName: string): string {
  const name = fullName.trim().replace(/\s+/g, ' ');
  return /^[\p{L}][\p{L} '.-]{0,59}$/u.test(name) ? name : '';
}

function greeting(fullName: string): string {
  const name = greetingName(fullName);
  return name ? `Hallo ${name},` : 'Guten Tag,';
}

export function renderConfirmationText(fullName: string): string {
  return [
    greeting(fullName),
    '',
    'vielen Dank für Ihre Anfrage! Wir haben Ihre Nachricht erhalten und melden uns so schnell wie möglich bei Ihnen.',
    '',
    'Sie möchten uns direkt erreichen?',
    `Telefon:  ${site.phone.display}`,
    `E-Mail:   ${site.email}`,
    `Adresse:  ${fullAddress}`,
    `Website:  ${site.url}`,
    '',
    'Mit freundlichen Grüßen',
    'Ihr Team von Moroz Logistik',
    '',
    '---',
    `Diese E-Mail wurde automatisch versendet, weil auf ${site.url.replace('https://', '')} eine Anfrage mit dieser Adresse gestellt wurde. Falls Sie das nicht waren, können Sie diese E-Mail einfach ignorieren.`,
  ].join('\n');
}

export function renderConfirmationHtml(fullName: string): string {
  const domain = site.url.replace('https://', '');

  const contactRow = (icon: string, label: string, valueHtml: string) => `<tr>
    <td style="padding:10px 0;border-bottom:1px solid ${C.line};width:36px;font-size:18px;vertical-align:top">${icon}</td>
    <td style="padding:10px 0;border-bottom:1px solid ${C.line}">
      <div style="font-size:12px;color:${C.muted}">${label}</div>
      <div style="font-size:15px;font-weight:600;color:${C.text};margin-top:2px">${valueHtml}</div>
    </td>
  </tr>`;

  const steps = [
    ['1', 'Wir prüfen Ihre Anfrage.'],
    ['2', 'Wir rufen Sie an oder schreiben Ihnen – kurzfristig.'],
    ['3', 'Sie erhalten ein transparentes, unverbindliches Angebot.'],
  ]
    .map(
      ([n, label]) => `<tr>
      <td style="padding:6px 12px 6px 0;width:28px;vertical-align:top"><span style="display:inline-block;width:26px;height:26px;line-height:26px;text-align:center;border-radius:999px;background:${C.accent};color:${C.ink};font-size:13px;font-weight:800">${n}</span></td>
      <td style="padding:6px 0;font-size:15px;line-height:1.5;color:${C.text};vertical-align:middle">${label}</td>
    </tr>`,
    )
    .join('');

  return `<!doctype html>
<html lang="de"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light">
<title>${esc(confirmationSubject)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};font-family:${FONT};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">Wir haben Ihre Anfrage erhalten und melden uns so schnell wie möglich.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page}">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${C.card};border-radius:14px;overflow:hidden;border:1px solid ${C.line}">

  <!-- Header -->
  <tr><td style="background:${C.dark};padding:22px 28px 20px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td style="font-size:18px;font-weight:800;letter-spacing:3px;color:#ffffff">MOROZ <span style="color:${C.accent}">LOGISTIK</span></td>
      <td align="right"><span style="display:inline-block;background:${C.accent2};color:${C.ink};font-size:12px;font-weight:700;padding:6px 12px;border-radius:999px">Anfrage erhalten ✓</span></td>
    </tr></table>
  </td></tr>
  <tr><td style="height:4px;background:${C.accent};background-image:linear-gradient(90deg,${C.accent},${C.accent2});font-size:0;line-height:0">&nbsp;</td></tr>

  <!-- Hero -->
  <tr><td style="padding:28px 28px 4px">
    <div style="font-size:26px;font-weight:800;color:${C.text};line-height:1.25">Vielen Dank für Ihre Anfrage!</div>
    <p style="margin:14px 0 0;font-size:16px;line-height:1.6;color:${C.text}">${esc(greeting(fullName))}</p>
    <p style="margin:8px 0 0;font-size:16px;line-height:1.6;color:${C.text}">wir haben Ihre Nachricht erhalten und <b>melden uns so schnell wie möglich</b> bei Ihnen.</p>
  </td></tr>

  <!-- Next steps -->
  <tr><td style="padding:22px 28px 4px">
    <div style="font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${C.accent};margin-bottom:8px">So geht es weiter</div>
    <table role="presentation" cellpadding="0" cellspacing="0">${steps}</table>
  </td></tr>

  <!-- Contacts -->
  <tr><td style="padding:22px 28px 4px">
    <div style="font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${C.accent};margin-bottom:8px">Sie möchten uns direkt erreichen?</div>
    <div style="margin:4px 0 6px">${button(site.phone.href, '📞 Jetzt anrufen', C.dark, '#ffffff')}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
      ${contactRow('📞', 'Telefon', `<a href="${site.phone.href}" style="color:${C.text};text-decoration:none">${esc(site.phone.display)}</a>`)}
      ${contactRow('✉️', 'E-Mail', `<a href="mailto:${esc(site.email)}" style="color:${C.text}">${esc(site.email)}</a>`)}
      ${contactRow('📍', 'Adresse', `<a href="${esc(site.address.mapsUrl)}" style="color:${C.text}">${esc(fullAddress)}</a>`)}
      ${contactRow('🌐', 'Website', `<a href="${site.url}" style="color:${C.text}">${esc(domain)}</a>`)}
    </table>
  </td></tr>

  <tr><td style="padding:22px 28px 6px;font-size:16px;line-height:1.6;color:${C.text}">
    Mit freundlichen Grüßen<br><b>Ihr Team von Moroz Logistik</b>
  </td></tr>
  <tr><td style="height:16px;font-size:0;line-height:0">&nbsp;</td></tr>

  <!-- Footer -->
  <tr><td style="padding:18px 28px 22px;border-top:1px solid ${C.line};font-size:12px;color:${C.muted};line-height:1.6">
    Diese E-Mail wurde automatisch versendet, weil auf <a href="${site.url}" style="color:${C.muted}">${esc(domain)}</a> eine Anfrage mit dieser Adresse gestellt wurde. Falls Sie das nicht waren, können Sie diese E-Mail einfach ignorieren.<br>
    ${esc(site.name)} · ${esc(fullAddress)}
  </td></tr>

</table>
</td></tr></table>
</body></html>`;
}
