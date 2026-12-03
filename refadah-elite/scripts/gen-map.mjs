// Generates the dotted world map used on the cities page and home page.
// Run once (output is committed): needs `npm i -D world-atlas topojson-client d3-geo`.
// Usage: node scripts/gen-map.mjs > assets/img/world-dots.svg   (projection: x=(lon+180)*3, y=(78-lat)*3)
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { feature } = require('topojson-client');
const { geoContains } = require('d3-geo');
const land = feature(require('world-atlas/land-110m.json'), require('world-atlas/land-110m.json').objects.land);

const STEP = 2;            // degrees between dots
const TOP = 78, BOTTOM = -56;
const K = 3;               // px per degree
let d = '';
let count = 0;
for (let lat = TOP; lat >= BOTTOM; lat -= STEP) {
  for (let lon = -180 + STEP / 2; lon < 180; lon += STEP) {
    if (geoContains(land, [lon, lat])) {
      const x = +((lon + 180) * K).toFixed(1), y = +((TOP - lat) * K).toFixed(1);
      d += `M${x} ${y}h0`; // drawn with stroke-linecap:round
      count++;
    }
  }
}
const W = 360 * K, H = (TOP - BOTTOM) * K;
// A standalone SVG (cached by the browser) plus metadata for placing city markers.
process.stdout.write(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" data-top="${TOP}" data-k="${K}" data-dots="${count}"><path d="${d}" fill="none" stroke="#B39455" stroke-opacity=".55" stroke-width="2.3" stroke-linecap="round"/></svg>\n`);
