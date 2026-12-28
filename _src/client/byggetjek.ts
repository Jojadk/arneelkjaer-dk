/* Byggesagstjek: personlig tjekliste fra ansøgning til ibrugtagning.
   Reglerne følger sidens guider. Opdatér teksterne her, når reglerne ændres. */
import { $, $$, api, esc } from './dom';

interface Bill { nr: string; samling: string; status?: string; updated?: string }

type Tag = 'krav' | 'anb' | 'vej';
interface Question { id: QId; t: string; multi?: boolean; opts: [string, string][] }
type QId = 'type' | 'bh' | 'dato' | 'm2' | 'inst' | 'vand';
interface Item { fase: 1 | 2 | 3 | 4; tag: Tag; t: string; d: string; href: string }
interface State { type?: string; bh?: string; dato?: string; m2?: string; vand?: string; inst: string[] }

const Q: Question[] = [
  { id: 'type', t: 'Hvad skal du bygge?', opts: [
    ['hus', 'Nyt enfamiliehus, rækkehus eller sommerhus'],
    ['etage', 'Nye etageboliger'],
    ['erhverv', 'Nyt erhverv, kontor eller institution'],
    ['om', 'Tilbygning eller ombygning'],
    ['trans', 'Transformation, fx kontor til bolig']] },
  { id: 'bh', t: 'Hvem er bygherre?', opts: [
    ['priv', 'Privatperson, til eget brug'],
    ['prof', 'Professionel bygherre eller investor'],
    ['almen', 'Almen boligorganisation'],
    ['off', 'Offentlig bygherre (stat, region, kommune)']] },
  { id: 'dato', t: 'Hvornår søges byggetilladelsen?', opts: [
    ['foer', 'Før 1. januar 2027'],
    ['efter', '1. januar 2027 eller senere']] },
  { id: 'm2', t: 'Hvor stort er byggeriet (etageareal)?', opts: [
    ['lille', 'Under 150 m²'],
    ['mellem', '150–1.000 m²'],
    ['stor', 'Over 1.000 m²']] },
  { id: 'inst', t: 'Hvilke installationer får byggeriet?', multi: true, opts: [
    ['vent', 'Mekanisk ventilation'],
    ['vp', 'Varmepumpe eller køling'],
    ['cts', 'CTS eller bygningsautomatik'],
    ['sol', 'Solceller']] },
  { id: 'vand', t: 'Ligger grunden lavt, kystnært eller tæt på et vandløb?', opts: [
    ['ja', 'Ja'],
    ['vedikke', 'Ved ikke'],
    ['nej', 'Nej']] },
];

const TAG: Record<Tag, string> = { krav: 'Krav', anb: 'Anbefalet', vej: 'På vej' };
const FASE = ['', 'Før ansøgning og projektering', 'Under byggeriet', 'Aflevering og færdigmelding', 'Efter ibrugtagning'];
const RULES_DATE = '28. december 2026';

const root = document.getElementById('bt');
if (root) init(root);

