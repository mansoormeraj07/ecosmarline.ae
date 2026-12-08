#!/usr/bin/env node
// Static site build: pages -> dist/, with hashed assets, responsive images, sitemap and SEO checks.
import fs from 'node:fs/promises';
import fss from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SRC = path.join(ROOT, 'src');
const CACHE = path.join(ROOT, '.cache', 'img');

const { site } = await import(pathToFileURL(path.join(SRC, 'site.config.mjs')));
const layout = await import(pathToFileURL(path.join(SRC, 'lib', 'layout.mjs')));
const { urlFor } = await import(pathToFileURL(path.join(SRC, 'lib', 'html.mjs')));

const hash = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
const write = async (rel, data) => {
  const out = path.join(DIST, rel);
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, data);
};
const copyDir = async (from, to) => {
  if (!fss.existsSync(from)) return;
  await fs.cp(from, to, { recursive: true });
};

console.time('build');
await fs.rm(DIST, { recursive: true, force: true });
await fs.mkdir(DIST, { recursive: true });

// ---------- fonts ----------
const fontMap = {
  'fraunces-400.woff2': '@fontsource/fraunces/files/fraunces-latin-400-normal.woff2',
  'fraunces-400i.woff2': '@fontsource/fraunces/files/fraunces-latin-400-italic.woff2',
  'inter-400.woff2': '@fontsource/inter/files/inter-latin-400-normal.woff2',
  'inter-600.woff2': '@fontsource/inter/files/inter-latin-600-normal.woff2',
};
for (const [name, mod] of Object.entries(fontMap)) {
  await write(`assets/fonts/${name}`, await fs.readFile(path.join(ROOT, 'node_modules', mod)));
}

// ---------- CSS / JS (minified + content hashed) ----------
const minCss = (s) =>
  s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').trim();
const css = minCss(await fs.readFile(path.join(SRC, 'assets/css/site.css'), 'utf8'));
const cssName = `assets/site.${hash(css)}.css`;
await write(cssName, css);
layout.assets.css = '/' + cssName;

let js = await fs.readFile(path.join(SRC, 'assets/js/site.js'), 'utf8');
js = js.replace(/https:\/\/wa\.me\/\d+/g, site.whatsapp);
js = js.replace(/^\s*\/\/.*$/gm, '').replace(/\n\s*\n/g, '\n');
const jsName = `assets/site.${hash(js)}.js`;
await write(jsName, js);
layout.assets.js = '/' + jsName;

// ---------- images ----------
// src/images/images.json: { "key": { "file": "originals/name.jpg", "name": "seo-file-name" } }
const manifestPath = path.join(SRC, 'images', 'images.json');
const WIDTHS = [480, 800, 1200, 1600, 2000];
if (fss.existsSync(manifestPath)) {
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  await fs.mkdir(CACHE, { recursive: true });
  for (const [key, def] of Object.entries(manifest)) {
    if (key.startsWith('_')) continue;
    const file = path.join(SRC, 'images', def.file);
    if (!fss.existsSync(file)) continue; // illustration fallback is used
    const input = await fs.readFile(file);
    const meta = await sharp(input).metadata();
    const widths = WIDTHS.filter((w) => w <= meta.width);
    if (!widths.length) widths.push(meta.width);
    const base = `/img/${def.name}`;
    for (const w of widths) {
      for (const fmt of ['avif', 'webp']) {
        const cacheFile = path.join(CACHE, `${hash(input)}-${w}.${fmt}`);
        let buf;
        if (fss.existsSync(cacheFile)) buf = await fs.readFile(cacheFile);
        else {
          const img = sharp(input).rotate().resize({ width: w, withoutEnlargement: true });
          buf = fmt === 'avif' ? await img.avif({ quality: 52, effort: 4 }).toBuffer() : await img.webp({ quality: 74 }).toBuffer();
          await fs.writeFile(cacheFile, buf);
        }
        await write(`img/${def.name}-${w}.${fmt}`, buf);
      }
    }
    const largest = widths[widths.length - 1];
    layout.assets.images[key] = { base, widths, width: largest, height: Math.round((meta.height / meta.width) * largest) };
  }
}

