/* Byggesagstjek: personlig tjekliste fra ansøgning til ibrugtagning.
   Reglerne følger sidens guider. Opdatér datoerne her, når reglerne ændres. */
(function () {
  var root = document.getElementById('bt');
  if (!root) return;

  var Q = [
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
      ['nej', 'Nej']] }
  ];

  var state = { inst: [] };
  // Læs valg fra adressen, så en tjekliste kan deles
  try {
    var sp = new URLSearchParams(location.search);
    Q.forEach(function (q) {
      var v = sp.get(q.id);
      if (!v) return;
      if (q.multi) state[q.id] = v.split(',').filter(function (x) { return q.opts.some(function (o) { return o[0] === x; }); });
      else if (q.opts.some(function (o) { return o[0] === v; })) state[q.id] = v;
    });
  } catch (e) {}

  var form = root.querySelector('.bt-q');
  var out = root.querySelector('.bt-out');

  Q.forEach(function (q, i) {
    var fs = document.createElement('fieldset');
    fs.className = 'bt-fs';
    var lg = document.createElement('legend');
    lg.innerHTML = '<span class="bt-n">' + (i + 1) + '</span>' + q.t + (q.multi ? ' <small>(vælg gerne flere)</small>' : '');
    fs.appendChild(lg);
    var wrap = document.createElement('div');
    wrap.className = 'bt-opts';
    q.opts.forEach(function (o) {
      var lab = document.createElement('label');
      lab.className = 'bt-opt';
      var inp = document.createElement('input');
      inp.type = q.multi ? 'checkbox' : 'radio';
      inp.name = 'bt-' + q.id;
      inp.value = o[0];
      inp.checked = q.multi ? state.inst.indexOf(o[0]) > -1 : state[q.id] === o[0];
      inp.addEventListener('change', function () {
        if (q.multi) {
          state[q.id] = [].slice.call(form.querySelectorAll('input[name="bt-' + q.id + '"]:checked')).map(function (x) { return x.value; });
        } else state[q.id] = o[0];
        render();
      });
      lab.appendChild(inp);
      lab.appendChild(document.createTextNode(o[1]));
      wrap.appendChild(lab);
    });
    fs.appendChild(wrap);
    form.appendChild(fs);
  });

  function has(k) { return state.inst.indexOf(k) > -1; }

  function items() {
    var s = state, L = [];
    var ny = ['hus', 'etage', 'erhverv'].indexOf(s.type) > -1;
    var bolig = s.type === 'hus' || s.type === 'etage';
    var stor = s.m2 === 'stor';
    var anyInst = s.inst.length > 0;
    function add(fase, tag, t, d, href) { L.push({ fase: fase, tag: tag, t: t, d: d, href: href }); }

    // 1. Før ansøgning
    if (s.vand !== 'nej') add(1, 'vej', 'Tjek om grunden ligger i et potentielt fareområde',
      'Lovforslag L 22 lægger op til, at kommunen fra 1. januar 2027 skal tage stilling til fareområder for oversvømmelse og erosion, før der vedtages en lokalplan, og kan stille krav om sikring. Se statens kort over potentielle fareområder.', '/nyt-i-byggeriet.html#2026-10-l22');
    if (s.bh === 'prof' || s.bh === 'off' || s.bh === 'almen' || stor)
      add(1, 'anb', 'Overvej en bygherrerådgiver',
        'Ved større eller professionelle byggerier hjælper en bygherrerådgiver med byggeprogram, udbud, kontrolplaner og opfølgning.', '/raadgivning/bygherreraadgivning/');
    add(1, 'krav', 'Fastlæg konstruktionsklasse og brandklasse',
      'Klassen afgør, hvor meget der skal dokumenteres, og om der kræves certificeret statiker eller brandrådgiver (typisk ved klasse 3 og 4). Enfamiliehuse ligger typisk i de laveste klasser.', '/brandraadgivning.html');
    if (ny && s.m2 !== 'lille')
      add(1, 'krav', 'Klimakrav: LCA og grænseværdi',
        'Nybyggeri over 150 m² skal holde sig under en grænseværdi for klimaaftryk, og byggeprocessen har sin egen grænse. Beregningen skal tænkes ind fra skitsefasen, hvor valg af materialer betyder mest.', '/klimakrav-lca.html');
    else if (ny)
      add(1, 'anb', 'Tjek klimakravene',
        'Grænseværdierne for klimaaftryk gælder de fleste nye bygninger over 150 m². Tjek, om dit byggeri er omfattet.', '/klimakrav-lca.html');
    if (ny) add(1, 'krav', 'Energiramme og indeklima efter BR18',
      'Nye bygninger skal overholde bygningsreglementets energiramme og krav til indeklima.', '/raadgivning/energi-og-indeklima/');
    if (s.type === 'trans') add(1, 'krav', 'Energikrav ved transformation',
      'Siden 1. juni 2025 svarer energikravene ved transformation til kravene ved større renoveringer, ikke til nybyggeri.', '/nyt-i-byggeriet.html#2025-06-transformation');
    if (s.type === 'om') add(1, 'krav', 'Energikrav ved ombygning og tilbygning',
      'Ved tilbygning gælder krav til klimaskærmen, og ved ombygning skal udskiftede bygningsdele som udgangspunkt leve op til de gældende krav.', '/bygningsreglementet.html');
    if (s.type === 'erhverv' && s.m2 !== 'lille')
      add(1, 'vej', 'Solenergi på nye erhvervsbygninger',
        'EU’s bygningsdirektiv lægger op til krav om solenergi på nye offentlige bygninger og erhvervsbygninger over 250 m² fra 2027. Lovforslaget er ikke fremsat endnu. Byg taget, så det er klar til solceller.', '/nyt-i-byggeriet.html#2026-12-status');
    if ((s.type === 'erhverv' || s.type === 'etage') && !has('cts') && stor)
      add(1, 'vej', 'Bygningsautomatik',
        'Bygningsdirektivet lægger op til krav om bygningsautomatik i større bygninger. Overvej at planlægge CTS fra start.', '/nyt-i-byggeriet.html#2026-12-status');

    // 2. Under byggeriet
    add(2, 'krav', 'Kontrolplaner og dokumentation',
      'Konstruktioner og brand skal dokumenteres med kontrolplaner i et omfang, der afhænger af klassen. Saml dokumentationen løbende, så den er klar til færdigmeldingen.', '/kvalitetssikring.html');
    if (s.bh === 'off' || s.bh === 'almen')
      add(2, 'krav', 'Kvalitetssikring i offentligt og offentligt støttet byggeri',
        'Der gælder særlige regler om kvalitetssikring af byggearbejder, som blandt andet stiller krav til rådgivernes og entreprenørernes kvalitetssikring og til eftersyn.', '/kvalitetssikring.html');
    if (s.bh === 'prof' || s.bh === 'off' || s.bh === 'almen' || stor)
      add(2, 'anb', 'Udbudskontrolplan og fagtilsyn',
        'En udbudskontrolplan fastlægger, hvad entreprenøren skal kontrollere, og fagtilsynet følger op på pladsen.', '/kvalitetssikring.html');
    if (anyInst) add(2, 'anb', 'Funktionsafprøvning af installationerne',
      'Test, at ' + instTxt() + ' virker i alle driftssituationer, før bygningen afleveres.', '/funktionsafproevning.html');
    if (s.bh === 'off') add(2, 'anb', 'Performancetest',
      'Bygningsstyrelsen bruger performancetest i fem milepæle, koblet til betalingen. Metoden kan også bruges af andre offentlige bygherrer.', '/performancetest.html');
    if (has('cts') || (anyInst && (stor || s.bh === 'off')))
      add(2, 'anb', 'Commissioning',
        'Når flere tekniske systemer skal spille sammen, sikrer commissioning, at bygningen virker som bestilt, fra program til drift.', '/commissioning.html');

    // 3. Aflevering og færdigmelding
    add(3, 'anb', 'Aflevering med før-gennemgang',
      'Gennemgå byggeriet før afleveringen, og få KS-dokumentation, testrapporter og D&V-materiale overdraget.', '/aflevering.html');
    var fs = 'Erklæring om overensstemmelse med tilladelse og bygningsreglement, dokumentation for overholdelse' + (anyInst ? ' og en D&V-manual for installationerne' : '') + '.';
    add(3, 'krav', 'Færdigmelding efter BR18 § 40', fs, '/ibrugtagning.html#paragraf-40');
    if (s.bh === 'prof' && (bolig || s.type === 'trans')) {
      if (s.dato === 'foer')
        add(3, 'krav', 'Byggeskadeforsikring',
          'Professionelle bygherrer, der opfører boliger, skal tegne byggeskadeforsikring for sager søgt før 1. januar 2027 (med visse undtagelser) og dokumentere den ved færdigmelding.', '/nyt-i-byggeriet.html#2026-12-l77-vedtaget');
      else if (s.dato === 'efter')
        add(3, 'anb', 'Byggeskadeforsikring er frivillig',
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

  function instTxt() {
    var n = { vent: 'ventilationen', vp: 'varmepumpe og køling', cts: 'CTS-anlægget', sol: 'solcelleanlægget' };
    var a = state.inst.map(function (k) { return n[k]; });
    return a.length > 1 ? a.slice(0, -1).join(', ') + ' og ' + a[a.length - 1] : a[0];
  }

  var TAG = { krav: 'Krav', anb: 'Anbefalet', vej: 'På vej' };
  var FASE = ['', 'Før ansøgning og projektering', 'Under byggeriet', 'Aflevering og færdigmelding', 'Efter ibrugtagning'];
  function esc(x) { return x.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function render() {
    var need = Q.filter(function (q) { return !q.multi && !state[q.id]; });
    try {
      var sp = new URLSearchParams();
      Q.forEach(function (q) { var v = q.multi ? state[q.id].join(',') : state[q.id]; if (v) sp.set(q.id, v); });
      var qs = sp.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    } catch (e) {}
    if (need.length) {
      out.innerHTML = '<p class="bt-wait">Svar på ' + (need.length === 1 ? 'det sidste spørgsmål' : 'de ' + need.length + ' spørgsmål, der mangler') + ', så får du din tjekliste.</p>';
      return;
    }
    var L = items(), c = { krav: 0, anb: 0, vej: 0 };
    L.forEach(function (x) { c[x.tag]++; });
    var h = '<div class="bt-sum" role="status"><strong>Din tjekliste: ' + L.length + ' punkter</strong>' +
      '<span class="bt-tag krav">' + c.krav + ' krav</span><span class="bt-tag anb">' + c.anb + ' anbefalet</span>' +
      (c.vej ? '<span class="bt-tag vej">' + c.vej + ' på vej</span>' : '') + '</div>';
    for (var f = 1; f <= 4; f++) {
      var part = L.filter(function (x) { return x.fase === f; });
      if (!part.length) continue;
      h += '<h3 class="bt-fase">' + f + '. ' + FASE[f] + '</h3><ul class="bt-list">';
      part.forEach(function (x) {
        h += '<li><span class="bt-tag ' + x.tag + '">' + TAG[x.tag] + '</span><div><strong>' + esc(x.t) + '</strong><p>' + esc(x.d) +
          ' <a href="' + x.href + '">Læs mere</a></p></div></li>';
      });
      h += '</ul>';
    }
    h += '<div class="bt-act"><button type="button" class="bt-btn" data-a="print">Print eller gem som PDF</button>' +
      '<button type="button" class="bt-btn" data-a="link">Kopiér link til tjeklisten</button><span class="bt-ok" aria-live="polite"></span></div>' +
      '<p class="bt-note">Tjeklisten er vejledende og bygger på reglerne pr. 11. december 2026. "På vej" betyder forslag, der ikke er vedtaget. Kommunen og dine rådgivere afgør, hvad der gælder for netop dit byggeri.</p>';
    out.innerHTML = h;
  }

  out.addEventListener('click', function (e) {
    var b = e.target.closest('.bt-btn');
    if (!b) return;
    var ok = out.querySelector('.bt-ok');
    if (b.dataset.a === 'print') {
      document.body.classList.add('bt-printing');
      window.print();
      setTimeout(function () { document.body.classList.remove('bt-printing'); }, 500);
      track('print');
    } else {
      var url = location.href;
      var done = function () { ok.textContent = 'Link kopieret'; setTimeout(function () { ok.textContent = ''; }, 2500); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { ok.textContent = url; });
      else ok.textContent = url;
      track('link');
    }
  });
  function track(a) { try { if (window.gtag) gtag('event', 'byggetjek_' + a); } catch (e) {} }

  render();
})();
