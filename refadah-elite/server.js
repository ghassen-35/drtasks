// Refadah Elite — web server (no dependencies, Node 18+).
//  • Serves the built site from dist/
//  • POST /api/submit  → validates and stores form requests in data/submissions.ndjson
//  • GET  /admin       → password-protected list of requests (+ CSV export)
// Environment variables:
//   PORT=3000  ADMIN_USER=admin  ADMIN_PASSWORD=<required for /admin>
//   NOTIFY_WEBHOOK_URL=<optional: each new request is POSTed here as JSON (e.g. Slack/Teams/Zapier/Make)>
//   DATA_DIR=./data  TRUST_PROXY=1 (when behind a reverse proxy, to read the client IP)
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const forms = require('./src/data/forms');

const ROOT = path.join(__dirname, 'dist');
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, 'data'));
const DB = path.join(DATA_DIR, 'submissions.ndjson');
const PORT = +process.env.PORT || 3000;
fs.mkdirSync(DATA_DIR, { recursive: true });

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
};

function send(res, code, body, headers = {}) {
  res.writeHead(code, { ...SECURITY, ...headers });
  res.end(body);
}
const json = (res, code, obj) => send(res, code, JSON.stringify(obj), { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ── Static files ────────────────────────────────────────────
function serveStatic(req, res, urlPath) {
  let p = decodeURIComponent(urlPath);
  if (p.endsWith('/')) p += 'index.html';
  let file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) return send(res, 403, 'Forbidden');
  if (!path.extname(file) && fs.existsSync(file + '.html')) file += '.html';
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      const en = p.startsWith('/en/');
      const nf = path.join(ROOT, en ? 'en' : '', '404.html');
      return send(res, 404, fs.existsSync(nf) ? fs.readFileSync(nf) : 'Not found', { 'Content-Type': TYPES['.html'] });
    }
    const ext = path.extname(file).toLowerCase();
    const cache = ext === '.html' ? 'no-cache' : 'public, max-age=604800';
    res.writeHead(200, { ...SECURITY, 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': cache, 'Content-Length': st.size });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

// ── Validation ──────────────────────────────────────────────
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MSG = {
  required: { ar: 'هذا الحقل مطلوب', en: 'This field is required' },
  email: { ar: 'البريد الإلكتروني غير صحيح', en: 'Invalid email address' },
  number: { ar: 'رقم غير صحيح', en: 'Invalid number' },
  option: { ar: 'اختيار غير صحيح', en: 'Invalid choice' },
  long: { ar: 'النص أطول من المسموح', en: 'Text is too long' },
  date: { ar: 'تاريخ غير صحيح', en: 'Invalid date' },
};
function validate(def, input) {
  const clean = {}, errors = {};
  for (const f of def.fields) {
    let v = input[f.name];
    if (f.type === 'checkboxes') {
      v = Array.isArray(v) ? v.filter(x => f.options.some(o => o.value === x)) : [];
      if (f.required && !v.length) errors[f.name] = MSG.required;
      clean[f.name] = v; continue;
    }
    v = typeof v === 'string' ? v.trim().replace(/\u0000/g, '') : (typeof v === 'number' ? String(v) : '');
    if (!v) { if (f.required) errors[f.name] = MSG.required; clean[f.name] = ''; continue; }
    if (v.length > (f.max || 3000)) errors[f.name] = MSG.long;
    else if (f.type === 'email' && !EMAIL.test(v)) errors[f.name] = MSG.email;
    else if (f.type === 'number' && (!/^\d+$/.test(v) || (f.min && +v < f.min) || (f.maxNum && +v > f.maxNum))) errors[f.name] = MSG.number;
    else if (f.type === 'select' && !f.options.some(o => o.value === v)) errors[f.name] = MSG.option;
    else if (f.type === 'date' && !/^\d{4}-\d{2}-\d{2}$/.test(v)) errors[f.name] = MSG.date;
    else if (f.type === 'month' && !/^\d{4}-\d{2}$/.test(v)) errors[f.name] = MSG.date;
    clean[f.name] = v;
  }
  return { clean, errors };
}

// Simple in-memory rate limit: 8 submissions per IP per 10 minutes.
const hits = new Map();
function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter(t => now - t < win);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some(t => now - t < win)) hits.delete(k);
  return list.length > 8;
}
const clientIp = req => (process.env.TRUST_PROXY && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()) || req.socket.remoteAddress || '';

function readBody(req, max = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > max) { reject(Object.assign(new Error('too large'), { code: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function submit(req, res) {
  if (!/application\/json/.test(req.headers['content-type'] || '')) return json(res, 415, { ok: false, error: 'json_required' });
  let body;
  try { body = JSON.parse(await readBody(req)); } catch (e) { return json(res, e.code || 400, { ok: false, error: 'bad_request' }); }
  const def = forms[body && body.form];
  if (!def) return json(res, 400, { ok: false, error: 'unknown_form' });
  if (body.website) return json(res, 200, { ok: true, id: 'RE-' + crypto.randomBytes(3).toString('hex').toUpperCase() }); // honeypot: pretend success
  if (limited(clientIp(req))) return json(res, 429, { ok: false, error: 'rate_limited' });
  const { clean, errors } = validate(def, body.fields || {});
  if (Object.keys(errors).length) return json(res, 422, { ok: false, errors });
  const record = {
    id: 'RE-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + crypto.randomBytes(2).toString('hex').toUpperCase(),
    at: new Date().toISOString(), form: body.form, lang: body.lang === 'en' ? 'en' : 'ar',
    page: String(body.page || '').slice(0, 200), fields: clean, status: 'new',
  };
  fs.appendFileSync(DB, JSON.stringify(record) + '\n');
  if (process.env.NOTIFY_WEBHOOK_URL) {
    const label = forms[record.form].ar.title + ' / ' + forms[record.form].en.title;
    const summary = Object.entries(record.fields).filter(([, v]) => v && v.length).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`).join('\n');
    fetch(process.env.NOTIFY_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: `New request ${record.id} — ${label}\n${summary}`, record }) })
      .catch(err => console.error('webhook failed:', err.message));
  }
  console.log(`[form] ${record.id} ${record.form}`);
  return json(res, 200, { ok: true, id: record.id });
}

// ── Admin ───────────────────────────────────────────────────
function authorised(req) {
  const pass = process.env.ADMIN_PASSWORD;
  if (!pass) return null;
  const m = /^Basic (.+)$/.exec(req.headers.authorization || '');
  if (!m) return false;
  const [u, ...rest] = Buffer.from(m[1], 'base64').toString().split(':');
  const p = rest.join(':');
  const eq = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); };
  return eq(u, process.env.ADMIN_USER || 'admin') & eq(p, pass) ? true : false;
}
function loadAll() {
  if (!fs.existsSync(DB)) return [];
  return fs.readFileSync(DB, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean).reverse();
}
function admin(req, res, url) {
  const ok = authorised(req);
  if (ok === null) return send(res, 503, 'Set ADMIN_PASSWORD to enable the admin page.', { 'Content-Type': 'text/plain; charset=utf-8' });
  if (!ok) return send(res, 401, 'Authentication required', { 'WWW-Authenticate': 'Basic realm="Refadah Elite admin", charset="UTF-8"' });
  const all = loadAll();
  const type = url.searchParams.get('form') || '';
  const rows = type ? all.filter(r => r.form === type) : all;
  if (url.pathname === '/admin/export.csv') {
    const keys = ['id', 'at', 'form', 'lang', ...new Set(rows.flatMap(r => Object.keys(r.fields)))];
    const cell = v => '"' + String(Array.isArray(v) ? v.join(' | ') : v ?? '').replace(/"/g, '""') + '"';
    const csv = '﻿' + keys.join(',') + '\n' + rows.map(r => keys.map(k => cell(k in r ? r[k] : r.fields[k])).join(',')).join('\n');
    return send(res, 200, csv, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="refadah-requests-${new Date().toISOString().slice(0, 10)}.csv"`, 'Cache-Control': 'no-store' });
  }
  const label = k => forms[k] ? forms[k].ar.title : k;
  const fieldLabel = (form, name) => (forms[form]?.fields.find(f => f.name === name) || {}).ar || name;
  const optLabel = (form, name, v) => { const f = forms[form]?.fields.find(x => x.name === name); const one = x => (f?.options?.find(o => o.value === x) || {}).ar || x; return Array.isArray(v) ? v.map(one).join('، ') : one(v); };
  const tabs = ['', ...Object.keys(forms)].map(k => `<a href="/admin${k ? '?form=' + k : ''}" class="${k === type ? 'on' : ''}">${k ? label(k) : 'كل الطلبات'} (${k ? all.filter(r => r.form === k).length : all.length})</a>`).join('');
  const cards = rows.map(r => `<article><header><strong>${esc(label(r.form))}</strong><span>${esc(r.id)}</span><time>${esc(new Date(r.at).toLocaleString('ar-SA', { dateStyle: 'medium', timeStyle: 'short' }))}</time><span>${r.lang === 'en' ? 'English' : 'العربية'}</span></header>
    <dl>${Object.entries(r.fields).filter(([, v]) => v && v.length).map(([k, v]) => `<div><dt>${esc(fieldLabel(r.form, k))}</dt><dd>${esc(optLabel(r.form, k, v))}</dd></div>`).join('')}</dl></article>`).join('') || '<p class="empty">لا توجد طلبات بعد.</p>';
  send(res, 200, `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>طلبات الموقع — Refadah Elite</title>
<style>body{font-family:system-ui,sans-serif;margin:0;background:#f8f3ea;color:#14283D}.top{background:#14283D;color:#fff;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}.top a{color:#c9ad74}main{max-width:1100px;margin:auto;padding:20px}nav{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}nav a{padding:8px 14px;border-radius:99px;background:#fff;text-decoration:none;color:#14283D;border:1px solid #e3d9c4}nav a.on{background:#14283D;color:#fff}article{background:#fff;border-radius:12px;padding:16px 18px;margin-bottom:12px;border-inline-start:4px solid #B39455}article header{display:flex;flex-wrap:wrap;gap:6px 16px;margin-bottom:10px;font-size:.9rem;color:#454B48}article header strong{color:#14283D;font-size:1rem}dl{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px 18px;margin:0}dt{font-size:.78rem;color:#8a6f37;font-weight:600}dd{margin:0;white-space:pre-wrap;word-break:break-word}.empty{text-align:center;padding:40px}</style></head>
<body><div class="top"><strong>طلبات موقع رفادة النخبة</strong><a href="/admin/export.csv${type ? '?form=' + type : ''}">تنزيل CSV (Excel)</a></div><main><nav>${tabs}</nav>${cards}</main></body></html>`, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
}

// ── Router ──────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/api/submit') return req.method === 'POST' ? submit(req, res).catch(e => { console.error(e); json(res, 500, { ok: false }); }) : json(res, 405, { ok: false });
    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) return admin(req, res, url);
    if (url.pathname === '/healthz') return json(res, 200, { ok: true });
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
    if (url.pathname === '/en') return send(res, 301, '', { Location: '/en/' });
    return serveStatic(req, res, url.pathname);
  } catch (e) { console.error(e); send(res, 500, 'Server error'); }
});

if (require.main === module) {
  if (!fs.existsSync(path.join(ROOT, 'index.html'))) { console.error('dist/ is empty — run `npm run build` first.'); process.exit(1); }
  server.listen(PORT, () => console.log(`Refadah Elite running on http://localhost:${PORT}${process.env.ADMIN_PASSWORD ? '  (admin: /admin)' : '  (set ADMIN_PASSWORD to enable /admin)'}`));
}
module.exports = { server, validate };
