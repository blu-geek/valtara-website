// Branded email shell for every message the site sends through SendGrid
// (lead acknowledgement and lead notification).
//
// Deliberately light for deliverability: table layout, inline styles only, no
// web fonts, one small PNG (served from valtara.ai, WebP is unsupported in
// Outlook), alt text, a hidden preheader, a plain-text twin for every HTML
// body, and no open/click tracking. Colours follow the Valtara AI design
// system: navy #061e41, blue #00aeee, deep blue #00729f (text/links on white),
// purple #7c4dff (gradient end only).

const SITE = "https://valtara.ai";
const LOGO = `${SITE}/email/valtara-mark.png`;
const NAVY = "#061e41";
const LINK = "#00729f";
const INK = "#1f2933";
const MUTED = "#6b7280";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

export const esc = (v) =>
  String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Escaped text with line breaks kept.
export const escBr = (v) => esc(v).replace(/\n/g, "<br>");

export const paragraph = (html) => `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:${INK}">${html}</p>`;

// Bulletproof button: solid deep blue for every client, brand gradient where supported.
export const button = (href, label) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px"><tr>` +
  `<td style="border-radius:8px;background-color:${LINK};background-image:linear-gradient(90deg,${LINK},#7c4dff)">` +
  `<a href="${esc(href)}" style="display:inline-block;padding:12px 24px;font-family:${FONT};font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:8px">${esc(label)}</a>` +
  `</td></tr></table>`;

// Label/value rows for the internal notification.
export const detailRows = (rows) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;border:1px solid #e5e7eb;border-radius:8px;border-collapse:separate">` +
  rows
    .map(
      ([k, v], i) =>
        `<tr><td style="padding:10px 14px;width:120px;font-size:13px;color:${MUTED};vertical-align:top;${i ? "border-top:1px solid #f0f1f3;" : ""}">${esc(k)}</td>` +
        `<td style="padding:10px 14px;font-size:14px;color:${INK};vertical-align:top;${i ? "border-top:1px solid #f0f1f3;" : ""}">${v}</td></tr>`,
    )
    .join("") +
  `</table>`;

// Full document. `preheader` is the inbox preview line; `footer` is HTML.
export function layout({ preheader, body, footer }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>Valtara AI</title></head>
<body style="margin:0;padding:0;background:#f5f7fa;font-family:${FONT}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#f5f7fa">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f7fa"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border:1px solid #e6e9ef;border-radius:12px;overflow:hidden">
<tr><td style="height:4px;line-height:4px;font-size:0;background-color:#00aeee;background-image:linear-gradient(90deg,#00aeee,#7c4dff)">&nbsp;</td></tr>
<tr><td style="padding:24px 32px 8px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="vertical-align:middle"><a href="${SITE}"><img src="${LOGO}" width="36" height="36" alt="Valtara AI" style="display:block;border:0;width:36px;height:36px"></a></td>
<td style="vertical-align:middle;padding-left:10px;font-family:${FONT};font-size:17px;font-weight:700;letter-spacing:.2px;color:${NAVY}">Valtara AI</td>
</tr></table>
</td></tr>
<tr><td style="padding:16px 32px 12px;font-family:${FONT}">${body}</td></tr>
<tr><td style="padding:18px 32px 24px;border-top:1px solid #eef0f3;font-family:${FONT};font-size:12px;line-height:1.6;color:${MUTED}">${footer}</td></tr>
</table>
<p style="margin:14px 0 0;font-family:${FONT};font-size:11px;color:#9aa1ab">Valtara Inc. · Saskatoon, Saskatchewan, Canada</p>
</td></tr></table>
</body></html>`;
}

export const link = (href, label) => `<a href="${esc(href)}" style="color:${LINK};text-decoration:underline">${esc(label)}</a>`;
