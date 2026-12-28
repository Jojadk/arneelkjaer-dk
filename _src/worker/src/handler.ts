/**
 * Kontakt-API for arneelkjaer.dk (Cloudflare Worker).
 *
 *   GET  /challenge  → { q, token }   et regnestykke skrevet med ord; svaret gemmes ikke, kun en HMAC
 *   POST /send       → { ok: true }   sender beskeden til redaktionen, hvis alle tjek består
 *
 * Tjek, i denne rækkefølge:
 *   1. Origin skal være arneelkjaer.dk (CORS)       5. Turnstile (Cloudflares bot-tjek)
 *   2. Kun besøgende fra Danmark (request.cf)       6. Regnestykket (HMAC, udløber efter 15 min, kan kun bruges én gang pr. token-tid)
 *   3. Rate limit pr. IP                            7. Felter valideres; ingen linjeskift i headere
 *   4. Honeypot-felt og minimumstid (tidspunktet ligger i det signerede token og kan ikke forfalskes)
 *
 * Modtagerens e-mail ligger kun som hemmelighed (MAIL_TO) i Workeren.
 * Mail sendes via GitHub (krypteret videresendelse, se payload.ts og _src/mailer), Resend eller Cloudflare Email Routing.
 */

import { seal } from './payload';

export interface Env {
  /** Modtager (verificeret i Cloudflare Email Routing). Sættes som secret. */
  MAIL_TO: string;
  /** Afsender på eget domæne, fx kontakt@arneelkjaer.dk */
  MAIL_FROM: string;
  /** Hemmelig nøgle til at signere regnestykker. Sættes som secret. */
  CHALLENGE_SECRET: string;
  /** Turnstile secret key. Sættes som secret. */
  TURNSTILE_SECRET: string;
  /** Tilladte origins, kommasepareret. */
  ALLOWED_ORIGINS: string;
  /** Tilladte lande (ISO-koder), kommasepareret. Standard: DK */
  ALLOWED_COUNTRIES?: string;
  /**
   * Mail via GitHub (standard): beskeden krypteres med PAYLOAD_KEY og sendes til GitHub (repository_dispatch),
   * hvor workflowet "Send kontaktmail" sender den via SMTP. Begge sættes som secrets.
   */
  GH_DISPATCH_TOKEN?: string;
  PAYLOAD_KEY?: string;
  /** GitHub-repo, der modtager beskeden. */
  GH_REPO?: string;
  /** Mail via Resend (alternativ). Sættes som secret. */
  RESEND_API_KEY?: string;
  /** Mail via Cloudflare Email Routing (kræver domænet i Cloudflare). */
  MAIL?: { send(message: unknown): Promise<void> };
  LIMITER?: { limit(opts: { key: string }): Promise<{ success: boolean }> };
}

/** Afhængigheder, der skiftes ud i test (Cloudflare-specifikke dele). */
export interface Deps {
  makeMessage(from: string, to: string, raw: string): unknown;
  fetch: typeof fetch;
  now(): number;
}

