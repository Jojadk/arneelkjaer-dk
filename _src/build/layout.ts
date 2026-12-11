/** Den fælles skabelon: én funktion bygger alle sider ud fra sidedata + indhold. */
import { createHash } from 'node:crypto';
import { CSP, SITE } from '../data/site';
import { renderNav } from './nav';
import type { Page } from './types';
import { feedback } from './components';
import { attr, dkDate, icon, url } from './util';

export interface RenderInput {
  page: Page;
  /** Sidens indhold (artiklens krop eller hele body for "raw"). */
  body: string;
  /** Færdig JSON-LD-blok eller tom streng. */
  jsonld: string;
  /** Inline CSS (kun "raw"-sider med egen styling). */
  style?: string;
}

const SPAN = '<span style="display:inline-flex;gap:6px;align-items:center">';

export function adBox(kind: 'top' | 'inline' | 'side'): string {
  const fmt = kind === 'top' ? 'horizontal' : 'auto';
  const cls = kind === 'side' ? 'ad ad-side' : 'ad';
  const style = kind === 'top' ? ' style="margin:0;min-height:100px"' : '';
  return `<div class="${cls}"${style}>
    <div class="ad-label">Annonce</div>
    <ins class="adsbygoogle" style="display:block" data-ad-client="${SITE.adsenseClient}"
         data-ad-slot="DIT-SLOT-ID" data-ad-format="${fmt}" data-full-width-responsive="true"></ins>
  </div>`;
}

export function metaLine(p: Page): string {
  const parts: string[] = [];
  if (p.modified) parts.push(`${SPAN}${icon('i-calendar', 'ico ico-sm')}Opdateret ${dkDate(p.modified)}</span>`);
  parts.push(`${SPAN}${icon('i-users', 'ico ico-sm')}Redaktør: <a href="${SITE.editor.href}">${SITE.editor.name}</a></span>`);
  if (p.readMins) parts.push(`${SPAN}${icon('i-clock', 'ico ico-sm')}Ca. ${p.readMins} minutters læsning</span>`);
  return `<p class="meta" style="display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center">${parts.join('')}</p>`;
}

const JS_CLASS = "document.documentElement.classList.add('js')";

/** Bygger CSP-strengen og tilføjer hash for de inline-scripts, siden bruger. */
export function cspFor(inlineScripts: string[]): string {
  const hashes = inlineScripts.map((s) => `'sha256-${createHash('sha256').update(s).digest('base64')}'`);
  return Object.entries(CSP)
    .map(([k, v]) => [k, ...(k === 'script-src' ? [v[0], ...hashes, ...v.slice(1)] : v)].join(' '))
    .join('; ');
}

function head(p: Page, jsonld: string, style?: string): string {
  const canonical = url(p.path);
  const css = ['fonts', ...(p.css ?? ['article', 'ui'])].map((c) => `<link rel="stylesheet" href="/assets/${c}.css">`).join('\n');
  const lines = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<meta http-equiv="Content-Security-Policy" content="${cspFor([JS_CLASS])}">`,
    `<meta name="referrer" content="${SITE.referrer}">`,
    `<script>${JS_CLASS}</script>`,
    `<title>${attr(p.title)}</title>`,
  ];
  if (p.description) lines.push(`<meta name="description" content="${attr(p.description)}">`);
  if (p.noindex) lines.push('<meta name="robots" content="noindex">');
  else {
    lines.push(`<link rel="canonical" href="${canonical}">`);
    lines.push(`<meta property="og:type" content="${p.ogType ?? 'article'}">`);
    lines.push(`<meta property="og:title" content="${attr(p.h1 ?? p.title)}">`);
    if (p.description) lines.push(`<meta property="og:description" content="${attr(p.description)}">`);
    lines.push(`<meta property="og:url" content="${canonical}">`);
    lines.push(`<meta property="og:locale" content="${SITE.locale}">`);
  }
  lines.push('', '<script src="/assets/analytics.js"></script>');
  if (p.adsense !== false) {
    lines.push('<!-- Annoncer -->',
      `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseClient}"\n     crossorigin="anonymous"></script>`);
  }
  lines.push('', '<link rel="preload" href="/assets/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>');
  if (style) lines.push(`<style>\n${style}</style>`);
  lines.push(css);
  if (jsonld) lines.push('', jsonld);
  return lines.join('\n');
}

