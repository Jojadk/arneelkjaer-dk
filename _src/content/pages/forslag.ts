// Indhold for siden "forslag". Listen udfyldes af build/components.ts ud fra GitHub (label "vist")
// og opdateres live i browseren af client/pages/forslag.ts.
import { html } from '../../build/html';

export default html`  <h2 id="forslag">Forslag og stemmer</h2>
  <p>Listen viser de forslag, redaktionen har godkendt. Stem ved at give forslaget en 👍 på GitHub. Antallet af stemmer opdateres her på siden, så snart du åbner den.</p>
<!--@forslag-knapper-->
<!--@forslag-->

<!--@ad-->

  <h2 id="saadan">Sådan fungerer det</h2>
  <ol class="steps2">
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-bulb"/></svg></span><div><strong>Du foreslår</strong><p>Udfyld en kort formular på GitHub. Fra en artikel udfyldes sidens adresse automatisk.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-clip-check"/></svg></span><div><strong>Redaktionen gennemgår</strong><p>Relevante forslag godkendes og vises her. Spam og personlige oplysninger vises aldrig.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-users"/></svg></span><div><strong>Læserne stemmer</strong><p>Giv forslaget en 👍 på GitHub. De mest efterspurgte emner skrives først.</p></div></li>
    <li><span class="ico-badge"><svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-medal"/></svg></span><div><strong>Status opdateres</strong><p>Når et forslag er lavet, skifter det til "Lavet". Siden bygges automatisk, når redaktionen ændrer status.</p></div></li>
  </ol>

  <h2 id="hvorfor-github">Hvorfor GitHub?</h2>
  <p>Rådgiverguiden ligger åbent på GitHub. Det betyder, at alle kan se, hvad der bliver foreslået og rettet, og hvornår. Forslag og rettelser er offentlige og kræver en gratis GitHub-konto. Skriv derfor ikke personoplysninger eller fortrolige oplysninger. Har du et spørgsmål, der ikke hører hjemme i et offentligt forslag, så brug <a href="/kontakt-os/">kontaktsiden</a>.</p>
  <p>Data bag listen kan også hentes som JSON på <a href="/api/forslag.json">/api/forslag.json</a>.</p>
`;
