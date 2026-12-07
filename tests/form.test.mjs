// End-to-end test of /api/quote.php against a fake SMTP server. Run after `npm run build`.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'esl-form-'));
const mailFile = path.join(tmp, 'mail.txt');
const cfg = path.join(tmp, 'config.php');
fs.writeFileSync(cfg, `<?php return ['to'=>['info@ecopergola.ae','info@ecosmartline.com'],'smtp'=>['host'=>'127.0.0.1','port'=>2526,'secure'=>'none','user'=>'u@test','pass'=>'p','from'=>'no-reply@ecosmartline.ae'],'storage'=>'${tmp}/storage','allowed_hosts'=>['127.0.0.1']];`);

const procs = [];
const start = (cmd, args, env = {}) => { const p = spawn(cmd, args, { env: { ...process.env, ...env }, stdio: 'ignore' }); procs.push(p); return p; };
start('python3', [path.join(root, 'tests/fake_smtp.py'), '2526', mailFile]);
start('php', ['-S', '127.0.0.1:8099', '-t', path.join(root, 'dist')], { ESL_CONFIG: cfg });
await new Promise((r) => setTimeout(r, 900));
const base = 'http://127.0.0.1:8099/api/quote.php';

let failures = 0;
const test = async (name, fn) => { try { await fn(); console.log('ok   -', name); } catch (e) { failures++; console.log('FAIL -', name, e.message); } };

const session = async () => {
  const r = await fetch(base + '?token=1');
  const cookie = r.headers.get('set-cookie').split(';')[0];
  const { token } = await r.json();
  return { cookie, token };
};
const form = (fields) => { const f = new FormData(); for (const [k, v] of Object.entries(fields)) f.append(k, v); return f; };
const good = { name: 'Test Customer', email: 'customer@example.com', phone: '+971 50 123 4567', service: 'Bioclimatic / louvred pergola', location: 'Dubai', message: 'Villa terrace 5 x 4 m.\nArabian Ranches.', page: '/contact/', website: '', ts: String(Math.floor(Date.now() / 1000) - 30) };

await test('rejects POST without CSRF token', async () => {
  const r = await fetch(base, { method: 'POST', body: form(good), headers: { Origin: 'http://127.0.0.1:8099' } });
  assert.equal(r.status, 403);
});
await test('rejects invalid fields with 422 and field errors', async () => {
  const s = await session();
  const r = await fetch(base, { method: 'POST', body: form({ ...good, email: 'nope', service: 'Hack', csrf: s.token }), headers: { Cookie: s.cookie, Origin: 'http://127.0.0.1:8099' } });
  assert.equal(r.status, 422);
  const j = await r.json();
  assert.ok(j.errors.email && j.errors.service);
});
await test('rejects foreign origin', async () => {
  const s = await session();
  const r = await fetch(base, { method: 'POST', body: form({ ...good, csrf: s.token }), headers: { Cookie: s.cookie, Origin: 'https://evil.example' } });
  assert.equal(r.status, 403);
});
await test('honeypot submissions are silently dropped', async () => {
  const s = await session();
  const before = fs.existsSync(mailFile) ? fs.readFileSync(mailFile, 'utf8').length : 0;
  const r = await fetch(base, { method: 'POST', body: form({ ...good, website: 'spam', csrf: s.token }), headers: { Cookie: s.cookie, Origin: 'http://127.0.0.1:8099' } });
  assert.equal(r.status, 200);
  const after = fs.existsSync(mailFile) ? fs.readFileSync(mailFile, 'utf8').length : 0;
  assert.equal(after, before);
});
await test('valid enquiry is emailed to both addresses with all fields', async () => {
  const s = await session();
  const r = await fetch(base, { method: 'POST', body: form({ ...good, csrf: s.token }), headers: { Cookie: s.cookie, Origin: 'http://127.0.0.1:8099' } });
  const j = await r.json();
  assert.equal(r.status, 200, JSON.stringify(j));
  assert.equal(j.ok, true);
  await new Promise((res) => setTimeout(res, 200));
  const raw = fs.readFileSync(mailFile, 'utf8');
  assert.match(raw, /To: info@ecopergola\.ae, info@ecosmartline\.com/);
  assert.match(raw, /Reply-To: Test Customer <customer@example\.com>/);
  const b64 = raw.split('Content-Transfer-Encoding: base64')[1].split('--b')[0].replace(/\s+/g, '');
  const text = Buffer.from(b64, 'base64').toString('utf8');
  for (const v of ['Test Customer', 'customer@example.com', '+971 50 123 4567', 'Bioclimatic / louvred pergola', 'Dubai', 'Arabian Ranches', 'Submitted:', '(UAE time)']) assert.ok(text.includes(v), 'missing ' + v);
  assert.ok(fs.readdirSync(path.join(tmp, 'storage')).some((f) => f.startsWith('enquiries-')), 'backup copy not stored');
});
await test('token is single-use after success', async () => {
  const s = await session();
  await fetch(base, { method: 'POST', body: form({ ...good, csrf: s.token }), headers: { Cookie: s.cookie, Origin: 'http://127.0.0.1:8099' } });
  const r = await fetch(base, { method: 'POST', body: form({ ...good, csrf: s.token }), headers: { Cookie: s.cookie, Origin: 'http://127.0.0.1:8099' } });
  assert.equal(r.status, 403);
});
await test('rate limit kicks in after 5 enquiries per hour', async () => {
  let last;
  for (let i = 0; i < 4; i++) { const s = await session(); last = await fetch(base, { method: 'POST', body: form({ ...good, csrf: s.token }), headers: { Cookie: s.cookie, Origin: 'http://127.0.0.1:8099' } }); }
  assert.equal(last.status, 429);
});

procs.forEach((p) => p.kill());
fs.rmSync(tmp, { recursive: true, force: true });
if (failures) { console.error(`${failures} form test(s) failed`); process.exit(1); }
console.log('All form tests passed');
