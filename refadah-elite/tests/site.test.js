// End-to-end checks for the built site. Run: npm test
// 1) static audits on dist/ (links, brand spelling, image allowlist, SEO tags)
// 2) server + forms + admin
// 3) every page in a real browser at phone and desktop sizes (Playwright, if installed)
const fs = require('fs');
const path = require('path');
const os = require('os');
const assert = require('assert');
const DIST = path.join(__dirname, '..', 'dist');
const OUT = path.join(__dirname, 'output');
fs.mkdirSync(OUT, { recursive: true });
let failures = 0, passes = 0;
const results = [];
function check(name, fn) {
  try { fn(); passes++; results.push(`✔ ${name}`); }
  catch (e) { failures++; results.push(`✘ ${name}\n    ${e.message}`); }
}

// ── 1. Static audits ────────────────────────────────────────
const pages = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== 'assets') walk(p); } else if (f.endsWith('.html')) pages.push(p); } })(DIST);
const rel = p => path.relative(DIST, p);

check(`32 pages built (16 Arabic + 16 English) — found ${pages.length}`, () => assert.strictEqual(pages.length, 32));

check('English brand name is always written exactly "Refadah Elite"', () => {
  const bad = /\b(refada|refadah|rifada|rifadah|refadha)[\s-]*(elite|elit)\b/gi;
  for (const p of pages) {
    const html = fs.readFileSync(p, 'utf8');
    for (const m of html.match(bad) || []) if (m !== 'Refadah Elite') throw new Error(`${rel(p)}: "${m}"`);
    assert.ok(html.includes('Refadah Elite'), `${rel(p)} lacks the brand name`);
  }
});

check('Every internal link and asset resolves to a file', () => {
  for (const p of pages) {
    const html = fs.readFileSync(p, 'utf8');
    for (const [, url] of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
      if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
      const target = path.resolve(path.dirname(p), url);
      assert.ok(fs.existsSync(target), `${rel(p)} → ${url}`);
    }
  }
});

