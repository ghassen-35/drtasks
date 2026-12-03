// Original line-art illustrations (architecture, geometry, maps).
// Deliberately free of any human figures, so every visual is compliant by construction.
const G = '#B39455';

function logoMark(size = 44, title = '') {
  return `<svg class="mark" width="${size}" height="${size}" viewBox="0 0 64 64" ${title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"'}>
  <g fill="none" stroke="${G}" stroke-width="2.2" stroke-linejoin="round">
    <rect x="13" y="13" width="38" height="38" rx="1.5"/>
    <rect x="13" y="13" width="38" height="38" rx="1.5" transform="rotate(45 32 32)"/>
  </g>
  <path d="M24 44V31.5C24 25 28 21 32 18.5 36 21 40 25 40 31.5V44z" fill="currentColor"/>
  <path d="M29 44v-8.5a3 3 0 0 1 6 0V44" fill="none" stroke="${G}" stroke-width="1.8"/>
</svg>`;
}

function star8(cx, cy, r, extra = '') {
  const s = r * 0.7071;
  return `<g ${extra}><rect x="${cx - s}" y="${cy - s}" width="${2 * s}" height="${2 * s}"/><rect x="${cx - s}" y="${cy - s}" width="${2 * s}" height="${2 * s}" transform="rotate(45 ${cx} ${cy})"/></g>`;
}

function arch(x, w, base, top) { // pointed arch outline
  const m = x + w / 2, spring = top + w * 0.55;
  return `M${x} ${base}V${spring}Q${x} ${top + w * 0.15} ${m} ${top}Q${x + w} ${top + w * 0.15} ${x + w} ${spring}V${base}`;
}

function minaret(x, base, h, w = 16) {
  const t = base - h;
  return `<path d="M${x} ${base}V${t + 40}h${w}V${base}z"/><path d="M${x - 4} ${t + 60}h${w + 8}v6h${-(w + 8)}z"/><path d="M${x + 2} ${t + 40}V${t + 22}h${w - 4}V${t + 40}"/><path d="M${x + 1} ${t + 22}Q${x + w / 2} ${t - 4} ${x + w - 1} ${t + 22}z"/><path d="M${x + w / 2} ${t - 2}v-10"/>`;
}

function dome(cx, base, r) {
  return `<path d="M${cx - r * 1.1} ${base}V${base - r * 0.5}h${r * 2.2}V${base}z"/><path d="M${cx - r} ${base - r * 0.5}C${cx - r} ${base - r * 1.7} ${cx - r * 0.2} ${base - r * 1.9} ${cx} ${base - r * 2.2}C${cx + r * 0.2} ${base - r * 1.9} ${cx + r} ${base - r * 1.7} ${cx + r} ${base - r * 0.5}z"/><path d="M${cx} ${base - r * 2.2}v-${r * 0.35}"/>`;
}

// Large hero scene: arcade, domes and minarets at dusk.
function heroScene(theme = 'dark') {
  if (theme === true) theme = 'light';
  const C = {
    light: { s1: '#fbf7ef', s2: '#F1E8D7', s3: '#e8dcc3', glow: .28, lat: .14, bld: '#f6efe2', bldO: .55, ground: '#ece0c8', arch: .16, line: G, dot: G },
    dark: { s1: '#0e1d2d', s2: '#14283D', s3: '#2a3a4a', glow: .42, lat: .09, bld: '#1d3248', bldO: .35, ground: '#0f1f30', arch: .22, line: G, dot: G },
    gold: { s1: '#d9c398', s2: '#c4a66b', s3: '#a8894d', glow: .0, lat: .2, bld: '#c9ad74', bldO: .7, ground: '#9c7f45', arch: .18, line: '#FFFFFF', dot: '#14283D' },
  }[theme];
  let arches = '';
  for (let i = -1; i < 11; i++) arches += `<path d="${arch(i * 120 + 10, 100, 720, 520)}"/>`;
  let lattice = '';
  for (let y = 40; y < 420; y += 90) for (let x = 30 + ((y / 90) % 2) * 45; x < 1200; x += 90) lattice += star8(x, y, 22);
  return `<svg class="hero-scene" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.s1}"/><stop offset=".65" stop-color="${C.s2}"/><stop offset="1" stop-color="${C.s3}"/></linearGradient>
    <radialGradient id="hs-glow" cx=".5" cy=".62" r=".55"><stop offset="0" stop-color="${G}" stop-opacity="${C.glow}"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></radialGradient>
    <linearGradient id="hs-arch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.line}" stop-opacity="${C.arch}"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1200" height="720" fill="url(#hs-sky)"/>
  <g fill="none" stroke="${C.line}" stroke-opacity="${C.lat}" stroke-width="1">${lattice}</g>
  <rect width="1200" height="720" fill="url(#hs-glow)"/>
  <g fill="${C.bld}" stroke="${C.line}" stroke-opacity="${C.bldO}" stroke-width="1.2">
    ${minaret(250, 600, 330)}${minaret(934, 600, 330)}
    ${dome(420, 600, 58)}${dome(780, 600, 58)}${dome(600, 600, 118)}
    <path d="M300 600h600v20H300z"/>
  </g>
  <g fill="none" stroke="${C.line}" stroke-opacity=".6" stroke-width="1.6">${minaret(250, 600, 330)}${minaret(934, 600, 330)}</g>
  <circle cx="600" cy="327" r="5" fill="${C.dot}"/>
  <g fill="${C.ground}" stroke="${C.line}" stroke-width="1.4" stroke-opacity=".75">
    <path d="M0 720V500h1200v220z" fill="${C.ground}"/>
  </g>
  <g fill="url(#hs-arch)" stroke="${C.line}" stroke-width="1.6" stroke-opacity=".85">${arches}</g>
  <path d="M0 500h1200" stroke="${C.line}" stroke-opacity=".5"/>
</svg>`;
}

