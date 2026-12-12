/* Fælles funktioner for alle sider */
import { $, $$ } from './dom';
import './feedback';

/* E-mail samles først i browseren, så spam-robotter ikke kan læse den i kildekoden */
const mail = ['forvirring', 'smudsigere4x'].join('-') + String.fromCharCode(64) + ['icloud', 'com'].join('.');
$$<HTMLAnchorElement>('a.js-mail').forEach((a) => {
  const q: string[] = [];
  const subject = a.getAttribute('data-subject');
  const body = a.getAttribute('data-body');
  if (subject) q.push('subject=' + encodeURIComponent(subject));
  if (body) q.push('body=' + encodeURIComponent(body));
  a.href = 'mai' + 'lto:' + mail + (q.length ? '?' + q.join('&') : '');
  if (a.hasAttribute('data-show')) a.textContent = mail;
});

/*
  AdSense-pladser
  ---------------
  Indsæt slot-ID'er fra AdSense (Annoncer > Efter annonceenhed) herunder.
  Så længe et felt er tomt, fjernes pladserne, og Googles Auto-annoncer
  placerer selv annoncerne.
    top     = vandret banner under sidehovedet
    inline  = annoncer inde i teksten
    sidebar = annonce i højre side
*/
const AD_SLOTS: Record<'top' | 'inline' | 'sidebar', string> = { top: '', inline: '', sidebar: '' };
$$('ins.adsbygoogle').forEach((ins) => {
  const pos = ins.closest('aside') ? 'sidebar' : ins.getAttribute('data-ad-format') === 'horizontal' ? 'top' : 'inline';
  const slot = AD_SLOTS[pos];
  const box = ins.closest('.ad') || ins;
  if (!/^\d{6,}$/.test(slot)) {
    box.remove();
    return;
  }
  ins.setAttribute('data-ad-slot', slot);
  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch {
    /* AdSense ikke indlæst */
  }
});

/* Hovedmenu: mobilmenu og "Emner"-panel */
const btn = $<HTMLButtonElement>('.menu-btn');
const mnav = document.getElementById('mainnav');
const trig = $<HTMLButtonElement>('.mn-trigger');
const panel = document.getElementById('mn-emner');
const mq = window.matchMedia('(max-width:860px)');

function setMobile(open: boolean) {
  if (!btn || !mnav) return;
  btn.setAttribute('aria-expanded', String(open));
  const label = btn.querySelector('.mb-label');
  if (label) label.textContent = open ? 'Luk' : 'Menu';
  mnav.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
}
function setPanel(open: boolean) {
  if (!trig || !panel) return;
  trig.setAttribute('aria-expanded', String(open));
  panel.classList.toggle('open', open);
}
btn?.addEventListener('click', () => setMobile(btn.getAttribute('aria-expanded') !== 'true'));
trig?.addEventListener('click', (e) => {
  e.stopPropagation();
  setPanel(trig.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', (e) => {
  if (panel?.classList.contains('open') && !panel.contains(e.target as Node)) setPanel(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (panel?.classList.contains('open')) { setPanel(false); trig?.focus(); }
  if (mnav?.classList.contains('open')) { setMobile(false); btn?.focus(); }
});
mnav?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) { setMobile(false); setPanel(false); }
});
mq.addEventListener('change', () => { setMobile(false); setPanel(false); });

/* Til toppen-knap og læse-fremskridt */
const toTop = document.createElement('button');
toTop.className = 'totop';
toTop.type = 'button';
toTop.setAttribute('aria-label', 'Til toppen af siden');
toTop.innerHTML = '<svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-arrow-up"/></svg>';
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.body.appendChild(toTop);

let bar: HTMLDivElement | null = null;
if (document.querySelector('article')) {
  bar = document.createElement('div');
  bar.className = 'readbar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
}
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  toTop.classList.toggle('show', y > 600);
  if (bar && h > 0) bar.style.width = Math.min(100, (y / h) * 100) + '%';
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

/* Marker aktivt afsnit i indholdsfortegnelsen */
const tocLinks = $$<HTMLAnchorElement>('.toc a[href^="#"]');
if (tocLinks.length && 'IntersectionObserver' in window) {
  const map = new Map<string, HTMLAnchorElement>();
  tocLinks.forEach((l) => map.set((l.getAttribute('href') || '').slice(1), l));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const link = map.get(en.target.id);
      if (en.isIntersecting && link) {
        tocLinks.forEach((l) => l.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  map.forEach((_l, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}
