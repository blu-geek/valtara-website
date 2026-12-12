// POST /api/lead: stores a lead (contact page or Valt's contact card) in Supabase,
// then emails a notification. Ported from fo.valtara.ai (projects/founder-portfolio/api/lead.js).
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (required)
//      SENDGRID_API_KEY, NOTIFY_EMAIL, FROM_EMAIL (notification; skipped if any is missing)
//      IP_SALT, ALLOWED_ORIGINS (optional)
import { cors, originOk, ipHash, rateLimited, clip, clipText, bodyOf, siteOf, sbReady, sbInsert } from "./_util.js";

const SOURCES = ["contact", "chat"];
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (cors(req, res)) return;
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!originOk(req)) return res.status(403).json({ error: "origin" });
  if (!sbReady()) return res.status(503).json({ error: "not_configured" });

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

  try { await sbInsert("leads", lead); }
  catch (e) { console.error("lead insert failed", e.message); return res.status(502).json({ error: "store_failed" }); }

  // Notification is best-effort: the lead is already safely stored.
  try { await notify(lead); } catch (e) { console.error("lead notify failed", e.message); }
  return res.status(200).json({ ok: true });
}

async function notify(l) {
  const key = process.env.SENDGRID_API_KEY, to = process.env.NOTIFY_EMAIL, from = process.env.FROM_EMAIL;
  if (!key || !to || !from) return;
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
  const r = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: from, name: "Valtara AI website" },
      reply_to: { email: l.email, name: l.name },
      subject: `[${where}] New lead: ${l.topic || via}`,
      content: [{ type: "text/plain", value: text }],
    }),
  });
  if (!r.ok) throw new Error("sendgrid " + r.status);
}
