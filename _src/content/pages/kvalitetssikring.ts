// Indhold for siden "kvalitetssikring". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <nav class="cxtrail" aria-label="Rækkefølgen i kvalitetssikringen af byggeriet">
    <a href="/kvalitetssikring.html" aria-current="page"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-shield"/></svg></span><span><small>1 · Kvalitetssikring</small>Kontrolplaner og fagtilsyn</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/funktionsafproevning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><span><small>2 · Test</small>Funktionsafprøvning</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/performancetest.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-medal"/></svg></span><span><small>3 · Verifikation</small>Performancetest</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/commissioning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-gauge"/></svg></span><span><small>4 · Overdragelse og drift</small>Commissioning</span></a>
  </nav>

  <h2 id="hvad">Hvad er kvalitetssikring i byggeriet?</h2>
  <p>Kvalitetssikring (KS) er de planlagte og systematiske aktiviteter, der skal sikre, at et byggeri bliver udført, som det er aftalt. Det handler om at forebygge fejl i stedet for at rette dem bagefter: at kontrollere materialer, når de modtages, at kontrollere arbejdet, mens det udføres, og at dokumentere, at kravene er opfyldt. Kvalitetssikringen går igennem hele byggesagen, fra bygherrens krav og rådgiverens projekt til entreprenørens udførelse og overdragelsen til drift.</p>
  <p>Omdrejningspunktet er kontrolplanerne. De beskriver, hvad der skal kontrolleres, hvordan, hvornår, af hvem og med hvilke kriterier. Når kontrolplanerne er gode, bliver fagtilsyn, <a href="/funktionsafproevning.html">funktionsafprøvning</a>, <a href="/performancetest.html">performancetest</a> og <a href="/commissioning.html">commissioning</a> meget lettere, fordi de bygger videre på en dokumenteret kvalitet.</p>

  <div class="callout"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-info"/></svg><div><strong>Bundlinjen</strong><p>Rådgiveren beskriver i udbudskontrolplanen, hvilke kontroller entreprenøren skal udføre. Entreprenøren laver ud fra den sin egen kontrolplan, udfører kontrollerne og dokumenterer dem. Fagtilsynet fører stikprøvekontrol på bygherrens vegne.</p></div></div>

  <h2 id="kontrolplaner">Kontrolplanerne og hvem der laver dem</h2>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">Plan</th><th scope="col">Udarbejdes af</th><th scope="col">Indhold</th></tr></thead>
      <tbody>
        <tr><td><strong>Bygherrens krav og KS-krav</strong></td><td>Bygherre, ofte med bygherrerådgiver</td><td>Krav til kvalitet, dokumentation og organisering af kvalitetssikringen</td></tr>
        <tr><td><strong>Projekteringskontrol</strong></td><td>Rådgiverne</td><td>Rådgivernes egen kontrol af projektet, fx tværfaglig koordinering og gennemgang af tegninger</td></tr>
        <tr><td><strong>Udbudskontrolplan</strong></td><td>Rådgiveren</td><td>De kontroller, entreprenøren mindst skal udføre. Indgår i udbudsmaterialet</td></tr>
        <tr><td><strong>Entreprenørens kontrolplan</strong></td><td>Entreprenøren</td><td>Den konkrete plan for modtage-, udførelses- og slutkontrol, bygget på udbudskontrolplanen</td></tr>
        <tr><td><strong>Tilsynsplan</strong></td><td>Fagtilsynet</td><td>Hvilke stikprøver og tilsyn rådgiveren fører på pladsen</td></tr>
        <tr><td><strong>Kontrolplaner efter BR18</strong></td><td>Statiker og brandrådgiver</td><td>Kontrol af konstruktioner og brandsikring i de klasser, hvor det kræves</td></tr>
      </tbody>
    </table>
  </div>

  <h2 id="udbudskontrolplan">Udbudskontrolplanen</h2>
  <p>Udbudskontrolplanen er rådgiverens beskrivelse af de kontroller, entreprenøren som minimum skal udføre. Den udarbejdes under projekteringen og lægges ud sammen med resten af udbudsmaterialet, så entreprenørerne kender kravene til kvalitetssikring, når de regner tilbud. Det gør kontrollen til en del af kontrakten, og entreprenøren kan ikke senere hævde, at kontrollerne var uforudsete.</p>
  <p>En god udbudskontrolplan fokuserer på de kritiske dele: arbejde, der skjules af senere arbejde, arbejde, der har betydning for de efterfølgende fag, og arbejde, der kan forkorte bygningens levetid, fx fugt- og vådrumssikring, brandlukninger, armering, tætning af klimaskærmen og installationer. For hver kontrol angives typisk:</p>
  <ul class="ilist">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-list"/></svg></span><div><strong>Emne og omfang</strong><p>Hvad der kontrolleres, og om det er en totalkontrol eller en stikprøve.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-ruler"/></svg></span><div><strong>Metode og kriterium</strong><p>Hvordan der kontrolleres, og hvornår kontrollen er bestået, fx med henvisning til standarder og tolerancer.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-calendar"/></svg></span><div><strong>Tidspunkt</strong><p>Hvornår kontrollen skal udføres, fx før arbejdet lukkes til.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-folder"/></svg></span><div><strong>Dokumentation</strong><p>Hvordan resultatet dokumenteres, fx med kontrolskema, måling eller fotos.</p></div></li>
  </ul>
  <p>Bygherrerådgiveren og de projekterende rådgivere bør sikre, at udbudskontrolplanen også omfatter de forudsætninger, der skal være på plads før <a href="/funktionsafproevning.html">funktionsafprøvning</a> og eventuel <a href="/performancetest.html">performancetest</a>, så kvalitetssikringen og testene hænger sammen.</p>

  <h2 id="entreprenoer">Entreprenørens kontrolplan og kontroltyper</h2>
  <p>Ud fra udbudskontrolplanen, bygherrens krav og sine egne procedurer udarbejder entreprenøren sin kontrolplan. Den skal normalt godkendes, før arbejdet går i gang, og opdateres undervejs. Kontrollerne falder i tre hovedtyper:</p>
  <div class="levels">
    <div><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-key"/></svg></span><strong>Modtagekontrol</strong><p>Kontrol af materialer og komponenter ved levering: er det det rigtige produkt, i den rigtige kvalitet og uden skader, og opbevares det korrekt?</p></div>
    <div><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-helmet"/></svg></span><strong>Udførelseskontrol</strong><p>Kontrol af arbejdet undervejs, særligt det, der skjules eller har betydning for de næste fag.</p></div>
    <div><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-clip-check"/></svg></span><strong>Slutkontrol</strong><p>Kontrol af det færdige arbejde, for installationer fx trykprøvning, indregulering og funktionsafprøvning.</p></div>
  </div>
  <p>Resultaterne registreres i kontrolskemaer med kontrolnummer, placering, resultat, eventuelle fotos og underskrift. Afvigelser registreres i en afvigelsesrapport med de korrigerende handlinger.</p>

  <aside class="case" aria-label="Eksempel"><p class="case-h">Et eksempel fra hverdagen</p><p>På et byggeri lukkes et etagedæk med gips, før nogen har kontrolleret brandlukningerne omkring rørgennemføringerne. Fagtilsynet opdager det ved en stikprøve to uger senere. Loftet skal åbnes igen. Havde kontrolplanen krævet kontrol før lukning, var fejlen fundet samme dag.</p></aside>

  <!--@ad-->

  <h2 id="projektgennemgang">Projektgennemgang</h2>
  <p>Før arbejdet går i gang, holdes en projektgennemgang, hvor rådgiveren og entreprenøren gennemgår projektet, kontrolplanen, arbejdsmetoder, risikable processer og grænseflader til andre fag. Projektgennemgangen er en af de mest effektive måder at fange misforståelser på, før de bliver til fejl på pladsen.</p>
  <p>Værdibyg anbefaler i sin vejledning om projektgennemgang, at den ses som en proces med flere møder og ikke som ét overleveringsmøde. Den holdes efter kontraktindgåelse og før udførelsen, med start- og slutdato i tidsplanen. Entreprenørerne bør sende spørgsmål og bemærkninger på forhånd, gerne som krav i udbuddet, og bygherren bør dele projektets risikoanalyse. Referatet skelner mellem nødvendig opretning af fejl i projektet, ændringer, som bygherren ønsker, og optimeringer, som entreprenøren foreslår, og aftalte ændringer føres i en ændringslog. Typiske faldgruber er en for overfladisk gennemgang, for dårlig forberedelse og manglende opfølgning.</p>

  <h2 id="fagtilsyn">Fagtilsynet og kvalitetssikringen</h2>
  <p>Fagtilsynet er rådgiverens kontrol på bygherrens vegne. Fagtilsynet gennemgår entreprenørens kontrolplan og KS-dokumentation, fører stikprøvekontrol efter sin tilsynsplan, deltager i test og registrerer afvigelser i tilsynsrapporter. Fagtilsynet overtager ikke entreprenørens ansvar for egen kvalitet, men det sikrer, at kvalitetssikringen faktisk bliver gennemført og dokumenteret. Læs mere om fagtilsynets rolle i testforløbet under <a href="/funktionsafproevning.html#fagtilsyn">funktionsafprøvning</a>.</p>
  <p>Værdibygs vejledning om fagtilsyn anbefaler blandt andet:</p>
  <ul>
    <li><strong>En projektspecifik tilsynsplan</strong>, der er klar før udbuddet, er målbar og fokuserer på grænseflader og risici.</li>
    <li><strong>Prioritering af det kritiske:</strong> personsikkerhed, lovkrav, kritiske funktioner, skjult arbejde, gentagne arbejder, grænseflader mellem fag, komplekse installationer, nye materialer og små tolerancer.</li>
    <li><strong>Førstegangsproduktion:</strong> en referenceudførelse af gentagne eller synlige arbejder, som alle parter godkender, før resten udføres.</li>
    <li><strong>Tilsyn i tide:</strong> planlagt med byggeledelsen, så kontrollen sker, før arbejdet lukkes til.</li>
    <li><strong>Klare tilsynsnotater</strong> med placering, tidspunkt, om arbejdet er godkendt, og henvisning til projektets krav. Et notat, der kun består af billeder, er ikke klart.</li>
    <li><strong>Klare grænser:</strong> fagtilsynet projekterer ikke, aftaler ikke ændringer direkte med håndværkerne og overtager ikke byggeledelsens styring af tid og økonomi.</li>
  </ul>

  <h2 id="dokumentation">KS-dokumentation ved aflevering</h2>
  <p>Ved afleveringen overdrager entreprenøren den samlede KS-dokumentation: udfyldte kontrolskemaer, afvigelsesrapporter, attester, testrapporter og garantier samt drifts- og vedligeholdelsesdokumentation. Dokumentationen er bygherrens bevis for, at byggeriet er udført som aftalt, og den er grundlaget for driften. Manglende KS-dokumentation er en mangel ved afleveringen på lige fod med fysiske fejl. En stor del af dokumentationen bruges også ved <a href="/ibrugtagning.html">færdigmeldingen til kommunen</a>.</p>

  <h2 id="offentligt">Kvalitetssikring i offentligt byggeri</h2>
  <p>I offentligt og offentligt støttet byggeri gælder der særlige regler om kvalitetssikring af byggearbejder, som blandt andet stiller krav til rådgivernes og entreprenørernes kvalitetssikring og dokumentation. Mange offentlige bygherrer, kommuner og regioner har desuden egne paradigmer og minimumskrav. I statens byggeri kombinerer Bygningsstyrelsen kvalitetssikringen med <a href="/performancetest.html">performancetest</a>, hvor KS-dokumentationen gennemgås som første del af hver test.</p>

  <div class="glbox">
    <p class="glbox-h"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-book"/></svg></span>Ord fra artiklen i ordbogen</p>
    <p class="glbox-l"><a href="/ordbog.html#ks">Kvalitetssikring</a> <a href="/ordbog.html#udbudskontrolplan">Udbudskontrolplan</a> <a href="/ordbog.html#kontrolplan">Kontrolplan</a> <a href="/ordbog.html#modtagekontrol">Modtagekontrol</a> <a href="/ordbog.html#udfoerelseskontrol">Udførelseskontrol</a> <a href="/ordbog.html#slutkontrol">Slutkontrol</a> <a href="/ordbog.html#projektgennemgang">Projektgennemgang</a> <a href="/ordbog.html#tilsynsplan">Tilsynsplan</a> <a href="/ordbog.html#tilsynsrapport">Tilsynsrapport</a> <a href="/ordbog.html#fagtilsyn">Fagtilsyn</a> <a href="/ordbog.html#ks-dokumentation">KS-dokumentation</a> <a href="/ordbog.html#afvigelseslog">Afvigelseslog</a> <a href="/ordbog.html#foerstegangsproduktion">Førstegangsproduktion</a> <a href="/ordbog.html#tilsynsnotat">Tilsynsnotat</a> <a href="/ordbog.html#aendringslog">Ændringslog</a> <a href="/ordbog.html#vaerdibyg">Værdibyg</a></p>
  </div>

  <h2 id="branchen">Branchens vejledninger: Værdibyg og Bygherreforeningen</h2>
  <p>Værdibyg er et fælles udviklingsprojekt mellem byggeriets organisationer: Bygherreforeningen, Dansk Byggeri, Danske Arkitektvirksomheder, Foreningen af Rådgivende Ingeniører, TEKNIQ Arbejdsgiverne og BAT-Kartellet. Formålet er at forbedre byggeprocesserne, især i faseskift og grænseflader, hvor værdi ofte går tabt. Værdibyg har udgivet gratis vejledninger om blandt andet kvalitetssikring, projektgennemgang, fagtilsyn, afleveringsprocessen, commissioning-processen, udbud og aftaler, effektiv prækvalifikation og kvalitet som tildelingskriterium.</p>
  <p>Bygherreforeningen er interesseorganisation for professionelle bygherrer og er med bag Værdibyg. Foreningen arbejder for bedre bygherrerollen, blandt andet med fokus på kvalitet, test og dokumentation af, at byggerierne lever op til kravene.</p>

  <h2 id="faq">Ofte stillede spørgsmål</h2>
  <details><summary>Hvad er en udbudskontrolplan?</summary><p>Rådgiverens beskrivelse af de kontroller, entreprenøren mindst skal udføre. Den indgår i udbudsmaterialet, så kontrollerne er en del af kontrakten.</p></details>
  <details><summary>Hvad er forskellen på udbudskontrolplan og kontrolplan?</summary><p>Udbudskontrolplanen er rådgiverens minimumskrav i udbuddet. Kontrolplanen er entreprenørens konkrete plan for, hvordan kontrollerne udføres og dokumenteres.</p></details>
  <details><summary>Hvem har ansvaret for kvaliteten?</summary><p>Entreprenøren har ansvaret for at levere et korrekt arbejde og dokumentere det. Rådgiveren har ansvaret for projektet og fagtilsynet, og bygherren for at stille kravene.</p></details>
  <details><summary>Hvad er modtagekontrol?</summary><p>Kontrol af materialer og komponenter, når de leveres, så fejl opdages, før de bygges ind.</p></details>

  <h2 id="laes-ogsaa">Læs også</h2>
  <div class="related">
    <a href="/funktionsafproevning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><strong>Funktionsafprøvning</strong><span>Næste trin: test af installationerne</span></a>
    <a href="/raadgivning/bygherreraadgivning/"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-briefcase"/></svg></span><strong>Bygherrerådgivning</strong><span>Krav til kvalitetssikring i udbuddet</span></a>
  </div>
`;