const WORDS = ['nul', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten', 'tyve'];
const SUBJECTS = ['Spørgsmål til indholdet', 'Rettelse', 'Forslag til nyt emne', 'Annoncering', 'Andet'];
const CHALLENGE_TTL = 15 * 60 * 1000;
const MIN_FILL_MS = 3000;

const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

/** Sammenligning i konstant tid. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

function randInt(n: number): number {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] % n;
}

export function makeQuestion(): { q: string; answer: number } {
  const kind = randInt(3);
  if (kind === 0) { const a = 2 + randInt(11), b = 2 + randInt(9); return { q: `Hvad er ${WORDS[a]} plus ${WORDS[b]}?`, answer: a + b }; }
  if (kind === 1) { const b = 2 + randInt(9), x = b + 1 + randInt(20 - b); return { q: `Hvad er ${WORDS[x]} minus ${WORDS[b]}?`, answer: x - b }; }
  const a = 2 + randInt(4), b = 2 + randInt(5);
  return { q: `Hvad er ${WORDS[a]} gange ${WORDS[b]}?`, answer: a * b };
}

/** Token = udløb.nonce.hmac(udløb.nonce.svar). Svaret står ikke i tokenet. */
export async function issueChallenge(env: Env, now: number) {
  const { q, answer } = makeQuestion();
  const exp = now + CHALLENGE_TTL;
  const nonce = b64url(crypto.getRandomValues(new Uint8Array(12)));
  const sig = await hmac(env.CHALLENGE_SECRET, `${exp}.${nonce}.${answer}`);
  return { q, token: `${exp}.${nonce}.${sig}` };
}

export async function checkChallenge(env: Env, token: string, answer: string, now: number): Promise<boolean> {
  const parts = String(token).split('.');
  if (parts.length !== 3 || !/^\d{1,3}$/.test(answer.trim())) return false;
  const [exp, nonce, sig] = parts;
  if (!/^\d+$/.test(exp) || Number(exp) < now) return false;
  const expect = await hmac(env.CHALLENGE_SECRET, `${exp}.${nonce}.${Number(answer.trim())}`);
  return safeEqual(expect, sig);
}

async function verifyTurnstile(env: Env, deps: Deps, token: string, ip: string): Promise<boolean> {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const r = await deps.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const d = (await r.json()) as { success?: boolean };
  return d.success === true;
}

/** RFC 2047-kodet header (UTF-8) uden mulighed for linjeskift. */
const encHeader = (s: string) => `=?UTF-8?B?${btoa(String.fromCharCode(...enc.encode(s.replace(/[\r\n]+/g, ' '))))}?=`;
const wrap76 = (s: string) => s.replace(/(.{76})/g, '$1\r\n');

export function buildMime(o: { from: string; to: string; replyTo: string; replyName: string; subject: string; text: string; now: number }): string {
  const id = `<${crypto.randomUUID()}@${o.from.split('@')[1]}>`;
  const body = btoa(String.fromCharCode(...enc.encode(o.text)));
  return [
    `From: ${encHeader('Rådgiverguiden kontaktformular')} <${o.from}>`,
    `To: <${o.to}>`,
    `Reply-To: ${encHeader(o.replyName)} <${o.replyTo}>`,
    `Subject: ${encHeader(o.subject)}`,
    `Message-ID: ${id}`,
    `Date: ${new Date(o.now).toUTCString().replace('GMT', '+0000')}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    wrap76(body),
  ].join('\r\n');
}

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,}$/;

function json(data: unknown, status: number, origin: string | null): Response {
  const h: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Origin',
  };
  if (origin) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    h['Access-Control-Allow-Headers'] = 'Content-Type';
    h['Access-Control-Max-Age'] = '600';
  }
  return new Response(JSON.stringify(data), { status, headers: h });
}

export async function handle(req: Request, env: Env, deps: Deps): Promise<Response> {
  const url = new URL(req.url);
  const origin = req.headers.get('Origin');
  const allowed = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim());
  const okOrigin = origin && allowed.includes(origin) ? origin : null;

  if (req.method === 'OPTIONS') return okOrigin ? json({}, 204, okOrigin) : new Response(null, { status: 403 });
  if (!okOrigin) return json({ ok: false, error: 'origin' }, 403, null);

  // Kun Danmark
  const country = ((req as unknown as { cf?: { country?: string } }).cf?.country ?? '').toUpperCase();
  const countries = (env.ALLOWED_COUNTRIES ?? 'DK').split(',').map((s) => s.trim().toUpperCase());
  if (!countries.includes(country)) {
    return json({ ok: false, error: 'country', message: 'Kontaktformularen kan kun bruges fra Danmark.' }, 403, okOrigin);
  }

  const ip = req.headers.get('CF-Connecting-IP') ?? '';
  const now = deps.now();

  if (req.method === 'GET' && url.pathname === '/challenge') {
    const c = await issueChallenge(env, now);
    return json({ ok: true, ...c }, 200, okOrigin);
  }

  if (req.method === 'POST' && url.pathname === '/send') {
    if (env.LIMITER) {
      const { success } = await env.LIMITER.limit({ key: ip || 'ukendt' });
      if (!success) return json({ ok: false, error: 'rate', message: 'For mange forsøg. Prøv igen om lidt.' }, 429, okOrigin);
    }
    if (!(req.headers.get('Content-Type') ?? '').includes('application/json')) return json({ ok: false, error: 'type' }, 415, okOrigin);
    const raw = await req.text();
    if (raw.length > 12000) return json({ ok: false, error: 'size' }, 413, okOrigin);
    let d: Record<string, unknown>;
    try { d = JSON.parse(raw); } catch { return json({ ok: false, error: 'json' }, 400, okOrigin); }
    const s = (k: string) => (typeof d[k] === 'string' ? (d[k] as string) : '').trim();

    // Honeypot og tid: robotter udfylder skjulte felter og sender med det samme
    if (s('website') !== '') return json({ ok: true }, 200, okOrigin); // lad som om det lykkedes
    const exp = Number(s('token').split('.')[0]);
    if (!exp || now - (exp - CHALLENGE_TTL) < MIN_FILL_MS) return json({ ok: false, error: 'fast', message: 'Formularen blev sendt for hurtigt. Vent et par sekunder, og prøv igen.' }, 400, okOrigin);

    if (!(await verifyTurnstile(env, deps, s('turnstile'), ip))) {
      return json({ ok: false, error: 'bot', message: 'Bot-tjekket fejlede. Genindlæs siden, og prøv igen.' }, 403, okOrigin);
    }
    if (!(await checkChallenge(env, s('token'), s('answer'), now))) {
      return json({ ok: false, error: 'answer', message: 'Svaret på regnestykket er forkert eller udløbet. Prøv et nyt.' }, 400, okOrigin);
    }

    const name = s('name').replace(/[\r\n]+/g, ' ');
    const email = s('email');
    const subject = SUBJECTS.includes(s('subject')) ? s('subject') : 'Andet';
    const message = s('message');
    const page = s('page');
    if (name.length < 2 || name.length > 100) return json({ ok: false, error: 'name', message: 'Skriv dit navn.' }, 400, okOrigin);
    if (!EMAIL_RE.test(email) || email.length > 254) return json({ ok: false, error: 'email', message: 'Skriv en gyldig e-mailadresse.' }, 400, okOrigin);
    if (message.length < 10 || message.length > 5000) return json({ ok: false, error: 'message', message: 'Beskeden skal være mellem 10 og 5.000 tegn.' }, 400, okOrigin);
    if (/(https?:\/\/[^\s]+[\s\S]*){4,}/i.test(message)) return json({ ok: false, error: 'links', message: 'Beskeden indeholder for mange links.' }, 400, okOrigin);
    const pageOk = /^https:\/\/arneelkjaer\.dk\/[A-Za-z0-9\-_/.#?=&%]*$/.test(page) ? page : '';

    const text = [
      `Ny besked fra kontaktformularen på arneelkjaer.dk`,
      '',
      `Navn:   ${name}`,
      `E-mail: ${email}`,
      `Emne:   ${subject}`,
      pageOk ? `Side:   ${pageOk}` : '',
      `Land:   ${country}`,
      '',
      message,
      '',
      '--',
      'Svar direkte på denne mail for at svare afsenderen.',
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');

    const fullSubject = `[Rådgiverguiden] ${subject}`;
    try {
      if (env.GH_DISPATCH_TOKEN && env.PAYLOAD_KEY && env.GH_REPO) {
        const sealed = await seal(env.PAYLOAD_KEY, { name, email, subject, message, page: pageOk, country, ts: now });
        const res = await deps.fetch(`https://api.github.com/repos/${env.GH_REPO}/dispatches`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.GH_DISPATCH_TOKEN}`,
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            'User-Agent': 'raadgiverguiden-kontakt',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ event_type: 'kontakt', client_payload: sealed }),
        });
        if (res.status !== 204) throw new Error('github ' + res.status);
      } else if (env.RESEND_API_KEY) {
        const res = await deps.fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ from: `Rådgiverguiden <${env.MAIL_FROM}>`, to: [env.MAIL_TO], reply_to: `${name} <${email}>`, subject: fullSubject, text }),
        });
        if (!res.ok) throw new Error('resend ' + res.status);
      } else if (env.MAIL) {
        const mime = buildMime({ from: env.MAIL_FROM, to: env.MAIL_TO, replyTo: email, replyName: name, subject: fullSubject, text, now });
        await env.MAIL.send(deps.makeMessage(env.MAIL_FROM, env.MAIL_TO, mime));
      } else {
        throw new Error('ingen mailudbyder');
      }
    } catch {
      return json({ ok: false, error: 'send', message: 'Beskeden kunne ikke sendes lige nu. Prøv igen senere.' }, 502, okOrigin);
    }
    return json({ ok: true }, 200, okOrigin);
  }

  return json({ ok: false, error: 'notfound' }, 404, okOrigin);
}
