/*
  Kontakt: e-mailen ligger kun krypteret på siden. Den besøgende løser et regnestykke skrevet med ord;
  svaret er nøglen, der dekrypterer adressen i browseren (PBKDF2 + AES-GCM via WebCrypto).
  Robotter, der høster adresser, finder hverken adressen eller svaret i koden.
*/
import CONTACT from '../data/contact.json';
import { $$ } from './dom';

interface Q { q: string; s: string; i: string; c: string }
const DATA = CONTACT as { iterations: number; questions: Q[] };
const KEY = 'rg_contact';

const fromB64 = (s: string) => Uint8Array.from(atob(s), (ch) => ch.charCodeAt(0));

async function tryAnswer(q: Q, answer: string): Promise<string | null> {
  try {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(answer), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: fromB64(q.s), iterations: DATA.iterations, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt'],
    );
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(q.i) }, key, fromB64(q.c));
    return new TextDecoder().decode(plain);
  } catch {
    return null; // forkert svar: autentificeringen i AES-GCM fejler
  }
}

function mailto(email: string, a: HTMLAnchorElement): string {
  const p: string[] = [];
  const subject = a.getAttribute('data-subject');
  const body = a.getAttribute('data-body');
  if (subject) p.push('subject=' + encodeURIComponent(subject));
  if (body) p.push('body=' + encodeURIComponent(body));
  return 'mai' + 'lto:' + email + (p.length ? '?' + p.join('&') : '');
}

/** Når adressen er låst op, får alle kontaktlinks på siden den rigtige adresse. */
function unlockLinks(email: string) {
  $$<HTMLAnchorElement>('a.js-mail').forEach((a) => {
    a.href = mailto(email, a);
    a.dataset.unlocked = '1';
    if (a.hasAttribute('data-show')) a.textContent = email;
  });
}

let dialog: HTMLDialogElement | null = null;
let pending: HTMLAnchorElement | null = null;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  Object.assign(e, props);
  if (text != null) e.textContent = text;
  return e;
}

function openDialog(link: HTMLAnchorElement) {
  pending = link;
  if (!dialog) dialog = buildDialog();
  newQuestion();
  dialog.showModal();
  dialog.querySelector('input')?.focus();
}

let current: Q;
function newQuestion() {
  current = DATA.questions[Math.floor(Math.random() * DATA.questions.length)];
  const qEl = dialog!.querySelector('.ct-q')!;
  qEl.textContent = current.q;
  const input = dialog!.querySelector('input')!;
  input.value = '';
  dialog!.querySelector('.ct-msg')!.textContent = '';
}

function buildDialog(): HTMLDialogElement {
  const d = el('dialog', { className: 'ct' });
  d.setAttribute('aria-labelledby', 'ct-h');
  const form = el('form', { className: 'ct-form' });
  const h = el('p', { className: 'ct-h', id: 'ct-h' }, 'Vis e-mailadressen');
  const help = el('p', { className: 'ct-help' }, 'For at holde spam-robotter ude skal du lige regne et lille stykke. Skriv svaret med tal.');
  const label = el('label', { className: 'ct-label', htmlFor: 'ct-a' });
  label.append(el('span', { className: 'ct-q' }));
  const input = el('input', { id: 'ct-a', type: 'text', inputMode: 'numeric', autocomplete: 'off', required: true, maxLength: 3 });
  input.setAttribute('pattern', '[0-9]{1,3}');
  const msg = el('p', { className: 'ct-msg' });
  msg.setAttribute('aria-live', 'polite');
  const row = el('div', { className: 'ct-row' });
  const ok = el('button', { type: 'submit', className: 'bt-btn ct-ok' }, 'Vis e-mail');
  const other = el('button', { type: 'button', className: 'bt-btn' }, 'Nyt regnestykke');
  const close = el('button', { type: 'button', className: 'ct-close', ariaLabel: 'Luk' }, '×');
  row.append(ok, other);
  form.append(h, help, label, input, msg, row);
  d.append(close, form);

  other.addEventListener('click', newQuestion);
  close.addEventListener('click', () => d.close());
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const answer = input.value.trim().replace(/^0+(?=\d)/, '');
    if (!/^\d{1,3}$/.test(answer)) { msg.textContent = 'Skriv svaret med tal, fx 12.'; return; }
    ok.disabled = true;
    msg.textContent = 'Tjekker …';
    const email = await tryAnswer(current, answer);
    ok.disabled = false;
    if (!email) {
      msg.textContent = 'Det var ikke rigtigt. Prøv dette regnestykke i stedet.';
      const keep = msg.textContent;
      newQuestion();
      msg.textContent = keep;
      return;
    }
    try { sessionStorage.setItem(KEY, email); } catch { /* privat vindue */ }
    unlockLinks(email);
    showResult(d, email);
    try { window.gtag?.('event', 'kontakt_laast_op'); } catch { /* ingen måling */ }
  });
  document.body.appendChild(d);
  return d;
}

function showResult(d: HTMLDialogElement, email: string) {
  const form = d.querySelector('.ct-form')!;
  const h = el('p', { className: 'ct-h' }, 'Tak! Her er adressen');
  const addr = el('p', { className: 'ct-addr' }, email);
  const row = el('div', { className: 'ct-row' });
  const open = el('a', { className: 'bt-btn ct-ok', href: pending ? mailto(email, pending) : 'mai' + 'lto:' + email }, 'Skriv en e-mail');
  const copy = el('button', { type: 'button', className: 'bt-btn' }, 'Kopiér adresse');
  copy.addEventListener('click', () => {
    navigator.clipboard?.writeText(email).then(() => { copy.textContent = 'Kopieret'; }, () => undefined);
  });
  open.addEventListener('click', () => setTimeout(() => d.close(), 300));
  row.append(open, copy);
  form.replaceChildren(h, addr, row);
}

// Start: er adressen allerede låst op i denne fane, bruges den direkte.
let known: string | null = null;
try { known = sessionStorage.getItem(KEY); } catch { /* privat vindue */ }
if (known && /@/.test(known)) unlockLinks(known);

$$<HTMLAnchorElement>('a.js-mail').forEach((a) => {
  if (!known && a.hasAttribute('data-show')) a.textContent = 'Vis e-mail';
  a.addEventListener('click', (e) => {
    if (a.dataset.unlocked) return; // almindeligt mailto-link
    e.preventDefault();
    openDialog(a);
  });
});
