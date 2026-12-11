// Indhold for siden "performancetest". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <nav class="cxtrail" aria-label="Rækkefølgen i kvalitetssikringen af byggeriet">
    <a href="/kvalitetssikring.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-shield"/></svg></span><span><small>1 · Kvalitetssikring</small>Kontrolplaner og fagtilsyn</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/funktionsafproevning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><span><small>2 · Test</small>Funktionsafprøvning</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/performancetest.html" aria-current="page"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-medal"/></svg></span><span><small>3 · Verifikation</small>Performancetest</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/commissioning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-gauge"/></svg></span><span><small>4 · Overdragelse og drift</small>Commissioning</span></a>
  </nav>

  <h2 id="hvad">Hvad er Bygningsstyrelsens performancetest?</h2>
  <p>Bygningsstyrelsen, der bygger og driver statens ejendomme, oplevede som mange andre bygherrer, at nye bygninger ikke altid levede op til kravene, når de blev taget i brug. Energiforbruget var højere end beregnet, indeklimaet svingede, og fejl i installationerne blev først opdaget i driften. Derfor udviklede styrelsen performancetesten: en metode til at efterprøve, at bygningen teknisk fungerer og opfylder de aftalte krav, især til energi og indeklima.</p>
  <p>Performancetesten kommer efter <a href="/funktionsafproevning.html">funktionsafprøvningen</a>: den forudsætter, at de enkelte anlæg er afprøvet, og den går forud for den afsluttende <a href="/commissioning.html">commissioning</a> og overdragelse til drift. Performancetesten blev offentliggjort i 2015 og er siden blevet udbygget og opdateret. Den består af en række testprotokoller, der beskriver, præcis hvordan hvert anlæg eller hver funktion testes, og hvad der skal til for at bestå. Det særlige er, at testene er bundet til faste milepæle i byggeriet og til entreprenørens betaling.</p>

  <div class="callout"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-info"/></svg><div><strong>I én sætning</strong><p>Performancetesten er stikprøver i fem milepæle, fra de første forsyninger er tændt til prøvedrift. En del af betalingen frigives først, når milepælens test er bestået. Det gør kravene til energi og indeklima økonomisk og juridisk bindende.</p></div></div>

  <h2 id="milepaele">De fem milepæle</h2>
  <p>Testene er organiseret i fem milepæle, der følger byggeriets fremdrift. En milepæl kan først bestås, når de foregående er godkendt, fordi de senere test bygger på, at det grundlæggende er i orden.</p>
  <ol class="milestones">
    <li><span class="ms-n">1</span><div><strong>Aktive hovedforsyninger</strong><p>Hovedforsyningerne af el, varme, vand og ventilation er etableret og i drift.</p></div></li>
    <li><span class="ms-n">2</span><div><strong>Mekanisk og elektrisk komplet</strong><p>Installationerne er færdigmonteret og tilsluttet, så de kan sættes i drift og afprøves.</p></div></li>
    <li><span class="ms-n">3</span><div><strong>Brandsikkerhed, indregulering og CTS-integration</strong><p>Brandtekniske funktioner afprøves, anlæggene er indreguleret, og de er integreret i CTS-anlægget.</p></div></li>
    <li><span class="ms-n">4</span><div><strong>Energieffektivitet, indeklima og klimaskærm</strong><p>Stikprøver på de mest komplekse og tværfaglige sammenhænge: energieffektivitet, akustik, termisk komfort, belysning og klimaskærm samt laboratorie- og procesinstallationer.</p></div></li>
    <li><span class="ms-n">5</span><div><strong>Prøvedrift</strong><p>Bygningen drives i en periode under virkelige forhold, så det kan ses, at den præsterer som forudsat.</p></div></li>
  </ol>

  <h2 id="eksempler">Eksempler på testprotokoller</h2>
  <p>Bygningsstyrelsen har udgivet en lang række protokoller. Nogle eksempler fra milepæl 3 og 4:</p>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">Område</th><th scope="col">Eksempler på test</th></tr></thead>
      <tbody>
        <tr><td><strong>CTS og regulering</strong></td><td>Kontrol af CTS efter funktionsbeskrivelserne og kontrol af, at regulering af ventilation, varme og køling er stabil</td></tr>
        <tr><td><strong>Installationer og energi</strong></td><td>Energieffektivitet af ventilation, kapacitet og energieffektivitet af varmt brugsvand og elevatorers energieffektivitet</td></tr>
        <tr><td><strong>Indeklima</strong></td><td>Akustik, termisk komfort og belysningsanlæg</td></tr>
        <tr><td><strong>Klimaskærm</strong></td><td>Tæthed af klimaskærmen samt kuldebroer og linjetab</td></tr>
        <tr><td><strong>Laboratorier og proces</strong></td><td>Procesventilation i laboratorier, nødstrøm, pumpebrønde, behandlet vand, trykluft og integreret test af serverrum og proceskøl</td></tr>
      </tbody>
    </table>
  </div>

  <aside class="case" aria-label="Eksempel"><p class="case-h">Et eksempel fra hverdagen</p><p>Ved en test af stabil regulering ændres setpunktet for indblæsningstemperaturen trinvist. Kurven i CTS svinger op og ned i ti minutter efter hver ændring. Det skyldes forkerte reguleringsparametre, og testen bestås først, da de er justeret. Uden testen havde brugerne mærket det som træk og støj.</p></aside>

  <!--@ad-->

  <h2 id="eksempel">Et eksempel: test af stabil regulering</h2>
  <p>For at gøre metoden konkret kan man se på testen af, om regulering af ventilation, varme og køling er stabil. Ustabil regulering, hvor temperaturer og luftmængder svinger frem og tilbage, giver træk, støj og dårlig komfort og spilder energi. Testen foregår i hovedtræk sådan:</p>
  <ul class="ilist">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-clip-check"/></svg></span><div><strong>Forudsætninger</strong><p>Anlæggene skal være mekanisk og elektrisk komplette og indregulerede. Diagrammer og funktionsbeskrivelser skal være opdaterede, rumstyringen skal være aktiv, og logning skal være sat op i CTS.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-folder"/></svg></span><div><strong>Gennemgang af dokumentation</strong><p>Bygherrens repræsentant gennemgår entreprenørens kvalitetssikring, indstillinger og logs, der viser, at fejl er fundet og rettet.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><div><strong>Stikprøver</strong><p>Bygherrens repræsentant udvælger mindst ét anlæg pr. type. Setpunktet ændres trinvis gennem lav til fuld belastning via CTS, mens ventiler og spjæld observeres, og forløbet logges med korte intervaller.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-medal"/></svg></span><div><strong>Bedømmelse</strong><p>Testen bestås, når dokumentationen er komplet, og reguleringen falder til ro efter hver ændring uden pendling, store vedvarende afvigelser eller for lange indsvingningstider.</p></div></li>
  </ul>
  <p>Typiske årsager til, at testen ikke bestås, er, at anlægget meldes klar for tidligt, at målere i CTS viser forkerte værdier, fejl i indreguleringen, forkerte reguleringsparametre og følere placeret, hvor de giver urepræsentative målinger.</p>

  <h2 id="fagtilsyn">Fagtilsyn og kvalitetssikring i performancetesten</h2>
  <p>Performancetesten bygger på, at entreprenørens kvalitetssikring og fagtilsynets kontrol er i orden. Inden en milepæl kaldes, skal entreprenørens <a href="/kvalitetssikring.html">KS-dokumentation</a> efter kontrolplanen og <a href="/kvalitetssikring.html#udbudskontrolplan">udbudskontrolplanen</a>, egenkontrol, FAT og SAT foreligge, og fagtilsynet bør have kontrolleret, at forudsætningerne er opfyldt. Bygherrens repræsentant gennemgår dokumentationen som første del af hver test, før der tages stikprøver. Er kvalitetssikringen mangelfuld, falder testen ofte allerede her.</p>

  <h2 id="betaling">Milepælsbetalinger</h2>
  <p>Performancetesten er knyttet til entreprisekontrakten gennem milepælsbetalinger. En del af entreprenørens betaling udbetales først, når testene i den pågældende milepæl er bestået. Det giver entreprenøren et klart økonomisk incitament til at levere installationer, der virker, og det giver bygherren et redskab, der er både juridisk og økonomisk bindende, hvilket almindelig commissioning ofte mangler.</p>

  <h2 id="andre">Kan andre bygherrer bruge metoden?</h2>
  <p>Performancetesten er udviklet til statens byggeri, men protokollerne er offentligt tilgængelige, og tankegangen kan bruges af alle professionelle bygherrer. Bygherreforeningen, der er interesseorganisation for professionelle bygherrer, har formidlet Bygningsstyrelsens krav om test af byggeriernes performance til sine medlemmer, og branchens fælles projekt Værdibyg har en vejledning om commissioning-processen, der kan bruges sammen med metoden. Mange kombinerer den med commissioning efter DS 3090, så commissioning-processen sikrer de rette krav og den rette organisering fra start, mens milepælene og protokollerne giver konkrete, målbare test med økonomiske konsekvenser. Det kræver, at testene og betalingsbetingelserne skrives ind i udbudsmaterialet fra begyndelsen.</p>

  <div class="glbox">
    <p class="glbox-h"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-book"/></svg></span>Ord fra artiklen i ordbogen</p>
    <p class="glbox-l"><a href="/ordbog.html#performancetest">Performancetest</a> <a href="/ordbog.html#milepael">Milepæl</a> <a href="/ordbog.html#milepaelsbetaling">Milepælsbetaling</a> <a href="/ordbog.html#proevedrift">Prøvedrift</a> <a href="/ordbog.html#pendling">Pendling</a> <a href="/ordbog.html#setpunkt">Setpunkt</a> <a href="/ordbog.html#funktionsbeskrivelse">Funktionsbeskrivelse</a> <a href="/ordbog.html#pi-diagram">PI-diagram</a> <a href="/ordbog.html#indregulering">Indregulering</a> <a href="/ordbog.html#ds3090">DS 3090</a> <a href="/ordbog.html#fagtilsyn">Fagtilsyn</a> <a href="/ordbog.html#ks">Kvalitetssikring</a> <a href="/ordbog.html#klarmelding">Klarmelding</a></p>
  </div>

  <h2 id="faq">Ofte stillede spørgsmål</h2>
  <details><summary>Hvem har udviklet performancetesten?</summary><p>Bygningsstyrelsen, der bygger og driver statens ejendomme. Metoden blev offentliggjort i 2015 og er løbende opdateret.</p></details>
  <details><summary>Hvad er forskellen på performancetest og funktionsafprøvning?</summary><p>Funktionsafprøvning tester, at de enkelte anlæg virker. Performancetesten er en samlet metode med faste protokoller og milepæle, der også efterprøver energieffektivitet og indeklima og er knyttet til betalingen.</p></details>
  <details><summary>Hvad er milepæl 4?</summary><p>Milepælen for energieffektivitet, indeklima og klimaskærm samt laboratorie- og procesinstallationer. Den tester de mest komplekse sammenhænge og kan først bestås, når milepæl 1–3 er godkendt.</p></details>
  <details><summary>Hvor finder jeg protokollerne?</summary><p>På Bygningsstyrelsens hjemmeside under kvalitetssikring og performancetest.</p></details>

  <h2 id="laes-ogsaa">Læs også</h2>
  <div class="related">
    <a href="/funktionsafproevning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><strong>Funktionsafprøvning</strong><span>Test af de enkelte anlæg</span></a>
    <a href="/raadgivning/bygherreraadgivning/"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-briefcase"/></svg></span><strong>Bygherrerådgivning</strong><span>Krav i udbudsmaterialet</span></a>
  </div>
`;
