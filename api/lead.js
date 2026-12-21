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
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Acknowledgement to the person who submitted. Plain, branded, no tracking.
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
    "You're receiving this because you submitted a request on valtara.ai. How we handle your information: https://valtara.ai/legal/privacy",
  ].join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#f4f5f7;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#000000;padding:22px 28px;color:#ffffff;font-size:18px;letter-spacing:.5px">Valtara <span style="color:#3898ec">|</span> AI</td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.6">
<p style="margin:0 0 14px">Hi ${esc(first)},</p>
<p style="margin:0 0 14px">Thank you for contacting Valtara AI. We have received ${esc(about)}, and a member of our team will be in touch shortly.</p>
<p style="margin:0 0 22px">If you haven't booked a call yet, you can pick a time that suits you:</p>
<p style="margin:0 0 22px"><a href="${BOOKING_URL}" style="display:inline-block;background:linear-gradient(90deg,#3898ec,#7c4dff);background-color:#3898ec;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:999px">Book a Call</a></p>
<p style="margin:0">To add anything, simply reply to this email.</p>
</td></tr>
<tr><td style="padding:18px 28px;border-top:1px solid #eeeeee;font-size:12px;line-height:1.5;color:#777777">Valtara AI · Governed AI for businesses, from readiness to production · <a href="https://valtara.ai" style="color:#3898ec">valtara.ai</a><br>You're receiving this because you submitted a request on valtara.ai. <a href="https://valtara.ai/legal/privacy" style="color:#3898ec">Privacy Policy</a></td></tr>
</table></td></tr></table></body></html>`;
  await sendMail({
    personalizations: [{ to: [{ email: l.email, name: l.name }] }],
    from: { email: process.env.FROM_EMAIL, name: "Valtara AI" },
    reply_to: { email: process.env.NOTIFY_EMAIL, name: "Valtara AI" },
    subject: "We've received your request | Valtara AI",
    content: [{ type: "text/plain", value: text }, { type: "text/html", value: html }],
    tracking_settings: { click_tracking: { enable: false }, open_tracking: { enable: false } },
  });
}

async function notify(l) {
  const to = process.env.NOTIFY_EMAIL, from = process.env.FROM_EMAIL;
  const where = l.site === "valtara" ? "valtara.ai" : `${l.site}.valtara.ai`;
  const via = l.source === "chat" ? "Valt chat" : "Contact page";
  const text = [
    `New lead from ${where} (${via})`, "",
    "Name: " + l.name,
    "Email: " + l.email,
    "Phone: " + (l.phone || "-"),
    "Organization: " + (l.org || "-"),
    "Topic: " + (l.topic || "-"),
    "Budget: " + (l.budget || "-"),
    "Timeline: " + (l.timeline || "-"),
    "", "Message:", l.message || "-",
  ].join("\n");
  await sendMail({
    personalizations: [{ to: [{ email: to }] }],
    from: { email: from, name: "Valtara AI website" },
    reply_to: { email: l.email, name: l.name },
    subject: `[${where}] New lead: ${l.topic || via}`,
    content: [{ type: "text/plain", value: text }],
  });
}
