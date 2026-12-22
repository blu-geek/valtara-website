// POST /api/lead: stores a lead (contact page or Valt's contact card) in Supabase,
// emails Valtara a notification, and emails the submitter an acknowledgement.
// Ported from fo.valtara.ai (projects/founder-portfolio/api/lead.js).
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (storage)
//      SENDGRID_API_KEY, NOTIFY_EMAIL, FROM_EMAIL (notification + acknowledgement)
//      IP_SALT, ALLOWED_ORIGINS (optional)
// A lead counts as received if it was stored OR the notification reached
// Valtara, so one missing integration never loses an enquiry. With neither
// configured the endpoint answers 503 and the forms show their error state.
// Response: { ok: true, ack: <acknowledgement email sent> }
import { cors, originOk, ipHash, rateLimited, clip, clipText, bodyOf, siteOf, sbReady, sbInsert } from "./_util.js";
import { layout, paragraph, button, detailRows, link, esc, escBr } from "./_email.js";

const SOURCES = ["contact", "chat"];
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (cors(req, res)) return;
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!originOk(req)) return res.status(403).json({ error: "origin" });
  if (!sbReady() && !mailReady()) return res.status(503).json({ error: "not_configured" });

  const ih = ipHash(req);
  if (rateLimited("lead:" + ih, 5, 60 * 60 * 1000)) return res.status(429).json({ error: "slow_down" });

  const b = bodyOf(req);
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: pretend success

  const source = SOURCES.includes(b.source) ? b.source : "contact";
  const lead = {
    name: clip(b.name, 120),
    email: clip(b.email, 200).toLowerCase(),
    phone: clip(b.phone, 40),
    org: clip(b.org, 160),
    topic: clip(b.topic, 160),
    message: clipText(b.message, 1500),
    budget: clip(b.budget, 40),
    timeline: clip(b.timeline, 40),
    source,
    site: siteOf(b.site),
    consent: b.consent === true,
    ip_hash: ih,
  };
  // Phone is optional; if given it must look like a number. Chat leads come from
  // Valt's project form, so they need project details; contact-page leads need a topic.
  const phoneOk = !lead.phone || /\d{7,}/.test(lead.phone.replace(/\D/g, ""));
  const detailOk = source === "chat" ? lead.message.length > 0 : !!lead.topic;
  if (!lead.name || !EMAIL_RE.test(lead.email) || !lead.consent || !phoneOk || !detailOk) {
    return res.status(400).json({ error: "invalid" });
  }

  let stored = false, notified = false, ack = false;
  if (sbReady()) {
    try { await sbInsert("leads", lead); stored = true; }
    catch (e) { console.error("lead insert failed", e.message); }
  }
  if (mailReady()) {
    try { await notify(lead); notified = true; } catch (e) { console.error("lead notify failed", e.message); }
  }
  if (!stored && !notified) return res.status(502).json({ error: "store_failed" });
  if (mailReady()) {
    try { await acknowledge(lead); ack = true; } catch (e) { console.error("lead ack failed", e.message); }
  }
  return res.status(200).json({ ok: true, ack });
}

function mailReady() {
  return !!(process.env.SENDGRID_API_KEY && process.env.NOTIFY_EMAIL && process.env.FROM_EMAIL);
}

async function sendMail(payload) {
  const r = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.SENDGRID_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error("sendgrid " + r.status);
}

const BOOKING_URL = "https://cal.com/meet-fo/welcome";
const PRIVACY_URL = "https://valtara.ai/legal/privacy";

