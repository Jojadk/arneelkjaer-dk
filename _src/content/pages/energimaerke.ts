// Indhold for siden "energimaerke". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <h2 id="hvad">Hvad er et energimærke?</h2>
  <p>Et energimærke er en vurdering af en bygnings energiforbrug. Det viser på en skala, hvor energieffektiv bygningen er, og det indeholder forslag til forbedringer, der kan sænke forbruget, med et overslag over, hvad de koster, og hvad de sparer. Energimærket er dermed både en varedeklaration ved salg og udlejning og et værktøj for ejeren, der vil forbedre bygningen.</p>
  <p>Energimærket bygger på en beregning af bygningens forventede forbrug ud fra dens konstruktioner, vinduer, installationer og varmeforsyning. Det er altså ikke det faktiske forbrug, som afhænger af beboernes vaner, men et standardiseret mål, der gør bygninger sammenlignelige.</p>

  <div class="callout"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-info"/></svg><div><strong>Hurtigt overblik</strong><p>Energimærket viser bygningens energistandard på en skala fra A til G og giver forslag til forbedringer. Det skal udarbejdes af en certificeret energikonsulent og gælder i 10 år.</p></div></div>

  <h2 id="skala">Energimærkeskalaen</h2>
  <p>I Danmark går skalaen fra A til G, hvor A er bedst. A-klassen er delt op efter, hvilket bygningsreglement bygningen svarer til.</p>
  <div class="scale" role="img" aria-label="Energimærkeskala fra A2020 til G">
    <div><b>A2020</b><i style="--w:38%;--c:#0E7A3E"></i><span>Nyeste og mest energieffektive</span></div>
    <div><b>A2015</b><i style="--w:44%;--c:#2E8B3E"></i><span>Svarer til nyere nybyggeri</span></div>
    <div><b>A2010</b><i style="--w:50%;--c:#55A13A"></i><span>Lavt energiforbrug</span></div>
    <div><b>B</b><i style="--w:58%;--c:#8DB534"></i><span>Godt</span></div>
    <div><b>C</b><i style="--w:66%;--c:#C9BF20"></i><span>Typisk for nyere huse</span></div>
    <div><b>D</b><i style="--w:74%;--c:#E8A317"></i><span>Middel</span></div>
    <div><b>E</b><i style="--w:82%;--c:#E07A1A"></i><span>Ældre bygning med enkelte forbedringer</span></div>
    <div><b>F</b><i style="--w:90%;--c:#D24F1D"></i><span>Højt forbrug</span></div>
    <div><b>G</b><i style="--w:98%;--c:#B5261E"></i><span>Meget højt forbrug</span></div>
  </div>
  <p class="note">Beskrivelserne er vejledende. Grænserne for hver klasse afhænger af bygningstype og areal.</p>

  <h2 id="hvornaar">Hvornår skal du have et energimærke?</h2>
  <ul class="ilist">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-key"/></svg></span><div><strong>Ved salg</strong><p>Der skal foreligge et gyldigt energimærke, når en bygning sælges. Det er normalt sælgers ansvar.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-door"/></svg></span><div><strong>Ved udlejning</strong><p>Når en bolig eller et erhvervslokale udlejes, skal lejer have adgang til energimærket.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-building"/></svg></span><div><strong>Offentlige bygninger</strong><p>Større bygninger, der bruges af offentlige myndigheder, skal have et energimærke, som skal være synligt for besøgende.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-flag"/></svg></span><div><strong>Nybyggeri</strong><p>Nye bygninger skal energimærkes, inden de tages i brug.</p></div></li>
  </ul>
  <p>Der findes undtagelser, fx for visse mindre bygninger, sommerhuse og fredede bygninger. Reglerne administreres af Energistyrelsen, hvor du også kan slå en bygnings energimærke op.</p>

  <h2 id="hvad-indeholder">Hvad står der i energimærket?</h2>
  <p>Ud over selve karakteren indeholder energimærket:</p>
  <ul>
    <li>Det beregnede energiforbrug og de forventede udgifter til opvarmning.</li>
    <li>En beskrivelse af bygningens klimaskærm, installationer og varmeforsyning.</li>
    <li>Konkrete forslag til forbedringer med investering, besparelse og tilbagebetalingstid.</li>
    <li>Den karakter, bygningen kan opnå, hvis forbedringerne gennemføres.</li>
  </ul>
  <p>Forslagene er ofte det mest værdifulde for ejeren. De giver et prioriteret overblik over, hvad der kan betale sig, og de kan bruges som grundlag for en vedligeholdelsesplan.</p>

  <aside class="case" aria-label="Eksempel"><p class="case-h">Et eksempel fra hverdagen</p><p>En sælger får et energimærke D og ser to forslag: efterisolering af loftet og en varmepumpe. Loftisoleringen koster lidt og tjener sig hjem på få år. Varmepumpen koster mere, men løfter karakteren mest. Forslagene er en gratis prioriteringsliste, som mange ejere aldrig læser.</p></aside>

  <!--@ad-->

  <h2 id="forbedringer">De mest almindelige forbedringer</h2>
  <div class="tbl">
    <table>
      <thead><tr><th scope="col">Forbedring</th><th scope="col">Typisk effekt</th></tr></thead>
      <tbody>
        <tr><td><strong>Efterisolering af loft</strong></td><td>Ofte en af de billigste og mest rentable forbedringer.</td></tr>
        <tr><td><strong>Hulmursisolering</strong></td><td>Hurtigt og forholdsvis billigt i huse med hulmur.</td></tr>
        <tr><td><strong>Nye vinduer eller energiruder</strong></td><td>Mindre varmetab og bedre komfort tæt på vinduerne.</td></tr>
        <tr><td><strong>Varmepumpe</strong></td><td>Stor besparelse ved udskiftning af olie- eller gasfyr.</td></tr>
        <tr><td><strong>Isolering af rør og indregulering</strong></td><td>Billige tiltag, der reducerer spild.</td></tr>
        <tr><td><strong>Solceller</strong></td><td>Dækker en del af elforbruget og kan forbedre karakteren.</td></tr>
      </tbody>
    </table>
  </div>

  <h2 id="betydning">Hvorfor energimærket betyder noget</h2>
  <p>Energimærket påvirker i stigende grad ejendommens værdi og finansiering. Købere kan se, hvad det koster at opvarme boligen, og mange banker tilbyder bedre vilkår til lån i energieffektive boliger. For erhvervsejendomme er energimærket et af kriterierne i <a href="/eu-taksonomi.html">EU-taksonomien</a>, hvor ældre bygninger med energimærke A eller blandt de 15 % mest energieffektive kan regnes som bæredygtige.</p>
  <p>EU's reviderede bygningsdirektiv betyder, at energimærkerne skal ensrettes på tværs af EU-landene i de kommende år, med en skala fra A til G, hvor A svarer til nulemissionsbygninger. Hvordan og hvornår det slår igennem i Danmark, afhænger af den danske implementering, så hold øje med Energistyrelsens vejledning.</p>

  <h2 id="lovforslag">Ændringer på vej</h2>
  <p>EU's reviderede bygningsdirektiv skal gennemføres i Danmark, og regeringen har varslet et lovforslag om energimærkning, minimumskrav og renoveringspas til fremsættelse i november 2026. Høringsudkastet fra december 2025 indeholdt blandt andet:</p>
  <ul>
    <li>Energimærket skal fremgå af al annoncering ved salg og udlejning, ikke kun den erhvervsmæssige.</li>
    <li>Krav om nyt energimærke efter større renovering, hvor mere end 25 % af klimaskærmen renoveres.</li>
    <li>Alle offentlige myndigheder skal energimærke deres bygninger, uanset størrelse.</li>
    <li>Minimumskrav til erhvervsbygningers energiforbrug på 190 kWh/m²/år inden 2030 og 168 kWh/m²/år inden 2033.</li>
    <li>Et frivilligt renoveringspas med en plan for, hvordan bygningen kan blive en nulemissionsbygning.</li>
  </ul>
  <p class="note">Indholdet stammer fra høringsudkastet og kan ændre sig, før loven vedtages. Følg udviklingen på <a href="/nyt-i-byggeriet.html">Nyt i byggeriet</a>.</p>

  <h2 id="faq">Ofte stillede spørgsmål</h2>
  <details><summary>Hvor længe gælder et energimærke?</summary><p>Et energimærke gælder i 10 år, medmindre bygningen ændres væsentligt.</p></details>
  <details><summary>Hvem må lave et energimærke?</summary><p>Kun en certificeret energikonsulent, der arbejder for en certificeret energimærkningsvirksomhed.</p></details>
  <details><summary>Hvad koster et energimærke?</summary><p>Prisen afhænger af bygningens størrelse og type. For et almindeligt parcelhus er det ofte et par tusinde kroner. Indhent gerne flere tilbud.</p></details>
  <details><summary>Kan jeg forbedre mit energimærke?</summary><p>Ja. Gennemfører du forbedringer, kan du få udarbejdet et nyt energimærke, der viser den nye karakter.</p></details>

  <h2 id="laes-ogsaa">Læs også</h2>
  <div class="related">
    <a href="/raadgivning/energi-og-indeklima/"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-house-bolt"/></svg></span><strong>Energi og indeklima</strong><span>Energiramme og indeklima</span></a>
    <a href="/eu-taksonomi.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-eu"/></svg></span><strong>EU-taksonomi</strong><span>Energimærke A eller top 15 %</span></a>
  </div>
`;
