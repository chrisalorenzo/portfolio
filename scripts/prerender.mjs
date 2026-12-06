import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { renderCard } from './og.mjs';

// Writes every route as static HTML into dist/, using the client build's
// index.html as the shell (it carries the hashed CSS link), and one social
// card per page into dist/og/.
const SITE = 'https://chrisalorenzo.com';
const { routes, render } = await import(new URL('../.ssr/entry-server.js', import.meta.url));

const shell = readFileSync('dist/index.html', 'utf8');
if (!shell.includes('<!--head-->') || !shell.includes('<!--body-->')) throw new Error('dist/index.html is not the page shell');

const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const ogName = (path) => (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

mkdirSync('dist/og', { recursive: true });
for (const route of routes) {
  const card = route.og ? ogName(route.path) : 'home';
  if (route.og) writeFileSync(`dist/og/${card}.png`, renderCard(route.og));
  const url = SITE + route.path;
  const image = `${SITE}/og/${card}.png`;
  const head = [
    `<title>${attr(route.title)}</title>`,
    `<meta name="description" content="${attr(route.description)}" />`,
    route.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${attr(route.title)}" />`,
    `<meta property="og:description" content="${attr(route.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${attr(route.og?.title ?? 'Christopher Lorenzo')}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${attr(route.title)}" />`,
    `<meta name="twitter:description" content="${attr(route.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ');
  const html = shell.replace('<!--head-->', head).replace('<!--body-->', render(route));
  const file = join('dist', route.file ?? join(route.path, 'index.html'));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
console.log(`prerender: ${routes.length} page(s), ${routes.filter((r) => r.og).length} card(s)`);
