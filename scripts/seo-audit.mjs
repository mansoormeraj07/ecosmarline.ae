#!/usr/bin/env node
// Read-only SEO health check of the LIVE site. Never changes content.
// Checks: robots.txt + sitemap, every sitemap URL (status, canonical, title, description, noindex, H1),
// internal links on each page, response time. Writes reports/seo-audit-<date>.md and exits 1 on errors.
import fs from 'node:fs/promises';
import path from 'node:path';

const SITE = (process.env.SITE_URL || 'https://ecosmartline.ae').replace(/\/$/, '');
const UA = 'EcoSmartLine-SEO-Audit/1.0 (+site owner maintenance)';
const errors = [], warnings = [], rows = [];
const get = async (url) => {
  const t = Date.now();
  const r = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'manual' });
  return { r, ms: Date.now() - t, body: r.status === 200 ? await r.text() : '' };
};

const robots = await get(SITE + '/robots.txt');
if (robots.r.status !== 200) errors.push(`robots.txt returned ${robots.r.status}`);
else {
  if (!/Sitemap:\s*https?:\/\/\S+\/sitemap\.xml/i.test(robots.body)) errors.push('robots.txt has no Sitemap line');
  if (/Disallow:\s*\/\s*$/m.test(robots.body)) errors.push('robots.txt blocks the whole site');
}
const sm = await get(SITE + '/sitemap.xml');
if (sm.r.status !== 200) errors.push(`sitemap.xml returned ${sm.r.status}`);
const urls = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) errors.push('sitemap has no URLs');

const titles = new Map(), descs = new Map(), internal = new Set();
for (const url of urls) {
  const { r, ms, body } = await get(url);
  const pick = (re) => (body.match(re) || [])[1] || '';
  const canonical = pick(/<link rel="canonical" href="([^"]+)"/);
  const title = pick(/<title>([^<]*)<\/title>/);
  const desc = pick(/<meta name="description" content="([^"]*)"/);
  const robotsMeta = pick(/<meta name="robots" content="([^"]*)"/);
  const h1 = (body.match(/<h1[\s>]/g) || []).length;
  rows.push(`| ${url.replace(SITE, '') || '/'} | ${r.status} | ${ms} ms | ${title.length} | ${desc.length} | ${h1} |`);
  if (r.status !== 200) { errors.push(`${url} returned ${r.status}`); continue; }
  if (canonical !== url) errors.push(`${url} canonical is ${canonical || 'missing'}`);
  if (/noindex/i.test(robotsMeta)) errors.push(`${url} is noindex but listed in sitemap`);
  if (!title) errors.push(`${url} has no title`); else if (titles.has(title)) errors.push(`${url} duplicate title with ${titles.get(title)}`); else titles.set(title, url);
  if (!desc) errors.push(`${url} has no meta description`); else if (descs.has(desc)) warnings.push(`${url} duplicate description`); else descs.set(desc, url);
  if (h1 !== 1) warnings.push(`${url} has ${h1} H1 tags`);
  if (ms > 1500) warnings.push(`${url} took ${ms} ms`);
  for (const m of body.matchAll(/href="(\/[^"#?]*)/g)) internal.add(m[1]);
}
for (const p of internal) {
  if (p.startsWith('/assets/') || p === '/site.webmanifest') continue;
  const { r } = await get(SITE + p);
  if (r.status >= 400) errors.push(`broken internal link ${p} (${r.status})`);
  else if (r.status >= 300) warnings.push(`internal link ${p} redirects (${r.status})`);
}
// HTTPS + host canonicalisation
for (const variant of ['http://' + SITE.replace(/^https?:\/\//, ''), SITE.replace('://', '://www.')]) {
  try { const { r } = await get(variant + '/'); if (![301, 308].includes(r.status)) warnings.push(`${variant}/ returns ${r.status}, expected 301`); } catch (e) { warnings.push(`${variant}/ not reachable: ${e.message}`); }
}

const date = new Date().toISOString().slice(0, 10);
const report = `# SEO audit — ${SITE} — ${date}

URLs in sitemap: ${urls.length} · Internal links checked: ${internal.size}

## Errors (${errors.length})
${errors.map((e) => `- ${e}`).join('\n') || '- none'}

## Warnings (${warnings.length})
${warnings.map((e) => `- ${e}`).join('\n') || '- none'}

## Pages
| Path | Status | Time | Title chars | Description chars | H1 |
| --- | --- | --- | --- | --- | --- |
${rows.join('\n')}
`;
await fs.mkdir('reports', { recursive: true });
await fs.writeFile(path.join('reports', `seo-audit-${date}.md`), report);
console.log(report);
process.exit(errors.length ? 1 : 0);
