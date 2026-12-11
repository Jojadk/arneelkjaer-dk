import { isProbe } from './probe';
/*
  Trafikmåling med Google Analytics 4
  -----------------------------------
  Måle-ID'et står herunder. Alle sider måles automatisk: besøg, sider og hvor
  trafikken kommer fra (søgning, sociale medier, links, direkte osv.).

  Samtykke: måling og annoncecookies er som standard slået FRA, indtil den
  besøgende giver samtykke via Googles samtykkebesked (slås til i AdSense under
  "Privatliv og beskeder"). Uden samtykke sendes kun anonyme, cookiefri signaler.
*/
const GA_MEASUREMENT_ID = 'G-T2BTK8DHCR';

window.dataLayer = window.dataLayer || [];
// Google kræver, at selve arguments-objektet lægges i dataLayer.
window.gtag = function gtag() {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
};
const gtag = window.gtag;

gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500,
});

// Scannere, der leder efter sårbare filer, måles ikke (holder statistikken ren).
if (!isProbe() && /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID)) {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);

  // Mål klik på udgående links og e-mail
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('mailto:')) {
      gtag('event', 'kontakt_klik', { link_text: (a.textContent || '').trim().slice(0, 60) });
    } else if (a.hostname && a.hostname !== location.hostname) {
      gtag('event', 'udgaaende_link', { link_url: a.href });
    }
  });
}
