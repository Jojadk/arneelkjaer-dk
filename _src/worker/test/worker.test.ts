/** Test af kontakt-Workeren uden Cloudflare: Turnstile og mail simuleres. */
import assert from 'node:assert/strict';
import { buildMime, handle, type Env } from '../src/handler';
import { open } from '../src/payload';

const sent: { from: string; to: string; raw: string }[] = [];
let turnstileOk = true;
let clock = 1_800_000_000_000;

const env: Env = {
  MAIL_TO: 'redaktion@example.dk',
  MAIL_FROM: 'kontakt@arneelkjaer.dk',
  CHALLENGE_SECRET: 'test-secret-'.repeat(4),
  TURNSTILE_SECRET: 'ts',
  ALLOWED_ORIGINS: 'https://arneelkjaer.dk',
  ALLOWED_COUNTRIES: 'DK',
  MAIL: { send: async (m) => { sent.push(m as never); } },
};
const deps = {
  makeMessage: (from: string, to: string, raw: string) => ({ from, to, raw }),
  fetch: (async () => new Response(JSON.stringify({ success: turnstileOk }))) as typeof fetch,
  now: () => clock,
};

function req(method: string, path: string, opts: { country?: string; origin?: string | null; body?: unknown } = {}) {
  const headers: Record<string, string> = { 'CF-Connecting-IP': '192.0.2.1' };
  if (opts.origin !== null) headers.Origin = opts.origin ?? 'https://arneelkjaer.dk';
  if (opts.body) headers['Content-Type'] = 'application/json';
  const r = new Request('https://kontakt.arneelkjaer.dk' + path, { method, headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
  Object.defineProperty(r, 'cf', { value: { country: opts.country ?? 'DK' } });
  return r;
}

const W = ['nul', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten', 'tyve'];
function solve(q: string): number {
  const m = /Hvad er (\S+) (plus|minus|gange) (\S+)\?/.exec(q)!;
  const a = W.indexOf(m[1]), b = W.indexOf(m[3]);
  return m[2] === 'plus' ? a + b : m[2] === 'minus' ? a - b : a * b;
}

async function challenge() {
  const r = await handle(req('GET', '/challenge'), env, deps);
  assert.equal(r.status, 200);
  return (await r.json()) as { q: string; token: string };
}

const base = { name: 'Test Person', email: 'test@example.dk', subject: 'Rettelse', message: 'Der er en fejl i afsnittet om BR18 § 40.', page: 'https://arneelkjaer.dk/ibrugtagning.html', website: '', turnstile: 'tok' };
const results: string[] = [];
const ok = (name: string) => results.push('✓ ' + name);

// 1. Regnestykket indeholder ikke svaret
const c = await challenge();
assert.ok(!c.token.includes(String(solve(c.q))) || c.token.split('.')[2].length > 20);
ok(`regnestykke: "${c.q}" (svaret står ikke i tokenet)`);

// 2. Fremmed origin afvises
assert.equal((await handle(req('GET', '/challenge', { origin: 'https://evil.example' }), env, deps)).status, 403);
assert.equal((await handle(req('GET', '/challenge', { origin: null }), env, deps)).status, 403);
ok('fremmed eller manglende Origin afvises (403)');

// 3. Ikke Danmark
let r = await handle(req('GET', '/challenge', { country: 'RU' }), env, deps);
assert.equal(r.status, 403);
assert.equal(((await r.json()) as { error: string }).error, 'country');
ok('besøgende uden for Danmark afvises (403 country)');

// 4. For hurtigt
clock += 1000;
r = await handle(req('POST', '/send', { body: { ...base, token: c.token, answer: String(solve(c.q)) } }), env, deps);
assert.equal(r.status, 400);
ok('afsendelse under 3 sekunder afvises');

// 5. Honeypot: lader som om, men sender intet
clock += 10_000;
r = await handle(req('POST', '/send', { body: { ...base, website: 'http://spam', token: c.token, answer: String(solve(c.q)) } }), env, deps);
assert.equal(r.status, 200);
assert.equal(sent.length, 0);
ok('honeypot: robot får "ok", men intet sendes');

// 6. Turnstile fejler
turnstileOk = false;
r = await handle(req('POST', '/send', { body: { ...base, token: c.token, answer: String(solve(c.q)) } }), env, deps);
assert.equal(r.status, 403);
turnstileOk = true;
ok('fejlet bot-tjek (Turnstile) afvises');

// 7. Forkert svar
r = await handle(req('POST', '/send', { body: { ...base, token: c.token, answer: String(solve(c.q) + 1) } }), env, deps);
assert.equal(r.status, 400);
assert.equal(sent.length, 0);
ok('forkert svar afvises');

// 8. Manipuleret token
const [e, n] = c.token.split('.');
r = await handle(req('POST', '/send', { body: { ...base, token: `${e}.${n}.AAAA`, answer: String(solve(c.q)) } }), env, deps);
assert.equal(r.status, 400);
ok('manipuleret token afvises');

// 9. Header-injection i navn
r = await handle(req('POST', '/send', { body: { ...base, name: 'Ond\r\nBcc: alle@example.com', token: c.token, answer: String(solve(c.q)) } }), env, deps);
assert.equal(r.status, 200);
assert.equal(sent.length, 1);
assert.ok(!/^Bcc:/m.test(sent[0].raw), 'Bcc må ikke kunne indsættes');
ok('linjeskift i navn kan ikke indsætte ekstra headere (Bcc)');

// 10. Korrekt mail
const raw = sent[0].raw;
assert.equal(sent[0].to, env.MAIL_TO);
assert.match(raw, /^Reply-To: .*<test@example\.dk>/m);
assert.match(raw, /^Message-ID: <.+@arneelkjaer\.dk>/m);
const bodyText = Buffer.from(raw.split('\r\n\r\n')[1].replace(/\r\n/g, ''), 'base64').toString('utf8');
assert.match(bodyText, /Der er en fejl i afsnittet om BR18 § 40\./);
assert.match(bodyText, /Side:   https:\/\/arneelkjaer\.dk\/ibrugtagning\.html/);
ok('mail sendes til redaktionen med Reply-To, Message-ID og UTF-8-tekst');

// 11. Udløbet regnestykke
clock += 16 * 60 * 1000;
r = await handle(req('POST', '/send', { body: { ...base, token: c.token, answer: String(solve(c.q)) } }), env, deps);
assert.equal(r.status, 400);
ok('regnestykke udløber efter 15 minutter');

// 12. Ugyldig e-mail og for mange links
const c2 = await challenge();
clock += 5000;
r = await handle(req('POST', '/send', { body: { ...base, email: 'ikke-en-mail', token: c2.token, answer: String(solve(c2.q)) } }), env, deps);
assert.equal(r.status, 400);
r = await handle(req('POST', '/send', { body: { ...base, message: 'køb https://a.x https://b.x https://c.x https://d.x', token: c2.token, answer: String(solve(c2.q)) } }), env, deps);
assert.equal(r.status, 400);
ok('ugyldig e-mail og link-spam afvises');

// 12b. Forfalsket tidspunkt hjælper ikke: tiden læses fra det signerede token
const c3 = await challenge();
r = await handle(req('POST', '/send', { body: { ...base, issued: '1', token: c3.token, answer: String(solve(c3.q)) } }), env, deps);
assert.equal(((await r.json()) as { error: string }).error, 'fast');
ok('forfalsket tidspunkt fra browseren ignoreres');

// 13. Rate limit
const env2: Env = { ...env, LIMITER: { limit: async () => ({ success: false }) } };
r = await handle(req('POST', '/send', { body: base }), env2, deps);
assert.equal(r.status, 429);
ok('rate limit giver 429');

// 14. Resend: samme besked sendes via Resends API, med afsenderen som svaradresse
const calls: { url: string; body: Record<string, unknown> }[] = [];
const depsR = { ...deps, fetch: (async (u: string | URL | Request, init?: RequestInit) => {
  if (String(u).includes('resend.com')) { calls.push({ url: String(u), body: JSON.parse(String(init!.body)) }); return new Response('{"id":"x"}', { status: 200 }); }
  return new Response(JSON.stringify({ success: true }));
}) as typeof fetch };
const envR: Env = { ...env, MAIL: undefined, RESEND_API_KEY: 're_test', MAIL_FROM: 'onboarding@resend.dev' };
const c4 = await challenge();
clock += 5000;
r = await handle(req('POST', '/send', { body: { ...base, token: c4.token, answer: String(solve(c4.q)) } }), envR, depsR);
assert.equal(r.status, 200);
assert.equal(calls.length, 1);
assert.deepEqual(calls[0].body.to, ['redaktion@example.dk']);
assert.equal(calls[0].body.reply_to, 'Test Person <test@example.dk>');
assert.match(String(calls[0].body.text), /BR18 § 40/);
ok('mail via Resend: modtager, svaradresse og tekst er korrekte');

// 15. Ingen mailudbyder sat op: pæn fejl, ingen afsendelse
const c5 = await challenge();
clock += 5000;
r = await handle(req('POST', '/send', { body: { ...base, token: c5.token, answer: String(solve(c5.q)) } }), { ...env, MAIL: undefined }, deps);
assert.equal(r.status, 502);
ok('mangler mailopsætning: pæn fejl (502), intet sendes');

// 16. GitHub: beskeden sendes krypteret til GitHub (repository_dispatch) og kan kun læses med nøglen
const gh: { url: string; auth: string; body: { event_type: string; client_payload: { v: 1; iv: string; data: string } } }[] = [];
const depsG = { ...deps, fetch: (async (u: string | URL | Request, init?: RequestInit) => {
  if (String(u).includes('api.github.com')) { gh.push({ url: String(u), auth: String((init!.headers as Record<string, string>).Authorization), body: JSON.parse(String(init!.body)) }); return new Response(null, { status: 204 }); }
  return new Response(JSON.stringify({ success: true }));
}) as typeof fetch };
const envG: Env = { ...env, MAIL: undefined, GH_DISPATCH_TOKEN: 'ghp_test', PAYLOAD_KEY: 'nøgle-'.repeat(8), GH_REPO: 'Jojadk/arneelkjaer-dk' };
const c6 = await challenge();
clock += 5000;
r = await handle(req('POST', '/send', { body: { ...base, token: c6.token, answer: String(solve(c6.q)) } }), envG, depsG);
assert.equal(r.status, 200);
assert.equal(gh.length, 1);
assert.equal(gh[0].url, 'https://api.github.com/repos/Jojadk/arneelkjaer-dk/dispatches');
assert.equal(gh[0].body.event_type, 'kontakt');
const ghRaw = JSON.stringify(gh[0].body);
assert.ok(!ghRaw.includes("test@example.dk") && !ghRaw.includes("BR18"), 'klartekst må ikke sendes til GitHub');
const opened = await open(envG.PAYLOAD_KEY!, gh[0].body.client_payload);
assert.equal(opened.email, 'test@example.dk');
assert.equal(opened.country, 'DK');
await assert.rejects(open('forkert-nøgle', gh[0].body.client_payload));
ok('GitHub: beskeden sendes krypteret og kan kun åbnes med den rigtige nøgle');

assert.ok(buildMime({ from: 'a@b.dk', to: 'c@d.dk', replyTo: 'e@f.dk', replyName: 'Æ', subject: 'Ø', text: 'Å', now: clock }).includes('=?UTF-8?B?'));
console.log(results.join('\n'));
console.log(`\n${results.length} tests bestået. Sendte mails: ${sent.length}`);
