#!/usr/bin/env node
// Downloads source photos listed in src/images/images.json (entries with a "source" URL) into
// src/images/originals/ when they are not there yet. Runs in GitHub Actions before the build.
// Only list photos the business owns or has a licence for, and keep "credit"/"licence" filled in.
import fs from 'node:fs/promises';
import fss from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await fs.readFile(path.join(ROOT, 'src/images/images.json'), 'utf8'));
let ok = 0, skipped = 0, failed = 0;
for (const [key, def] of Object.entries(manifest)) {
  if (key.startsWith('_') || !def.source) continue;
  const out = path.join(ROOT, 'src/images', def.file);
  if (fss.existsSync(out)) { skipped++; continue; }
  if (!def.licence) { console.warn(`skip ${key}: no licence recorded`); failed++; continue; }
  try {
    const res = await fetch(def.source, { headers: { 'User-Agent': 'Mozilla/5.0 (site build)' }, redirect: 'follow' });
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !type.startsWith('image/')) throw new Error(`${res.status} ${type}`);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log(`fetched ${key}`);
  } catch (e) {
    failed++;
    console.warn(`could not fetch ${key}: ${e.message} (illustration will be used)`);
  }
}
console.log(`images: ${ok} fetched, ${skipped} already present, ${failed} not available`);
