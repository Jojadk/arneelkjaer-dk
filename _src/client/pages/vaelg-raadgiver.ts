/* Værktøjet "Hvilken rådgiver skal jeg bruge?" */

interface Advisor { t: string; i: string; h: string; d: string }
interface Project { id: string; t: string; i: string; r: string[]; req: string[]; links: [string, string][] }
interface Owner { id: 'privat' | 'forening' | 'prof' | 'off'; t: string; i: string }

const ICON = (i: string) => `<span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#${i}"/></svg></span>`;

const R: Record<string, Advisor> = {
  ing: { t: 'Rådgivende ingeniør (konstruktioner)', i: 'i-beam', h: '/raadgivning/konstruktioner/', d: 'Beregner bærende konstruktioner og laver statisk dokumentation.' },
  ark: { t: 'Arkitekt', i: 'i-compass', h: '/#raadgivere', d: 'Former byggeriet, planløsningen og myndighedsprojektet.' },
  inst: { t: 'Installationsingeniør', i: 'i-pipe', h: '/raadgivning/installationsteknik/', d: 'Projekterer varme, ventilation, vand, afløb og el.' },
  energi: { t: 'Energirådgiver eller energikonsulent', i: 'i-energy-label', h: '/raadgivning/energi-og-indeklima/', d: 'Energiberegninger, energimærke og forslag til forbedringer.' },
  lca: { t: 'LCA- og bæredygtighedsrådgiver', i: 'i-cycle', h: '/klimakrav-lca.html', d: 'Beregner klimaaftrykket og hjælper med at nå grænseværdien.' },
  land: { t: 'Landinspektør', i: 'i-pin', h: '/#raadgivere', d: 'Skel, opmåling, udstykning og afsætning af byggeriet.' },
  geo: { t: 'Geoteknisk rådgiver', i: 'i-drill', h: '/raadgivning/byggemodning/#faser', d: 'Undersøger jorden, så fundamenterne kan dimensioneres.' },
  fysik: { t: 'Ingeniør eller bygningskonstruktør med bygningsfysik', i: 'i-house-search', h: '/indeklima.html', d: 'Finder årsagen til fugt, skimmel og revner og foreslår udbedring.' },
  tdd: { t: 'Rådgiver til teknisk due diligence', i: 'i-house-search', h: '/teknisk-due-diligence.html', d: 'Gennemgår ejendommens stand, risici og fremtidige udgifter før køb.' },
  syn: { t: 'Byggesagkyndig til bygningssyn', i: 'i-clip-check', h: '/bygningssyn-vedligeholdelsesplan.html', d: 'Registrerer bygningens tilstand og laver vedligeholdelsesplan.' },
  bhr: { t: 'Bygherrerådgiver', i: 'i-briefcase', h: '/raadgivning/bygherreraadgivning/', d: 'Varetager dine interesser med byggeprogram, udbud og kontrol.' },
  brand: { t: 'Certificeret brandrådgiver', i: 'i-flame', h: '/brandraadgivning.html', d: 'Krævet i brandklasse 2–4.' },
  cx: { t: 'Commissioning-leder', i: 'i-gauge', h: '/commissioning.html', d: 'Sikrer, at de tekniske anlæg testes og virker sammen.' },
  anlaeg: { t: 'Anlægsingeniør', i: 'i-map', h: '/raadgivning/byggemodning/', d: 'Projekterer veje, kloak og regnvandshåndtering.' },
  konstruktoer: { t: 'Bygningskonstruktør', i: 'i-helmet', h: '/karriere.html#uddannelser', d: 'Detailprojektering, udbud og byggeledelse ved mindre projekter.' },
};

