/** Byggeklodser, der genererer HTML ud fra data. Bruges via pladsholdere i indholdet: <!--@navn--> */
import { GLOSSARY } from '../data/glossary';
import { NAV_GROUPS, SITEMAP_EXTRA } from '../data/nav';
import { NEWS, STATUS_DATE, WATCH } from '../data/news';
import { QA } from '../data/qa';
import { adBox } from './layout';
import type { BillStatus, NewsItem, Page } from './types';
import { badge, dkDate, dkDateShort, esc } from './util';

export interface Ctx {
  pages: Page[];
  bills: Record<string, BillStatus>;
}

export const billKey = (b: { nr: string; samling: string }) => `${b.samling}:${b.nr.replace(/\s+/g, '').toUpperCase()}`;

function billBadge(ctx: Ctx, b?: { nr: string; samling: string }): string {
  if (!b) return '';
  const s = ctx.bills[billKey(b)];
  if (!s?.status) return '';
  const when = s.updated ? ` (${dkDate(s.updated)})` : '';
  const link = s.url ? ` <a href="${esc(s.url)}" rel="noopener">Se sagen på ft.dk</a>` : '';
  return `<p class="news-status"><strong>${esc(b.nr)} i Folketinget:</strong> ${esc(s.status)}${when}.${link}</p>`;
}

export function watch(ctx: Ctx): string {
  const items = WATCH.map(
    (w) => `    <li>${badge(w.icon)}<div><strong>${esc(w.title)}</strong><p>${w.text}</p>${billBadge(ctx, w.bill)}</div></li>`,
  ).join('\n');
  return `  <p class="meta">Status pr. ${dkDate(STATUS_DATE)}.</p>\n  <ul class="ilist">\n${items}\n  </ul>`;
}

function newsItem(ctx: Ctx, n: NewsItem): string {
  const body = n.body.split('\n').map((l) => (l ? '      ' + l : l)).join('\n');
  const guides = n.guides?.length
    ? `\n      <p class="news-links">${n.guides.length > 1 ? 'Berørte guider' : 'Berørt guide'}: ${n.guides.map((g) => `<a href="${g.href}">${esc(g.label)}</a>`).join(' · ')}</p>`
    : '';
  const src = `\n      <p class="news-src">${n.sources.length > 1 ? 'Kilder' : 'Kilde'}: ${n.sources.map((s) => `<a href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a>`).join(' · ')}</p>`;
  const status = billBadge(ctx, n.bill);
  return `    <li id="${n.id}">
      <time datetime="${n.date}">${dkDate(n.date)}</time>
      <h3>${esc(n.title)}</h3>
${body}${status ? '\n      ' + status : ''}${guides}${src}
    </li>`;
}

export function news(ctx: Ctx): string {
  return `  <ol class="news">\n${NEWS.map((n) => newsItem(ctx, n)).join('\n')}\n  </ol>`;
}

/** Forsidens boks: de nyheder, der har en kort titel ("short"), maks. 3. */
export function newsLatest(): string {
  const items = NEWS.filter((n) => n.short).slice(0, 3);
  return `    <ul>\n${items.map((n) => `      <li><time datetime="${n.date}">${dkDateShort(n.date)}</time><a href="/nyt-i-byggeriet.html#${n.id}">${esc(n.short!)}</a></li>`).join('\n')}\n    </ul>`;
}

export function glossary(): string {
  return GLOSSARY.map(
    (g) => `    <div class="gl-item" id="${g.id}"><dt>${badge(g.icon)}<span class="t">${esc(g.term)}</span></dt><dd>${g.def}</dd></div>`,
  ).join('\n');
}

export function qa(): string {
  return QA.map((g) => {
    const items = g.items.map((i) => {
      const a = i.a.split('\n').map((l) => '    ' + l).join('\n');
      const more = i.more ? `\n    <p class="qa-more"><a href="${i.more.href}">${i.more.label}</a></p>` : '';
      return `  <section class="qa" id="${i.id}">\n    <h3 class="qa-q">${esc(i.q)}</h3>\n${a}${more}\n  </section>`;
    });
    return `  <h2 id="${g.id}">${esc(g.title)}</h2>\n${items.join('\n')}`;
  }).join('\n');
}

export function slug(s: string): string {
  return s.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function sitemapPage(ctx: Ctx): string {
  const byHref = new Map(ctx.pages.map((p) => ['/' + p.path, p]));
  const groups = [...NAV_GROUPS, ...SITEMAP_EXTRA];
  return groups.map((g) => {
    const lis = g.items.map((i) => {
      const d = byHref.get(i.href)?.description ?? '';
      return `    <li><a href="${i.href}">${badge(i.icon)}<span><strong>${esc(i.label)}</strong><small>${esc(d)}</small></span></a></li>`;
    });
    return `  <h2 id="${slug(g.title)}">${esc(g.title)}</h2>\n  <ul class="smap">\n${lis.join('\n')}\n  </ul>`;
  }).join('\n\n');
}

/** Udfylder pladsholdere i en sides indhold. */
export function expand(body: string, ctx: Ctx): string {
  const map: Record<string, () => string> = {
    ad: () => adBox('inline'),
    watch: () => watch(ctx),
    news: () => news(ctx),
    'news-latest': () => newsLatest(),
    glossary: () => glossary(),
    qa: () => qa(),
    sitemap: () => sitemapPage(ctx),
  };
  return body.replace(/^([ \t]*)<!--@([a-z-]+)-->/gm, (m, _indent: string, name: string) => {
    const fn = map[name];
    if (!fn) throw new Error(`Ukendt pladsholder: ${m}`);
    return _indent + fn();
  });
}