// Acknowledgement to the person who submitted. Branded, light, no tracking.
async function acknowledge(l) {
  const first = (l.name.split(/\s+/)[0] || "there").slice(0, 40);
  const about = l.source === "chat" ? "your project request" : (l.topic ? `your enquiry about ${l.topic === "private-ai" ? "Valtify" : l.topic}` : "your enquiry");
  const text = [
    `Hi ${first},`, "",
    `Thank you for contacting Valtara AI. We have received ${about}, and a member of our team will be in touch shortly.`, "",
    `If you haven't booked a call yet, you can pick a time here: ${BOOKING_URL}`, "",
    "To add anything, simply reply to this email.", "",
    "Valtara AI",
    "Governed AI for businesses, from readiness to production",
    "https://valtara.ai", "",
    `You're receiving this because you submitted a request on valtara.ai. How we handle your information: ${PRIVACY_URL}`,
  ].join("\n");
  const html = layout({
    preheader: `We've received ${about}. A member of our team will be in touch shortly.`,
    body:
      paragraph(`Hi ${esc(first)},`) +
      paragraph(`Thank you for contacting Valtara AI. We have received ${esc(about)}, and a member of our team will be in touch shortly.`) +
      paragraph("If you haven't booked a call yet, you can pick a time that suits you:") +
      button(BOOKING_URL, "Book a call") +
      paragraph("To add anything, simply reply to this email."),
    footer:
      `<strong style="color:#061e41">Valtara AI</strong> · Governed AI for businesses, from readiness to production · ${link("https://valtara.ai", "valtara.ai")}<br>` +
      `You're receiving this because you submitted a request on valtara.ai. ${link(PRIVACY_URL, "Privacy Policy")}`,
  });
  await sendMail({
    personalizations: [{ to: [{ email: l.email, name: l.name }] }],
    from: { email: process.env.FROM_EMAIL, name: "Valtara AI" },
    reply_to: { email: process.env.NOTIFY_EMAIL, name: "Valtara AI" },
    subject: "We've received your request | Valtara AI",
    content: [{ type: "text/plain", value: text }, { type: "text/html", value: html }],
    tracking_settings: { click_tracking: { enable: false }, open_tracking: { enable: false } },
  });
}

// Internal notification to Valtara. Same shell; replying goes to the lead.
async function notify(l) {
  const to = process.env.NOTIFY_EMAIL, from = process.env.FROM_EMAIL;
  const where = l.site === "valtara" ? "valtara.ai" : `${l.site}.valtara.ai`;
  const via = l.source === "chat" ? "Valt chat" : "Contact page";
  const fields = [
    ["Name", l.name],
    ["Email", l.email],
    ["Phone", l.phone],
    ["Organization", l.org],
    ["Topic", l.topic === "private-ai" ? "Valtify (private-ai)" : l.topic],
    ["Budget", l.budget],
    ["Timeline", l.timeline],
  ];
  const text = [
    `New lead from ${where} (${via})`, "",
    ...fields.map(([k, v]) => `${k}: ${v || "-"}`),
    "", "Message:", l.message || "-", "",
    "Reply to this email to answer the lead directly.",
  ].join("\n");
  const rows = fields.map(([k, v]) => [k, k === "Email" ? link(`mailto:${v}`, v) : v ? esc(v) : `<span style="color:#9aa1ab">-</span>`]);
  if (l.message) rows.push(["Message", escBr(l.message)]);
  const html = layout({
    preheader: `${l.name} via ${via} on ${where}`,
    body:
      `<p style="margin:0 0 6px;font-size:12px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#00729f">New lead · ${esc(via)}</p>` +
      `<p style="margin:0 0 18px;font-size:20px;font-weight:700;line-height:1.3;color:#061e41">${esc(l.name)}${l.org ? ` <span style="font-weight:400;color:#6b7280">· ${esc(l.org)}</span>` : ""}</p>` +
      detailRows(rows) +
      button(`mailto:${l.email}?subject=${encodeURIComponent("Re: your request to Valtara AI")}`, `Reply to ${l.name.split(/\s+/)[0] || "lead"}`),
    footer: `Submitted on ${esc(where)} (${esc(via)}). Stored in Supabase <code>leads</code> when configured. Replying to this email goes straight to the lead.`,
  });
  await sendMail({
    personalizations: [{ to: [{ email: to }] }],
    from: { email: from, name: "Valtara AI website" },
    reply_to: { email: l.email, name: l.name },
    subject: `[${where}] New lead: ${l.topic === "private-ai" ? "Valtify" : l.topic || via}`,
    content: [{ type: "text/plain", value: text }, { type: "text/html", value: html }],
    tracking_settings: { click_tracking: { enable: false }, open_tracking: { enable: false } },
  });
}