function init(root: HTMLElement) {
  const state: State = { inst: [] };
  /** Lovforslagenes status hentes fra sitets eget API (/api/lovforslag.json). */
  const bills = new Map<string, Bill>();
  const billNote = (nr: string) => {
    const b = bills.get(nr);
    return b?.status ? ` Status i Folketinget: ${b.status}${b.updated ? ' (' + b.updated.split('-').reverse().join('.') + ')' : ''}.` : '';
  };
  // Læs valg fra adressen, så en tjekliste kan deles
  const sp = new URLSearchParams(location.search);
  for (const q of Q) {
    const v = sp.get(q.id);
    if (!v) continue;
    const valid = (x: string) => q.opts.some((o) => o[0] === x);
    if (q.multi) state.inst = v.split(',').filter(valid);
    else if (valid(v)) (state as unknown as Record<string, string>)[q.id] = v;
  }

  const form = $<HTMLFormElement>('.bt-q', root)!;
  form.addEventListener('submit', (e) => e.preventDefault());
  const out = $<HTMLDivElement>('.bt-out', root)!;

  Q.forEach((q, i) => {
    const fs = document.createElement('fieldset');
    fs.className = 'bt-fs';
    const lg = document.createElement('legend');
    lg.innerHTML = `<span class="bt-n">${i + 1}</span>${q.t}${q.multi ? ' <small>(vælg gerne flere)</small>' : ''}`;
    fs.appendChild(lg);
    const wrap = document.createElement('div');
    wrap.className = 'bt-opts';
    for (const [val, label] of q.opts) {
      const lab = document.createElement('label');
      lab.className = 'bt-opt';
      const inp = document.createElement('input');
      inp.type = q.multi ? 'checkbox' : 'radio';
      inp.name = 'bt-' + q.id;
      inp.value = val;
      inp.checked = q.multi ? state.inst.includes(val) : (state as unknown as Record<string, string>)[q.id] === val;
      inp.addEventListener('change', () => {
        if (q.multi) state.inst = $$<HTMLInputElement>(`input[name="bt-${q.id}"]:checked`, form).map((x) => x.value);
        else (state as unknown as Record<string, string>)[q.id] = val;
        render();
      });
      lab.append(inp, document.createTextNode(label));
      wrap.appendChild(lab);
    }
    fs.appendChild(wrap);
    form.appendChild(fs);
  });

  const has = (k: string) => state.inst.includes(k);

  function instTxt(): string {
    const n: Record<string, string> = { vent: 'ventilationen', vp: 'varmepumpe og køling', cts: 'CTS-anlægget', sol: 'solcelleanlægget' };
    const a = state.inst.map((k) => n[k]);
    return a.length > 1 ? a.slice(0, -1).join(', ') + ' og ' + a[a.length - 1] : a[0];
  }

  function items(): Item[] {
    const s = state;
    const L: Item[] = [];
    const ny = ['hus', 'etage', 'erhverv'].includes(s.type ?? '');
    const bolig = s.type === 'hus' || s.type === 'etage';
    const stor = s.m2 === 'stor';
    const anyInst = s.inst.length > 0;
    const prof = s.bh === 'prof' || s.bh === 'off' || s.bh === 'almen' || stor;
    const add = (fase: Item['fase'], tag: Tag, t: string, d: string, href: string) => L.push({ fase, tag, t, d, href });

    // 1. Før ansøgning
    if (s.vand !== 'nej') add(1, 'krav', 'Tjek om grunden ligger i et potentielt fareområde',
      'Fra 1. januar 2027 skal kommunen tage stilling til fareområder for oversvømmelse og erosion, før der vedtages en lokalplan, og i landzone kan byggestart og ibrugtagning gøres betinget af sikring. Spørg kommunen tidligt, og se statens kort over potentielle fareområder.' + billNote('L 22'), '/nyt-i-byggeriet.html#2026-12-l22-vedtaget');
    if (prof) add(1, 'anb', 'Overvej en bygherrerådgiver',
      'Ved større eller professionelle byggerier hjælper en bygherrerådgiver med byggeprogram, udbud, kontrolplaner og opfølgning.', '/raadgivning/bygherreraadgivning/');
    add(1, 'krav', 'Fastlæg konstruktionsklasse og brandklasse',
      'Klassen afgør, hvor meget der skal dokumenteres, og om der kræves certificeret statiker eller brandrådgiver (typisk ved klasse 3 og 4). Enfamiliehuse ligger typisk i de laveste klasser.', '/brandraadgivning.html');
    if (ny && s.m2 !== 'lille') add(1, 'krav', 'Klimakrav: LCA og grænseværdi',
      'Nybyggeri over 150 m² skal holde sig under en grænseværdi for klimaaftryk, og byggeprocessen har sin egen grænse. Beregningen skal tænkes ind fra skitsefasen, hvor valg af materialer betyder mest.', '/klimakrav-lca.html');
    else if (ny) add(1, 'anb', 'Tjek klimakravene',
      'Grænseværdierne for klimaaftryk gælder de fleste nye bygninger over 150 m². Tjek, om dit byggeri er omfattet.', '/klimakrav-lca.html');
    if (ny) add(1, 'krav', 'Energiramme og indeklima efter BR18',
      'Nye bygninger skal overholde bygningsreglementets energiramme og krav til indeklima.', '/raadgivning/energi-og-indeklima/');
    if (s.type === 'trans') add(1, 'krav', 'Energikrav ved transformation',
      'Siden 1. juni 2025 svarer energikravene ved transformation til kravene ved større renoveringer, ikke til nybyggeri.', '/nyt-i-byggeriet.html#2025-06-transformation');
    if (s.type === 'om') add(1, 'krav', 'Energikrav ved ombygning og tilbygning',
      'Ved tilbygning gælder krav til klimaskærmen, og ved ombygning skal udskiftede bygningsdele som udgangspunkt leve op til de gældende krav.', '/bygningsreglementet.html');
    if (s.type === 'erhverv' && s.m2 !== 'lille') add(1, 'vej', 'Solenergi på nye erhvervsbygninger',
      'EU’s bygningsdirektiv lægger op til krav om solenergi på nye offentlige bygninger og erhvervsbygninger over 250 m² fra 2027. Lovforslaget er ikke fremsat endnu. Byg taget, så det er klar til solceller.', '/nyt-i-byggeriet.html#2026-12-status');
    if ((s.type === 'erhverv' || s.type === 'etage') && !has('cts') && stor) add(1, 'vej', 'Bygningsautomatik',
      'Bygningsdirektivet lægger op til krav om bygningsautomatik i større bygninger. Overvej at planlægge CTS fra start.', '/nyt-i-byggeriet.html#2026-12-status');

    // 2. Under byggeriet
    add(2, 'krav', 'Kontrolplaner og dokumentation',
      'Konstruktioner og brand skal dokumenteres med kontrolplaner i et omfang, der afhænger af klassen. Saml dokumentationen løbende, så den er klar til færdigmeldingen.', '/kvalitetssikring.html');
    if (s.bh === 'off' || s.bh === 'almen') add(2, 'krav', 'Kvalitetssikring i offentligt og offentligt støttet byggeri',
      'Der gælder særlige regler om kvalitetssikring af byggearbejder, som blandt andet stiller krav til rådgivernes og entreprenørernes kvalitetssikring og til eftersyn.', '/kvalitetssikring.html');
    if (prof) add(2, 'anb', 'Udbudskontrolplan og fagtilsyn',
      'En udbudskontrolplan fastlægger, hvad entreprenøren skal kontrollere, og fagtilsynet følger op på pladsen.', '/kvalitetssikring.html');
    if (anyInst) add(2, 'anb', 'Funktionsafprøvning af installationerne',
      `Test, at ${instTxt()} virker i alle driftssituationer, før bygningen afleveres.`, '/funktionsafproevning.html');
    if (s.bh === 'off') add(2, 'anb', 'Performancetest',
      'Bygningsstyrelsen bruger performancetest i fem milepæle, koblet til betalingen. Metoden kan også bruges af andre offentlige bygherrer.', '/performancetest.html');
    if (has('cts') || (anyInst && (stor || s.bh === 'off'))) add(2, 'anb', 'Commissioning',
      'Når flere tekniske systemer skal spille sammen, sikrer commissioning, at bygningen virker som bestilt, fra program til drift.', '/commissioning.html');

    // 3. Aflevering og færdigmelding
    add(3, 'anb', 'Aflevering med før-gennemgang',
      'Gennemgå byggeriet før afleveringen, og få KS-dokumentation, testrapporter og D&V-materiale overdraget.', '/aflevering.html');
    add(3, 'krav', 'Færdigmelding efter BR18 § 40',
      'Erklæring om overensstemmelse med tilladelse og bygningsreglement, dokumentation for overholdelse' + (anyInst ? ' og en D&V-manual for installationerne' : '') + '.', '/ibrugtagning.html#paragraf-40');
    if (s.bh === 'prof' && (bolig || s.type === 'trans')) {
      if (s.dato === 'foer') add(3, 'krav', 'Byggeskadeforsikring',
        'Professionelle bygherrer, der opfører boliger, skal tegne byggeskadeforsikring for sager søgt før 1. januar 2027 (med visse undtagelser) og dokumentere den ved færdigmelding.', '/nyt-i-byggeriet.html#2026-12-l77-vedtaget');
      else if (s.dato === 'efter') add(3, 'anb', 'Byggeskadeforsikring er frivillig',
        'For sager søgt fra 1. januar 2027 er forsikringen ikke længere et krav. Overvej, om den skal tilbydes købere eller lejere frivilligt.', '/nyt-i-byggeriet.html#2026-12-l77-vedtaget');
    }
    if (s.bh === 'almen') add(3, 'krav', 'Byggeskadefonden',
      'Almene boliger er dækket af Byggeskadefonden med 1- og 5-årseftersyn, ikke af den private byggeskadeforsikring.', '/ordbog.html#byggeskadeforsikring');
    add(3, 'krav', 'Ibrugtagningstilladelse',
      'Byggeriet må først tages i brug, når kommunen har givet ibrugtagningstilladelse. Planlæg færdigmeldingen i god tid før indflytning.', '/ibrugtagning.html');

    // 4. Drift
    add(4, 'krav', 'Korrekte oplysninger i BBR',
      'Ejeren har pligt til at give kommunen de rigtige oplysninger, så BBR passer med det færdige byggeri.', '/ibrugtagning.html');
    add(4, 'anb', 'Energimærke',
      'Energimærket kræves ved salg og udlejning. Afklar med en energikonsulent, hvornår dit byggeri skal mærkes.', '/energimaerke.html');
    add(4, 'anb', '1- og 5-årsgennemgang',
      'Indkald til gennemgang efter 1 og 5 år, så mangler bliver opdaget, mens entreprenøren stadig hæfter.', '/aflevering.html');
    add(4, 'anb', 'Vedligeholdelsesplan',
      'En plan for vedligehold fra første dag holder udgifterne nede og ejendommens værdi oppe.', '/bygningssyn-vedligeholdelsesplan.html');
    return L;
  }

  function render() {
    const missing = Q.filter((q) => !q.multi && !(state as unknown as Record<string, string | undefined>)[q.id]);
    try {
      const p = new URLSearchParams();
      for (const q of Q) {
        const v = q.multi ? state.inst.join(',') : (state as unknown as Record<string, string | undefined>)[q.id];
        if (v) p.set(q.id, v);
      }
      const qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    } catch {
      /* fx i en sandkasse uden history */
    }
    if (missing.length) {
      out.innerHTML = `<p class="bt-wait">Svar på ${missing.length === 1 ? 'det sidste spørgsmål' : `de ${missing.length} spørgsmål, der mangler`}, så får du din tjekliste.</p>`;
      return;
    }
    const L = items();
    const c: Record<Tag, number> = { krav: 0, anb: 0, vej: 0 };
    L.forEach((x) => c[x.tag]++);
    let h = `<div class="bt-sum" role="status"><strong>Din tjekliste: ${L.length} punkter</strong>`
      + `<span class="bt-tag krav">${c.krav} krav</span><span class="bt-tag anb">${c.anb} anbefalet</span>`
      + (c.vej ? `<span class="bt-tag vej">${c.vej} på vej</span>` : '') + '</div>';
    for (let f = 1; f <= 4; f++) {
      const part = L.filter((x) => x.fase === f);
      if (!part.length) continue;
      h += `<h3 class="bt-fase">${f}. ${FASE[f]}</h3><ul class="bt-list">`;
      for (const x of part) {
        h += `<li><span class="bt-tag ${x.tag}">${TAG[x.tag]}</span><div><strong>${esc(x.t)}</strong><p>${esc(x.d)} <a href="${x.href}">Læs mere</a></p></div></li>`;
      }
      h += '</ul>';
    }
    h += '<div class="bt-act"><button type="button" class="bt-btn" data-a="print">Print eller gem som PDF</button>'
      + '<button type="button" class="bt-btn" data-a="link">Kopiér link til tjeklisten</button><span class="bt-ok" aria-live="polite"></span></div>'
      + `<p class="bt-note">Tjeklisten er vejledende og bygger på reglerne pr. ${RULES_DATE}. "På vej" betyder forslag, der ikke er vedtaget. Kommunen og dine rådgivere afgør, hvad der gælder for netop dit byggeri.</p>`;
    out.innerHTML = h;
  }

  out.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('.bt-btn');
    if (!b) return;
    const ok = $('.bt-ok', out)!;
    if (b.dataset.a === 'print') {
      document.body.classList.add('bt-printing');
      window.print();
      setTimeout(() => document.body.classList.remove('bt-printing'), 500);
      track('print');
    } else {
      const done = () => { ok.textContent = 'Link kopieret'; setTimeout(() => { ok.textContent = ''; }, 2500); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, () => { ok.textContent = location.href; });
      else ok.textContent = location.href;
      track('link');
    }
  });

  render();
  api<{ lovforslag: Bill[] }>('lovforslag')
    .then((d) => { d.lovforslag.forEach((b) => bills.set(b.nr, b)); render(); })
    .catch(() => { /* uden API vises tjeklisten blot uden status */ });
}

function track(a: string) {
  try { window.gtag?.('event', 'byggetjek_' + a); } catch { /* ingen måling */ }
}