function hero(p: Page): string {
  const crumbs = (p.crumbs ?? []).map(([l, h]) => (h ? `<a href="${h}">${l}</a>` : l)).join(' › ');
  const legacy = p.legacyNote
    ? `\n    <p class="legacy">${icon('i-info', 'ico ico-sm')}<span>Rådgiverguiden er en uafhængig informationsside og har ingen tilknytning til Arne Elkjær A/S, som tidligere brugte dette domæne.</span></p>`
    : '';
  return `<header class="hero">
  <div class="wrap">
    <p class="crumbs">${crumbs}</p>
    <div class="kicker">${p.kicker ?? ''}</div>
    <h1>${p.h1 ?? p.title}</h1>
    <p class="lead">${p.lead ?? ''}</p>
    ${metaLine(p)}${legacy}
  </div>
</header>`;
}

/** Indholdsfortegnelse ud fra <h2 id="…"> uden class; "Læs også" udelades. */
export function toc(body: string): { id: string; title: string }[] {
  return [...body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)]
    .map((m) => ({ id: m[1], title: m[2] }))
    .filter((h) => h.id !== 'laes-ogsaa');
}

function aside(body: string): string {
  const items = toc(body);
  const panel = items.length
    ? `
    <div class="panel">
      <h3 style="font-size:15px;margin:0 0 4px">I artiklen</h3>
      <ul class="toc">
${items.map((h) => `        <li><a href="#${h.id}">${h.title}</a></li>`).join('\n')}
      </ul>
    </div>`
    : '';
  return `<aside>
  ${adBox('side')}
  <div class="sticky">${panel}
  </div>
</aside>`;
}

function footer(): string {
  const links = SITE.footerLinks.map((l) => `<a href="${l.href}">${l.label}</a>`).join(' · ');
  return `<footer>
  <div class="wrap">
    <p><strong>Om siden:</strong> arneelkjaer.dk er en uafhængig informationsside om byggerådgivning. Siden har ingen tilknytning til Arne Elkjær A/S og udfører, sælger eller formidler ikke rådgivningsydelser. Indholdet er generel vejledning og ikke professionel rådgivning.</p>
    <p><strong>Annoncer og cookies:</strong> Siden finansieres af annoncer, som kan bruge cookies. Læs mere i vores <a href="/privatlivspolitik.html">privatlivspolitik</a> og om <a href="https://policies.google.com/technologies/ads?hl=da" rel="noopener">Googles brug af annoncecookies</a>.</p>
    <p><strong>Om indholdet:</strong> Indholdet er generel vejledning, redigeret af <a href="${SITE.editor.href}">${SITE.editor.name}</a>, og er korrekturlæst og kvalitetssikret mod kilderne med hjælp fra AI-værktøjer. Tjek altid gældende regler hos myndighederne eller en rådgiver.</p>
    <p>Kontakt: <a class="js-mail" data-show href="#">[aktivér JavaScript for at se e-mail]</a> · ${links}</p>
  </div>
</footer>`;
}

function scripts(p: Page): string {
  const s = ['<script src="/assets/site.js"></script>'];
  if (p.pageScript) s.push(`<script src="/assets/pages/${p.pageScript}.js"></script>`);
  for (const x of p.scripts ?? []) s.push(`<script src="/assets/${x}.js" defer></script>`);
  return s.join('\n');
}

export function render({ page: p, body, jsonld, style }: RenderInput): string {
  if (p.layout === 'redirect') {
    return `<!doctype html>
<html lang="da"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'">
<title>${attr(p.title)}</title>
<link rel="canonical" href="${SITE.origin}${p.redirectTo}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${p.redirectTo}">
</head><body><p>Siden er flyttet til <a href="${p.redirectTo}">${p.redirectTo}</a>.</p></body></html>
`;
  }
  const current = '/' + p.path;
  let main: string;
  if (p.layout === 'article') {
    main = `${hero(p)}

<div class="wrap" style="padding-top:24px">
  ${adBox('top')}
</div>

<div class="wrap layout">
<article id="indhold" tabindex="-1">
${body}
${p.feedback !== false ? feedback(p) : ''}
</article>

${aside(body)}
</div>`;
  } else {
    main = body.trimEnd();
  }
  return `<!doctype html>
<html lang="da">
<head>
${head(p, jsonld, style)}
</head>
<body>
<a class="skip" href="#indhold">Spring til indhold</a>

${p.nav !== false ? renderNav(current) + '\n\n' : ''}${main}

${p.footer !== false ? footer() + '\n\n' : ''}${scripts(p)}
</body>
</html>
`;
}
