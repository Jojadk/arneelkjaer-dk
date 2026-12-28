/** Test af GitHub-maileren uden rigtig SMTP: serverens kryptering → dekryptering → færdig mail. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import nodemailer from 'nodemailer';
import { seal, type ContactMessage } from '../../worker/src/payload.ts';
import { buildMail, validate } from '../src/mail.ts';

const results: string[] = [];
const ok = (s: string) => results.push('✓ ' + s);
const KEY = 'test-nøgle-'.repeat(6);
const now = Date.now();
const msg: ContactMessage = { name: 'Test Person', email: 'test@example.dk', subject: 'Rettelse', message: 'Linket til AB 18 på siden om aflevering virker ikke.', page: 'https://arneelkjaer.dk/aflevering.html', country: 'DK', ts: now };
const cfg = { host: 'smtp.example.dk', port: 587, user: 'redaktion@example.dk', pass: 'x', to: 'redaktion@example.dk' };

// 1. Hele mailen bygges korrekt (uden at sende)
const t = nodemailer.createTransport({ streamTransport: true, buffer: true, newline: 'unix' });
const info = await t.sendMail(buildMail(validate(msg, now), cfg));
const raw = (info.message as Buffer).toString('utf8');
assert.match(raw, /^To: redaktion@example\.dk$/m);
assert.match(raw, /^Reply-To: Test Person <test@example\.dk>$/m);
assert.match(raw, /^From: =\?UTF-8\?Q\?R=C3=A5dgiverguiden/m);
assert.match(raw, /^Subject: =\?UTF-8\?Q\?=5BR=C3=A5dgiverguiden=5D_Rettelse\?=$/m);
ok('mail: modtager, svaradresse, afsender og emne er korrekte');

// 2. Header-injection fjernes
const bad = validate({ ...msg, name: 'Ond\r\nBcc: alle@example.com', subject: 'Andet\nBcc: x@y.z' }, now);
const raw2 = ((await t.sendMail(buildMail(bad, cfg))).message as Buffer).toString('utf8');
assert.ok(!/^Bcc:/m.test(raw2));
ok('linjeskift i navn og emne kan ikke tilføje modtagere');

// 3. Gamle eller ugyldige beskeder afvises
assert.throws(() => validate({ ...msg, ts: now - 2 * 60 * 60 * 1000 }, now), /gammel/);
assert.throws(() => validate({ ...msg, email: 'ikke-en-mail' }, now), /e-mail/);
assert.throws(() => validate({ ...msg, page: 'https://evil.example/' }, now).page === '' ? (() => { throw new Error('side fjernet'); })() : undefined, /side fjernet/);
ok('gamle beskeder, ugyldig e-mail og fremmede sideadresser afvises');

// 4. send.ts: forkert nøgle afvises uden at vise beskedens indhold i loggen
const dir = mkdtempSync(join(tmpdir(), 'mailer-'));
const ev = join(dir, 'event.json');
writeFileSync(ev, JSON.stringify({ action: 'kontakt', client_payload: await seal(KEY, msg) }));
let out = '';
try {
  execFileSync('npx', ['tsx', 'src/send.ts'], { env: { ...process.env, GITHUB_EVENT_PATH: ev, PAYLOAD_KEY: 'forkert', SMTP_USER: 'a@b.dk', SMTP_PASS: 'x' }, stdio: 'pipe' });
} catch (e) {
  out = String((e as { stderr: Buffer }).stderr) + String((e as { stdout: Buffer }).stdout);
}
assert.match(out, /afvist/);
assert.ok(!out.includes('test@example.dk') && !out.includes('AB 18'), 'loggen må ikke indeholde beskeden');
ok('forkert nøgle: beskeden afvises, og loggen viser intet indhold');

// 5. Hele kæden: serverens krypterede besked → send.ts med rigtig nøgle → mail bygget (dry-run)
writeFileSync(ev, JSON.stringify({ action: 'kontakt', client_payload: await seal(KEY, msg) }));
const okOut = execFileSync('npx', ['tsx', 'src/send.ts'], { env: { ...process.env, GITHUB_EVENT_PATH: ev, PAYLOAD_KEY: KEY, SMTP_USER: 'redaktion@example.dk', SMTP_PASS: 'x', SMTP_HOST: 'dry-run' } }).toString();
assert.match(okOut, /Kontaktmail sendt \(emne: Rettelse\)/);
assert.ok(!okOut.includes('test@example.dk'));
ok('hele kæden: krypteret besked fra serveren sendes som mail, loggen viser kun emnet');

console.log(results.join('\n'));
console.log(`\n${results.length} tests bestået.`);
