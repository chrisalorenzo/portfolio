import { readFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';

// Social cards, 1200x630, drawn as SVG and rasterised at build time with
// resvg. Dark Charcoal and Violet, Rethink Sans from fonts/ (SIL OFL).
const C = { bg: '#121217', line: '#29282f', panel: '#1d1c23', fg: '#f1f1f6', fg2: '#cdccd7', muted: '#aaa9b7', accent: '#c0abfe' };
const FONTS = ['RethinkSans-400.ttf', 'RethinkSans-800.ttf'].map((f) => new URL(`../fonts/${f}`, import.meta.url).pathname);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Greedy word wrap by character budget; the font is close to even width. */
export function wrap(text, max, lines) {
  const out = [];
  let cur = '';
  for (const word of String(text).split(/\s+/).filter(Boolean)) {
    if (cur && (cur + ' ' + word).length > max) {
      out.push(cur);
      cur = word;
    } else cur = cur ? `${cur} ${word}` : word;
  }
  if (cur) out.push(cur);
  if (out.length > lines) {
    out.length = lines;
    out[lines - 1] = out[lines - 1].replace(/\s*\S*$/, '') + '…';
  }
  return out;
}

export function cardSvg({ kicker, title, sub }) {
  const size = title.length > 34 ? 66 : 80;
  const tl = wrap(title, size === 66 ? 26 : 22, 3);
  const sl = wrap(sub ?? '', 52, 2);
  const grid = Array.from({ length: 38 }, (_, i) => `<path d="M${i * 32} 0V630" stroke="${C.line}"/>`).join('')
    + Array.from({ length: 20 }, (_, i) => `<path d="M0 ${i * 32}H1200" stroke="${C.line}"/>`).join('');
  const titleY = 250;
  const subY = titleY + tl.length * size * 1.02 + 30;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${C.bg}"/>
<g opacity="0.55">${grid}</g>
<rect x="64" y="64" width="56" height="56" rx="12" fill="${C.fg}"/>
<text x="92" y="100" font-family="Rethink Sans" font-weight="800" font-size="22" fill="${C.bg}" text-anchor="middle">CL</text>
<text x="140" y="101" font-family="Rethink Sans" font-weight="800" font-size="28" fill="${C.fg}">Christopher Lorenzo</text>
<rect x="64" y="170" width="28" height="3" fill="${C.accent}"/>
<text x="106" y="178" font-family="Rethink Sans" font-weight="400" font-size="24" letter-spacing="3" fill="${C.muted}">${esc(kicker.toUpperCase())}</text>
${tl.map((l, i) => `<text x="64" y="${titleY + i * size * 1.02}" font-family="Rethink Sans" font-weight="800" font-size="${size}" letter-spacing="-2" fill="${C.fg}">${esc(l)}</text>`).join('\n')}
${sl.map((l, i) => `<text x="64" y="${subY + i * 40}" font-family="Rethink Sans" font-weight="400" font-size="30" fill="${C.fg2}">${esc(l)}</text>`).join('\n')}
<text x="1136" y="578" font-family="Rethink Sans" font-weight="400" font-size="24" fill="${C.accent}" text-anchor="end">chrisalorenzo.com</text>
</svg>`;
}

export function renderCard(card) {
  const r = new Resvg(cardSvg(card), {
    fitTo: { mode: 'width', value: 1200 },
    font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: 'Rethink Sans' },
  });
  return r.render().asPng();
}

// Read once so a missing font fails the build instead of drawing blanks.
for (const f of FONTS) readFileSync(f);
