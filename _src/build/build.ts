/**
 * Bygger hele Rådgiverguiden: alle sider gennem samme skabelon, JSON-API, sitemap.xml,
 * llms.txt og klientscripts. Output skrives til repoets rod (GitHub Pages læser derfra).
 *
 *   npm run build            # bygger til ..
 *   OUT=dist npm run build   # bygger til en anden mappe
 */
import { build as esbuild } from 'esbuild';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GLOSSARY } from '../data/glossary';
import { NEWS, STATUS_DATE, WATCH } from '../data/news';
import { PAGES } from '../data/pages';
import { QA } from '../data/qa';
import { SITE } from '../data/site';
import { billKey, expand, type Ctx } from './components';
import { render } from './layout';
import { article, breadcrumb, faqFrom, faqPage, ldScript } from './schema';
import type { BillStatus, Page } from './types';
import { plain, url } from './util';

const SRC = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(SRC, process.env.OUT ?? '..');

function write(rel: string, content: string) {
  const f = join(OUT, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, content);
}

function outFile(p: Page): string {
  if (p.path === '') return 'index.html';
  return p.path.endsWith('/') ? p.path + 'index.html' : p.path;
}

function loadBills(): Record<string, BillStatus> {
  const f = join(SRC, 'data/ft-status.json');
  if (!existsSync(f)) return {};
  const list = JSON.parse(readFileSync(f, 'utf8')) as BillStatus[];
  return Object.fromEntries(list.map((b) => [billKey(b), b]));
}

function jsonld(p: Page, body: string): string {
  switch (p.schema) {
    case 'article':
      return ldScript([article(p), breadcrumb(p), faqPage(faqFrom(body))]);
    case 'website':
      return ldScript([{ '@type': 'WebSite', name: SITE.name, url: SITE.origin + '/', inLanguage: 'da-DK' }, faqPage(faqFrom(body))]);
    case 'glossary':
      return ldScript([
        {
          '@type': 'DefinedTermSet',
          name: p.title,
          inLanguage: 'da-DK',
          url: url(p.path),
          hasDefinedTerm: GLOSSARY.map((g) => ({
            '@type': 'DefinedTerm',
            name: g.term,
            description: plain(g.def.replace(/\s*<a [^>]*>Læs mere<\/a>/, '')),
            url: `${url(p.path)}#${g.id}`,
          })),
        },
        breadcrumb(p),
      ]);
    default:
      return '';
  }
}

