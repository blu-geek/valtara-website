// Shared helpers for the Vercel functions (adapted from the chessmass.org and
// fo.valtara.ai builds). Supabase is optional for chat (logging + shared daily
// cap) and required for leads.
import crypto from "node:crypto";

// valtara.ai plus every demo that embeds Valt (public/assistant/valt.js).
const DEFAULT_ORIGINS = [
  "https://valtara.ai",
  "https://www.valtara.ai",
  "https://omni.valtara.ai",
  "https://legaly.valtara.ai",
  "https://lms.valtara.ai",
  "https://fleet.valtara.ai",
  "https://intellidoc.valtara.ai",
  "https://realtor.valtara.ai",
  "https://hr-suite.valtara.ai",
];

const ALLOWED = new Set(
  (process.env.ALLOWED_ORIGINS || DEFAULT_ORIGINS.join(","))
    .split(",").map((s) => s.trim()).filter(Boolean),
);
if (process.env.VERCEL_URL) ALLOWED.add(`https://${process.env.VERCEL_URL}`);
if (process.env.VERCEL_PROJECT_PRODUCTION_URL) ALLOWED.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
if (process.env.VERCEL_BRANCH_URL) ALLOWED.add(`https://${process.env.VERCEL_BRANCH_URL}`);
if (process.env.VERCEL_ENV !== "production") {
  for (const p of [4173, 4181, 5173, 3000]) ALLOWED.add(`http://localhost:${p}`), ALLOWED.add(`http://127.0.0.1:${p}`);
}

// Browsers always send Origin on cross-site and same-origin POSTs.
export function originOk(req) {
  const o = req.headers.origin;
  return !!o && ALLOWED.has(o);
}

// CORS for the demo subdomains. Echoes the origin only when it is allowed.
// Returns true when the request was a preflight and has been answered.
export function cors(req, res) {
  const o = req.headers.origin;
  if (o && ALLOWED.has(o)) {
    res.setHeader("Access-Control-Allow-Origin", o);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Max-Age", "86400");
  }
  if (req.method === "OPTIONS") {
    res.status(o && ALLOWED.has(o) ? 204 : 403).end();
    return true;
  }
  return false;
}

function clientIp(req) {
  const xf = req.headers["x-forwarded-for"];
  return (xf ? String(xf).split(",")[0] : req.socket?.remoteAddress) || "unknown";
}

export function ipHash(req) {
  return crypto.createHash("sha256").update(clientIp(req) + (process.env.IP_SALT || "valtara")).digest("hex").slice(0, 24);
}

// Best-effort per-instance limiter.
const buckets = new Map();
export function rateLimited(key, max, windowMs) {
  const now = Date.now();
  const arr = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  if (arr.length >= max) { buckets.set(key, arr); return true; }
  arr.push(now); buckets.set(key, arr);
  return false;
}

// Per-instance daily counter, used when Supabase is not configured.
let memDay = "", memCount = 0;
export function memDailyCount() {
  const d = new Date().toISOString().slice(0, 10);
  if (d !== memDay) { memDay = d; memCount = 0; }
  return memCount++;
}

export const clip = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
// Like clip, but keeps line breaks (contact-form messages).
export const clipText = (v, n) => String(v == null ? "" : v).replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, n);

export function safeJson(s) { try { return JSON.parse(s); } catch { return {}; } }
export const bodyOf = (req) => (typeof req.body === "string" ? safeJson(req.body) : req.body || {});

const sbUrl = () => (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const sbHeaders = (extra) => ({
  apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  Authorization: "Bearer " + process.env.SUPABASE_SERVICE_ROLE_KEY,
  "Content-Type": "application/json",
  ...extra,
});
export const sbReady = () => !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

export async function sbInsert(table, row) {
  const r = await fetch(`${sbUrl()}/rest/v1/${table}`, { method: "POST", headers: sbHeaders({ Prefer: "return=minimal" }), body: JSON.stringify(row) });
  if (!r.ok) throw new Error(`supabase insert ${table} ${r.status}`);
}

export async function sbCountSince(table, isoSince) {
  const r = await fetch(`${sbUrl()}/rest/v1/${table}?select=id&created_at=gte.${encodeURIComponent(isoSince)}`, {
    headers: sbHeaders({ Prefer: "count=exact", Range: "0-0" }),
  });
  if (!r.ok) throw new Error(`supabase count ${r.status}`);
  return parseInt((r.headers.get("content-range") || "").split("/")[1], 10) || 0;
}

export const startOfUtcDay = () => { const d = new Date(); d.setUTCHours(0, 0, 0, 0); return d.toISOString(); };

// Sites Valt serves. The key selects the knowledge block and tags logs/leads.
export const SITES = ["valtara", "omni", "legaly", "lms", "fleet", "intellidoc", "realtor", "onboarding", "hr"];
export const siteOf = (v) => (SITES.includes(v) ? v : "valtara");
