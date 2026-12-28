/** Faste oplysninger for hele sitet. */
export const SITE = {
  name: 'Rådgiverguiden',
  origin: 'https://arneelkjaer.dk',
  lang: 'da',
  locale: 'da_DK',
  adsenseClient: 'ca-pub-2586811473480237',
  editor: { name: 'Jonas Nørgaard', url: 'https://arneelkjaer.dk/om-os/#redaktion', href: '/om-os/#redaktion' },
  footerLinks: [
    { href: '/sitemap.html', label: 'Sitemap' },
    { href: '/hurtige-svar.html', label: 'Hurtige svar' },
    { href: '/nyt-i-byggeriet.html', label: 'Nyt i byggeriet' },
    { href: '/forslag.html', label: 'Læserforslag' },
    { href: '/om-os/', label: 'Om siden' },
    { href: '/privatlivspolitik.html', label: 'Privatlivspolitik' },
  ],
  /**
   * Kontaktformularens server (Cloudflare Worker, se worker/), fx
   * 'https://raadgiverguiden-kontakt.DIT-NAVN.workers.dev'. Tom = formularen viser, at den ikke er sat op endnu.
   */
  contactApi: '',
  /** Offentlig site key fra Cloudflare Turnstile. Tom = formularen viser, at den ikke er sat op endnu. */
  turnstileSiteKey: '',
  /** Emner i formularen. Skal svare til SUBJECTS i worker/src/handler.ts. */
  contactSubjects: ['Spørgsmål til indholdet', 'Rettelse', 'Forslag til nyt emne', 'Annoncering', 'Andet'],
  /** Referrer-politik: sender kun domænet videre til andre sites. */
  referrer: 'strict-origin-when-cross-origin',
} as const;

/**
 * Content Security Policy (sættes som <meta> på alle sider, da GitHub Pages ikke tillader egne headers).
 * Kun egne scripts og Googles annonce- og statistiktjenester må køre. Inline-scripts tillades kun via hash,
 * som buildet beregner. Viser AdSense fejl i konsollen ("Refused to load"), tilføjes domænet her.
 */
const GOOGLE_ADS = [
  'https://pagead2.googlesyndication.com', 'https://*.googlesyndication.com', 'https://*.doubleclick.net',
  'https://*.googleadservices.com', 'https://*.adtrafficquality.google', 'https://fundingchoicesmessages.google.com',
  'https://*.google.com', 'https://*.google.dk', 'https://*.gstatic.com',
];
const CONTACT_ORIGIN = SITE.contactApi ? [new URL(SITE.contactApi).origin] : [];
const GOOGLE_ANALYTICS = ['https://www.googletagmanager.com', 'https://*.google-analytics.com', 'https://*.analytics.google.com'];

export const CSP: Record<string, string[]> = {
  'default-src': ["'self'"],
  'script-src': ["'self'", 'https://challenges.cloudflare.com', ...GOOGLE_ADS, ...GOOGLE_ANALYTICS],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:', 'https:'],
  'font-src': ["'self'"],
  'connect-src': ["'self'", ...CONTACT_ORIGIN, ...GOOGLE_ADS, ...GOOGLE_ANALYTICS],
  'frame-src': ['https://challenges.cloudflare.com', ...GOOGLE_ADS],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'upgrade-insecure-requests': [],
};

export const MONTHS = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];
