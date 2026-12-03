// Renders the social-share image (1200×630) and the Apple touch icon (180×180)
// from the same SVG identity. Needs Playwright (dev only):  node scripts/gen-images.js
const path = require('path');
const { chromium } = require('playwright');
const { heroScene, logoMark } = require('../src/lib/art');
const out = f => path.join(__dirname, '..', 'assets/img', f);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@600&family=Manrope:wght@700&display=swap" rel="stylesheet"></head>
  <body style="margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#0e1d2d">
  <div style="position:absolute;inset:0">${heroScene().replace('class="hero-scene"', 'style="width:100%;height:100%"')}</div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,29,45,.7),rgba(14,29,45,.2) 60%,rgba(14,29,45,.8))"></div>
  <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;padding-bottom:190px">
    <div style="color:#fff">${logoMark(110)}</div>
    <div style="font:600 74px Alexandria;margin-top:18px">رفادة النخبة</div>
    <div style="font:700 26px Manrope;letter-spacing:.32em;color:#c9ad74;margin-top:6px">REFADAH ELITE</div>
    <div style="font:600 24px Alexandria;color:rgba(255,255,255,.85);margin-top:22px" dir="rtl">شراكات عالمية.. وبرامج تصنع تجارب استثنائية</div>
  </div></body></html>`, { waitUntil: 'networkidle' });
  await p.screenshot({ path: out('og-image.png') });
  await p.setViewportSize({ width: 180, height: 180 });
  await p.setContent(`<body style="margin:0;width:180px;height:180px;background:#14283D;display:grid;place-items:center;color:#F1E8D7">${logoMark(140)}</body>`);
  await p.screenshot({ path: out('apple-touch-icon.png') });
  await b.close();
  console.log('Images written to assets/img/');
})();