const P: Project[] = [
  { id: 'vaeg', t: 'Fjerne eller ændre bærende væg', i: 'i-beam', r: ['ing'], req: ['Ofte krav om byggetilladelse eller anmeldelse og statisk dokumentation.'], links: [['/raadgivning/konstruktioner/#vaeg', 'Når du vil fjerne en bærende væg']] },
  { id: 'tilbyg', t: 'Tilbygning eller ny etage', i: 'i-roof', r: ['ark', 'ing', 'energi'], req: ['Kræver normalt byggetilladelse.', 'Tjek lokalplan, bebyggelsesprocent og afstand til skel.', 'Konstruktionsklasse og evt. statiker afgøres af ingeniøren.'], links: [['/bygningsreglementet.html#bebyggelse', 'Bebyggelsesregler']] },
  { id: 'nyt', t: 'Bygge nyt hus eller ny bygning', i: 'i-house-bolt', r: ['ark', 'ing', 'inst', 'lca', 'geo', 'land'], req: ['Byggetilladelse er nødvendig.', 'Livscyklusvurdering (LCA) og grænseværdi for klimaaftryk.', 'Energiramme og energimærke ved ibrugtagning.', 'Færdigmelding og ibrugtagningstilladelse.'], links: [['/klimakrav-lca.html', 'Klimakrav og LCA'], ['/ibrugtagning.html', 'Færdigmelding og ibrugtagning']] },
  { id: 'energi', t: 'Energirenovering', i: 'i-energy-label', r: ['energi', 'inst'], req: ['Sjældent krav om byggetilladelse, men tjek ved ændring af facader eller tag.', 'Ved udskiftning af bygningsdele gælder bygningsreglementets energikrav.', 'Tænk ventilation med, så indeklimaet ikke forringes.'], links: [['/energimaerke.html', 'Energimærke'], ['/raadgivning/energi-og-indeklima/#renovering', 'Energirenovering']] },
  { id: 'fugt', t: 'Fugt, skimmel eller revner', i: 'i-crack', r: ['fysik'], req: ['Find årsagen før udbedring, ellers kommer skaden ofte igen.', 'Ved revner i bærende dele bør en konstruktionsingeniør se på det.'], links: [['/indeklima.html#forbedr', 'Godt indeklima']] },
  { id: 'inst', t: 'Nyt varme- eller ventilationsanlæg', i: 'i-pipe', r: ['inst'], req: ['Nye anlæg skal funktionsafprøves før ibrugtagning.', 'Indregulering er afgørende for komfort og energiforbrug.'], links: [['/funktionsafproevning.html', 'Funktionsafprøvning']] },
  { id: 'koeb', t: 'Køb af ejendom', i: 'i-key', r: ['tdd'], req: ['Tjek BBR, byggesager og eventuelle uafsluttede tilladelser.', 'Ved private boliger: læs tilstandsrapporten og overvej en købergennemgang.'], links: [['/teknisk-due-diligence.html', 'Teknisk due diligence'], ['/ibrugtagning.html#bbr', 'BBR']] },
  { id: 'drift', t: 'Vedligeholdelse af ejendom eller forening', i: 'i-clip-check', r: ['syn'], req: ['Lav en vedligeholdelsesplan, så de store udgifter kan forudses.'], links: [['/bygningssyn-vedligeholdelsesplan.html', 'Bygningssyn og vedligeholdelsesplan']] },
  { id: 'byggemodning', t: 'Udstykning eller byggemodning', i: 'i-map', r: ['land', 'anlaeg', 'geo'], req: ['Afklar lokalplan og zonestatus.', 'Planlæg regnvand og kloak tidligt, fx med LAR.'], links: [['/raadgivning/byggemodning/', 'Byggemodning']] },
  { id: 'stort', t: 'Større byggeri eller ombygning', i: 'i-building', r: ['bhr', 'ark', 'ing', 'inst', 'brand', 'cx'], req: ['Valg af entrepriseform og udbud.', 'Kvalitetssikring med udbudskontrolplan og fagtilsyn.', 'Brandklasse og konstruktionsklasse afgør krav til certificerede rådgivere.', 'Funktionsafprøvning, aflevering og færdigmelding skal planlægges.'], links: [['/entrepriseformer.html', 'Entrepriseformer'], ['/kvalitetssikring.html', 'Kvalitetssikring']] },
];

const O: Owner[] = [
  { id: 'privat', t: 'Privat boligejer', i: 'i-owner' },
  { id: 'forening', t: 'Ejer-, andels- eller boligforening', i: 'i-users' },
  { id: 'prof', t: 'Virksomhed eller professionel bygherre', i: 'i-briefcase' },
  { id: 'off', t: 'Offentlig bygherre', i: 'i-stamp' },
];

