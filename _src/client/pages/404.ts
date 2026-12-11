/* 404: almindelige fejladresser får hjælp videre; scannere efter sårbare filer får en tom afvisning. */
import { isProbe } from '../probe';

if (isProbe()) {
  document.title = 'Ingen adgang';
  // Fjern menu, links og sidefod, så der intet er at følge eller høste.
  document.querySelectorAll('header, footer, nav, .skip, .box, .lks, h2, .btn').forEach((el) => el.remove());
  const main = document.querySelector('main');
  if (main) {
    main.innerHTML = '<div class="code">Fejl 404</div><h1>Ingen adgang</h1><p class="lead">Adressen findes ikke, og der er ingen filer at hente her.</p>';
  }
  const meta = document.createElement('meta');
  meta.name = 'robots';
  meta.content = 'noindex, nofollow, noarchive';
  document.head.appendChild(meta);
}
