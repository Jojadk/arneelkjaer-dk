// Indhold for siden "funktionsafproevning". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <nav class="cxtrail" aria-label="Rækkefølgen i kvalitetssikringen af byggeriet">
    <a href="/kvalitetssikring.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-shield"/></svg></span><span><small>1 · Kvalitetssikring</small>Kontrolplaner og fagtilsyn</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/funktionsafproevning.html" aria-current="page"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><span><small>2 · Test</small>Funktionsafprøvning</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/performancetest.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-medal"/></svg></span><span><small>3 · Verifikation</small>Performancetest</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/commissioning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-gauge"/></svg></span><span><small>4 · Overdragelse og drift</small>Commissioning</span></a>
  </nav>

  <h2 id="hvad">Hvad er funktionsafprøvning?</h2>
  <p>Funktionsafprøvning er en systematisk test af, om en teknisk installation fungerer, som den skal. Hvor almindelig kontrol ser på, om anlægget er monteret korrekt, afprøver funktionsafprøvningen, om det faktisk gør det, det er projekteret til: om ventilationen leverer de rigtige luftmængder, om varmen reguleres stabilt, om lyset slukker, når rummet er tomt, og om brandspjældene lukker, når brandalarmen går.</p>
  <p>Funktionsafprøvning kommer før <a href="/performancetest.html">performancetest</a> og den afsluttende <a href="/commissioning.html">commissioning</a>, men den kan også stå alene. I Danmark er der siden 2017 krav i bygningsreglementet om funktionsafprøvning af en række tekniske installationer, og der er særlige krav til afprøvning af brandtekniske installationer.</p>

  <div class="callout"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-info"/></svg><div><strong>Det vigtigste</strong><p>Funktionsafprøvning er beviset på, at installationerne virker i praksis, ikke kun på tegningerne. Den udføres før ibrugtagning, dokumenteres og bør gentages, når anlæg ændres.</p></div></div>

  <h2 id="niveauer">Testforløbet trin for trin</h2>
  <p>Funktionsafprøvningen er ikke en enkeltstående begivenhed, men et led i en kæde af kontroller og test, der starter på fabrikken og slutter i driften. Hvert trin bygger på det forrige, og funktionsafprøvningen skal være gennemført, før performancetest og den afsluttende commissioning kan give mening.</p>
  <ol class="milestones">
    <li><span class="ms-n">1</span><div><strong>Kvalitetssikring og fagtilsyn</strong><p>Løbende gennem hele byggeriet. Rådgiveren fastlægger kontrollerne i en udbudskontrolplan, entreprenøren kvalitetssikrer sit arbejde efter sin kontrolplan, og rådgiverens fagtilsyn kontrollerer med stikprøver, at det udføres efter projektet.</p></div></li>
    <li><span class="ms-n">2</span><div><strong>FAT – fabrikstest</strong><p>Factory Acceptance Test. Større komponenter som ventilationsaggregater, tavler og CTS-programmer testes hos leverandøren, før de leveres.</p></div></li>
    <li><span class="ms-n">3</span><div><strong>SAT – test på byggepladsen</strong><p>Site Acceptance Test. Når anlægget er monteret og tilsluttet, kontrolleres det på stedet: komplet, korrekt monteret, mærket og klar til drift. Her indgår entreprenørens egenkontrol.</p></div></li>
    <li><span class="ms-n">4</span><div><strong>Funktionsafprøvning</strong><p>Det enkelte anlæg afprøves i alle driftssituationer: luftmængder, temperaturer, tryk, styring, alarmer og nødstop.</p></div></li>
    <li><span class="ms-n">5</span><div><strong>SIT – systemintegrationstest</strong><p>System Integration Test. Forbundne anlæg testes sammen, fx at ventilation, brandspjæld, elevatorer og døre reagerer korrekt, når brandalarmen udløses.</p></div></li>
    <li><span class="ms-n">6</span><div><strong>Performancetest</strong><p>Stikprøver, der efterprøver, at bygningen samlet lever op til kravene til energi og indeklima, fx efter Bygningsstyrelsens metode.</p></div></li>
    <li><span class="ms-n">7</span><div><strong>Commissioning, aflevering og drift</strong><p>Den samlede verifikation, <a href="/aflevering.html">aflevering</a> med før-gennemgang, overdragelse til driften og opfølgning med sæsontest i det første driftsår.</p></div></li>
  </ol>
  <p class="note">Commissioning efter DS 3090 rammer hele forløbet ind fra programfasen, men det er først, når testene er bestået, at bygningen kan overdrages og følges op i drift.</p>

  <h2 id="fagtilsyn">Fagtilsynets rolle</h2>
  <p>Fagtilsynet er rådgiverens kontrol på byggepladsen af, at arbejdet udføres efter projektet og i den aftalte kvalitet. Fagtilsynet er bygherrens øjne på pladsen og spiller en vigtig rolle i hele testforløbet:</p>
  <ul class="ilist">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-eye"/></svg></span><div><strong>Stikprøvekontrol</strong><p>Fagtilsynet kontrollerer løbende med stikprøver montage, materialer og udførelse, fx placering af følere, tæthed af kanaler og brandlukninger, mens det endnu er synligt.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-folder"/></svg></span><div><strong>Gennemgang af kvalitetssikring</strong><p>Fagtilsynet gennemgår entreprenørens kontrolplan, KS-dokumentation og egenkontrol, holder dem op mod udbudskontrolplanen og påpeger mangler i dokumentationen.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><div><strong>Deltagelse i test</strong><p>Fagtilsynet overværer FAT, SAT, funktionsafprøvninger og SIT og vurderer, om resultaterne lever op til kravene.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-flag"/></svg></span><div><strong>Klarmelding</strong><p>Fagtilsynet kontrollerer, at forudsætningerne er på plads, før et anlæg meldes klar til næste test. Det forebygger de falske klarmeldinger, som er en af de hyppigste årsager til, at test ikke bestås.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-crack"/></svg></span><div><strong>Mangler og afvigelser</strong><p>Fagtilsynet registrerer mangler, følger op på, at de rettes, og deltager i afleveringen.</p></div></li>
  </ul>
  <p>Værdibyg understreger i sin vejledning om fagtilsyn, at tilsynet skal foregå på pladsen og ikke fra skrivebordet, og at installationer kræver funktionskontrol og ikke kun visuel kontrol. Tilsynsplanen bør være klar før udbuddet og udvides, hvis der opstår problemer. Læs mere om tilsynsplan og kontrolplaner under <a href="/kvalitetssikring.html#fagtilsyn">kvalitetssikring</a>.</p>
  <p>Fagtilsynet erstatter ikke entreprenørens ansvar for egen kvalitet. Det er entreprenøren, der skal levere et korrekt arbejde og dokumentere det. Fagtilsynet er en stikprøvebaseret kontrol på bygherrens vegne.</p>

  <h2 id="kvalitetssikring">Kvalitetssikring</h2>
  <p>Kvalitetssikring (KS) er de systematiske aktiviteter, der skal sikre, at byggeriet lever op til kravene. Rådgiveren beskriver i <a href="/kvalitetssikring.html#udbudskontrolplan">udbudskontrolplanen</a>, hvilke kontroller entreprenøren mindst skal udføre, og entreprenøren udarbejder ud fra den sin kontrolplan med modtage-, udførelses- og slutkontrol. Læs mere i artiklen om <a href="/kvalitetssikring.html">kvalitetssikring og kontrolplaner</a>. Rådgiveren kvalitetssikrer projektmaterialet, og bygherren stiller krav om kvalitetssikring i udbudsmaterialet. I offentligt og offentligt støttet byggeri gælder der særlige regler om kvalitetssikring af byggearbejder.</p>
  <p>God kvalitetssikring gør funktionsafprøvningen lettere. Når montage og komponenter er kontrolleret og dokumenteret undervejs, opdages færre fejl ved testene, og de, der opdages, er lettere at finde årsagen til.</p>

  <h2 id="krav">Krav i bygningsreglementet</h2>
  <p>Bygningsreglementet stiller krav om funktionsafprøvning på flere områder:</p>
  <ul class="ilist">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-cycle"/></svg></span><div><strong>Tekniske installationer og energi</strong><p>Siden 1. juli 2017 skal en række tekniske installationer, fx ventilation, varme- og køleanlæg og belysning, funktionsafprøves inden ibrugtagning. Kravet gælder både nybyggeri og ændringer, fx når der installeres et nyt mekanisk ventilationsanlæg.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><div><strong>Bygningsautomatik</strong><p>Funktionsafprøvningen skal vise, at automatikken er korrekt installeret og reguleret og giver den forudsatte energieffektivitet.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-bolt"/></svg></span><div><strong>Vedvarende energi</strong><p>Energiproduktionsanlæg baseret på fx sol og vind skal også funktionsafprøves.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-alarm"/></svg></span><div><strong>Brandtekniske installationer</strong><p>Brandtekniske installationer skal løbende funktionsafprøves og kontrolleres. I bygninger i risikoklasse 2–4 skal en række installationer, fx automatisk brandalarm, sprinkling, røgudluftning og nødbelysning, kontrolleres af et akkrediteret inspektionsorgan efter DS/EN ISO/IEC 17020, og forbundne anlæg skal have en årlig systemintegrationstest.</p></div></li>
  </ul>
  <p>Resultaterne skal dokumenteres, og dokumentationen er en del af grundlaget for <a href="/ibrugtagning.html">færdigmeldingen og ibrugtagningstilladelsen</a>. Det er bygherrens ansvar, at kravene opfyldes.</p>

  <aside class="case" aria-label="Eksempel"><p class="case-h">Et eksempel fra hverdagen</p><p>Et ventilationsanlæg meldes klar til test, men rumstyringen i halvdelen af lokalerne er endnu ikke aktiveret. Testen gennemføres alligevel og dumper. Den skal gentages, og fagtilsynet skal møde op igen. En tjekliste over forudsætninger havde sparet en hel testdag.</p></aside>

  <!--@ad-->

  <h2 id="eksempler">Eksempler på funktionsafprøvninger</h2>
  <p>Hvad der testes, afhænger af anlægget. Her er typiske eksempler, som de ofte indgår i branchens skemaer og tjeklister:</p>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">Anlæg</th><th scope="col">Hvad afprøves</th><th scope="col">Eksempel på kriterium</th></tr></thead>
      <tbody>
        <tr><td><strong>Ventilation</strong></td><td>Luftmængder, behovsstyring efter CO₂ og temperatur, varmegenvinding, frostsikring, filtervagt og specifikt elforbrug (SEL)</td><td>Luftmængden i hvert rum ligger inden for den projekterede tolerance</td></tr>
        <tr><td><strong>Varme</strong></td><td>Indregulering, fremløbstemperatur efter udetemperatur, natsænkning og rumregulering</td><td>Rumtemperaturen holdes stabilt på setpunktet uden pendling</td></tr>
        <tr><td><strong>Køling</strong></td><td>Opstart, kapacitet, styring og samspil med varmen</td><td>Varme og køling kører ikke samtidig i samme rum</td></tr>
        <tr><td><strong>Varmt brugsvand</strong></td><td>Temperatur, cirkulation og legionellasikring</td><td>Den krævede temperatur nås ved tapstederne inden for kort tid</td></tr>
        <tr><td><strong>Belysning</strong></td><td>Belysningsstyrke, styring efter dagslys og tilstedeværelse</td><td>Lyset dæmpes ved tilstrækkeligt dagslys og slukker i tomme rum</td></tr>
        <tr><td><strong>Solafskærmning</strong></td><td>Styring efter sol og temperatur, vindsikring og manuel betjening</td><td>Afskærmningen kører op ved høj vind</td></tr>
        <tr><td><strong>CTS</strong></td><td>Følere, alarmer, logning, brugerflade og overensstemmelse med funktionsbeskrivelsen</td><td>Viste værdier stemmer med målte værdier, og alarmer når frem</td></tr>
        <tr><td><strong>Elevatorer</strong></td><td>Drift, nødopkald, energiforbrug og brandfunktion</td><td>Elevatoren kører til udgangsetagen ved brandalarm</td></tr>
        <tr><td><strong>Brand</strong></td><td>Brandalarm, brand- og røgspjæld, røgudluftning, dørautomatik og nødbelysning</td><td>Brandspjæld lukker, og ventilationen stopper ved alarm</td></tr>
      </tbody>
    </table>
  </div>

  <h2 id="forloeb">Sådan foregår en funktionsafprøvning</h2>
  <ol class="steps2">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-clipboard"/></svg></span><div><strong>Plan og procedurer</strong><p>Allerede i projekteringen beskrives, hvad der skal testes, hvordan og med hvilke kriterier. Kravene skrives ind i udbudsmaterialet, så entreprenørerne kan prissætte dem.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-clip-check"/></svg></span><div><strong>Forudsætninger på plads</strong><p>Anlægget skal være færdigmonteret, indreguleret, og styringen skal være aktiv. En test, der kaldes for tidligt, er en af de hyppigste årsager til, at den ikke bestås.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><div><strong>Afprøvning</strong><p>Anlægget køres gennem de relevante driftssituationer: opstart, fuld og lav belastning, nat, alarm og nødstop. Værdier måles og logges.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-crack"/></svg></span><div><strong>Afvigelser</strong><p>Fejl registreres i en afvigelseslog med en ansvarlig og en frist, og testen gentages, når de er rettet.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-folder"/></svg></span><div><strong>Dokumentation</strong><p>Resultater, målinger, skærmbilleder og attester samles og overdrages til bygherre og drift.</p></div></li>
  </ol>

  <h2 id="dokumentation">Dokumentation og skemaer</h2>
  <p>En god funktionsafprøvning er sporbar. Dokumentationen bør indeholde, hvilket anlæg der er testet, hvornår, af hvem, hvilke værdier der er målt, og om resultatet er godkendt. Branchen har udviklet skemaer og tjeklister, der gør det lettere: installatørernes brancheorganisation TEKNIQ har materiale om byggesagsdokumentation og færdigmelding af installationer, og Molio og Teknologisk Institut har vejledninger og kurser i funktionsafprøvning. For brandtekniske installationer findes en detaljeret vejledning til bygningsreglementet om funktionsafprøvning og systemintegrationstest.</p>
  <p>For offentligt byggeri bruger Bygningsstyrelsen en mere omfattende metode, <a href="/performancetest.html">performancetest</a>, hvor afprøvningerne følger en fast række milepæle.</p>

  <div class="glbox">
    <p class="glbox-h"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-book"/></svg></span>Ord fra artiklen i ordbogen</p>
    <p class="glbox-l"><a href="/ordbog.html#funktionsafproevning">Funktionsafprøvning</a> <a href="/ordbog.html#systemintegrationstest">Systemintegrationstest</a> <a href="/ordbog.html#egenkontrol">Egenkontrol</a> <a href="/ordbog.html#indregulering">Indregulering</a> <a href="/ordbog.html#sel">SEL-værdi</a> <a href="/ordbog.html#cts">CTS</a> <a href="/ordbog.html#akkrediteret-inspektion">Akkrediteret inspektionsorgan</a> <a href="/ordbog.html#afvigelseslog">Afvigelseslog</a> <a href="/ordbog.html#legionella">Legionella</a> <a href="/ordbog.html#fat">FAT</a> <a href="/ordbog.html#sat">SAT</a> <a href="/ordbog.html#sit">SIT</a> <a href="/ordbog.html#fagtilsyn">Fagtilsyn</a> <a href="/ordbog.html#ks">Kvalitetssikring</a> <a href="/ordbog.html#klarmelding">Klarmelding</a> <a href="/ordbog.html#commissioning">Commissioning</a></p>
  </div>

  <h2 id="faq">Ofte stillede spørgsmål</h2>
  <details><summary>Hvad er forskellen på funktionsafprøvning og commissioning?</summary><p>Funktionsafprøvning er selve testen af, at et anlæg fungerer. Commissioning er den samlede kvalitetsproces fra krav til drift, hvor funktionsafprøvninger og integrerede tests er en vigtig del.</p></details>
  <details><summary>Er funktionsafprøvning et lovkrav?</summary><p>Ja, for en række tekniske installationer har der siden 2017 været krav om funktionsafprøvning før ibrugtagning, og brandtekniske installationer skal løbende funktionsafprøves.</p></details>
  <details><summary>Hvem udfører funktionsafprøvningen?</summary><p>Typisk entreprenøren, med deltagelse af bygherrens rådgiver eller commissioning-leder. Visse brandtekniske installationer skal kontrolleres af et akkrediteret inspektionsorgan.</p></details>
  <details><summary>Hvad står FAT, SAT og SIT for?</summary><p>FAT er Factory Acceptance Test, en test hos leverandøren. SAT er Site Acceptance Test, en kontrol af anlægget på byggepladsen. SIT er System Integration Test, en test af, at forbundne anlæg virker sammen.</p></details>
  <details><summary>Hvad laver fagtilsynet ved funktionsafprøvning?</summary><p>Fagtilsynet kontrollerer med stikprøver, at forudsætningerne er på plads, overværer testene, gennemgår dokumentationen og følger op på afvigelser på bygherrens vegne.</p></details>
  <details><summary>Hvad er en systemintegrationstest?</summary><p>En test af, at flere forbundne anlæg virker sammen som et system, fx at brandalarmen udløser de rigtige funktioner i ventilation, elevatorer og døre.</p></details>

  <h2 id="laes-ogsaa">Læs også</h2>
  <div class="related">
    <a href="/commissioning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-gauge"/></svg></span><strong>Commissioning</strong><span>Den samlede kvalitetsproces</span></a>
    <a href="/performancetest.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-medal"/></svg></span><strong>Performancetest</strong><span>Bygningsstyrelsens milepælsmetode</span></a>
  </div>
`;
