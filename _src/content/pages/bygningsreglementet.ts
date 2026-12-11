// Indhold for siden "bygningsreglementet". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <h2 id="hvad">Hvad er bygningsreglementet?</h2>
  <p>Bygningsreglementet er det sæt regler, der fastlægger de tekniske og funktionelle krav til byggeri i Danmark. Det gælder for nybyggeri, tilbygninger, ombygninger og ændret anvendelse af bygninger. Formålet er at sikre, at bygninger er sikre, sunde og energieffektive, og at de kan bruges af alle.</p>
  <p>Det gældende reglement hedder BR18, fordi det blev indført i 2018. Det er siden blevet ændret flere gange, blandt andet med nye klimakrav, brandregler og certificeringsordninger. Bygningsreglementet er udstedt i medfør af byggeloven og administreres af Social- og Boligstyrelsen, mens kommunerne behandler byggesagerne.</p>

  <div class="callout"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-info"/></svg><div><strong>Hurtigt overblik</strong><p>BR18 er det gældende bygningsreglement. Det findes digitalt på bygningsreglementet.dk med tilhørende vejledninger, og det revideres løbende. Et nyt, mere helhedsorienteret reglement indfases trinvist, og EU's bygningsdirektiv vil give nye krav fra 2027.</p></div></div>

  <h2 id="hvad-indeholder">Hvad indeholder BR18?</h2>
  <p>Reglementet er opdelt i kapitler, der dækker de forskellige områder af byggeriet. De vigtigste er:</p>
  <div class="hub">
    <a href="#byggesag"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-stamp"/></svg></span><strong>Byggesagsbehandling</strong><span class="d">Byggetilladelse, anmeldelse, færdigmelding og ibrugtagning.</span></a>
    <a href="/raadgivning/konstruktioner/"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-beam"/></svg></span><strong>Konstruktioner</strong><span class="d">Bærende konstruktioner og konstruktionsklasser.</span></a>
    <a href="/brandraadgivning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-flame"/></svg></span><strong>Brand</strong><span class="d">Brandsikkerhed, brandklasser og certificerede brandrådgivere.</span></a>
    <a href="/raadgivning/energi-og-indeklima/"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-bolt"/></svg></span><strong>Energiforbrug</strong><span class="d">Energiramme, isoleringskrav og installationer.</span></a>
    <a href="/indeklima.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-heart"/></svg></span><strong>Indeklima</strong><span class="d">Dagslys, temperatur, ventilation og lyd.</span></a>
    <a href="/klimakrav-lca.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-cycle"/></svg></span><strong>Klimapåvirkning</strong><span class="d">LCA og grænseværdier for nybyggeri.</span></a>
    <a href="#tilgaengelighed"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-users"/></svg></span><strong>Tilgængelighed</strong><span class="d">Adgang for alle, herunder personer med handicap.</span></a>
    <a href="#bebyggelse"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-map"/></svg></span><strong>Bebyggelsesregulering</strong><span class="d">Højde, afstand til skel og bebyggelsesprocent.</span></a>
    <a href="/ordbog.html#vaadrum"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-shower"/></svg></span><strong>Fugt og vådrum</strong><span class="d">Krav til fugtsikring og vådrum.</span></a>
  </div>

  <h2 id="byggesag">Byggetilladelse og byggesag</h2>
  <p>De fleste byggerier kræver byggetilladelse fra kommunen, før de må gå i gang. Ansøgningen indsendes digitalt via Byg og Miljø med den nødvendige dokumentation, fx tegninger, statisk dokumentation og brandteknisk dokumentation. Mindre byggerier, som carporte, udhuse og mindre tilbygninger, kan ofte nøjes med en anmeldelse eller er helt undtaget, hvis de overholder bestemte betingelser.</p>
  <p>Når byggeriet er udført, skal det færdigmeldes til kommunen. For byggerier, der kræver byggetilladelse, skal kommunen give ibrugtagningstilladelse, før bygningen må tages i brug, og bygningsejeren skal sørge for, at BBR bliver opdateret. Læs mere om <a href="/ibrugtagning.html">færdigmelding og ibrugtagning efter § 40 og § 43</a>. Det er bygherrens ansvar, at byggeriet overholder reglerne, også når der ikke kræves tilladelse.</p>

  <h2 id="klasser">Klasser, der styrer kravene</h2>
  <p>BR18 bruger klasser til at tilpasse kravene til byggeriets kompleksitet. Det betyder, at enkle byggerier kan nøjes med mindre dokumentation, mens komplekse byggerier kræver certificerede rådgivere og uafhængig kontrol.</p>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">Klasse</th><th scope="col">Område</th><th scope="col">Betydning</th></tr></thead>
      <tbody>
        <tr><td><strong>Konstruktionsklasse 1–4</strong></td><td>Bærende konstruktioner</td><td>Klasse 3 og 4 kræver certificeret statiker, klasse 4 også tredjepartskontrol.</td></tr>
        <tr><td><strong>Brandklasse 1–4</strong></td><td>Brandsikkerhed</td><td>Klasse 2–4 kræver certificeret brandrådgiver, klasse 4 også tredjepartskontrol.</td></tr>
        <tr><td><strong>Risikoklasse</strong></td><td>Brandsikkerhed</td><td>Beskriver bygningens risiko ud fra anvendelse, højde og personer.</td></tr>
      </tbody>
    </table>
  </div>

  <aside class="case" aria-label="Eksempel"><p class="case-h">Et eksempel fra hverdagen</p><p>En boligejer vil bygge en carport tæt på skel og regner med, at den er undtaget fra byggetilladelse. Det er den også, men lokalplanen kræver en bestemt afstand til vejen. Bygningsreglementet er kun det ene af reglerne, der skal tjekkes.</p></aside>

  <!--@ad-->

  <h2 id="bebyggelse">Bebyggelsesregulering</h2>
  <p>Bygningsreglementet indeholder regler for, hvor stort og højt der må bygges, og hvor tæt på skel. Det gælder blandt andet bebyggelsesprocent, højdegrænseplan og afstand til naboskel og vej. Men lokalplaner og servitutter kan stille andre eller strengere krav, så det er vigtigt at tjekke dem også. Bebyggelsesreglerne giver ofte anledning til spørgsmål ved mindre byggerier som tilbygninger, carporte og udhuse.</p>

  <h2 id="tilgaengelighed">Tilgængelighed</h2>
  <p>Nye bygninger skal indrettes, så de kan bruges af alle, også personer med nedsat funktionsevne. Det betyder blandt andet niveaufri adgang, tilstrækkelig bredde i døre og gange, elevatorer i etagebyggeri og tilgængelige toiletter. Kravene er forskellige for boliger og andre bygninger.</p>

  <h2 id="aendringer">Ændringer og fremtiden</h2>
  <p>BR18 er blevet ændret mange gange siden 2018. De største ændringer de senere år er klimakravene med livscyklusvurdering og grænseværdier, der blev indført i 2023 og skærpet i 2025, samt løbende justeringer af brandreglerne og certificeringsordningerne. Derfor er det vigtigt altid at bruge den gældende udgave.</p>
  <p>Samtidig arbejder Social- og Boligstyrelsen sammen med branchen på et helhedsorienteret bygningsreglement. Kravene justeres og indfases trinvist i perioden 2025–2028, og en statusrapport ved udgangen af 2026 skal danne grundlag for den politiske beslutning om det videre ambitionsniveau. Et første resultat er, at energikravene ved transformation af eksisterende bygninger blev lempet 1. juni 2025.</p>
  <p>EU's reviderede bygningsdirektiv skulle have været gennemført 29. maj 2026, men vedtagelsen blev udskudt på grund af folketingsvalget. Regeringen ventes at fremsætte lovforslaget i november 2026, og ændringerne af bygningsreglementet, blandt andet om nulemissionsbygninger, bygningsautomatik og solenergi, ventes indfaset fra 2027 til 2031. Følg udviklingen på <a href="/nyt-i-byggeriet.html">Nyt i byggeriet</a>.</p>

  <h2 id="brug">Sådan bruger du bygningsreglementet</h2>
  <ul>
    <li><strong>Brug bygningsreglementet.dk</strong>, hvor reglerne og vejledningerne er samlet og opdateret.</li>
    <li><strong>Læs vejledningerne</strong>, der forklarer kravene og viser eksempler på løsninger.</li>
    <li><strong>Tjek lokalplan og servitutter</strong>, som kan stille yderligere krav.</li>
    <li><strong>Spørg kommunen</strong> tidligt i processen, hvis du er i tvivl om dit projekt.</li>
    <li><strong>Brug en rådgiver</strong> ved større eller komplekse byggerier.</li>
  </ul>

  <h2 id="faq">Ofte stillede spørgsmål</h2>
  <details><summary>Hvad står BR18 for?</summary><p>Bygningsreglement 2018, det gældende danske bygningsreglement. Det er blevet ændret flere gange siden indførelsen.</p></details>
  <details><summary>Hvor finder jeg bygningsreglementet?</summary><p>På bygningsreglementet.dk, hvor du finder kravene, vejledninger og den gældende udgave.</p></details>
  <details><summary>Skal jeg søge byggetilladelse til en carport?</summary><p>Mindre bygninger som carporte og udhuse er ofte undtaget fra byggetilladelse, hvis de overholder bestemte betingelser for størrelse, højde og afstand til skel. Tjek reglerne og lokalplanen.</p></details>
  <details><summary>Kommer der et nyt bygningsreglement?</summary><p>Et helhedsorienteret bygningsreglement indfases trinvist frem mod 2028, og EU's bygningsdirektiv giver nye krav fra 2027. Indtil da gælder BR18 med de løbende ændringer.</p></details>

  <h2 id="laes-ogsaa">Læs også</h2>
  <div class="related">
    <a href="/brandraadgivning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-flame"/></svg></span><strong>Brandrådgivning</strong><span>Brandklasser i BR18</span></a>
    <a href="/klimakrav-lca.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-cycle"/></svg></span><strong>Klimakrav og LCA</strong><span>Grænseværdier for nybyggeri</span></a>
  </div>
`;
