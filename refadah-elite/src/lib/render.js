const { icon } = require('./icons');
const { logoMark, heroScene, art } = require('./art');
const forms = require('../data/forms');
const cities = require('../data/cities');
const partners = require('../data/partners');
const cases = require('../data/case-studies');
const MAP = { k: 3, top: 78, w: 1080, h: 402 };

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fileOf = slug => (slug === 'index' ? 'index.html' : `${slug}.html`);

function makeCtx(lang, slug, content, config) {
  const ar = lang === 'ar';
  return {
    lang, slug, t: content, config, ar,
    base: ar ? '' : '../',
    link: s => fileOf(s),
    altLink: s => (ar ? 'en/' : '../') + fileOf(s),
    abs: (l, s) => config.siteUrl.replace(/\/$/, '') + '/' + (l === 'ar' ? '' : 'en/') + (s === 'index' ? '' : fileOf(s)),
  };
}

function href(ctx, h) {
  if (!h || /^(https?:|mailto:|tel:|#)/.test(h)) return h;
  const [s, hash] = h.split('#');
  return ctx.link(s) + (hash ? '#' + hash : '');
}

function actions(ctx, list, cls = '') {
  if (!list || !list.length) return '';
  return `<div class="actions ${cls}">${list.map(a => `<a class="btn btn-${a.style || 'primary'}" href="${esc(href(ctx, a.href))}">${esc(a.label)}${a.style === 'link' ? icon('arrow', 'dir') : ''}</a>`).join('')}</div>`;
}

const head = (s, center) => (s.eyebrow || s.title || s.intro) ? `<header class="sec-head${center ? ' center' : ''}">
  ${s.eyebrow ? `<p class="eyebrow">${esc(s.eyebrow)}</p>` : ''}${s.title ? `<h2>${s.title}</h2>` : ''}${s.intro ? `<p class="lead">${s.intro}</p>` : ''}</header>` : '';

const wrap = (s, inner, extra = '') => `<section class="sec tone-${s.tone || 'white'} ${extra}"${s.id ? ` id="${s.id}"` : ''}><div class="container">${inner}</div></section>`;

// ── Section renderers ──────────────────────────────────────────
const R = {
  hero(s, ctx) {
    return `<section class="hero">${heroScene()}<div class="container hero-inner">
      <p class="hero-brand"><span>${esc(ctx.t.brand.name)}</span><span class="sep" aria-hidden="true"></span><span lang="en" dir="ltr">Refadah Elite</span></p>
      <h1>${s.title}</h1><p class="lead">${s.lead}</p>${actions(ctx, s.actions)}
      ${s.motto ? `<p class="hero-motto">${icon('star')} ${s.motto}</p>` : ''}</div>
      <a class="scroll-cue" href="#main-start" aria-label="${esc(ctx.t.ui.scroll)}">${icon('chevron')}</a></section><div id="main-start"></div>`;
  },
  pageHero(s, ctx) {
    return `<section class="page-hero"><div class="container ph-grid"><div>
      <nav class="crumbs" aria-label="${esc(ctx.t.ui.breadcrumb)}"><a href="${ctx.link('index')}">${esc(ctx.t.ui.home)}</a>${icon('chevron', 'crumb-sep')}<span aria-current="page">${esc(s.crumb || ctx.page.navTitle || ctx.page.title)}</span></nav>
      ${s.eyebrow ? `<p class="eyebrow">${esc(s.eyebrow)}</p>` : ''}<h1>${s.title}</h1>
      ${s.subtitle ? `<p class="ph-sub" ${ctx.ar ? 'lang="en" dir="ltr"' : ''}>${esc(s.subtitle)}</p>` : ''}
      ${s.motto ? `<p class="ph-motto">${s.motto}</p>` : ''}${s.lead ? `<p class="lead">${s.lead}</p>` : ''}${actions(ctx, s.actions)}
    </div><div class="ph-art">${art(s.art || 'star')}</div></div></section>`;
  },
  split(s, ctx) {
    const body = `<div class="split-text">${s.eyebrow ? `<p class="eyebrow">${esc(s.eyebrow)}</p>` : ''}${s.title ? `<h2>${s.title}</h2>` : ''}
      ${(s.paras || []).map(p => `<p>${p}</p>`).join('')}
      ${s.bullets ? `<ul class="checks">${s.bullets.map(b => `<li>${icon('check')}<span>${b}</span></li>`).join('')}</ul>` : ''}${actions(ctx, s.actions)}</div>`;
    const side = s.quote ? `<blockquote class="split-quote">${icon('star')}<p>${s.quote}</p></blockquote>` : `<div class="split-art">${art(s.art || 'arches')}</div>`;
    return wrap(s, `<div class="split${s.reverse ? ' reverse' : ''}">${body}${side}</div>`);
  },
  cards(s, ctx) {
    const items = s.items.map((it, i) => {
      const tag = it.href ? 'a' : 'article';
      const attr = it.href ? ` href="${esc(href(ctx, it.href))}"` : '';
      const top = s.style === 'tile'
        ? `<div class="tile tile-${i % 4}">${icon(it.icon || 'star')}</div>`
        : s.style === 'numbered' ? `<span class="num">${String(i + 1).padStart(2, '0')}</span>` : `<span class="card-ico">${icon(it.icon || 'star')}</span>`;
      return `<${tag} class="card card-${s.style || 'plain'} reveal"${attr}>${top}<div class="card-body"><h3>${it.title}</h3>${it.text ? `<p>${it.text}</p>` : ''}
        ${it.list ? `<ul class="mini">${it.list.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : ''}
        ${it.href ? `<span class="more">${esc(it.more || ctx.t.ui.more)}${icon('arrow', 'dir')}</span>` : ''}</div></${tag}>`;
    }).join('');
    return wrap(s, `${head(s, s.center !== false)}<div class="grid cols-${s.cols || 3}">${items}</div>${actions(ctx, s.actions, 'center')}`);
  },
  feature(s, ctx) {
    const items = s.items.map((it, i) => `<li class="ft reveal"><div class="tile tile-${i % 4}">${icon(it.icon)}</div><span>${it.title}</span></li>`).join('');
    return `<section class="sec feature"${s.id ? ` id="${s.id}"` : ''}><div class="container feature-grid">
      <div class="feature-copy">${s.eyebrow ? `<p class="eyebrow">${esc(s.eyebrow)}</p>` : ''}<h2 class="display">${s.title}</h2><p class="lead">${s.lead}</p>${actions(ctx, s.actions)}</div>
      <ul class="feature-tiles">${items}</ul></div></section>`;
  },
  steps(s, ctx) {
    const uid = s.id || 'steps';
    if (s.interactive) {
      const tabs = s.items.map((it, i) => `<button role="tab" id="${uid}-t${i}" aria-controls="${uid}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="n">${i + 1}</span><span>${it.title}</span></button>`).join('');
      const panels = s.items.map((it, i) => `<div role="tabpanel" id="${uid}-p${i}" aria-labelledby="${uid}-t${i}" ${i ? 'hidden' : ''}><span class="big-n">${String(i + 1).padStart(2, '0')}</span><h3>${it.title}</h3><p>${it.text}</p>${it.points ? `<ul class="checks">${it.points.map(p => `<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul>` : ''}</div>`).join('');
      return wrap(s, `${head(s, true)}<div class="method" data-tabs><div class="method-rail" role="tablist" aria-label="${esc(s.title.replace(/<[^>]+>/g, ''))}">${tabs}</div><div class="method-panel">${panels}</div></div>`);
    }
    return wrap(s, `${head(s, true)}<ol class="timeline">${s.items.map((it, i) => `<li class="reveal"><span class="n">${i + 1}</span><div><h3>${it.title}</h3>${it.text ? `<p>${it.text}</p>` : ''}</div></li>`).join('')}</ol>`);
  },
  hybrid(s, ctx) {
    return wrap(s, `${head(s, true)}<div class="hybrid">${s.phases.map(p => `<div class="phase phase-${p.mode}" style="--span:${p.span}"><span class="ph-badge">${icon(p.mode === 'onsite' ? 'pin' : 'hybrid')} ${esc(p.label)}</span><h3>${p.title}</h3><p>${p.text}</p></div>`).join('')}</div>
      <p class="note">${icon('alert')}<span>${s.note}</span></p>`);
  },
  checks(s, ctx) {
    return wrap(s, `${head(s, s.center !== false)}<ul class="check-grid cols-${s.cols || 2}">${s.items.map(it => `<li class="reveal">${icon(it.icon || 'check')}<span>${typeof it === 'string' ? it : it.text}</span></li>`).join('')}</ul>${actions(ctx, s.actions, 'center')}`);
  },
  audience(s, ctx) {
    return wrap(s, `${head(s, true)}<ul class="chips">${s.items.map(i => `<li>${i}</li>`).join('')}</ul>`);
  },
  map(s, ctx) {
    const L = ctx.lang, st = ctx.t.status;
    const markers = cities.map(c => {
      const x = ((c.lon + 180) * MAP.k / MAP.w * 100).toFixed(2), y = ((MAP.top - c.lat) * MAP.k / MAP.h * 100).toFixed(2);
      return `<button class="marker st-${c.status}${c.region ? ' region' : ''}" style="left:${x}%;top:${y}%" data-city="${c.id}" aria-label="${esc(c[L].name)} — ${esc(st[c.status])}"><span class="dot"></span><span class="lbl">${esc(c[L].name)}</span></button>`;
    }).join('');
    const legend = Object.keys(st).map(k => `<li><span class="dot st-${k}"></span>${esc(st[k])}</li>`).join('');
    const data = {}; cities.forEach(c => { data[c.id] = { ...c[L], status: c.status, statusLabel: st[c.status] }; });
    const filter = s.compact ? '' : `<div class="filters" role="group" aria-label="${esc(ctx.t.ui.filter)}"><button class="chip-btn" aria-pressed="true" data-filter="all">${esc(ctx.t.ui.all)}</button>${Object.keys(st).map(k => `<button class="chip-btn" aria-pressed="false" data-filter="${k}">${esc(st[k])}</button>`).join('')}</div>`;
    const cards = s.compact ? '' : `<div class="city-grid">${cities.map(c => `<button class="city-card st-${c.status}" data-city="${c.id}" data-status="${c.status}"><span class="cc-status"><span class="dot st-${c.status}"></span>${esc(st[c.status])}</span><strong>${esc(c[L].name)}</strong><span class="cc-country">${esc(c[L].country)}</span><span class="cc-lang">${icon('language')}${esc(c[L].language)}</span></button>`).join('')}</div>`;
    const fl = ctx.t.cityFields;
    const panel = `<div class="city-panel" id="city-panel" hidden aria-live="polite"><button class="cp-close" aria-label="${esc(ctx.t.ui.close)}">${icon('close')}</button><div class="cp-body"></div>
      <a class="btn btn-primary cp-cta" href="${ctx.link('contact')}#immersion">${esc(ctx.t.ui.requestCity)}</a></div>`;
    return wrap(s, `${head(s, true)}${filter}<div class="map-wrap"><div class="map" data-map><img src="${ctx.base}assets/img/world-dots.svg" alt="" width="1080" height="402" loading="lazy">${markers}</div>
      ${panel}</div><ul class="legend">${legend}</ul><p class="note small">${icon('alert')}<span>${s.disclaimer || ctx.t.ui.mapNote}</span></p>${cards}${actions(ctx, s.actions, 'center')}
      <script type="application/json" id="city-data">${JSON.stringify({ fields: fl, cities: data, contact: ctx.link('contact') }).replace(/</g, '\\u003c')}</script>`, 'sec-map');
  },
  network(s, ctx) {
    const node = (n, i) => `<div class="nn nn-${i} reveal"><span class="nn-ico">${icon(n.icon)}</span><h3>${n.title}</h3><ul>${n.roles.map(r => `<li>${r}</li>`).join('')}</ul></div>`;
    const c = s.center;
    return wrap(s, `${head(s, true)}<div class="netmap">
      <svg class="net-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 50L16 18M50 50L84 18M50 50L16 82M50 50L84 82"/></svg>
      ${s.nodes.map(node).join('')}
      <div class="nn-center reveal">${logoMark(56)}<h3>${c.title}</h3><p class="nn-sub">${c.sub}</p><ul>${c.roles.map(r => `<li>${r}</li>`).join('')}</ul></div>
    </div>${s.note ? `<p class="note center">${icon('alert')}<span>${s.note}</span></p>` : ''}`, 'sec-net');
  },
  notice(s) {
    return wrap(s, `<div class="notice">${icon(s.icon || 'shield')}<div><h3>${s.title}</h3>${(s.paras || [s.text]).map(p => `<p>${p}</p>`).join('')}</div></div>`);
  },
  cta(s, ctx) {
    return `<section class="sec cta-band"${s.id ? ` id="${s.id}"` : ''}><div class="container"><div class="cta-inner">
      ${s.eyebrow ? `<p class="eyebrow">${esc(s.eyebrow)}</p>` : ''}<h2>${s.title}</h2>${s.text ? `<p class="lead">${s.text}</p>` : ''}${actions(ctx, s.actions, 'center wrap4')}</div></div></section>`;
  },
  partnersLogos(s, ctx) {
    const list = partners.filter(p => p.consentDocumented);
    const inner = list.length
      ? `<ul class="logos">${list.map(p => `<li><img src="${ctx.base}${esc(p.logo)}" alt="${esc(p[ctx.lang] || p.en)}" loading="lazy"></li>`).join('')}</ul>`
      : `<div class="empty">${icon('handshake')}<p>${s.empty}</p></div>`;
    return wrap(s, `${head(s, true)}${inner}`);
  },
  cases(s, ctx) {
    const list = cases.filter(c => c.published && c[ctx.lang]);
    const inner = list.length
      ? `<div class="grid cols-3">${list.map(c => `<article class="card card-plain"><div class="card-body"><span class="tag">${esc(c[ctx.lang].city || '')}</span><h3>${esc(c[ctx.lang].title)}</h3><p>${esc(c[ctx.lang].summary)}</p></div></article>`).join('')}</div>`
      : `<div class="empty">${icon('scroll')}<p>${s.empty}</p></div>`;
    return wrap(s, `${head(s, true)}${inner}`);
  },
  forms(s, ctx) {
    const L = ctx.lang, ui = ctx.t.ui;
    const keys = s.only || Object.keys(forms);
    const tabs = keys.length > 1 ? `<div class="ftabs" role="tablist" aria-label="${esc(ui.formType)}">${keys.map((k, i) => `<button role="tab" id="ft-${k}" aria-controls="fp-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-key="${k}">${esc(forms[k][L].tab)}</button>`).join('')}</div>` : '';
    const field = (f, k) => {
      const id = `${k}-${f.name}`, req = f.required ? ' required' : '', star = f.required ? ' <span class="req" aria-hidden="true">*</span>' : '';
      const lab = `<label for="${id}">${esc(f[L])}${star}</label>`;
      let input;
      if (f.type === 'textarea') input = `<textarea id="${id}" name="${f.name}" rows="5" maxlength="${f.max || 3000}"${req}></textarea>`;
      else if (f.type === 'select') input = `<select id="${id}" name="${f.name}"${req}><option value="">${esc(ui.choose)}</option>${f.options.map(o => `<option value="${o.value}">${esc(o[L])}</option>`).join('')}</select>`;
      else if (f.type === 'checkboxes') return `<fieldset class="fld wide"><legend>${esc(f[L])}</legend><div class="cbs">${f.options.map(o => `<label class="cb"><input type="checkbox" name="${f.name}" value="${o.value}"><span>${esc(o[L])}</span></label>`).join('')}</div></fieldset>`;
      else input = `<input id="${id}" name="${f.name}" type="${f.type}"${f.max ? ` maxlength="${f.max}"` : ''}${f.min ? ` min="${f.min}"` : ''}${f.maxNum ? ` max="${f.maxNum}"` : ''}${f.type === 'email' ? ' autocomplete="email" dir="ltr"' : ''}${f.type === 'tel' ? ' autocomplete="tel" dir="ltr"' : ''}${req}>`;
      return `<div class="fld${f.wide ? ' wide' : ''}">${lab}${input}</div>`;
    };
    const panels = keys.map((k, i) => `<div role="${keys.length > 1 ? 'tabpanel' : 'region'}" id="fp-${k}" ${keys.length > 1 ? `aria-labelledby="ft-${k}"` : ''} ${i ? 'hidden' : ''}>
      <form class="rform" data-form="${k}" novalidate><h3>${esc(forms[k][L].title)}</h3><p class="muted">${esc(forms[k][L].intro)}</p>
      <div class="fgrid">${forms[k].fields.map(f => field(f, k)).join('')}
      <div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div></div>
      <p class="consent">${ui.consent}</p>
      <button class="btn btn-primary" type="submit">${esc(ui.send)}</button><p class="fstatus" role="status" aria-live="polite"></p></form></div>`).join('');
    s = { id: 'request', ...s };
    return wrap(s, `${head(s, true)}<div class="forms-box" data-endpoint="${esc(ctx.config.formEndpoint)}" data-lang="${L}">${tabs}${panels}</div>`, 'sec-forms');
  },
  contactInfo(s, ctx) {
    const c = ctx.config.contact, ui = ctx.t.ui, rows = [];
    if (c.email) rows.push(`<li>${icon('mail')}<a href="mailto:${esc(c.email)}" dir="ltr">${esc(c.email)}</a></li>`);
    if (c.phone) rows.push(`<li>${icon('phone')}<a href="tel:${esc(c.phone.replace(/\s/g, ''))}" dir="ltr">${esc(c.phone)}</a></li>`);
    if (c.whatsapp) rows.push(`<li>${icon('whatsapp')}<a href="https://wa.me/${esc(c.whatsapp)}" dir="ltr">WhatsApp</a></li>`);
    const addr = ctx.ar ? c.addressAr : c.addressEn; if (addr) rows.push(`<li>${icon('pin')}<span>${esc(addr)}</span></li>`);
    return wrap(s, `${head(s, true)}<div class="contact-cards">${s.items.map(it => `<a class="card card-plain" href="#${it.key}" data-open-form="${it.key}"><span class="card-ico">${icon(it.icon)}</span><div class="card-body"><h3>${it.title}</h3><p>${it.text}</p></div></a>`).join('')}</div>
      ${rows.length ? `<ul class="contact-list">${rows.join('')}</ul>` : `<p class="note center small">${icon('mail')}<span>${ui.formsOnly}</span></p>`}`);
  },
  quote(s) {
    return `<section class="sec quote-band"><div class="container"><blockquote>${icon('star')}<p>${s.text}</p>${s.cite ? `<cite>${s.cite}</cite>` : ''}</blockquote></div></section>`;
  },
};

// ── Layout ─────────────────────────────────────────────────────
function header(ctx) {
  const t = ctx.t, cur = ctx.slug;
  const isCur = s => (s === cur ? ' aria-current="page"' : '');
  const items = t.nav.map((n, i) => {
    if (!n.children) return `<li><a class="nl" href="${ctx.link(n.slug)}"${isCur(n.slug)}>${esc(n.label)}</a></li>`;
    const active = n.children.some(c => c.slug === cur) ? ' active' : '';
    return `<li class="has-sub${active}"><button class="nl" aria-expanded="false" aria-controls="sub-${i}">${esc(n.label)}${icon('chevron', 'chev')}</button>
      <div class="sub" id="sub-${i}"><ul>${n.children.map(c => `<li><a href="${ctx.link(c.slug)}"${isCur(c.slug)}>${icon(c.icon || 'star')}<span><strong>${esc(c.label)}</strong>${c.desc ? `<small>${esc(c.desc)}</small>` : ''}</span></a></li>`).join('')}</ul></div></li>`;
  }).join('');
  return `<a class="skip" href="#main">${esc(t.ui.skip)}</a>
<header class="site-header${ctx.slug === 'index' ? ' on-hero' : ''}" id="top"><div class="container hdr">
  <a class="brand" href="${ctx.link('index')}" aria-label="${esc(t.brand.name)} — ${esc(t.ui.home)}">${logoMark(42)}<span class="wm"><strong>${esc(t.brand.name)}</strong><small lang="en" dir="ltr">Refadah Elite</small></span></a>
  <nav class="main-nav" id="main-nav" aria-label="${esc(t.ui.mainNav)}"><ul>${items}</ul>
    <div class="nav-extra"><a class="lang" href="${ctx.altLink(cur)}" hreflang="${ctx.ar ? 'en' : 'ar'}" lang="${ctx.ar ? 'en' : 'ar'}">${esc(t.ui.otherLang)}</a><a class="btn btn-primary btn-sm" href="${ctx.link('contact')}">${esc(t.ui.contact)}</a></div></nav>
  <button class="burger" aria-expanded="false" aria-controls="main-nav" aria-label="${esc(t.ui.menu)}">${icon('menu', 'i-open')}${icon('close', 'i-close')}</button>
</div></header>`;
}

function footer(ctx) {
  const t = ctx.t, c = ctx.config;
  const social = Object.entries(c.social).filter(([, u]) => u).map(([k, u]) => `<a href="${esc(u)}" rel="noopener" target="_blank" aria-label="${k}">${icon(k)}</a>`).join('');
  const contacts = [c.contact.email && `<a href="mailto:${esc(c.contact.email)}" dir="ltr">${esc(c.contact.email)}</a>`, c.contact.phone && `<a href="tel:${esc(c.contact.phone.replace(/\s/g, ''))}" dir="ltr">${esc(c.contact.phone)}</a>`].filter(Boolean).join('');
  return `<footer class="site-footer"><div class="container">
  <div class="f-top"><div class="f-brand">${logoMark(54)}<div><strong>${esc(t.brand.name)}</strong><span lang="en" dir="ltr">Refadah Elite</span></div><p>${t.footer.about}</p><p class="f-motto">${t.brand.motto}</p></div>
  ${t.footer.cols.map(col => `<div class="f-col"><h2>${esc(col.title)}</h2><ul>${col.links.map(l => `<li><a href="${ctx.link(l.slug)}">${esc(l.label)}</a></li>`).join('')}</ul></div>`).join('')}
  <div class="f-col"><h2>${esc(t.footer.contactTitle)}</h2><p class="f-small">${t.footer.contactText}</p>${contacts ? `<div class="f-contacts">${contacts}</div>` : ''}<a class="btn btn-light btn-sm" href="${ctx.link('contact')}">${esc(t.ui.contact)}</a>${social ? `<div class="social">${social}</div>` : ''}</div></div>
  <div class="f-bottom"><p>© <span data-year>${new Date().getFullYear()}</span> ${esc(t.brand.name)} — Refadah Elite. ${esc(t.footer.rights)}${c.contact.crNumber ? ` · ${esc(t.footer.cr)} ${esc(c.contact.crNumber)}` : ''}</p>
  <p><a href="${ctx.link('quality')}#safeguarding">${esc(t.footer.safeguarding)}</a> · <a href="${ctx.altLink(ctx.slug)}" lang="${ctx.ar ? 'en' : 'ar'}">${esc(t.ui.otherLang)}</a> · <a href="#top">${esc(t.ui.toTop)}</a></p></div>
</div></footer>`;
}

function page(slug, ctx) {
  const t = ctx.t, p = t.pages[slug]; ctx.page = p;
  const title = slug === 'index' ? `${t.brand.name} | ${t.brand.seoTitle}` : `${p.title} | ${t.brand.name} — Refadah Elite`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'Refadah Elite', alternateName: 'رفادة النخبة',
    url: ctx.config.siteUrl, logo: ctx.config.siteUrl.replace(/\/$/, '') + '/assets/img/logo.svg', description: t.brand.description,
    ...(ctx.config.contact.email ? { email: ctx.config.contact.email } : {}),
    sameAs: Object.values(ctx.config.social).filter(Boolean),
  };
  const ld = [org, { '@context': 'https://schema.org', '@type': 'WebPage', name: p.title, description: p.description, inLanguage: ctx.lang, url: ctx.abs(ctx.lang, slug) }];
  if (slug !== 'index') ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: t.ui.home, item: ctx.abs(ctx.lang, 'index') },
    { '@type': 'ListItem', position: 2, name: p.navTitle || p.title, item: ctx.abs(ctx.lang, slug) }] });
  const body = p.sections.map(s => { if (!R[s.type]) throw new Error('Unknown section ' + s.type); return R[s.type](s, ctx); }).join('\n');
  return `<!doctype html>
<html lang="${ctx.lang}" dir="${ctx.ar ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">${slug === '404' ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${ctx.abs(ctx.lang, slug)}">
<link rel="alternate" hreflang="ar" href="${ctx.abs('ar', slug)}"><link rel="alternate" hreflang="en" href="${ctx.abs('en', slug)}"><link rel="alternate" hreflang="x-default" href="${ctx.abs('ar', slug)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Refadah Elite"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${ctx.abs(ctx.lang, slug)}"><meta property="og:image" content="${ctx.config.siteUrl.replace(/\/$/, '')}/assets/img/og-image.png"><meta property="og:locale" content="${ctx.ar ? 'ar_SA' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#14283D">
<link rel="icon" href="${ctx.base}assets/img/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${ctx.base}assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${ctx.ar ? 'family=Alexandria:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&' : ''}family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap">
<link rel="stylesheet" href="${ctx.base}assets/css/site.css?v=${ctx.version}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="page-${slug} lang-${ctx.lang}">
${header(ctx)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(ctx)}
<script src="${ctx.base}assets/js/site.js?v=${ctx.version}" defer></script>
</body>
</html>
`;
}

module.exports = { page, makeCtx, fileOf };
