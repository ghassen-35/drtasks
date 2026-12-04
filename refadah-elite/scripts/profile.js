// Company profile (A4 PDF) in Arabic and English, generated from the same content,
// data and artwork as the website — so the two never drift apart.
// Usage: node scripts/profile.js   → profile/Refadah-Elite-Profile-AR.pdf / -EN.pdf  (needs Playwright)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { heroScene, logoMark, art } = require('../src/lib/art');
const { icon } = require('../src/lib/icons');
const cities = require('../src/data/cities');
const config = require('../src/site.config');
const content = { ar: require('../src/content/ar'), en: require('../src/content/en') };
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'profile');
// Cover style: 'split' (white + navy band) | 'gold' | 'ivory' | 'navy'
const COVER = process.env.COVER || 'split';
fs.mkdirSync(OUT, { recursive: true });
const dots = fs.readFileSync(path.join(ROOT, 'assets/img/world-dots.svg'), 'utf8').replace('stroke-opacity=".55"', 'stroke-opacity=".5"');
const pattern = 'data:image/svg+xml;base64,' + Buffer.from(require('../src/lib/art').patternSvg()).toString('base64');

const L = {
  ar: { profile: 'الملف التعريفي', contents: 'المحتويات', page: 'صفحة', site: 'الموقع الإلكتروني', contactLead: 'لطلب برنامج أو شراكة أو تسجيل كمزود خدمة، تواصلوا معنا عبر نماذج الموقع، وسيتواصل معكم الفريق المختص.', cityNote: 'المدن الواردة مستهدفة أو قيد الدراسة للتوسع، ولا تعني وجود فروع أو شراكات قائمة ما لم يُذكر ذلك.', roleTitle: 'وضوح الأدوار', year: 'الإصدار', who: 'لمن هذا الملف؟', whoText: 'للجامعات والمؤسسات التعليمية، والمعاهد والمراكز اللغوية، والمراكز الإسلامية، والمؤسسات الشبابية، والجهات الموفِدة للوفود، ومزودي الخدمات الراغبين في الانضمام إلى شبكتنا.' },
  en: { profile: 'Company Profile', contents: 'Contents', page: 'Page', site: 'Website', contactLead: 'To commission a program, propose a partnership or register as a service provider, please use the request forms on our website — the relevant team member will be in touch.', cityNote: 'Cities shown are target cities or under study for expansion. They do not indicate branches or existing partnerships unless stated.', roleTitle: 'Clarity of roles', year: 'Edition', who: 'Who this profile is for', whoText: 'Universities and educational institutions, language institutes, Islamic centres, youth organisations, organisations sending delegations, and service providers interested in joining our network.' },
};

const find = (secs, pred) => secs.find(pred);
const strip = s => String(s).replace(/<br>/g, ' ').replace(/<[^>]+>/g, '');