// Smaller illustrations for inner page headers.
function art(kind) {
  const open = `<svg class="art art-${kind}" viewBox="0 0 400 320" aria-hidden="true"><g fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">`;
  const close = '</g></svg>';
  const ring = `<circle cx="200" cy="160" r="150" stroke-opacity=".18"/>${star8(200, 160, 128, 'stroke-opacity=".28"')}`;
  switch (kind) {
    case 'arches': {
      let a = ''; for (let i = 0; i < 4; i++) a += `<path d="${arch(40 + i * 82, 70, 300, 120 + Math.abs(1.5 - i) * 18)}" fill="${G}" fill-opacity="${0.05 + i * 0.03}"/>`;
      return open + ring + a + `<path d="M20 300h360"/>` + close;
    }
    case 'dome':
      return open + ring + `<g fill="${G}" fill-opacity=".08">${dome(200, 270, 70)}</g>${minaret(80, 270, 210, 14)}${minaret(306, 270, 210, 14)}<path d="M40 270h320"/>` + close;
    case 'globe': {
      let lat = ''; for (let i = -2; i <= 2; i++) lat += `<ellipse cx="200" cy="${160 + i * 40}" rx="${Math.sqrt(120 * 120 - (i * 40) ** 2)}" ry="10" stroke-opacity=".5"/>`;
      return open + `<circle cx="200" cy="160" r="120"/>` + lat + `<ellipse cx="200" cy="160" rx="50" ry="120" stroke-opacity=".5"/><ellipse cx="200" cy="160" rx="95" ry="120" stroke-opacity=".35"/>
        <path d="M70 100Q200 30 330 120" stroke-dasharray="3 6"/><circle cx="70" cy="100" r="6" fill="${G}"/><circle cx="330" cy="120" r="6" fill="${G}"/><circle cx="250" cy="210" r="6" fill="${G}"/><path d="M330 120Q300 190 250 210" stroke-dasharray="3 6"/>` + close;
    }
    case 'network': {
      const pts = [[200, 160], [80, 70], [320, 70], [80, 250], [320, 250]];
      let s = ring;
      pts.slice(1).forEach(([x, y]) => { s += `<path d="M200 160L${x} ${y}" stroke-dasharray="4 6"/>${star8(x, y, 26)}`; });
      return open + s + `<circle cx="200" cy="160" r="42" fill="${G}" fill-opacity=".12"/>${star8(200, 160, 36)}` + close;
    }
    case 'book':
      return open + ring + `<path d="M200 110c-40-22-90-22-120-10v150c30-12 80-12 120 10 40-22 90-22 120-10V100c-30-12-80-12-120 10z" fill="${G}" fill-opacity=".07"/><path d="M200 110v150"/><path d="M105 135h70M105 160h70M105 185h55M225 135h70M225 160h70M225 185h55" stroke-opacity=".6"/>` + close;
    case 'steps': {
      let s = ring; for (let i = 0; i < 5; i++) s += `<rect x="${60 + i * 58}" y="${250 - i * 34}" width="52" height="${34 + i * 34}" fill="${G}" fill-opacity="${0.04 + i * 0.04}"/>`;
      return open + s + `<path d="M70 240L330 90" stroke-dasharray="4 6"/>${star8(330, 80, 18, 'fill="#B39455" fill-opacity=".3"')}` + close;
    }
    case 'shield':
      return open + ring + `<path d="M200 60l100 36v70c0 58-42 98-100 112-58-14-100-54-100-112V96z" fill="${G}" fill-opacity=".08"/><path d="M160 165l28 28 54-56"/>` + close;
    case 'door':
      return open + ring + `<path d="${arch(120, 160, 290, 60)}" fill="${G}" fill-opacity=".07"/><path d="${arch(150, 100, 290, 110)}"/><path d="M200 140v150"/><circle cx="188" cy="215" r="3"/><circle cx="212" cy="215" r="3"/><path d="M90 290h220"/>` + close;
    default:
      return open + ring + star8(200, 160, 60, `fill="${G}" fill-opacity=".1"`) + close;
  }
}

// Repeating geometric tile, used as a subtle CSS background.
function patternSvg(color = G, opacity = 0.16) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><g fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="1">${star8(40, 40, 22)}${star8(0, 0, 22)}${star8(80, 0, 22)}${star8(0, 80, 22)}${star8(80, 80, 22)}<path d="M40 0v18M40 62v18M0 40h18M62 40h18"/></g></svg>`;
}

module.exports = { logoMark, heroScene, art, patternSvg, star8 };
