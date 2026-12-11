/* Forsiden: faneblade med rådgivertyper og tjeklisten før første møde. */
import { $$ } from '../dom';

interface Area { ic: string; t: string; h: string; p: string; what: string[]; when: string[] }

const AREAS: Area[] = [
  { ic: 'i-beam', t: 'Ingeniør', h: 'Rådgivende ingeniør', p: 'Står for de tekniske løsninger: konstruktioner, installationer, energi, brand og indeklima.',
    what: ['Statiske beregninger og konstruktioner', 'VVS, ventilation og el', 'Energi- og klimaberegninger', 'Brandteknisk dimensionering'],
    when: ['Ombygning af bærende dele', 'Nybyggeri og tilbygning', 'Energirenovering', 'Større renoveringer'] },
  { ic: 'i-compass', t: 'Arkitekt', h: 'Arkitekt', p: 'Former byggeriet: planløsning, udseende, lys, materialer og samspillet med omgivelserne.',
    what: ['Skitser og planløsninger', 'Tegninger til byggetilladelse', 'Materiale- og farvevalg', 'Lokalplaner og arkitektonisk kvalitet'],
    when: ['Nyt hus eller tilbygning', 'Ændring af facader', 'Større indretningsprojekter', 'Projekter i bevaringsværdige områder'] },
  { ic: 'i-helmet', t: 'Bygningskonstruktør', h: 'Bygningskonstruktør', p: 'Bindeleddet mellem tegnebord og byggeplads, med fokus på detaljer og praktisk udførelse.',
    what: ['Detailtegninger og beskrivelser', 'Byggeledelse og tilsyn', 'Udbud og tilbudsindhentning', 'Økonomistyring'],
    when: ['Mindre ombygninger', 'Renovering af boliger', 'Tilsyn med håndværkere', 'Projekter, der skal i udbud'] },
  { ic: 'i-pin', t: 'Landinspektør', h: 'Landinspektør', p: 'Ekspert i grunde, skel og matrikler.',
    what: ['Skelafsætning og opmåling', 'Udstykning og sammenlægning', 'Servitutter og tinglysning', 'Afsætning af byggeriet på grunden'],
    when: ['Byggeri tæt på skel', 'Udstykning af grund', 'Tvivl om skellets placering', 'Nybyggeri på ny grund'] },
  { ic: 'i-leaf', t: 'Energi', h: 'Energi- og bæredygtighedsrådgiver', p: 'Regner på energiforbrug, klimaaftryk og driftsøkonomi.',
    what: ['Energimærkning', 'Livscyklusvurdering (LCA)', 'Valg af varmekilde', 'Bæredygtighedscertificering'],
    when: ['Nybyggeri med klimakrav', 'Energirenovering', 'Salg af bolig (energimærke)', 'Ønske om lavere driftsudgifter'] },
  { ic: 'i-briefcase', t: 'Bygherrerådgiver', h: 'Bygherrerådgiver', p: 'Varetager bygherrens interesser og styrer projektet på bygherrens vegne, især ved større byggerier.',
    what: ['Byggeprogram og behovsanalyse', 'Valg og udbud af rådgivere', 'Projekt- og økonomistyring', 'Kvalitetssikring'],
    when: ['Større eller komplekse projekter', 'Offentlige byggerier', 'Bygherrer uden byggefaglig erfaring', 'Projekter med mange parter'] },
];

const svg = (id: string) => `<svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#${id}"/></svg>`;
const li = (a: string[]) => a.map((x) => `<li>${x}</li>`).join('');

/* ---------- Rådgivertyper ---------- */
const tabs = document.getElementById('tabs');
const panel = document.getElementById('tabpanel');
if (tabs && panel) {
  const showTab = (i: number) => {
    Array.from(tabs.children).forEach((b, j) => {
      b.setAttribute('aria-selected', String(j === i));
      (b as HTMLElement).tabIndex = j === i ? 0 : -1;
    });
    const a = AREAS[i];
    panel.innerHTML = `<div class="h-ico"><span class="ico-badge">${svg(a.ic)}</span><h3>${a.h}</h3></div><p style="margin:0;color:var(--muted)">${a.p}</p>`
      + `<div class="two"><div><div class="lbl">Typiske opgaver</div><ul>${li(a.what)}</ul></div>`
      + `<div><div class="lbl">Relevant ved</div><ul>${li(a.when)}</ul></div></div>`;
  };
  AREAS.forEach((a, i) => {
    const b = document.createElement('button');
    b.className = 'tab';
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.innerHTML = `${svg(a.ic)}<span>${a.t}</span>`;
    b.addEventListener('click', () => showTab(i));
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + AREAS.length) % AREAS.length;
      showTab(n);
      (tabs.children[n] as HTMLElement).focus();
    });
    tabs.appendChild(b);
  });
  showTab(0);
}

/* ---------- Tjekliste (huskes i browseren) ---------- */
const ITEMS = ['Beskrivelse af projektet og dine ønsker', 'Budget og ønsket tidsplan', 'Adresse og BBR-oplysninger', 'Eksisterende tegninger', 'Billeder af bygningen', 'Spørgsmål til rådgiveren', 'Overvejelse om hvilke faser rådgiveren skal med i'];
const KEY = 'rg_checklist';
const cl = document.getElementById('cl');
if (cl) {
  let saved: Record<number, boolean> = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { saved = {}; }
  const upd = () => {
    const n = $$('input:checked', cl).length;
    const count = document.getElementById('clCount');
    const bar = document.getElementById('clBar');
    if (count) count.textContent = `${n} af ${ITEMS.length}`;
    if (bar) bar.style.width = (n / ITEMS.length) * 100 + '%';
  };
  ITEMS.forEach((t, i) => {
    const el = document.createElement('li');
    el.innerHTML = `<label><input type="checkbox"${saved[i] ? ' checked' : ''}><span>${t}</span></label>`;
    el.querySelector('input')!.addEventListener('change', (e) => {
      saved[i] = (e.target as HTMLInputElement).checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* privat vindue */ }
      upd();
    });
    cl.appendChild(el);
  });
  upd();
}
