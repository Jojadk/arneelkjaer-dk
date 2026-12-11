// Indhold for siden "commissioning". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <nav class="cxtrail" aria-label="Rækkefølgen i kvalitetssikringen af byggeriet">
    <a href="/kvalitetssikring.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-shield"/></svg></span><span><small>1 · Kvalitetssikring</small>Kontrolplaner og fagtilsyn</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/funktionsafproevning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><span><small>2 · Test</small>Funktionsafprøvning</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/performancetest.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-medal"/></svg></span><span><small>3 · Verifikation</small>Performancetest</span></a>
    <span class="cxarrow" aria-hidden="true"></span>
    <a href="/commissioning.html" aria-current="page"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-gauge"/></svg></span><span><small>4 · Overdragelse og drift</small>Commissioning</span></a>
  </nav>

  <h2 id="hvad">Hvad er commissioning?</h2>
  <p>Commissioning, ofte forkortet Cx, er en kvalitetssikringsproces, der skal sikre, at en bygnings tekniske systemer bliver planlagt, projekteret, installeret, afprøvet og overdraget, så de fungerer efter bygherrens krav. Ordet kommer fra skibsfarten, hvor et skib "commissiones", når det efter grundig afprøvning sættes i tjeneste. I byggeriet er tanken den samme: bygningen skal ikke bare være færdigbygget, den skal være klar til brug og virke efter hensigten.</p>
  <p>Det, der adskiller commissioning fra traditionel kvalitetssikring, er fokus på helheden. I et almindeligt byggeri kontrollerer hver entreprenør sit eget arbejde: ventilationsmontøren tjekker ventilationsanlægget, elinstallatøren tjekker el og belysning, og automatikleverandøren tjekker styringen. Men de fleste problemer i nye bygninger opstår netop i samspillet mellem systemerne. Ventilationen og varmen arbejder mod hinanden, solafskærmningen reagerer ikke på temperaturen, eller CTS-anlægget (det centrale tekniske styringssystem) er indstillet efter standardværdier i stedet for den faktiske brug. Commissioning sætter fokus på netop disse grænseflader.</p>
  <p>I Danmark beskrives processen i standarden <strong>DS 3090 "Commissioning-processen for bygninger"</strong>, som fastlægger faser, roller og dokumentation. Standarden er ikke lovpligtig, men den giver bygherrer, rådgivere og entreprenører et fælles sprog og en fælles ramme for arbejdet. Branchens fælles udviklingsprojekt Værdibyg, som blandt andet Bygherreforeningen står bag, har desuden en gratis vejledning om commissioning-processen.</p>

  <div class="callout"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-info"/></svg><div><strong>Bundlinjen</strong><p>Commissioning er bygherrens sikkerhed for, at det, der blev bestilt, også er det, der bliver leveret, og at det virker i praksis, ikke kun på papiret.</p></div></div>

  <h2 id="hvorfor">Hvorfor commissioning betaler sig</h2>
  <p>Erfaringer fra både Danmark og udlandet viser, at nye bygninger ofte bruger mere energi end beregnet, og at brugerne oplever problemer med indeklimaet i de første driftsår. Årsagerne er sjældent store fejl i projektet. Det er derimod mange små ting: en føler, der sidder forkert, et spjæld, der ikke lukker helt, en driftstid, der aldrig blev tilpasset, eller en driftsorganisation, der ikke har fået den nødvendige oplæring.</p>
  <p>Hver for sig koster disse fejl ikke meget at rette, hvis de opdages tidligt. Men opdages de først, når bygningen er i drift, bliver de dyre. Dels fordi der skal kaldes folk ud og findes årsager, dels fordi fejlene i mellemtiden har kostet energi, komfort og produktivitet. En undervisningsbygning med for høj CO₂-koncentration i klasselokalerne eller et kontor, hvor medarbejderne klager over træk, er ikke bare et teknisk problem, men også et økonomisk og menneskeligt.</p>
  <p>Commissioning flytter fejlfindingen frem i processen. Ved at formulere klare krav tidligt, gennemgå projektet med driftsbriller og afprøve systemerne grundigt før aflevering, reduceres antallet af fejl og mangler, og overgangen til drift bliver glidende. Gevinsterne viser sig ofte som:</p>
  <ul>
    <li>Lavere energiforbrug i driften, fordi anlæggene er indreguleret og styret efter den faktiske brug.</li>
    <li>Bedre indeklima og færre klager fra brugerne.</li>
    <li>Færre mangler ved aflevering og en kortere mangelperiode.</li>
    <li>En driftsorganisation, der kender bygningen og har den rette dokumentation fra dag ét.</li>
    <li>Længere levetid for de tekniske anlæg, fordi de ikke kører forkert eller unødigt.</li>
  </ul>

  <h2 id="faser">Faserne i commissioning-processen</h2>
  <p>Commissioning følger byggeriets almindelige faser, men tilføjer en række aktiviteter i hver af dem. Pointen er, at processen begynder længe før den første skovl kommer i jorden, og slutter et stykke tid efter, at bygningen er taget i brug.</p>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-bulb"/></svg></span>1. Programfasen: krav, der kan måles</h3>
  <p>Alt begynder med bygherrens krav. Her formuleres, hvad bygningen skal kunne: hvilke temperaturer, luftmængder og lysniveauer der ønskes, hvor meget energi bygningen må bruge, hvordan driften skal organiseres, og hvilke krav der stilles til dokumentation. Kravene skal være konkrete og målbare. "Godt indeklima" er ikke et krav, man kan afprøve, mens "temperaturen i kontorerne må højst overstige 26 °C i et bestemt antal timer om året" er.</p>
  <p>I denne fase udarbejdes også en commissioning-plan, der beskriver, hvilke systemer der er omfattet, hvem der gør hvad, og hvordan resultaterne dokumenteres. Det er her, man beslutter, hvor omfattende processen skal være. Et mindre byggeri behøver ikke samme detaljeringsgrad som et hospital.</p>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-sketch"/></svg></span>2. Projekteringsfasen: projektgennemgang med driftsbriller</h3>
  <p>Mens rådgiverne projekterer, gennemgår commissioning-lederen projektet med særligt fokus på, om bygherrens krav bliver indfriet, og om løsningerne kan afprøves, drives og vedligeholdes. Typiske spørgsmål er: Kan teknikerne komme til at udskifte filtre? Er der målepunkter, så man kan kontrollere luftmængderne? Er styringsstrategien beskrevet, så automatikleverandøren ved, hvad anlæggene skal gøre i alle driftssituationer?</p>
  <p>Samtidig fastlægges de funktionsafprøvninger, der skal gennemføres senere. Kravene til afprøvning skrives ind i udbudsmaterialet sammen med rådgiverens <a href="/kvalitetssikring.html#udbudskontrolplan">udbudskontrolplan</a>, så entreprenørerne fra starten ved, hvad de skal kontrollere og dokumentere, og kan prissætte det.</p>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-crane"/></svg></span>3. Udførelsesfasen: kontrol undervejs</h3>
  <p>På byggepladsen følger commissioning-lederen op på, at installationerne udføres som projekteret, i tæt samarbejde med rådgiverens <a href="/funktionsafproevning.html#fagtilsyn">fagtilsyn</a>, der løbende fører stikprøvekontrol, og med entreprenørens <a href="/funktionsafproevning.html#kvalitetssikring">kvalitetssikring</a>. Der gennemføres kontrol af montage, fx at følere sidder korrekt, at kanaler er tætte, og at komponenter er mærkede. Entreprenørerne udfører deres egne afprøvninger af de enkelte komponenter og anlæg og dokumenterer resultaterne. Læs mere om, hvordan det foregår, i artiklen om <a href="/funktionsafproevning.html">funktionsafprøvning</a>.</p>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span>4. Afleveringsfasen: integrerede tests</h3>
  <p>Her ligger kernen i commissioning. Testene følger en fast rækkefølge: fabrikstest (FAT) og test på byggepladsen (SAT), derefter <a href="/funktionsafproevning.html">funktionsafprøvning</a> af de enkelte anlæg og så <strong>integrerede systemtests</strong> (SIT), hvor man afprøver, om anlæggene spiller sammen. Hvad sker der, når solen varmer et rum op? Øger ventilationen, kører solafskærmningen ned, og lukker radiatorventilerne? Hvad sker der ved strømsvigt eller brandalarm? Starter anlæggene korrekt op igen bagefter?</p>
  <p>Samtidig oplæres driftspersonalet, og der overdrages en drifts- og vedligeholdelsesdokumentation, som driftsorganisationen kan bruge i praksis, gerne som <a href="/ikt.html#sammenhaeng">digital aflevering</a> af data til driftssystemerne. Læs mere om <a href="/aflevering.html">afleveringsprocessen og før-gennemgang</a>. Bygningen bør først afleveres, når de væsentlige tests er bestået. I statens byggeri efterprøves resultatet desuden med en <a href="/performancetest.html">performancetest</a>, før bygningen overdrages og commissioning afsluttes i driften.</p>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-gauge"/></svg></span>5. Driftsfasen: opfølgning og sæsontest</h3>
  <p>Mange systemer kan ikke afprøves fuldt ud ved aflevering. Køleanlægget kan ikke testes ordentligt i januar, og varmeanlægget kan ikke testes i juli. Derfor gennemføres der sæsontests og opfølgning i det første driftsår. Energiforbrug og indeklima måles og sammenlignes med kravene, og afvigelser rettes. Commissioning afsluttes ofte med en slutrapport og en erfaringsopsamling til fremtidige projekter. I statens byggeri følger testene Bygningsstyrelsens <a href="/performancetest.html">performancetest</a> med fem milepæle, hvor prøvedrift er den sidste.</p>

  <!--@ad-->

  <aside class="case" aria-label="Eksempel"><p class="case-h">Et eksempel fra hverdagen</p><p>Et nyt laboratorium bliver afleveret til tiden, men de første måneder er der alarmer fra stinkskabene hver morgen. Ventilationen starter op i en anden rækkefølge end forudsat i funktionsbeskrivelsen. En integreret test af opstarten efter natdrift havde fundet fejlen før aflevering, i stedet for at brugerne fandt den.</p></aside>

  <h2 id="roller">Roller og ansvar</h2>
  <p>Commissioning er et samarbejde, men nogen skal lede det. Den vigtigste rolle er commissioning-lederen, som bør være uafhængig af de rådgivere og entreprenører, der projekterer og udfører anlæggene. Uafhængigheden er pointen: den, der kontrollerer, skal ikke kontrollere sit eget arbejde.</p>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">Rolle</th><th scope="col">Typisk ansvar</th></tr></thead>
      <tbody>
        <tr><td><strong>Bygherre</strong></td><td>Formulerer krav, beslutter omfanget af commissioning og godkender resultaterne.</td></tr>
        <tr><td><strong>Commissioning-leder</strong></td><td>Planlægger og leder processen, gennemgår projektet, overvåger tests og rapporterer til bygherren.</td></tr>
        <tr><td><strong>Rådgivere</strong></td><td>Projekterer løsninger, der opfylder kravene og kan afprøves, og beskriver styringsstrategier.</td></tr>
        <tr><td><strong>Fagtilsyn</strong></td><td>Rådgiverens stikprøvekontrol på pladsen, gennemgang af KS-dokumentation og deltagelse i test.</td></tr>
        <tr><td><strong>Entreprenører</strong></td><td>Kvalitetssikrer, udfører, afprøver og dokumenterer deres anlæg og deltager i integrerede tests.</td></tr>
        <tr><td><strong>Driftsorganisation</strong></td><td>Deltager tidligt, stiller krav til driftsvenlighed og overtager bygningen efter oplæring.</td></tr>
      </tbody>
    </table>
  </div>

  <h2 id="dokumenter">De vigtigste dokumenter</h2>
  <p>Commissioning skaber en række dokumenter, der tilsammen giver et sporbart billede af, om kravene er opfyldt. De vigtigste er:</p>
  <ul>
    <li><strong>Bygherrens krav</strong>, der beskriver de funktionelle og målbare krav til bygningen.</li>
    <li><strong>Commissioning-planen</strong>, der fastlægger omfang, organisering, tidsplan og metoder.</li>
    <li><strong>Projektgennemgangsrapporter</strong> med bemærkninger og opfølgning fra projekteringen.</li>
    <li><strong>Udbudskontrolplan og entreprenørens kontrolplan</strong>, der fastlægger kontrollerne under udførelsen. Læs mere om <a href="/kvalitetssikring.html">kvalitetssikring og kontrolplaner</a>.</li>
    <li><strong>Afprøvningsprocedurer og testskemaer</strong>, der beskriver, hvordan hvert system testes, og hvad resultatet skal være.</li>
    <li><strong>Afvigelseslog</strong>, hvor alle fundne fejl registreres, tildeles en ansvarlig og følges, til de er lukket.</li>
    <li><strong>Commissioning-rapport</strong>, der opsummerer forløb, resultater og eventuelle udestående punkter.</li>
  </ul>

  <h2 id="hvornaar">Hvornår giver commissioning mening?</h2>
  <p>Commissioning er mest værdifuldt i byggerier med komplekse tekniske installationer, hvor mange systemer skal arbejde sammen. Det gælder fx hospitaler, laboratorier, skoler, kontorbyggerier, datacentre og bygninger med høje krav til energi og indeklima. Også i større renoveringer, hvor gamle og nye anlæg skal spille sammen, kan processen spare mange problemer.</p>
  <p>I mindre byggerier som enfamiliehuse er en fuld commissioning-proces sjældent nødvendig. Men tankegangen kan stadig bruges: formulér klare krav, få varmepumpen og ventilationen indreguleret ordentligt, og få en grundig gennemgang af, hvordan anlæggene skal betjenes.</p>
  <p>Commissioning indgår desuden som et kriterium i flere bæredygtighedscertificeringer, herunder DGNB, som er udbredt i Danmark. Ønsker bygherren en certificering, er commissioning derfor ofte en naturlig del af projektet.</p>

  <h2 id="pris">Hvad koster commissioning?</h2>
  <p>Prisen afhænger af byggeriets størrelse, kompleksitet og hvor omfattende processen skal være. Udgiften bør ses i forhold til de omkostninger, den kan spare: færre mangler, lavere energiforbrug og mindre tid brugt på fejlfinding i driften. Den største besparelse opnås, når processen starter tidligt, fordi det er langt billigere at rette en fejl på tegnebordet end i en færdig bygning.</p>
  <p>Bed om et tilbud, der tydeligt beskriver, hvilke faser og systemer der er omfattet, og hvilken dokumentation der leveres. Så kan forskellige tilbud sammenlignes på et ensartet grundlag.</p>

  <div class="glbox">
    <p class="glbox-h"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-book"/></svg></span>Ord fra artiklen i ordbogen</p>
    <p class="glbox-l"><a href="/ordbog.html#commissioning">Commissioning</a> <a href="/ordbog.html#ds3090">DS 3090</a> <a href="/ordbog.html#funktionsafproevning">Funktionsafprøvning</a> <a href="/ordbog.html#fat">FAT</a> <a href="/ordbog.html#sat">SAT</a> <a href="/ordbog.html#sit">SIT</a> <a href="/ordbog.html#fagtilsyn">Fagtilsyn</a> <a href="/ordbog.html#ks">Kvalitetssikring</a> <a href="/ordbog.html#udbudskontrolplan">Udbudskontrolplan</a> <a href="/ordbog.html#kontrolplan">Kontrolplan</a> <a href="/ordbog.html#performancetest">Performancetest</a> <a href="/ordbog.html#afvigelseslog">Afvigelseslog</a> <a href="/ordbog.html#cts">CTS</a> <a href="/ordbog.html#indregulering">Indregulering</a> <a href="/ordbog.html#dgnb">DGNB</a> <a href="/ordbog.html#vaerdibyg">Værdibyg</a> <a href="/ordbog.html#foergennemgang">Før-gennemgang</a></p>
  </div>

  <h2 id="faq">Ofte stillede spørgsmål</h2>
  <details><summary>Er commissioning lovpligtigt?</summary><p>Nej, ikke generelt. Commissioning er et frivilligt kvalitetsværktøj, men mange offentlige og professionelle bygherrer stiller krav om det, og det indgår i flere bæredygtighedscertificeringer.</p></details>
  <details><summary>Hvad er forskellen på commissioning og almindelig kvalitetssikring?</summary><p>Almindelig kvalitetssikring kontrollerer, at hver part leverer sin del. Commissioning kontrollerer, at helheden, de samlede tekniske systemer, fungerer sammen og opfylder bygherrens krav i praksis.</p></details>
  <details><summary>Hvornår skal commissioning starte?</summary><p>Så tidligt som muligt, helst allerede i programfasen, hvor bygherrens krav formuleres. Jo senere processen starter, jo dyrere er det at rette fejl.</p></details>
  <details><summary>Kan commissioning bruges på eksisterende bygninger?</summary><p>Ja. Det kaldes ofte retro-commissioning eller re-commissioning, hvor en eksisterende bygnings anlæg gennemgås, afprøves og indreguleres på ny. Det er en effektiv måde at finde energibesparelser og indeklimaproblemer i bygninger, der har været i drift i flere år.</p></details>

  <h2 id="laes-ogsaa">Læs også</h2>
  <div class="related">
    <a href="/teknisk-due-diligence.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-house-search"/></svg></span><strong>Teknisk due diligence</strong><span>Sådan undersøger du en ejendom før køb</span></a>
    <a href="/#raadgivere"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-users"/></svg></span><strong>De vigtigste rådgivere</strong><span>Ingeniør, arkitekt, bygherrerådgiver og flere</span></a>
    <a href="/raadgivning/bygherreraadgivning/"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-briefcase"/></svg></span><strong>Bygherrerådgivning</strong><span>Din uafhængige sparringspartner</span></a>
    <a href="/funktionsafproevning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-test"/></svg></span><strong>Funktionsafprøvning</strong><span>Test af de enkelte anlæg</span></a>
    <a href="/performancetest.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-medal"/></svg></span><strong>Performancetest</strong><span>Bygningsstyrelsens fem milepæle</span></a>
    <a href="/aflevering.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-key"/></svg></span><strong>Aflevering</strong><span>Før-gennemgang og overgang til drift</span></a>
  </div>
`;