// ---------- brand images: favicons, logo, OG ----------
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#1C1F1E"/><path d="M14 22h36M14 32h36M14 42h36" stroke="#F4F1EA" stroke-width="3.2" stroke-linecap="round"/><path d="M14 52h18" stroke="#A0784A" stroke-width="3.2" stroke-linecap="round"/></svg>`;
await write('favicon.svg', faviconSvg);
await write('favicon-32.png', await sharp(Buffer.from(faviconSvg)).resize(32, 32).png().toBuffer());
await write('apple-touch-icon.png', await sharp(Buffer.from(faviconSvg)).resize(180, 180).flatten({ background: '#1C1F1E' }).png().toBuffer());
await write('assets/icon-192.png', await sharp(Buffer.from(faviconSvg)).resize(192, 192).png().toBuffer());
await write('assets/icon-512.png', await sharp(Buffer.from(faviconSvg)).resize(512, 512).png().toBuffer());
const fontFace = 'Georgia, serif';
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="#F4F1EA"/><text x="256" y="236" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="44" letter-spacing="12" fill="#1C1F1E">ECO SMART</text><rect x="206" y="262" width="100" height="4" fill="#A0784A"/><text x="256" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="44" letter-spacing="12" fill="#1C1F1E">LINE</text></svg>`;
await write('assets/logo-512.png', await sharp(Buffer.from(logoSvg)).png().toBuffer());
const { louvreArt } = await import(pathToFileURL(path.join(SRC, 'lib', 'art.mjs')));
const ogArt = louvreArt.replace('<svg class="art art-louvre"', '<svg x="640" y="90" width="520" height="364"').replace(/currentColor/g, '#1C1F1E').replace(/var\(--bronze\)/g, '#A0784A');
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#F4F1EA"/>${ogArt}<text x="80" y="120" font-family="Arial, sans-serif" font-weight="700" font-size="22" letter-spacing="7" fill="#1C1F1E">ECO SMART LINE</text><rect x="80" y="140" width="60" height="3" fill="#A0784A"/><text font-family="${fontFace}" font-size="58" fill="#1C1F1E"><tspan x="80" y="270">Pergolas &amp; glass rooms</tspan><tspan x="80" y="340">made for the UAE climate</tspan></text><text x="80" y="420" font-family="Arial, sans-serif" font-size="24" fill="#5F645F">Bioclimatic pergolas · Glass rooms · Sliding glass walls</text><text x="80" y="540" font-family="Arial, sans-serif" font-size="24" fill="#3E4A3D">ecosmartline.ae · Dubai, UAE</text></svg>`;
await write('assets/og-default.jpg', await sharp(Buffer.from(ogSvg)).jpeg({ quality: 86 }).toBuffer());

// ---------- pages ----------
const pageFiles = (await fs.readdir(path.join(SRC, 'pages'))).filter((f) => f.endsWith('.mjs')).sort();
const pages = [];
for (const f of pageFiles) {
  const mod = await import(pathToFileURL(path.join(SRC, 'pages', f)));
  const list = Array.isArray(mod.default) ? mod.default : [mod.default];
  pages.push(...list);
}
// Page modules call picture() while loading, so they are imported only after images are processed (above).

const problems = [];
const seen = { title: new Map(), description: new Map() };
for (const page of pages) {
  const html = layout.render(page);
  const out = page.outFile || (page.path ? `${page.path}/index.html` : 'index.html');
  await write(out, html);

  // SEO checks
  const where = urlFor(page.path);
  if (!page.title || page.title.length > 65) problems.push(`${where}: title length ${page.title?.length}`);
  if (!page.noindex && (!page.description || page.description.length < 70 || page.description.length > 165)) problems.push(`${where}: description length ${page.description?.length}`);
  for (const k of ['title', 'description']) {
    if (seen[k].has(page[k])) problems.push(`${where}: duplicate ${k} with ${seen[k].get(page[k])}`);
    seen[k].set(page[k], where);
  }
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) problems.push(`${where}: ${h1s.length} <h1>`);
  const imgsNoAlt = html.match(/<img(?![^>]*\balt=)[^>]*>/g) || [];
  if (imgsNoAlt.length) problems.push(`${where}: ${imgsNoAlt.length} <img> without alt`);
  if (/<\/(li|a|tr|option|div|section|p)>,\s*</.test(html)) problems.push(`${where}: stray comma between elements (array not joined)`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); if (!j['@context'] || !j['@type']) problems.push(`${where}: JSON-LD missing @context/@type`); } catch { problems.push(`${where}: invalid JSON-LD`); }
  }
  page._html = html;
}

// Internal link check
const exists = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return true;
  const p = path.join(DIST, clean);
  return fss.existsSync(p) && (fss.statSync(p).isFile() || fss.existsSync(path.join(p, 'index.html')));
};

// ---------- public files ----------
await copyDir(path.join(ROOT, 'public'), DIST);
await copyDir(path.join(ROOT, 'php', 'api'), path.join(DIST, 'api'));


// ---------- sitemap + robots ----------
const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !p.noindex && p.sitemap !== false);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${site.url}${urlFor(p.path)}</loc><lastmod>${p.lastmod || today}</lastmod><priority>${(p.priority ?? 0.5).toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`;
await write('sitemap.xml', sitemap);
await write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /thank-you/\n\nSitemap: ${site.url}/sitemap.xml\n`);

await write('site.webmanifest', JSON.stringify({
  name: site.name, short_name: 'Eco Smart Line', start_url: '/', display: 'standalone',
  background_color: '#F4F1EA', theme_color: '#F4F1EA',
  icons: [{ src: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' }],
}));

for (const page of pages) {
  for (const m of page._html.matchAll(/href="(\/[^"]*)"/g)) {
    if (!exists(m[1]) && !m[1].startsWith('/sitemap.xml')) problems.push(`${urlFor(page.path)}: broken internal link ${m[1]}`);
  }
}

// ---------- build info (used by the deploy script and health checks) ----------
let commit = process.env.GITHUB_SHA || '';
try { commit = commit || execSync('git rev-parse HEAD', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch {}
if (site.indexNowKey) await write(`${site.indexNowKey}.txt`, site.indexNowKey);
await write('build-info.json', JSON.stringify({ commit, built: new Date().toISOString(), pages: indexable.length, indexNowKey: site.indexNowKey || '' }, null, 2));

console.timeEnd('build');
console.log(`Built ${pages.length} pages (${indexable.length} in sitemap), ${Object.keys(layout.assets.images).length} photo sets.`);
if (problems.length) {
  console.error('\nSEO/build problems:\n - ' + problems.join('\n - '));
  if (process.env.STRICT !== '0') process.exit(1);
} else {
  console.log('SEO checks passed: titles, descriptions, single H1, alt text, internal links.');
}
