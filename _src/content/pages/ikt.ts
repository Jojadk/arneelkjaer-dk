// Indhold for siden "ikt". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <h2 id="hvad">Hvad er IKT i byggeriet?</h2>
  <p>IKT står for informations- og kommunikationsteknologi. I byggeriet dækker det over den måde, information skabes, deles, kontrolleres og overdrages på: bygningsmodeller, tegninger, projektweb, digitale udbud, kvalitetssikring, aflevering og de data, der bruges til at drive bygningen bagefter. God IKT handler ikke om software, men om at de rigtige data er til stede, i den rigtige kvalitet, når der er brug for dem.</p>
  <p>Det er nyttigt at skelne mellem to niveauer. Den <strong>traditionelle projekt-IKT</strong> er den IKT, der leveres i det enkelte byggeprojekt: IKT-aftale, IKT-specifikation, bygningsmodeller, projektweb og digital aflevering. Den <strong>strategiske IKT</strong> handler om bygherrens samlede organisation og portefølje af bygninger: hvilke data organisationen har brug for, hvordan de struktureres ens på tværs af alle ejendomme, og hvordan projekterne fodrer driften med de rigtige oplysninger.</p>

  <div class="callout"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-info"/></svg><div><strong>Hvis du kun læser én ting</strong><p>Strategisk IKT fastlægger organisationens og porteføljens informationsbehov én gang. Projekt-IKT leverer data efter disse krav i hvert projekt. Uden den strategiske del får bygherren mange projekter med flotte modeller, men data, der ikke kan bruges sammen i driften.</p></div></div>

  <h2 id="niveauer">To niveauer af IKT</h2>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">&nbsp;</th><th scope="col">Strategisk IKT</th><th scope="col">Projekt-IKT</th></tr></thead>
      <tbody>
        <tr><td><strong>Fokus</strong></td><td>Organisationen og hele porteføljen af bygninger</td><td>Det enkelte byggeprojekt</td></tr>
        <tr><td><strong>Tidshorisont</strong></td><td>Bygningernes levetid</td><td>Projektets varighed og aflevering</td></tr>
        <tr><td><strong>Spørgsmål</strong></td><td>Hvilke data har vi brug for til at drive, vedligeholde, rapportere og beslutte?</td><td>Hvordan samarbejder og leverer vi i dette projekt?</td></tr>
        <tr><td><strong>Typiske dokumenter</strong></td><td>IKT- eller informationsstrategi, organisationens og aktivernes informationskrav, standardbilag, klassifikation og datamodel</td><td>IKT-aftale, IKT-specifikation, plan for informationsleverancer, modelstrategi</td></tr>
        <tr><td><strong>Ejer</strong></td><td>Bygherrens organisation, fx ejendoms- og driftsafdeling</td><td>Projektets IKT-koordinator og projekteringsleder</td></tr>
        <tr><td><strong>Resultat</strong></td><td>Ensartede, pålidelige data på tværs af ejendommene</td><td>Koordineret projekt og en digital aflevering</td></tr>
      </tbody>
    </table>
  </div>

  <h2 id="strategisk">Strategisk IKT på tværs af organisation og portefølje</h2>
  <p>Professionelle bygherrer med mange ejendomme, fx stat, kommuner, regioner, boligorganisationer, pensionskasser og ejendomsselskaber, har brug for at kunne sammenligne bygninger, planlægge vedligehold på tværs, følge energiforbrug og dokumentere bæredygtighed. Det kræver, at data er struktureret ens, uanset hvilket projekt eller hvilken rådgiver de kommer fra.</p>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-target"/></svg></span>Informationskrav fra organisationen og ned</h3>
  <p>Den internationale standard for informationsstyring med bygningsmodeller, ISO 19650, beskriver en kæde af informationskrav, som mange bygherrer bruger som ramme:</p>
  <ol class="milestones">
    <li><span class="ms-n">1</span><div><strong>Organisationens informationskrav</strong><p>Hvilke beslutninger skal organisationen kunne træffe, fx om vedligehold, energi, arealudnyttelse, investeringer og ESG-rapportering, og hvilke data kræver det?</p></div></li>
    <li><span class="ms-n">2</span><div><strong>Aktivernes informationskrav</strong><p>Hvilke oplysninger skal der være om hver bygning, hvert rum og hver komponent for at kunne drive og vedligeholde dem?</p></div></li>
    <li><span class="ms-n">3</span><div><strong>Projektets informationskrav</strong><p>Hvad skal det enkelte projekt levere for at opfylde organisationens og aktivernes krav, og hvornår?</p></div></li>
    <li><span class="ms-n">4</span><div><strong>Krav til informationsudveksling</strong><p>De konkrete krav til, hvad hver rådgiver og entreprenør skal levere, i hvilket format og hvilken kvalitet. I Danmark ofte beskrevet i IKT-specifikationen.</p></div></li>
  </ol>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-database"/></svg></span>Fælles standarder for hele porteføljen</h3>
  <p>Kernen i strategisk IKT er, at bygherren fastlægger sine krav én gang og bruger dem i alle projekter. Det sker ofte med:</p>
  <ul class="ilist">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-book"/></svg></span><div><strong>En IKT- eller informationsstrategi</strong><p>Formål, ambitionsniveau og prioriteter for digitalisering i organisationen, godkendt af ledelsen.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-clipboard"/></svg></span><div><strong>Standardbilag</strong><p>En fælles IKT-håndbog eller standard for IKT-specifikationer, som indgår i alle udbud. Mange kommuner, regioner og universiteter har deres egne.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-list"/></svg></span><div><strong>Klassifikation og navngivning</strong><p>Ens klassifikation af bygningsdele, rum og komponenter, fx efter CCS, samt faste regler for navngivning, metadata og filformater.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-database"/></svg></span><div><strong>Systemlandskab og datamodel</strong><p>Hvordan data flyder mellem ejendomssystem, drifts- og vedligeholdelsessystem, CTS, energiovervågning og arkiv, og hvem der ejer hvilke data.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-users"/></svg></span><div><strong>Roller og governance</strong><p>Hvem i organisationen ejer kravene, opdaterer dem og kontrollerer, at projekterne leverer, fx en IKT- eller BIM-ansvarlig og dataansvarlige i driften.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-shield"/></svg></span><div><strong>Sikkerhed og rettigheder</strong><p>Informationssikkerhed, adgangsstyring, persondata og rettigheder til modeller og data.</p></div></li>
  </ul>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-report"/></svg></span>Hvad porteføljen får ud af det</h3>
  <p>Når data er ensartede, kan bygherren sammenligne bygninger, prioritere vedligehold på tværs, følge energiforbrug og indeklima, planlægge renoveringer og hente data til <a href="/eu-taksonomi.html">EU-taksonomien</a>, ESG-rapportering og <a href="/klimakrav-lca.html">LCA</a> uden at starte forfra hver gang. Data fra <a href="/bygningssyn-vedligeholdelsesplan.html">bygningssyn og vedligeholdelsesplaner</a> og fra <a href="/teknisk-due-diligence.html">teknisk due diligence</a> kan samles i samme struktur.</p>

  <aside class="case" aria-label="Eksempel"><p class="case-h">Et eksempel fra hverdagen</p><p>En kommune har bygget ti skoler på femten år med ti forskellige rådgivere. Hver skole er afleveret med modeller og dokumentation, men i ti forskellige strukturer. Driften kan ikke sammenligne energiforbrug eller planlægge vedligehold på tværs. Én fælles IKT-standard havde gjort data brugbare fra start.</p></aside>

  <!--@ad-->

  <h2 id="projekt">Den traditionelle projekt-IKT</h2>
  <p>I det enkelte projekt omsættes bygherrens krav til konkrete aftaler og leverancer. I offentligt byggeri er der desuden krav i IKT-bekendtgørelsen.</p>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-paragraph"/></svg></span>IKT-bekendtgørelsen</h3>
  <p>Bekendtgørelsen om anvendelse af IKT i offentligt byggeri gælder, når staten er bygherre eller finansierer byggeriet væsentligt, og den anslåede entreprisesum er mindst 5 mio. kr. ekskl. moms, og når regioner og kommuner er bygherrer eller finansierer byggeriet væsentligt med en entreprisesum på mindst 20 mio. kr. ekskl. moms. Almene boliger er omfattet af tilsvarende regler. Ved renovering og vedligehold kan kravene fraviges, hvis udgifterne ikke står mål med gevinsterne, men kravet om digitalt udbud kan ikke fraviges.</p>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">Krav</th><th scope="col">Hvad det betyder</th></tr></thead>
      <tbody>
        <tr><td><strong>IKT-koordinering</strong></td><td>Bygherren skal sikre, at den samlede IKT-anvendelse koordineres gennem hele byggesagen, og én part skal have ansvaret.</td></tr>
        <tr><td><strong>Ensartet struktur</strong></td><td>Byggeobjekter skal klassificeres, navngives og identificeres ensartet.</td></tr>
        <tr><td><strong>Digital kommunikation</strong></td><td>Al relevant information deles og arkiveres i et fælles system, fx en projektweb.</td></tr>
        <tr><td><strong>Bygningsmodeller</strong></td><td>Projektering med objektbaserede bygningsmodeller, fag- og fællesmodeller og udveksling i det åbne IFC-format.</td></tr>
        <tr><td><strong>Digitalt udbud</strong></td><td>Udbud og tilbud foregår via et digitalt system, og tilbudslister kan indeholde mængder udtrukket fra modellerne.</td></tr>
        <tr><td><strong>Digital aflevering</strong></td><td>Data om det færdige byggeri afleveres digitalt til brug i driften, og mangler kan registreres digitalt.</td></tr>
      </tbody>
    </table>
  </div>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-contract"/></svg></span>IKT-aftale og IKT-specifikation</h3>
  <p>IKT-kravene skal indgå i aftalerne med rådgivere og entreprenører. Typisk sker det med en IKT-aftale som bilag til kontrakten og en IKT-specifikation, der beskriver de konkrete krav: modeller og informationsniveauer, klassifikation, filformater, navngivning, projektweb, mængder og digital aflevering. Branchen har udviklet paradigmer for begge dele, blandt andet hos Molio. Har bygherren en strategisk IKT-standard, bygger projektets IKT-specifikation videre på den.</p>

  <h3 class="h-ico"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-cube"/></svg></span>Modeller, koordinering og roller</h3>
  <p>Hver rådgiver udarbejder sin fagmodel, og modellerne samles i en fællesmodel, der bruges til koordinering, kollisionskontrol, simuleringer og mængdeudtræk. IKT-koordinatoren organiserer og dokumenterer IKT-anvendelsen, udarbejder IKT-specifikationerne og administrerer projektwebben. Hver virksomhed udpeger en IKT- eller modelansvarlig, og projekteringslederen har ansvaret for modellernes faglige indhold.</p>

  <h2 id="sammenhaeng">Den gyldne tråd fra strategi til drift</h2>
  <p>Den største værdi opstår, når de to niveauer hænger sammen. Strategien fastlægger, hvilke data driften har brug for. Udbudsmaterialet stiller kravene. Projekterne leverer data løbende og kontrollerer dem som en del af <a href="/kvalitetssikring.html">kvalitetssikringen</a>. Ved <a href="/aflevering.html">afleveringen</a> overføres data om rum, bygningsdele og komponenter til driftssystemerne, og <a href="/commissioning.html">commissioning</a> sikrer, at fx CTS-data, funktionsbeskrivelser og testresultater kommer med. Så kan driften bruge data fra dag ét, og næste projekt kan bygge videre på dem.</p>
  <ul>
    <li><strong>Tænk driften ind fra start:</strong> inddrag driftsorganisationen, når informationskravene formuleres.</li>
    <li><strong>Kræv mindre, men rigtigt:</strong> kræv de data, der faktisk bruges, frem for alt det, der kan modelleres.</li>
    <li><strong>Kontrollér data undervejs:</strong> lad datakvalitet indgå i kvalitetssikringen og ikke først ved afleveringen.</li>
    <li><strong>Brug åbne formater:</strong> IFC og ensartet klassifikation gør data uafhængige af den enkelte leverandørs software.</li>
    <li><strong>Evaluer og opdatér:</strong> brug erfaringer fra afsluttede projekter til at forbedre standarden.</li>
  </ul>

  <div class="glbox">
    <p class="glbox-h"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-book"/></svg></span>Ord fra artiklen i ordbogen</p>
    <p class="glbox-l"><a href="/ordbog.html#ikt">IKT</a> <a href="/ordbog.html#strategisk-ikt">Strategisk IKT</a> <a href="/ordbog.html#ikt-bekendtgoerelsen">IKT-bekendtgørelsen</a> <a href="/ordbog.html#ikt-aftale">IKT-aftale</a> <a href="/ordbog.html#ikt-specifikation">IKT-specifikation</a> <a href="/ordbog.html#ikt-koordinator">IKT-koordinator</a> <a href="/ordbog.html#bim">BIM</a> <a href="/ordbog.html#ifc">IFC</a> <a href="/ordbog.html#ccs">CCS</a> <a href="/ordbog.html#iso19650">ISO 19650</a> <a href="/ordbog.html#projektweb">Projektweb</a> <a href="/ordbog.html#faellesmodel">Fællesmodel</a> <a href="/ordbog.html#digital-aflevering">Digital aflevering</a></p>
  </div>

  <h2 id="faq">Ofte stillede spørgsmål</h2>
  <details><summary>Hvad er forskellen på strategisk IKT og projekt-IKT?</summary><p>Strategisk IKT fastlægger organisationens og porteføljens informationsbehov og standarder på tværs af alle bygninger. Projekt-IKT er den IKT, der leveres i det enkelte projekt efter disse krav.</p></details>
  <details><summary>Hvornår gælder IKT-bekendtgørelsen?</summary><p>Ved offentligt byggeri, når entreprisesummen er mindst 5 mio. kr. ekskl. moms for statsligt byggeri og mindst 20 mio. kr. for kommunalt og regionalt byggeri. Almene boliger har tilsvarende regler.</p></details>
  <details><summary>Hvad er en IKT-specifikation?</summary><p>Et bilag til aftalerne, der beskriver de konkrete IKT-krav i projektet, fx modeller, klassifikation, filformater, projektweb og digital aflevering.</p></details>
  <details><summary>Hvad er ISO 19650?</summary><p>En international standard for informationsstyring med bygningsmodeller gennem hele bygningens livscyklus, fra organisationens krav til projekt og drift.</p></details>

  <h2 id="laes-ogsaa">Læs også</h2>
  <div class="related">
    <a href="/aflevering.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-key"/></svg></span><strong>Aflevering</strong><span>Digital aflevering til drift</span></a>
    <a href="/raadgivning/bygherreraadgivning/"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-briefcase"/></svg></span><strong>Bygherrerådgivning</strong><span>Bygherrens krav i udbuddet</span></a>
  </div>
`;
