/** Faste oplysninger for hele sitet. */
export const SITE = {
  name: 'Rådgiverguiden',
  origin: 'https://arneelkjaer.dk',
  lang: 'da',
  locale: 'da_DK',
  adsenseClient: 'ca-pub-2586811473480237',
  editor: { name: 'Jonas Nørgaard', url: 'https://arneelkjaer.dk/om-os/#redaktion', href: '/om-os/#redaktion' },
  fonts: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Serif:wght@600&display=swap',
  footerLinks: [
    { href: '/sitemap.html', label: 'Sitemap' },
    { href: '/hurtige-svar.html', label: 'Hurtige svar' },
    { href: '/nyt-i-byggeriet.html', label: 'Nyt i byggeriet' },
    { href: '/om-os/', label: 'Om siden' },
    { href: '/privatlivspolitik.html', label: 'Privatlivspolitik' },
  ],
} as const;

export const MONTHS = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];