const pEl = document.getElementById('projects');
const oEl = document.getElementById('owners');
const out = document.getElementById('result');

if (pEl && oEl && out) {
  const sel = new Set<string>();
  let owner: Owner['id'] = 'privat';

  const render = () => {
    const ch = P.filter((p) => sel.has(p.id));
    if (!ch.length) {
      out.innerHTML = '<p class="empty">Vælg mindst ét projekt for at se, hvilke rådgivere og krav der typisk er relevante.</p>';
      return;
    }
    const rs: string[] = [];
    const req: string[] = [];
    let links: [string, string][] = [];
    for (const p of ch) {
      p.r.forEach((k) => { if (!rs.includes(k)) rs.push(k); });
      p.req.forEach((x) => { if (!req.includes(x)) req.push(x); });
      links.push(...p.links);
    }
    if (owner === 'privat' && !rs.includes('bhr') && ch.length > 1) req.push('Har du flere projekter på én gang, kan det betale sig at samle rådgivningen hos én rådgiver.');
    if (owner === 'forening') {
      if (!rs.includes('syn')) rs.push('syn');
      req.push('Almene boligafdelinger har faste krav om bygningssyn og en vedligeholdelsesplan over mindst 30 år.');
    }
    if (owner === 'prof' || owner === 'off') {
      if (!rs.includes('bhr')) rs.unshift('bhr');
      if (!rs.includes('cx') && ch.some((p) => ['nyt', 'stort', 'inst'].includes(p.id))) rs.push('cx');
      req.push('Stil krav til kvalitetssikring, funktionsafprøvning og dokumentation allerede i udbuddet.');
      links.push(['/kvalitetssikring.html#udbudskontrolplan', 'Udbudskontrolplan']);
    }
    if (owner === 'off') {
      req.push('IKT-bekendtgørelsen gælder ved entreprisesummer over 5 mio. kr. (statsligt) eller 20 mio. kr. (kommunalt og regionalt).');
      req.push('I statens byggeri bruges ofte Bygningsstyrelsens performancetest.');
      links.push(['/ikt.html#projekt', 'IKT i offentligt byggeri'], ['/performancetest.html', 'Performancetest']);
    }
    const seen = new Set<string>();
    links = links.filter(([h]) => (seen.has(h) ? false : (seen.add(h), true)));

    let h = '<h3 class="tool-h">Rådgivere, du sandsynligvis får brug for</h3><ul class="tool-r">';
    for (const k of rs) { const r = R[k]; h += `<li><a href="${r.h}">${ICON(r.i)}<span><strong>${r.t}</strong><small>${r.d}</small></span></a></li>`; }
    h += '</ul><h3 class="tool-h">Det skal du være opmærksom på</h3><ul class="tool-q">';
    for (const x of req) h += `<li>${x}</li>`;
    h += '</ul><h3 class="tool-h">Næste skridt</h3><ol class="tool-s"><li>Beskriv projektet kort: hvad, hvor, hvornår og dit budget.</li><li>Find tegninger, BBR-oplysninger og fotos frem.</li><li>Spørg kommunen, om projektet kræver byggetilladelse eller anmeldelse.</li><li>Indhent 2–3 tilbud på samme grundlag. Se <a href="/hvad-koster-raadgivning.html">hvad rådgivning koster</a>.</li></ol>';
    h += `<h3 class="tool-h">Læs videre</h3><p class="tool-l">${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}</p>`;
    out.innerHTML = h;
  };

  for (const p of P) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'topt';
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `${ICON(p.i)}<span>${p.t}</span>`;
    b.addEventListener('click', () => {
      if (sel.has(p.id)) sel.delete(p.id); else sel.add(p.id);
      b.setAttribute('aria-pressed', String(sel.has(p.id)));
      render();
    });
    pEl.appendChild(b);
  }
  for (const o of O) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'topt';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(o.id === owner));
    b.innerHTML = `${ICON(o.i)}<span>${o.t}</span>`;
    b.addEventListener('click', () => {
      owner = o.id;
      Array.from(oEl.children).forEach((c) => c.setAttribute('aria-checked', 'false'));
      b.setAttribute('aria-checked', 'true');
      render();
    });
    oEl.appendChild(b);
  }
}
