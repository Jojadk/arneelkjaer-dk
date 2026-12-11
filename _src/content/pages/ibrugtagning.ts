// Indhold for siden "ibrugtagning". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <h2 id="hvad">Afslutning af byggesagen</h2>
  <p>Når et byggeri er færdigt, er der to forskellige spor, der skal afsluttes. Det ene er det privatretlige: entreprenøren afleverer byggeriet til bygherren efter kontrakten. Det andet er det offentligretlige: byggesagen hos kommunen skal afsluttes, før bygningen må tages i brug. Det sidste er reguleret i bygningsreglementets administrative bestemmelser, især <strong>§ 40 om afslutning af byggesag</strong> og <strong>§ 43 om ibrugtagningstilladelse</strong>.</p>
  <p>Mange bygherrer oplever, at det er her, byggeriet bliver forsinket. Dokumentationen mangler, LCA-beregningen er ikke færdig, eller drifts- og vedligeholdelsesmanualen ligger stadig hos entreprenøren. Derfor betaler det sig at planlægge færdigmeldingen lige så omhyggeligt som afleveringen.</p>

  <div class="callout"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-info"/></svg><div><strong>Det vigtigste</strong><p>Byggerier, der kræver byggetilladelse, skal færdigmeldes til kommunen med dokumentation for, at de overholder bygningsreglementet. De må ikke tages i brug, før kommunen har givet ibrugtagningstilladelse. Bygningsejeren skal samtidig sørge for, at BBR bliver opdateret.</p></div></div>

  <h2 id="tidslinje">Fra færdigt byggeri til ibrugtagning</h2>
  <ol class="milestones">
    <li><span class="ms-n">1</span><div><strong>Aflevering</strong><p>Entreprenøren afleverer byggeriet til bygherren med KS-dokumentation, testrapporter og D&amp;V-manual. Læs mere om <a href="/aflevering.html">aflevering</a>.</p></div></li>
    <li><span class="ms-n">2</span><div><strong>Færdigmelding efter § 40</strong><p>Bygherren færdigmelder byggeriet til kommunen via Byg og Miljø og indsender den krævede dokumentation.</p></div></li>
    <li><span class="ms-n">3</span><div><strong>Kommunens kontrol</strong><p>Kommunen kontrollerer, at dokumentationen er indsendt og viser, at kravene er overholdt.</p></div></li>
    <li><span class="ms-n">4</span><div><strong>Ibrugtagningstilladelse efter § 43</strong><p>Først når tilladelsen er givet, må bygningen tages i brug.</p></div></li>
    <li><span class="ms-n">5</span><div><strong>BBR opdateres</strong><p>Bygningens oplysninger registreres i BBR, og ejeren tjekker, at de er korrekte.</p></div></li>
    <li><span class="ms-n">6</span><div><strong>Eventuel stikprøvekontrol efter § 46</strong><p>Kommunen kontrollerer en andel af de færdige byggerier efter ibrugtagning.</p></div></li>
  </ol>

  <h2 id="paragraf-40">§ 40: Færdigmelding og dokumentation</h2>
  <p>Efter § 40, stk. 1, skal byggearbejder, der kræver byggetilladelse, færdigmeldes til kommunen. Ved færdigmeldingen skal der efter stk. 2 indsendes:</p>
  <ul class="ilist">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-shield"/></svg></span><div><strong>1. Byggeskadeforsikring</strong><p>Dokumentation for, at der er tegnet og betalt byggeskadeforsikring, når byggeriet er omfattet af byggelovens krav om det. Ordningen udfases: Folketinget vedtog 3. december 2026, at kravet kun gælder byggesager, hvor der er søgt byggetilladelse før 1. januar 2027. Søges der senere, skal punktet ikke dokumenteres. Se <a href="/nyt-i-byggeriet.html#2026-12-l77-vedtaget">Nyt i byggeriet</a>.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-stamp"/></svg></span><div><strong>2. Erklæring</strong><p>En erklæring om, at det færdige byggeri er i overensstemmelse med byggetilladelsen og bygningsreglementet.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-folder"/></svg></span><div><strong>3. Dokumentation for overholdelse</strong><p>Dokumentation for, at bygningsreglementets bestemmelser er overholdt i den færdige bygning, fx beregninger, tegninger og testresultater.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-wrench"/></svg></span><div><strong>4. Drifts- og vedligeholdelsesmanual</strong><p>En D&amp;V-manual for bygningens installationer.</p></div></li>
  </ul>
  <p>Efter § 40, stk. 3, har bygningsejeren desuden pligt til at give kommunen de oplysninger, der har betydning for drift og ajourføring af <a href="#bbr">BBR</a>.</p>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-list"/></svg></span>Eksempler på dokumentation ved færdigmelding</h3>
  <p>Hvad der skal dokumenteres, afhænger af byggeriet. Bygningsreglementets vejledning om dokumentation ved færdigmelding nævner blandt andet:</p>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">Område</th><th scope="col">Typisk dokumentation</th></tr></thead>
      <tbody>
        <tr><td><strong>Konstruktioner</strong></td><td>Statisk dokumentation efter konstruktionsklassen. Se <a href="/raadgivning/konstruktioner/">konstruktioner</a>.</td></tr>
        <tr><td><strong>Brand</strong></td><td>Brandteknisk dokumentation efter brandklassen og en drift-, kontrol- og vedligeholdelsesplan (DKV-plan). Se <a href="/brandraadgivning.html">brandrådgivning</a>.</td></tr>
        <tr><td><strong>Energi</strong></td><td>Energiberegning eller dokumentation af komponentkrav, U-værdier og tæthedsprøvning. Se <a href="/raadgivning/energi-og-indeklima/">energi og indeklima</a>.</td></tr>
        <tr><td><strong>Klimapåvirkning</strong></td><td>Livscyklusvurdering og, hvor det kræves, kontrol af grænseværdien. Se <a href="/klimakrav-lca.html">klimakrav og LCA</a>.</td></tr>
        <tr><td><strong>Ventilation</strong></td><td>Beskrivelse af anlægget, indreguleringsrapport, tæthedsprøvning og <a href="/funktionsafproevning.html">funktionsafprøvning</a>.</td></tr>
        <tr><td><strong>Lyd</strong></td><td>Redegørelse for lydforhold og eventuelt lydmålerapport.</td></tr>
        <tr><td><strong>Øvrige</strong></td><td>Fx afløb, vådrum, elevatorer, termisk indeklima, dagslys og radon, afhængigt af byggeriet.</td></tr>
      </tbody>
    </table>
  </div>
  <p>En stor del af dokumentationen kommer fra byggeriets <a href="/kvalitetssikring.html">kvalitetssikring</a> og test. Er KS-dokumentationen samlet løbende, er færdigmeldingen langt lettere.</p>

  <aside class="case" aria-label="Eksempel"><p class="case-h">Et eksempel fra hverdagen</p><p>Et nyt kontorhus er afleveret, og lejerne skal flytte ind om en uge. Kommunen har endnu ikke modtaget LCA-beregningen og D&amp;V-manualen. Indflytningen må udskydes, fordi bygningen ikke må tages i brug uden ibrugtagningstilladelse. Dokumentationen burde have været samlet løbende.</p></aside>

  <!--@ad-->

  <h2 id="paragraf-43">§ 43: Ibrugtagningstilladelse</h2>
  <p>Efter § 43, stk. 1, må byggearbejder, der kræver byggetilladelse, ikke tages i brug uden kommunens ibrugtagningstilladelse. Før kommunen kan give tilladelsen, skal den efter stk. 2 kontrollere, at der er indsendt dokumentation for, at byggeriet overholder bygningsreglementet og de dokumentationskrav, der er stillet i byggetilladelsen.</p>
  <ul>
    <li><strong>Særlig sagkyndig:</strong> Kommunen kan på ansøgers anmodning udpege en særlig sagkyndig til at vurdere den tekniske dokumentation. Ansøgeren betaler.</li>
    <li><strong>Undtagelser:</strong> Fritliggende garager og carporte, udhuse, hønsehuse, drivhuse og lignende mindre bygninger kræver ikke ibrugtagningstilladelse. Det gælder heller ikke nedrivningsarbejder.</li>
    <li><strong>Delvis ibrugtagning:</strong> Bygningsreglementet har særlige regler om delvis ibrugtagning, fx når dele af et større byggeri er færdige før andre. Det kræver en konkret aftale med kommunen.</li>
  </ul>
  <p>En ibrugtagningstilladelse kan ikke gives automatisk ved færdigmeldingen. Kommunen skal behandle sagen konkret, og det tager tid. Københavns Kommune oplyser fx en gennemsnitlig sagsbehandlingstid på omkring 15 dage, når dokumentationen er komplet. Mangler der dokumentation, får bygherren besked om, hvad der skal suppleres, før behandlingen kan gå i gang. Planlæg derfor færdigmeldingen i god tid før den ønskede indflytning.</p>

  <h2 id="paragraf-46">§ 46: Stikprøvekontrol efter ibrugtagning</h2>
  <p>Kommunen skal efter § 46 foretage stikprøvekontrol i 10 % af de byggesager, hvor der er givet ibrugtagningstilladelse, og kontrollen skal sættes i gang inden for en måned. Kontrollen omfatter ikke konstruktioner i konstruktionsklasse 2–4 og brandforhold i brandklasse 2–4, hvor certificerede rådgivere har ansvaret. Enfamiliehuse, dobbelthuse, rækkehuse, sommerhuse samt garager og carporte er også undtaget.</p>

  <h2 id="bbr">BBR: Bygnings- og Boligregistret</h2>
  <p>BBR er det offentlige register over landets bygninger og boliger. Det indeholder blandt andet oplysninger om bygningens anvendelse, opførelsesår, areal, etager, materialer, varmeinstallation og vandforsyning. Kommunen registrerer oplysningerne, ofte på baggrund af byggesagen, men det er ejerens ansvar at give de rigtige oplysninger, jf. § 40, stk. 3, og reglerne om BBR.</p>
  <p>Korrekte BBR-oplysninger har stor betydning. De bruges til ejendomsvurdering og skat, af forsikringsselskaber, banker og ejendomsmæglere, ved salg og energimærkning og i en <a href="/teknisk-due-diligence.html">teknisk due diligence</a>. Fejl i BBR, fx et forkert areal eller en ulovliggjort tilbygning, kan give problemer senere.</p>
  <ul>
    <li><strong>Tjek BBR-meddelelsen</strong> efter ibrugtagning, og ret fejl via kommunen.</li>
    <li><strong>Meld ændringer</strong>, fx nyt varmeanlæg eller ændret anvendelse, også når de ikke kræver byggetilladelse.</li>
    <li><strong>Brug BBR i porteføljen:</strong> for bygherrer med mange ejendomme er BBR et godt fælles grundlag for <a href="/ikt.html#strategisk">strategisk IKT</a>.</li>
  </ul>

  <h2 id="aflevering">Aflevering er ikke det samme som ibrugtagning</h2>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">&nbsp;</th><th scope="col">Aflevering</th><th scope="col">Ibrugtagning</th></tr></thead>
      <tbody>
        <tr><td><strong>Regler</strong></td><td>Kontrakten, typisk AB 18</td><td>Byggeloven og bygningsreglementet</td></tr>
        <tr><td><strong>Parter</strong></td><td>Bygherre og entreprenør</td><td>Bygherre og kommune</td></tr>
        <tr><td><strong>Formål</strong></td><td>Overdragelse, risiko og mangler</td><td>Lovlig brug af bygningen</td></tr>
        <tr><td><strong>Dokumentation</strong></td><td>Mangelliste, KS og D&amp;V</td><td>Færdigmelding efter § 40</td></tr>
      </tbody>
    </table>
  </div>
  <p>Et byggeri kan godt være afleveret uden at have ibrugtagningstilladelse, og omvendt. Sørg derfor for, at kontrakten forpligter entreprenør og rådgivere til at levere den dokumentation, der skal bruges til færdigmeldingen, og at den kommer i tide.</p>

  <h2 id="fejl">Typiske årsager til forsinkelse</h2>
  <ul class="ilist">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-cycle"/></svg></span><div><strong>LCA er ikke færdig</strong><p>Livscyklusvurderingen skal være udarbejdet ved færdigmelding, og den kræver data fra hele byggeriet.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-wrench"/></svg></span><div><strong>D&amp;V-manual mangler</strong><p>Installationernes drifts- og vedligeholdelsesmanual afleveres ofte for sent.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><div><strong>Manglende test</strong><p>Tæthedsprøvning, indreguleringsrapporter og funktionsafprøvninger er ikke gennemført eller dokumenteret.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-flame"/></svg></span><div><strong>Brandteknisk dokumentation</strong><p>Slutdokumentation eller DKV-plan mangler fra den certificerede brandrådgiver.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-door"/></svg></span><div><strong>Indflytning før tilladelse</strong><p>Det er ulovligt at tage bygningen i brug uden ibrugtagningstilladelse, og det kan få konsekvenser for forsikring og ansvar.</p></div></li>
  </ul>

  <div class="glbox">
    <p class="glbox-h"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-book"/></svg></span>Ord fra artiklen i ordbogen</p>
    <p class="glbox-l"><a href="/ordbog.html#paragraf-40">BR18 § 40</a> <a href="/ordbog.html#faerdigmelding">Færdigmelding</a> <a href="/ordbog.html#ibrugtagning">Ibrugtagningstilladelse</a> <a href="/ordbog.html#delvis-ibrugtagning">Delvis ibrugtagning</a> <a href="/ordbog.html#stikproevekontrol">Stikprøvekontrol</a> <a href="/ordbog.html#bbr">BBR</a> <a href="/ordbog.html#bbr-meddelelse">BBR-meddelelse</a> <a href="/ordbog.html#byggeskadeforsikring">Byggeskadeforsikring</a> <a href="/ordbog.html#dkv-plan">DKV-plan</a> <a href="/ordbog.html#taethedsproevning">Tæthedsprøvning</a> <a href="/ordbog.html#byg-og-miljoe">Byg og Miljø</a></p>
  </div>

  <h2 id="faq">Ofte stillede spørgsmål</h2>
  <details><summary>Hvad står der i BR18 § 40?</summary><p>At byggearbejder, der kræver byggetilladelse, skal færdigmeldes til kommunen med dokumentation for byggeskadeforsikring (kun for sager søgt før 1. januar 2027), en erklæring om overensstemmelse, dokumentation for overholdelse af bygningsreglementet og en D&amp;V-manual for installationerne. Ejeren skal også give oplysninger til BBR.</p></details>
  <details><summary>Må jeg flytte ind, før jeg har fået ibrugtagningstilladelse?</summary><p>Nej. Byggearbejder, der kræver byggetilladelse, må ikke tages i brug uden kommunens ibrugtagningstilladelse, bortset fra fx fritliggende garager, carporte og udhuse.</p></details>
  <details><summary>Hvor lang tid tager det at få ibrugtagningstilladelse?</summary><p>Det afhænger af kommunen og af, om dokumentationen er komplet. Københavns Kommune oplyser omkring 15 dage i gennemsnit ved komplet dokumentation.</p></details>
  <details><summary>Hvem opdaterer BBR?</summary><p>Kommunen registrerer oplysningerne, men ejeren har pligt til at give de rigtige oplysninger og bør tjekke BBR-meddelelsen, når byggeriet er taget i brug.</p></details>

  <h2 id="laes-ogsaa">Læs også</h2>
  <div class="related">
    <a href="/aflevering.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-key"/></svg></span><strong>Aflevering</strong><span>Den privatretlige overdragelse</span></a>
    <a href="/bygningsreglementet.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-paragraph"/></svg></span><strong>Bygningsreglementet</strong><span>Overblik over BR18</span></a>
  </div>
`;
