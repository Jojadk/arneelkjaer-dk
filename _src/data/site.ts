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
  /** GitHub-repo, der bruges til læserforslag og rettelser. */
  repo: 'Jojadk/arneelkjaer-dk',
  /** Referrer-politik: sender kun domænet videre til andre sites. */
  referrer: 'strict-origin-when-cross-origin',
} as const;

/** Links til GitHub-formularerne. `side` forudfyldes med sidens adresse. */
export function issueUrl(template: 'forslag' | 'rettelse', side?: string): string {
  const q = new URLSearchParams({ template: template + '.yml' });
  if (side) q.set('side', side);
  return `https://github.com/${SITE.repo}/issues/new?${q.toString()}`;
}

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
const GOOGLE_ANALYTICS = ['https://www.googletagmanager.com', 'https://*.google-analytics.com', 'https://*.analytics.google.com'];

export const CSP: Record<string, string[]> = {
  'default-src': ["'self'"],
  'script-src': ["'self'", ...GOOGLE_ADS, ...GOOGLE_ANALYTICS],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:', 'https:'],
  'font-src': ["'self'"],
  'connect-src': ["'self'", 'https://api.github.com', ...GOOGLE_ADS, ...GOOGLE_ANALYTICS],
  'frame-src': [...GOOGLE_ADS],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'upgrade-insecure-requests': [],
};

export const MONTHS = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];
