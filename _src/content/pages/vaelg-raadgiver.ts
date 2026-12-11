// Indhold for siden "vaelg-raadgiver". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <div class="tool" id="tool">
    <section class="tool-step" aria-labelledby="t1">
      <h2 id="t1" class="th"><span class="tool-n">1</span>Hvad skal du i gang med?</h2>
      <p class="sub">Vælg et eller flere projekter.</p>
      <div class="tool-opts" id="projects" role="group" aria-label="Projekter"></div>
    </section>
    <section class="tool-step" aria-labelledby="t2">
      <h2 id="t2" class="th"><span class="tool-n">2</span>Hvem er bygherre?</h2>
      <div class="tool-opts" id="owners" role="radiogroup" aria-label="Bygherre"></div>
    </section>
    <section class="tool-step tool-result" aria-labelledby="t3" aria-live="polite">
      <h2 id="t3" class="th"><span class="tool-n">3</span>Dit resultat</h2>
      <div id="result"><p class="empty">Vælg mindst ét projekt for at se, hvilke rådgivere og krav der typisk er relevante.</p></div>
    </section>
  </div>
  <p class="note">Værktøjet giver en tommelfingerregel ud fra typiske projekter, ikke en afgørelse. Spørg altid kommunen om dit konkrete projekt kræver byggetilladelse, og få en rådgiver til at vurdere de tekniske forhold.</p>

  <!--@ad-->

  <h2 id="saadan">Sådan bruger du resultatet</h2>
  <p>Resultatet viser de rådgivertyper, der oftest er brug for ved den slags projekter, de krav, du bør undersøge, og de første skridt. Brug det som udgangspunkt, når du beskriver opgaven og indhenter tilbud. Har du flere projekter på én gang, fx en tilbygning og en energirenovering, er det en fordel at samle rådgivningen, så løsningerne hænger sammen.</p>

  <h2 id="faq">Ofte stillede spørgsmål</h2>
  <details><summary>Hvilken rådgiver skal jeg bruge til at fjerne en bærende væg?</summary><p>En rådgivende ingeniør med erfaring i konstruktioner. Ingeniøren beregner den nye bjælke og understøtningerne og laver den dokumentation, som kommunen ofte kræver.</p></details>
  <details><summary>Skal jeg bruge en arkitekt eller en ingeniør?</summary><p>Arkitekten former byggeriet og planløsningen, ingeniøren sørger for, at det kan bære og fungere teknisk. Til tilbygninger og nye huse har du typisk brug for begge, eventuelt samlet hos én totalrådgiver.</p></details>
  <details><summary>Hvornår har jeg brug for en bygherrerådgiver?</summary><p>Især ved større projekter, ved totalentreprise og når du ikke selv har byggefaglig erfaring. Bygherrerådgiveren varetager dine interesser uden selv at projektere.</p></details>
  <details><summary>Er værktøjets resultat bindende?</summary><p>Nej. Det er en vejledende tommelfingerregel. Kommunen afgør, hvad der kræver byggetilladelse, og en rådgiver skal vurdere de konkrete tekniske forhold.</p></details>


  <h2 id="laes-ogsaa">Læs også</h2>
  <div class="related">
    <a href="/hvad-koster-raadgivning.html"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-coins"/></svg></span><strong>Hvad koster rådgivning?</strong><span>Priser og honorarformer</span></a>
    <a href="/raadgivning/"><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-users"/></svg></span><strong>Rådgivning</strong><span>Alle fagområder</span></a>
  </div>
`;