async function main() {
  const ctx: Ctx = { pages: PAGES, bills: loadBills() };
  // Dato for seneste indholdsændring (ikke byggedato), så uændret indhold giver identisk output.
  const BUILT = [STATUS_DATE, ...PAGES.map((p) => p.modified ?? ''), ...Object.values(ctx.bills).map((b) => b.updated ?? '')].sort().pop()!;
  const seen = new Set<string>();

  // 1. Sider
  for (const p of PAGES) {
    if (seen.has(p.key)) throw new Error('Dobbelt nøgle: ' + p.key);
    seen.add(p.key);
    let body = '';
    if (p.layout !== 'redirect') {
      body = expand(readFileSync(join(SRC, 'content/pages', p.key + '.html'), 'utf8').replace(/\n$/, ''), ctx);
    }
    const style = p.inlineStyle ? readFileSync(join(SRC, 'styles', p.inlineStyle + '.css'), 'utf8') : undefined;
    write(outFile(p), render({ page: p, body, jsonld: jsonld(p, body), style }));
  }

  // 2. Statiske filer (CSS, ikoner, CNAME, ads.txt, robots.txt)
  cpSync(join(SRC, 'static'), OUT, { recursive: true, filter: (s) => !s.endsWith('llms.txt') });
  write('llms.txt', readFileSync(join(SRC, 'static/llms.txt'), 'utf8').replaceAll('{{NEWS_DATE}}', dkLong(STATUS_DATE)));

  // 3. Klientscripts: TypeScript → /assets/*.js
  const pagesDir = join(SRC, 'client/pages');
  await esbuild({
    entryPoints: [
      ...['site', 'analytics', 'byggetjek'].map((n) => ({ in: join(SRC, 'client', n + '.ts'), out: n })),
      ...readdirSync(pagesDir).filter((f) => f.endsWith('.ts')).map((f) => ({ in: join(pagesDir, f), out: 'pages/' + f.replace(/\.ts$/, '') })),
    ],
    outdir: join(OUT, 'assets'),
    bundle: true,
    format: 'iife',
    target: 'es2018',
    minify: true,
    legalComments: 'none',
    logLevel: 'warning',
  });

  // 4. sitemap.xml
  const indexable = PAGES.filter((p) => p.layout !== 'redirect' && !p.noindex);
  const sortKey = (p: Page) => outFile(p);
  const sm = indexable
    .slice()
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)))
    .map((p) => `  <url><loc>${url(p.path)}</loc>${p.modified ? `<lastmod>${p.modified}</lastmod>` : ''}${p.priority != null ? `<priority>${p.priority.toFixed(1)}</priority>` : ''}</url>`);
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm.join('\n')}\n</urlset>\n`);

  // 5. JSON-API (statiske endpoints, genereret fra de samme data)
  const meta = { kilde: SITE.origin, genereret: BUILT, licens: 'Fri brug med kildeangivelse (Rådgiverguiden, arneelkjaer.dk)' };
  const api = (name: string, data: object) => write(`api/${name}.json`, JSON.stringify({ ...meta, ...data }, null, 1) + '\n');
  api('nyheder', {
    status_pr: STATUS_DATE,
    fokus: WATCH.map((w) => ({ titel: w.title, tekst: plain(w.text), lovforslag: w.bill ?? null, status: w.bill ? ctx.bills[billKey(w.bill)] ?? null : null })),
    nyheder: NEWS.map((n) => ({
      id: n.id, dato: n.date, titel: n.title, tekst: plain(n.body), url: `${SITE.origin}/nyt-i-byggeriet.html#${n.id}`,
      lovforslag: n.bill ?? null, guider: (n.guides ?? []).map((g) => SITE.origin + g.href), kilder: n.sources,
    })),
  });
  api('ordbog', { antal: GLOSSARY.length, ord: GLOSSARY.map((g) => ({ id: g.id, ord: g.term, forklaring: plain(g.def.replace(/\s*<a [^>]*>Læs mere<\/a>/, '')), url: `${SITE.origin}/ordbog.html#${g.id}` })) });
  api('hurtige-svar', { grupper: QA.map((g) => ({ id: g.id, titel: g.title, svar: g.items.map((i) => ({ id: i.id, spoergsmaal: i.q, svar: plain(i.a), url: `${SITE.origin}/hurtige-svar.html#${i.id}`, guide: i.more ? SITE.origin + i.more.href : null })) })) });
  api('sider', { sider: indexable.map((p) => ({ url: url(p.path), titel: p.h1 ?? p.title, beskrivelse: p.description ?? null, opdateret: p.modified ?? null })) });
  api('lovforslag', { lovforslag: Object.values(ctx.bills) });
  api('index', {
    endpoints: ['nyheder', 'ordbog', 'hurtige-svar', 'sider', 'lovforslag'].map((n) => `${SITE.origin}/api/${n}.json`),
    beskrivelse: 'Åbne JSON-data fra Rådgiverguiden. Opdateres, hver gang sitet bygges.',
  });

  console.log(`Bygget ${PAGES.length} sider, 6 API-filer og sitemap.xml til ${OUT}`);
}

function dkLong(iso: string) {
  const [y, m, d] = iso.split('-');
  const M = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];
  return `${Number(d)}. ${M[Number(m) - 1]} ${y}`;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
