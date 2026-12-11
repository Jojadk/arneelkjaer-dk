// Indhold for siden "ordbog". Pladsholdere som <!--@ad--> udfyldes af build/components.ts.
import { html } from '../../build/html';

export default html`  <div class="gl-search">
    <label for="glq">Søg i ordbogen</label>
    <div class="gl-field">
      <svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-search"/></svg>
      <input id="glq" type="search" placeholder="Fx BBR, U-værdi eller tilsyn" autocomplete="off">
    </div>
    <p class="gl-count" id="glcount" aria-live="polite"></p>
  </div>
  <nav class="gl-letters" aria-label="Bogstaver" id="glletters"></nav>

  <dl class="gl" id="gl">
<!--@glossary-->
  </dl>
  <p class="gl-empty" id="glempty" hidden>Ingen ord matcher din søgning.</p>

`;