check('Visual audit: only approved, people-free artwork is used (no photographs)', () => {
  // All imagery is original line-art (architecture, geometry, map). Any new raster image must be
  // reviewed and added to this allowlist — see docs/دليل-إدارة-الموقع.md, section "الصور".
  const allowed = new Set(['world-dots.svg', 'pattern.svg', 'pattern-light.svg', 'favicon.svg', 'logo.svg', 'og-image.png', 'apple-touch-icon.png']);
  const files = fs.readdirSync(path.join(DIST, 'assets/img'));
  for (const f of files) assert.ok(allowed.has(f), `Unreviewed image file: assets/img/${f}`);
  for (const p of pages) {
    const html = fs.readFileSync(p, 'utf8');
    for (const [, src] of html.matchAll(/<img[^>]+src="([^"]+)"/g)) assert.ok(allowed.has(path.basename(src)), `${rel(p)} uses unreviewed image ${src}`);
    assert.ok(!/<(video|iframe|picture)\b/.test(html), `${rel(p)} embeds external media`);
  }
  const css = fs.readFileSync(path.join(DIST, 'assets/css/site.css'), 'utf8');
  for (const [, u] of css.matchAll(/url\(([^)]+)\)/g)) assert.ok(allowed.has(path.basename(u.replace(/['"]/g, ''))), `CSS uses ${u}`);
});

check('SEO: title, description, canonical, hreflang, JSON-LD, one <h1> on every page', () => {
  for (const p of pages) {
    const h = fs.readFileSync(p, 'utf8');
    assert.ok(/<title>[^<]{10,}<\/title>/.test(h), `${rel(p)} title`);
    if (!p.endsWith('404.html')) assert.ok(/<meta name="description" content="[^"]{50,}"/.test(h), `${rel(p)} description`);
    else assert.ok(h.includes('noindex'), '404 must be noindex');
    assert.ok(h.includes('rel="canonical"') && h.includes('hreflang="ar"') && h.includes('hreflang="en"'), `${rel(p)} canonical/hreflang`);
    assert.ok(h.includes('application/ld+json'), `${rel(p)} JSON-LD`);
    assert.strictEqual((h.match(/<h1[\s>]/g) || []).length, 1, `${rel(p)} must have exactly one h1`);
  }
  assert.ok(fs.existsSync(path.join(DIST, 'sitemap.xml')) && fs.existsSync(path.join(DIST, 'robots.txt')));
});

check('Arabic pages are RTL and English pages are LTR', () => {
  for (const p of pages) {
    const h = fs.readFileSync(p, 'utf8'), en = rel(p).startsWith('en' + path.sep);
    assert.ok(h.includes(en ? '<html lang="en" dir="ltr">' : '<html lang="ar" dir="rtl">'), rel(p));
  }
});

check('Credibility: no partner logos, statistics or testimonials are published without data', () => {
  assert.strictEqual(require('../src/data/partners').filter(p => p.consentDocumented).length, require('../src/data/partners').length);
  const cities = require('../src/data/cities');
  for (const c of cities) assert.ok(['target', 'study', 'partner', 'delivered'].includes(c.status), c.id);
  for (const p of pages) assert.ok(!/testimonial|class="stat/i.test(fs.readFileSync(p, 'utf8')), `${rel(p)} contains testimonial/stat markup`);
});

// ── 2 & 3. Server, forms, browser ───────────────────────────
(async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'refadah-'));
  process.env.DATA_DIR = dataDir; process.env.ADMIN_PASSWORD = 'test-pass';
  const { server } = require('../server');
  await new Promise(r => server.listen(0, r));
  const base = `http://localhost:${server.address().port}`;
  const post = body => fetch(base + '/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

  const r1 = await post({ form: 'partner', lang: 'en', fields: { orgName: 'Test University', country: 'Bosnia', orgType: 'university', field: 'immersion', contactName: 'A. Test', email: 'a@test.org', about: 'Testing' } });
  const j1 = await r1.json();
  check('Partnership form via API is accepted and stored', () => { assert.ok(j1.ok && /^RE-/.test(j1.id)); assert.ok(fs.readFileSync(path.join(dataDir, 'submissions.ndjson'), 'utf8').includes('Test University')); });
  const r2 = await post({ form: 'delegation', fields: { entity: '', size: 'abc', arrival: 'x', email: 'nope' } });
  const j2 = await r2.json();
  check('Invalid submissions are rejected with field errors', () => { assert.strictEqual(r2.status, 422); assert.ok(j2.errors.entity && j2.errors.size && j2.errors.arrival && j2.errors.email); });
  const r3 = await post({ form: 'general', website: 'spam.com', fields: {} });
  check('Honeypot silently drops bots', () => { assert.strictEqual(r3.status, 200); });
  const a0 = await fetch(base + '/admin');
  const a1 = await fetch(base + '/admin', { headers: { Authorization: 'Basic ' + Buffer.from('admin:test-pass').toString('base64') } });
  const adminHtml = await a1.text();
  const csv = await (await fetch(base + '/admin/export.csv', { headers: { Authorization: 'Basic ' + Buffer.from('admin:test-pass').toString('base64') } })).text();
  check('Admin page requires a password and lists requests; CSV export works', () => { assert.strictEqual(a0.status, 401); assert.ok(adminHtml.includes('Test University')); assert.ok(csv.includes('Test University')); });
  const nf = await fetch(base + '/en/missing-page');
  check('Unknown URLs return the branded 404 page', () => { assert.strictEqual(nf.status, 404); });

  let chromium = null;
  try { ({ chromium } = require('playwright')); } catch { results.push('• Playwright not installed — browser checks skipped'); }
  if (chromium) {
    const browser = await chromium.launch();
    for (const vp of [{ name: 'phone', width: 390, height: 844 }, { name: 'desktop', width: 1440, height: 900 }]) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', m => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text())) errors.push(m.text()); });
      const problems = [];
      for (const p of pages) {
        const url = base + '/' + rel(p).split(path.sep).join('/');
        const res = await page.goto(url, { waitUntil: 'load' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (!res.ok() && !url.endsWith('404.html')) problems.push(`${rel(p)} HTTP ${res.status()}`);
        if (overflow > 1) problems.push(`${rel(p)} overflows horizontally by ${overflow}px`);
        if (errors.length) problems.push(`${rel(p)}: ${errors.splice(0).join(' | ')}`);
      }
      check(`All 32 pages load without errors or horizontal scroll on ${vp.name} (${vp.width}px)`, () => assert.deepStrictEqual(problems, []));

      if (vp.name === 'phone') {
        await page.goto(base + '/index.html');
        await page.click('.burger');
        await page.click('.has-sub >> nth=0');
        const visible = await page.isVisible('.has-sub[data-open] .sub a[href="language-immersion.html"]');
        check('Phone menu opens and shows sub-pages', () => assert.ok(visible));
      } else {
        await page.goto(base + '/cities.html');
        await page.click('.marker[data-city="istanbul"]');
        const panel = await page.textContent('#city-panel');
        const cta = await page.getAttribute('.cp-cta', 'href');
        check('Map: clicking a city shows its profile and a request link for that city', () => { assert.ok(panel.includes('إسطنبول') && panel.includes('الموسم المناسب')); assert.ok(cta.includes('city=istanbul')); });
        await page.click('.chip-btn[data-filter="study"]');
        const shown = await page.$$eval('.city-card:not([hidden])', els => els.map(e => e.dataset.status));
        check('Map: status filter shows only matching cities', () => assert.ok(shown.length && shown.every(s => s === 'study')));

        await page.goto(base + '/methodology.html');
        await page.click('#method-t4');
        const p4 = await page.isVisible('#method-p4'), p0 = await page.isVisible('#method-p0');
        check('Methodology: selecting a stage shows its panel', () => assert.ok(p4 && !p0));

        // Real submission through the browser (Arabic immersion form, city prefilled from the map)
        await page.goto(base + '/contact.html?city=sarajevo#immersion');
        await page.click('#immersion button[type=submit], [data-form=immersion] button[type=submit]');
        const invalidCount = await page.$$eval('[data-form=immersion] [data-invalid]', e => e.length);
        await page.fill('#immersion-name', 'عبدالله التجربة');
        await page.fill('#immersion-email', 'test@example.org');
        await page.fill('#immersion-country', 'السعودية');
        await page.fill('#immersion-language', 'البوسنية');
        await page.fill('#immersion-participants', '20');
        await page.selectOption('#immersion-ageGroup', '18-24');
        await page.click('[data-form=immersion] button[type=submit]');
        await page.waitForSelector('[data-form=immersion] .fstatus.ok', { timeout: 5000 });
        const msg = await page.textContent('[data-form=immersion] .fstatus');
        const stored = fs.readFileSync(path.join(dataDir, 'submissions.ndjson'), 'utf8');
        check('Browser form: empty submit is blocked, filled form is delivered and stored', () => {
          assert.ok(invalidCount >= 5, 'expected field errors on empty submit');
          assert.ok(/RE-/.test(msg));
          assert.ok(stored.includes('عبدالله التجربة') && stored.includes('"city":"sarajevo"'));
        });
        await page.screenshot({ path: path.join(OUT, 'form-success.png') });
      }
      await ctx.close();
    }
    await browser.close();
  }
  server.close();
  fs.rmSync(dataDir, { recursive: true, force: true });
  const report = results.join('\n') + `\n\n${passes} passed, ${failures} failed`;
  console.log(report);
  fs.writeFileSync(path.join(OUT, 'results.txt'), report + '\n');
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
