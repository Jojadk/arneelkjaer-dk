/*
  Kontaktformular: henter et regnestykke fra serveren, viser Cloudflare Turnstile og sender beskeden.
  E-mailadressen findes kun på serveren; her sendes beskeden blot til kontakt-API'et.
*/
import { $ } from '../dom';

interface TurnstileApi {
  render(el: HTMLElement, opts: Record<string, unknown>): string;
  reset(id?: string): void;
}
declare global { interface Window { turnstile?: TurnstileApi } }

const form = $<HTMLFormElement>('#kf');
if (form) init(form);

function init(form: HTMLFormElement) {
  const api = form.dataset.api!;
  const sitekey = form.dataset.sitekey ?? '';
  const status = $('.kf-status', form)!;
  const qEl = $('.kf-q', form)!;
  const send = $<HTMLButtonElement>('.kf-send', form)!;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

  let token = '';
  let tsToken = '';
  let tsId: string | undefined;

  const say = (msg: string, kind: 'ok' | 'err' | '' = '') => {
    status.textContent = msg;
    status.className = 'kf-status' + (kind ? ' kf-' + kind : '');
  };
  const disable = (why: string) => {
    send.disabled = true;
    qEl.textContent = 'Regnestykket kunne ikke hentes.';
    say(why, 'err');
  };

  // Forudfyld emne og side fra adressen (?emne=Rettelse&side=https://arneelkjaer.dk/…)
  const sp = new URLSearchParams(location.search);
  const emne = sp.get('emne');
  const subj = field('subject') as HTMLSelectElement;
  if (emne && [...subj.options].some((o) => o.value === emne)) subj.value = emne;
  const side = sp.get('side') ?? '';
  if (/^https:\/\/arneelkjaer\.dk\//.test(side)) {
    field('page').value = side;
    const msg = field('message') as HTMLTextAreaElement;
    if (!msg.value) msg.value = `Det drejer sig om siden: ${side}\n\n`;
  }

  async function newChallenge() {
    try {
      const r = await fetch(api + '/challenge', { headers: { Accept: 'application/json' } });
      const d = (await r.json()) as { ok: boolean; q?: string; token?: string; error?: string; message?: string };
      if (!r.ok || !d.ok) {
        if (d.error === 'country') return disable('Kontaktformularen kan kun bruges fra Danmark.');
        return disable(d.message ?? 'Kontaktformularen er ikke tilgængelig lige nu. Prøv igen senere.');
      }
      token = d.token!;
      qEl.textContent = d.q!;
      field('answer').value = '';
      send.disabled = false;
    } catch {
      disable('Kontaktformularen er ikke tilgængelig lige nu. Prøv igen senere.');
    }
  }

  function loadTurnstile() {
    if (!sitekey) return;
    const box = $('.kf-ts', form)!;
    const render = () => {
      tsId = window.turnstile!.render(box, {
        sitekey,
        language: 'da',
        callback: (t: string) => { tsToken = t; },
        'expired-callback': () => { tsToken = ''; },
        'error-callback': () => { tsToken = ''; },
      });
    };
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = render;
    document.head.appendChild(s);
  }

  if (!sitekey || !api) {
    disable('Kontaktformularen er ved at blive sat op og kan ikke bruges endnu.');
    return;
  }
  loadTurnstile();
  void newChallenge();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (!tsToken) {
      say('Vent et øjeblik, mens bot-tjekket bliver færdigt, og prøv igen.', 'err');
      return;
    }
    send.disabled = true;
    say('Sender …');
    const body = {
      name: field('name').value,
      email: field('email').value,
      subject: field('subject').value,
      message: field('message').value,
      page: field('page').value,
      website: field('website').value,
      answer: field('answer').value,
      token,
      turnstile: tsToken,
    };
    try {
      const r = await fetch(api + '/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const d = (await r.json()) as { ok: boolean; error?: string; message?: string };
      if (r.ok && d.ok) {
        form.reset();
        say('Tak! Din besked er sendt til redaktionen. Vi svarer så hurtigt som muligt.', 'ok');
        try { window.gtag?.('event', 'kontakt_sendt', { emne: body.subject }); } catch { /* ingen måling */ }
        return;
      }
      say(d.message ?? 'Beskeden kunne ikke sendes. Prøv igen.', 'err');
      if (d.error === 'answer') void newChallenge();
    } catch {
      say('Der var ingen forbindelse til serveren. Prøv igen om lidt.', 'err');
    } finally {
      send.disabled = false;
      tsToken = '';
      try { window.turnstile?.reset(tsId); } catch { /* ignorer */ }
    }
  });
}
