// Builds the static site into dist/.  Usage: node build.js   (no dependencies)
const fs = require('fs');
const path = require('path');
const config = require('./src/site.config');
const { page, makeCtx, fileOf } = require('./src/lib/render');
const { logoMark, patternSvg } = require('./src/lib/art');
const content = { ar: require('./src/content/ar'), en: require('./src/content/en') };

const OUT = path.join(__dirname, 'dist');
const version = Date.now().toString(36);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'en'), { recursive: true });
fs.cpSync(path.join(__dirname, 'assets'), path.join(OUT, 'assets'), { recursive: true });

// Brand files generated from code so they always match the identity.
const img = p => path.join(OUT, 'assets/img', p);
const mark = logoMark(64).replace('class="mark" width="64" height="64"', 'xmlns="http://www.w3.org/2000/svg" width="64" height="64"').replace(/currentColor/g, '#14283D').replace(/aria-hidden="true"/, '');
fs.writeFileSync(img('logo.svg'), mark);
fs.writeFileSync(img('favicon.svg'), mark.replace('<g fill="none"', '<rect width="64" height="64" rx="14" fill="#14283D"/><g fill="none"').replace(/fill="#14283D"\/>\n  <path d="M29/, 'fill="#F1E8D7"/>\n  <path d="M29'));
fs.writeFileSync(img('pattern.svg'), patternSvg());
fs.writeFileSync(img('pattern-light.svg'), patternSvg('#B39455', 0.1));

// 404 page (both languages)
content.ar.pages['404'] = { title: 'الصفحة غير موجودة', description: 'الصفحة المطلوبة غير موجودة.', sections: [
  { type: 'pageHero', eyebrow: '404', title: 'الصفحة غير موجودة', lead: 'ربما نُقلت الصفحة أو تغير عنوانها.', actions: [{ label: 'العودة إلى الرئيسية', href: 'index' }, { label: 'تواصل معنا', href: 'contact', style: 'ghost' }], art: 'door' }] };
content.en.pages['404'] = { title: 'Page not found', description: 'The page you requested could not be found.', sections: [
  { type: 'pageHero', eyebrow: '404', title: 'Page not found', lead: 'The page may have moved or its address may have changed.', actions: [{ label: 'Back to home', href: 'index' }, { label: 'Contact us', href: 'contact', style: 'ghost' }], art: 'door' }] };

const slugs = Object.keys(content.ar.pages);
const missing = slugs.filter(s => !content.en.pages[s]).concat(Object.keys(content.en.pages).filter(s => !content.ar.pages[s]));
if (missing.length) throw new Error('Pages missing in one language: ' + missing.join(', '));

let count = 0;
for (const lang of ['ar', 'en']) {
  for (const slug of slugs) {
    const ctx = makeCtx(lang, slug, content[lang], config);
    ctx.version = version;
    const html = page(slug, ctx);
    fs.writeFileSync(path.join(OUT, lang === 'ar' ? '' : 'en', fileOf(slug)), html);
    count++;
  }
}

// SEO files
const site = config.siteUrl.replace(/\/$/, '');
const loc = (l, s) => `${site}/${l === 'ar' ? '' : 'en/'}${s === 'index' ? '' : fileOf(s)}`;
const today = new Date().toISOString().slice(0, 10);
const urls = slugs.filter(s => s !== '404').flatMap(s => ['ar', 'en'].map(l => `  <url><loc>${loc(l, s)}</loc><lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar" href="${loc('ar', s)}"/><xhtml:link rel="alternate" hreflang="en" href="${loc('en', s)}"/>
    <priority>${s === 'index' ? '1.0' : ['language-immersion', 'guests-delegations', 'services'].includes(s) ? '0.9' : '0.7'}</priority></url>`));
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: ${site}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'site.webmanifest'), JSON.stringify({ name: 'Refadah Elite — رفادة النخبة', short_name: 'Refadah Elite', start_url: '/', display: 'browser', background_color: '#14283D', theme_color: '#14283D', icons: [{ src: '/assets/img/favicon.svg', sizes: 'any', type: 'image/svg+xml' }, { src: '/assets/img/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }] }));
console.log(`Built ${count} pages (${slugs.length} × 2 languages) into dist/`);
