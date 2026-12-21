// POST /api/chat: Valt, answering only from the site's own content.
// Body: { messages: [{role, content}], site?: "valtara" | <demo key> }
// Env (Vercel): ANTHROPIC_API_KEY (required)
//   optional: ASSISTANT_MODEL (default claude-haiku-5-5), ASSISTANT_DAILY_CAP (default 200),
//   ALLOWED_ORIGINS, IP_SALT, SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (logging + shared daily cap)
import Anthropic from "@anthropic-ai/sdk";
import { cors, originOk, ipHash, rateLimited, memDailyCount, clip, bodyOf, siteOf, sbReady, sbInsert, sbCountSince, startOfUtcDay } from "./_util.js";
import { systemFor } from "./_knowledge.js";

const MODEL = process.env.ASSISTANT_MODEL || "claude-haiku-5-5";
const FALLBACK = "I can't answer that one right now. Please email info@valtara.ai or book a call at cal.com/meet-fo/welcome and the team will help.";
// Intent routing for the widget (checked in this order):
// - "quote": pricing or a project to scope -> project-details form, then the calendar.
// - "book":  wants a call or meeting -> the Cal.com calendar right away.
// - "quote" also when Valt can't answer or the visitor asks to be contacted.
const PRICE_WORDS = /\b(price|prices|pricing|cost|costs|quote|estimate|budget|how much|rates?|fees?|proposal|hire|start a project|work with you|build (me|us)|scope)\b/i;
const BOOK_WORDS = /\b(book|booking|schedule|appointment|meeting|meet|call|calendar|availability|available|talk to|speak (to|with)|consult|consultation|demo)\b/i;
const CONTACT_WORDS = /\b(contact|reach (you|out)|email you|get in touch|follow up)\b/i;
// Lead tagging: a conversation about Valtara Private AI (own hardware,
// fine-tuning, data that must stay in house) returns topic "private-ai",
// which the widget uses as the lead topic if the visitor sends the form.
const PRIVATE_AI_WORDS = /\b(private ai|on[- ]?prem(ise|ises)?|own (servers?|hardware|machines|infrastructure|data ?cent(er|re)s?)|self[- ]?host(ed|ing)?|fine[- ]?tun(e|ed|ing)|(model )?weights|air[- ]?gapped|leaves? the building|data(\s+\w+){0,3}\s+(leave|leaves|leaving|stay|stays)|in[- ]house model)\b/i;
const topicOf = (msgs) => (msgs.some((m) => m.role === "user" && PRIVATE_AI_WORDS.test(m.content)) ? "private-ai" : undefined);
const intentOf = (q) => (PRICE_WORDS.test(q) ? "quote" : BOOK_WORDS.test(q) ? "book" : CONTACT_WORDS.test(q) ? "quote" : undefined);
let client;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (cors(req, res)) return;
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!originOk(req)) return res.status(403).json({ error: "origin" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "not_configured" });

  const ih = ipHash(req);
  if (rateLimited("chat:" + ih, 10, 60_000)) return res.status(429).json({ error: "slow_down" });

  const body = bodyOf(req);
  const site = siteOf(body.site);
  const messages = sanitize(body.messages);
  if (!messages.length || messages.at(-1).role !== "user") return res.status(400).json({ error: "invalid" });
  const question = messages.at(-1).content;
  const action = intentOf(question);

  // Daily spend cap: shared in Supabase when configured, per-instance otherwise.
  const cap = parseInt(process.env.ASSISTANT_DAILY_CAP || "200", 10);
  try {
    const used = sbReady() ? await sbCountSince("assistant_log", startOfUtcDay()) : memDailyCount();
    if (used >= cap) return res.status(200).json({ reply: "I've reached today's question limit. " + FALLBACK, action: "book" });
  } catch (e) {
    console.error("cap check failed", e.message);
  }

  client ||= new Anthropic();
  let reply, unanswered = false;
  try {
    const msg = await client.messages.create({
      model: MODEL,
      // Room for Haiku's adaptive thinking plus a short reply.
      max_tokens: 2048,
      output_config: { effort: "low" },
      // Site content is static between deploys, so cache it.
      system: [{ type: "text", text: systemFor(site), cache_control: { type: "ephemeral" } }],
      messages,
    });
    if (msg.stop_reason === "refusal") { reply = FALLBACK; unanswered = true; }
    else reply = clip(msg.content.filter((c) => c.type === "text").map((c) => c.text).join(" "), 1200);
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "busy" });
    if (e instanceof Anthropic.APIError) console.error("anthropic", e.status, e.message);
    else console.error("anthropic", e?.message);
    return res.status(502).json({ error: "upstream" });
  }
  if (!reply) { reply = FALLBACK; unanswered = true; }
  // The prompt tells Valt to say this exact phrase when the content has no answer.
  if (/don't have that detail/i.test(reply)) unanswered = true;

  if (sbReady()) {
    try { await sbInsert("assistant_log", { site, question, answer: reply, ip_hash: ih }); }
    catch (e) { console.error("log failed", e.message); }
  }
  // If Valt says the calendar is opening, make sure it does.
  const said = /calendar is opening/i.test(reply) ? "book" : undefined;
  return res.status(200).json({ reply, action: action || said || (unanswered ? "quote" : undefined), topic: topicOf(messages) });
}

// Last 8 turns, strings only, 400 chars each, alternating roles starting with user.
function sanitize(arr) {
  if (!Array.isArray(arr)) return [];
  const out = [];
  for (const m of arr.slice(-8)) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) continue;
    const content = clip(m.content, 400);
    if (!content) continue;
    if (out.length && out.at(-1).role === m.role) out.at(-1).content = content;
    else out.push({ role: m.role, content });
  }
  while (out.length && out[0].role !== "user") out.shift();
  return out;
}