function build(lang) {
  const t = content[lang], P = t.pages, l = L[lang], ar = lang === 'ar';
  const home = P.index, imm = P['language-immersion'], guests = P['guests-delegations'], partners = P.partners, quality = P.quality, method = P.methodology, coop = P.partnerships, about = P.about, services = P.services;
  const site = /example\.com/.test(config.siteUrl) ? '' : config.siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const c = config.contact;

  const hero = find(home.sections, s => s.type === 'hero');
  const aboutSplit = find(about.sections, s => s.type === 'split');
  const values = find(about.sections, s => s.type === 'cards');
  const roles = find(about.sections, s => s.type === 'checks');
  const serviceSplits = services.sections.filter(s => s.type === 'split');
  const serviceCards = find(home.sections, s => s.type === 'cards');
  const immHero = find(imm.sections, s => s.type === 'pageHero');
  const immEls = find(imm.sections, s => s.type === 'cards');
  const immSteps = find(imm.sections, s => s.type === 'steps');
  const hybrid = find(imm.sections, s => s.type === 'hybrid');
  const audience = find(imm.sections, s => s.type === 'audience');
  const gHero = find(guests.sections, s => s.type === 'pageHero');
  const gCards = find(guests.sections, s => s.type === 'cards');
  const gDeleg = find(guests.sections, s => s.type === 'split');
  const gNote = find(guests.sections, s => s.type === 'notice');
  const net = find(partners.sections, s => s.type === 'network');
  const pCats = find(partners.sections, s => s.type === 'cards');
  const pCrit = find(partners.sections, s => s.type === 'checks');
  const mSteps = find(method.sections, s => s.type === 'steps');
  const qCards = find(quality.sections, s => s.type === 'cards');
  const safe = find(quality.sections, s => s.id === 'safeguarding');
  const coopHero = find(coop.sections, s => s.type === 'pageHero');
  const coopCards = find(coop.sections, s => s.type === 'cards');
  const coopSteps = find(coop.sections, s => s.type === 'steps');
  const sectors = find(P.sectors.sections, s => s.type === 'cards');

  const head = (eyebrow, title, intro = '') => `<header class="h"><p class="eb">${eyebrow}</p><h2>${title}</h2>${intro ? `<p class="lead">${intro}</p>` : ''}</header>`;
  let pageNo = 1;
  const pg = (inner, cls = '') => { pageNo++; return `<section class="pg ${cls}">${inner}<footer class="pf"><span>${logoMark(18)} رفادة النخبة · Refadah Elite</span><span>${pageNo}</span></footer></section>`; };
  const cards = (items, cols = 2, withText = true) => `<div class="cards c${cols}">${items.map(it => `<div class="cd"><span class="ci">${icon(it.icon || 'star')}</span><div><h3>${strip(it.title)}</h3>${withText && it.text ? `<p>${strip(it.text)}</p>` : ''}</div></div>`).join('')}</div>`;
  const W = 1080, H = 402;
  const markers = cities.map(ct => `<span class="mk st-${ct.status}${ct.region ? ' rg' : ''}" style="left:${((ct.lon + 180) * 3 / W * 100).toFixed(2)}%;top:${((78 - ct.lat) * 3 / H * 100).toFixed(2)}%"></span>`).join('');

  const html = `<!doctype html><html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap">
<style>
@page{size:A4;margin:0}
:root{--navy:#14283D;--n3:#0e1d2d;--gold:#B39455;--g2:#c9ad74;--gi:#8a6f37;--ivory:#F1E8D7;--iv2:#f8f3ea;--gray:#454B48}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:${ar ? "'IBM Plex Sans Arabic'" : "'Inter'"},sans-serif;color:var(--gray);font-size:10.5pt;line-height:1.7;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{font-family:${ar ? "'Alexandria'" : "'Manrope'"},sans-serif;color:var(--navy);font-weight:${ar ? 600 : 700};line-height:1.35}
h2{font-size:22pt;margin-bottom:6px}h3{font-size:11pt;margin-bottom:2px}
.ico{width:16px;height:16px}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;padding:20mm 18mm 22mm;page-break-after:always;background:#fff}
.pg.iv{background:var(--iv2)}
.pg.dk{background:var(--navy) url(${pattern});color:rgba(255,255,255,.85)}
.pg.dk h2,.pg.dk h3{color:#fff}.pg.dk .eb{color:var(--g2)}.pg.dk .lead{color:rgba(255,255,255,.82)}
.pf{position:absolute;bottom:9mm;inset-inline:18mm;display:flex;justify-content:space-between;align-items:center;font-size:8pt;color:#8b8f8d;border-top:1px solid rgba(179,148,85,.35);padding-top:7px}
.pf span{display:flex;align-items:center;gap:6px}.pf .mark{color:var(--navy)}
.dk .pf{color:rgba(255,255,255,.55)}.dk .pf .mark{color:#fff}
.eb{font:${ar ? '600 10pt' : '700 8pt'} ${ar ? "'IBM Plex Sans Arabic'" : "'Manrope'"};${ar ? '' : 'letter-spacing:.18em;text-transform:uppercase;'}color:var(--gi);display:flex;align-items:center;gap:8px;margin-bottom:6px}
.eb::before{content:'';width:22px;height:1.5px;background:var(--gold)}
.h{margin-bottom:14px}.lead{font-size:11pt;color:var(--gray);margin-top:4px}
.cards{display:grid;gap:9px}.c2{grid-template-columns:1fr 1fr}.c3{grid-template-columns:1fr 1fr 1fr}.c4{grid-template-columns:repeat(4,1fr)}
.cd{display:flex;gap:10px;align-items:flex-start;background:var(--iv2);border-radius:10px;padding:11px 12px}
.iv .cd{background:#fff}.dk .cd{background:rgba(255,255,255,.05);border:1px solid rgba(179,148,85,.3)}
.cd p{font-size:9pt;line-height:1.55}
.ci{flex:none;width:30px;height:30px;border-radius:8px;background:var(--navy);color:var(--gold);display:grid;place-items:center}
.dk .ci{background:var(--gold);color:var(--n3)}
.sp{height:12px}
/* cover */
.cover{padding:0;background:var(--ivory);color:var(--navy)}
.cover .hero-scene,.cover>svg{position:absolute;inset:0;width:100%;height:100%}
.cover .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(248,243,234,.92) 0%,rgba(248,243,234,.55) 52%,rgba(241,232,215,.2) 100%)}
.cv{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;text-align:center;padding:34mm 18mm 0}
.cv .mark{color:var(--navy)}
.cv .nm{color:var(--navy);font:600 40pt 'Alexandria',sans-serif;margin-top:12px;line-height:1.3}
.cv .en{font:800 13pt 'Manrope',sans-serif;letter-spacing:.34em;color:var(--gi);margin-top:4px}
.cv .pr{margin-top:16px;padding:5px 16px;border:1px solid rgba(179,148,85,.7);border-radius:99px;font-size:10pt;color:var(--gi);background:rgba(255,255,255,.5)}
.cv h1{color:var(--navy);font-size:22pt;margin-top:30mm;max-width:150mm;line-height:1.5}
.cv h1 .gold{color:var(--gi);display:block}
.cv .ld{color:var(--gray);max-width:150mm;margin-top:8px;font-size:11pt}
.cover .mt{position:absolute;z-index:2;bottom:14mm;inset-inline:30mm;text-align:center;color:var(--navy);font-size:11pt;font-weight:600;background:rgba(248,243,234,.85);border:1px solid rgba(179,148,85,.5);border-radius:99px;padding:6px 14px}

/* cover variants */
.cover-split{background:#fff}.cover-split .shade{display:none}
.cover-split .band{position:absolute;inset-inline:0;bottom:0;height:42%;overflow:hidden;border-top:3px solid var(--gold)}
.cover-split .band svg{position:absolute;inset:0;width:100%;height:100%}
.cover-split .cv{padding-top:30mm}.cover-split .cv h1{margin-top:16mm}
.cover-split .mt{background:rgba(14,29,45,.8);color:#fff;border-color:rgba(179,148,85,.6)}
.cover-gold{background:#c4a66b}.cover-gold .shade{background:linear-gradient(180deg,rgba(217,195,152,.55),rgba(196,166,107,.1) 55%,transparent)}
.cover-gold .cv .en,.cover-gold .cv h1 .gold{color:#fff}
.cover-gold .cv .pr{color:var(--navy);border-color:rgba(20,40,61,.35);background:rgba(255,255,255,.35)}
.cover-gold .cv .ld{color:var(--navy)}
.cover-gold .cv .mark rect{stroke:#fff}
.cover-gold .mt{background:var(--navy);color:#fff;border-color:var(--navy)}
.cover-navy{background:var(--n3)}.cover-navy .shade{background:linear-gradient(180deg,rgba(14,29,45,.82),rgba(14,29,45,.35) 50%,rgba(14,29,45,.9))}
.cover-navy .cv .mark,.cover-navy .cv .nm,.cover-navy .cv h1{color:#fff}.cover-navy .cv .ld{color:rgba(255,255,255,.82)}.cover-navy .cv .en,.cover-navy .cv h1 .gold,.cover-navy .cv .pr{color:var(--g2)}.cover-navy .mt{background:rgba(14,29,45,.6);color:#fff}
/* blocks */
.quote{background:var(--navy) url(${pattern});color:#fff;border-radius:14px;padding:16px 18px;font:${ar ? 600 : 600} 12.5pt/1.7 ${ar ? "'Alexandria'" : "'Manrope'"};margin:12px 0}
.quote .ico{color:var(--gold);width:20px;height:20px;margin-bottom:6px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.list{list-style:none;display:grid;gap:6px}.list li{display:flex;gap:8px;align-items:flex-start;font-size:9.6pt}.list .ico{color:var(--gold);margin-top:3px;flex:none}
.dk .list .ico{color:var(--g2)}
.chips{display:flex;flex-wrap:wrap;gap:6px}.chips span{padding:4px 11px;border-radius:99px;background:#fff;border:1px solid rgba(179,148,85,.45);color:var(--navy);font-size:9pt}
.art-box svg{display:block}
.svc{display:grid;grid-template-columns:34px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid rgba(20,40,61,.1)}
.svc .n{font:800 18pt 'Manrope';color:var(--gold)}
.svc p{font-size:9.6pt}.svc ul{margin-top:4px}
.hyb{display:flex;gap:6px;margin-top:8px}.ph{flex:5;background:#fff;border:1px solid rgba(20,40,61,.12);border-radius:10px;padding:10px}.ph.on{flex:0 0 36mm;background:var(--navy);color:rgba(255,255,255,.85)}.ph.on h3{color:var(--g2)}.ph p{font-size:8.8pt;line-height:1.5}
.bdg{display:inline-block;font-size:8pt;font-weight:600;padding:1px 9px;border-radius:99px;background:var(--ivory);color:var(--gi);margin-bottom:4px}.ph.on .bdg{background:var(--gold);color:var(--n3)}
.note{display:flex;gap:7px;font-size:8.6pt;color:#6b716e;margin-top:8px}.note .ico{color:var(--gold);flex:none;margin-top:2px;width:14px;height:14px}
.dk .note{color:rgba(255,255,255,.65)}
.steps{display:grid;grid-template-columns:1fr 1fr;gap:8px 16px;counter-reset:s}
.st{display:flex;gap:10px;align-items:flex-start}.st .n{flex:none;width:26px;height:26px;border-radius:50%;background:var(--navy);color:var(--g2);display:grid;place-items:center;font:700 9pt 'Manrope'}
.dk .st .n{background:var(--gold);color:var(--n3)}
.st p{font-size:8.9pt;line-height:1.5}
.map{position:relative;width:100%;aspect-ratio:1080/402;background:radial-gradient(ellipse,#1c344d,var(--navy) 70%);border-radius:12px;overflow:hidden;margin:8px 0}
.map>svg{position:absolute;inset:0;width:100%;height:100%;padding:2% 1%}
.mk{position:absolute;width:9px;height:9px;border-radius:50%;transform:translate(-50%,-50%);background:var(--gold);box-shadow:0 0 0 3px rgba(179,148,85,.25)}
.mk.st-study{background:transparent;border:1.5px dashed #d9cdb4;width:11px;height:11px;box-shadow:none}
.ctab{width:100%;border-collapse:collapse;font-size:8.6pt}.ctab td{padding:4px 6px;border-bottom:1px solid rgba(20,40,61,.08);vertical-align:top}.ctab td:first-child{font-weight:600;color:var(--navy);white-space:nowrap}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--gold);margin-inline-end:5px}.dot.st-study{background:transparent;border:1.5px dashed #8b8f8d}
.net{display:grid;grid-template-columns:1fr 62mm 1fr;grid-template-rows:auto auto;gap:10px 12px;align-items:center;margin:10px 0}
.nn{background:#fff;border:1px solid rgba(179,148,85,.45);border-radius:10px;padding:10px}
.nn .chips span{font-size:8pt;padding:2px 8px;background:var(--iv2)}
.nc{grid-area:1/2/3/3;aspect-ratio:1;border-radius:50%;background:var(--navy) url(${pattern});color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:9mm;box-shadow:0 0 0 6px rgba(179,148,85,.18),0 0 0 7px rgba(179,148,85,.5)}
.nc h3{color:#fff;font-size:13pt}.nc .mark{color:#fff}.nc small{color:var(--g2);font-size:8.5pt;margin-bottom:6px}
.nc .chips span{background:transparent;border-color:rgba(179,148,85,.55);color:#fff;font-size:7.6pt;padding:1px 7px}
.nc .chips{justify-content:center;gap:4px}
.n0{grid-area:1/1}.n1{grid-area:1/3}.n2{grid-area:2/1}.n3{grid-area:2/3}
.back{text-align:center}.bk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 18mm}
.back-split{background:#fff}.back-split .bk{bottom:42%;padding-top:10mm}.back-split .band{position:absolute;inset-inline:0;bottom:0;height:42%;overflow:hidden;border-top:3px solid var(--gold)}.back-split .band svg{position:absolute;inset:0;width:100%;height:100%}
.back-split .mark{color:var(--navy)!important}.back-split .nm{color:var(--navy)!important}.back-split .en{color:var(--gi)!important}.back-split .cl{color:var(--gray)}.back-split .ct{color:var(--navy)!important}.back-split .ct .ico{color:var(--gold)!important}.back-split .pf{display:none}.back-split .mt{inset-inline:30mm!important;bottom:14mm!important;color:#fff!important;font-size:11pt;font-weight:600;background:rgba(14,29,45,.8);border:1px solid rgba(179,148,85,.6);border-radius:99px;padding:6px 14px}
.back .mark{color:#fff}.back .nm{font:600 30pt 'Alexandria';color:#fff;margin-top:10px}.back .en{font:800 11pt 'Manrope';letter-spacing:.32em;color:var(--g2)}
.back .cl{margin-top:16mm;max-width:130mm;font-size:11pt}.back .ct{margin-top:8mm;display:grid;gap:6px;font-size:11pt;color:#fff}.back .ct span{display:flex;gap:8px;align-items:center;justify-content:center}.back .ct .ico{color:var(--g2)}
.art-box{background:var(--navy);border-radius:120px 120px 14px 14px;padding:16px;max-width:62mm;margin-inline:auto}
</style></head><body>

<section class="pg cover cover-${COVER}">${COVER === 'split' ? `<div class="band">${heroScene('dark')}</div>` : heroScene({ ivory: 'light', gold: 'gold', navy: 'dark' }[COVER])}<div class="shade"></div><div class="cv">${logoMark(96)}<div class="nm">رفادة النخبة</div><div class="en">REFADAH ELITE</div><div class="pr">${l.profile} · ${t.brand.seoTitle}</div>
<h1>${hero.title}</h1><p class="ld">${strip(hero.lead)}</p></div><p class="mt">${t.brand.motto}</p></section>

${pg(`${head(strip(aboutSplit.eyebrow), strip(home.sections[1].title))}
<p>${strip(home.sections[1].paras[0])}</p><p style="margin-top:8px">${strip(home.sections[1].paras[1])}</p>
<div class="quote">${icon('star')}<div>${t.brand.motto}</div></div>
<div class="two"><div><h3>${strip(aboutSplit.title)}</h3><p style="font-size:9.6pt">${strip(aboutSplit.paras[1])}</p></div>
<div><h3>${strip(roles.title)}</h3><ul class="list" style="margin-top:4px">${roles.items.map(i => `<li>${icon(i.icon)}<span>${i.text}</span></li>`).join('')}</ul></div></div>
<div class="sp"></div>${head(strip(values.eyebrow), strip(values.title))}${cards(values.items, 4, false)}
<div class="sp"></div><h3>${l.who}</h3><p style="font-size:9.6pt">${l.whoText}</p>`)}

${pg(`${head(strip(services.sections[0].eyebrow), strip(services.sections[0].title), strip(services.sections[0].lead))}
${serviceSplits.map((s, i) => `<div class="svc"><span class="n">0${i + 1}</span><div><h3>${strip(s.title)}</h3><p>${strip(s.paras[0])}</p>${s.bullets ? `<ul class="list">${s.bullets.map(b => `<li>${icon('check')}<span>${strip(b)}</span></li>`).join('')}</ul>` : ''}</div></div>`).join('')}`)}

${pg(`${head(strip(immHero.eyebrow), strip(immHero.title))}<p class="eb" style="margin-top:-4px">${strip(immHero.subtitle)}</p>
<div class="quote" style="text-align:center;font-size:17pt">${strip(immHero.motto)}</div>
<p>${strip(immHero.lead)}</p><div class="sp"></div>
<h3 style="margin-bottom:8px">${strip(immEls.title)}</h3>${cards(immEls.items, 2)}
<div class="sp"></div><h3>${strip(hybrid.title)}</h3><p style="font-size:9.4pt">${strip(hybrid.intro)}</p>
<div class="hyb">${hybrid.phases.map(p => `<div class="ph${p.mode === 'onsite' ? ' on' : ''}" style="flex:${p.mode === 'onsite' ? '0 0 36mm' : p.span}"><span class="bdg">${p.label}</span><h3>${p.title}</h3><p>${p.text}</p></div>`).join('')}</div>
<p class="note">${icon('alert')}<span>${hybrid.note}</span></p>`)}

${pg(`${head(strip(immSteps.eyebrow), strip(immSteps.title))}<div class="steps">${immSteps.items.map((s, i) => `<div class="st"><span class="n">${i + 1}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></div>`).join('')}</div>
<div class="sp"></div><h3 style="margin-bottom:6px">${strip(audience.title)}</h3><div class="chips">${audience.items.map(a => `<span>${a}</span>`).join('')}</div>
<div class="sp"></div><div class="sp"></div><div class="art-box" style="max-width:80mm">${art('globe')}</div>`, 'iv')}

${pg(`${head(strip(find(home.sections, s => s.type === 'map').eyebrow), strip(find(home.sections, s => s.type === 'map').title))}
<div class="map">${dots}${markers}</div>
<table class="ctab">${cities.map(ct => `<tr><td><span class="dot st-${ct.status}"></span>${ct[lang].name}</td><td>${ct[lang].country}</td><td>${ct[lang].language}</td><td style="white-space:nowrap">${t.status[ct.status]}</td></tr>`).join('')}</table>
<p class="note">${icon('alert')}<span>${l.cityNote}</span></p>`)}

${pg(`${head(strip(gHero.eyebrow), strip(gHero.title), strip(gHero.lead))}
${cards(gCards.items, 2)}<div class="sp"></div>
<h3>${strip(gDeleg.title)}</h3><p style="font-size:9.4pt">${strip(gDeleg.paras[0])}</p><ul class="list" style="margin-top:6px;grid-template-columns:1fr 1fr">${gDeleg.bullets.map(b => `<li>${icon('check')}<span>${strip(b)}</span></li>`).join('')}</ul>
<div class="quote" style="font-size:10pt;font-weight:500">${icon('eye')}<div><strong>${strip(gNote.title)}:</strong> ${strip(gNote.paras[0])} ${strip(gNote.paras[1])}</div></div>`, 'iv')}

${pg(`${head(strip(net.eyebrow), strip(net.title), strip(net.intro))}
<div class="net">${net.nodes.map((n, i) => `<div class="nn n${i}"><h3 style="display:flex;gap:6px;align-items:center"><span class="ci" style="width:24px;height:24px">${icon(n.icon)}</span>${n.title}</h3><div class="chips" style="margin-top:6px">${n.roles.map(r => `<span>${r}</span>`).join('')}</div></div>`).join('')}
<div class="nc">${logoMark(34)}<h3>${net.center.title}</h3><small>${net.center.sub}</small><div class="chips">${net.center.roles.map(r => `<span>${r}</span>`).join('')}</div></div></div>
<p class="note">${icon('alert')}<span>${net.note}</span></p><div class="sp"></div>
<h3 style="margin-bottom:8px">${strip(pCats.title)}</h3>${cards(pCats.items, 2)}
<div class="sp"></div><h3 style="margin-bottom:6px">${strip(pCrit.title)}</h3><ul class="list" style="grid-template-columns:1fr 1fr">${pCrit.items.map(i => `<li>${icon('check')}<span>${i}</span></li>`).join('')}</ul>`)}

${pg(`${head(strip(method.sections[0].eyebrow), strip(method.sections[0].title), strip(method.sections[0].lead))}
<div class="steps">${mSteps.items.map((s, i) => `<div class="st"><span class="n">${i + 1}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></div>`).join('')}</div>
<div class="sp"></div><div class="sp"></div>${head(strip(qCards.eyebrow), strip(qCards.title))}${cards(qCards.items, 4)}`, 'dk')}

${pg(`${head(strip(safe.eyebrow), strip(safe.title), strip(safe.paras[0]))}
<ul class="list" style="gap:9px">${safe.bullets.map(b => `<li>${icon('shield')}<span>${b}</span></li>`).join('')}</ul>
<div class="quote" style="font-size:10.5pt">${icon('quality')}<div>${safe.quote}</div></div>
<div class="sp"></div>${head(strip(sectors.items.length ? P.sectors.sections[0].eyebrow : ''), strip(P.sectors.sections[0].title))}${cards(sectors.items, 2, true)}`)}

${pg(`${head(strip(coopHero.eyebrow), strip(coopHero.title), strip(coopHero.lead))}
${cards(coopCards.items, 3)}<div class="sp"></div>
<h3 style="margin-bottom:8px">${strip(coopSteps.title)}</h3><div class="steps" style="grid-template-columns:repeat(4,1fr)">${coopSteps.items.map((s, i) => `<div class="st"><span class="n">${i + 1}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></div>`).join('')}</div>`, 'iv')}

<section class="pg back ${COVER === 'split' ? 'back-split' : 'dk'}">${COVER === 'split' ? `<div class="band">${heroScene('dark')}</div>` : ''}<div class="bk">${logoMark(90)}<div class="nm">رفادة النخبة</div><div class="en">REFADAH ELITE</div>
<p class="cl">${l.contactLead}</p>
<div class="ct">${site ? `<span>${icon('globe')}<span dir="ltr">${site}</span></span>` : ''}${c.email ? `<span>${icon('mail')}<span dir="ltr">${c.email}</span></span>` : ''}${c.phone ? `<span>${icon('phone')}<span dir="ltr">${c.phone}</span></span>` : ''}${(ar ? c.addressAr : c.addressEn) ? `<span>${icon('pin')}<span>${ar ? c.addressAr : c.addressEn}</span></span>` : ''}</div>
</div><p class="mt" style="position:absolute;z-index:2;bottom:16mm;inset-inline:18mm;color:var(--g2)">${t.brand.motto}</p></section>
</body></html>`;
  return html;
}

(async () => {
  const b = await chromium.launch();
  for (const lang of ['ar', 'en']) {
    const html = build(lang);
    fs.writeFileSync(path.join(OUT, `profile-${lang}.html`), html);
    const p = await b.newPage();
    await p.setContent(html, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const file = path.join(OUT, `Refadah-Elite-Profile-${lang.toUpperCase()}.pdf`);
    await p.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true });
    // overflow check: any page whose content spills past its box
    const spill = await p.$$eval('.pg', ps => ps.map((e, i) => e.scrollHeight > e.clientHeight + 2 ? i + 1 : 0).filter(Boolean));
    console.log(file, spill.length ? 'OVERFLOW on pages ' + spill : 'ok');
    await p.close();
  }
  await b.close();
})();
