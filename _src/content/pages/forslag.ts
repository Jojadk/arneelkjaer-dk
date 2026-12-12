// Indhold for siden "forslag". Listen udfyldes af build/components.ts ud fra GitHub (label "vist")
// og opdateres live i browseren af client/pages/forslag.ts.
import { html } from '../../build/html';

export default html`  <h2 id="forslag">Forslag og stemmer</h2>
  <p>Listen viser de forslag og rettelser, redaktionen har modtaget og godkendt. Forslag vises uden navn.</p>
<!--@forslag-knapper-->
<!--@forslag-->

<!--@ad-->

  <h2 id="saadan">Sådan fungerer det</h2>
  <ol class="steps2">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-bulb"/></svg></span><div><strong>Du foreslår</strong><p>Skriv til redaktionen. Fra en artikel udfyldes sidens adresse automatisk i mailen.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-clip-check"/></svg></span><div><strong>Redaktionen gennemgår</strong><p>Relevante forslag godkendes og vises her. Spam og personlige oplysninger vises aldrig.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-users"/></svg></span><div><strong>Vi prioriterer</strong><p>Emner, som flere efterspørger, og fejl i eksisterende guider kommer først.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-medal"/></svg></span><div><strong>Status opdateres</strong><p>Når et forslag er lavet, skifter det til "Lavet" på listen.</p></div></li>
  </ol>

  <h2 id="privatliv">Dit forslag og dit privatliv</h2>
  <p>Forslag vises uden navn og e-mailadresse, og vi viser kun en kort titel, ikke selve beskeden. Skriv derfor gerne frit, men undlad fortrolige oplysninger om andre. Listen kan også hentes som data på <a href="/api/forslag.json">/api/forslag.json</a>.</p>
`;
