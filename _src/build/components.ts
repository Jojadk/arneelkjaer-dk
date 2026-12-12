/** Byggeklodser, der genererer HTML ud fra data. Bruges via pladsholdere i indholdet: <!--@navn--> */
import { GLOSSARY } from '../data/glossary';
import { NAV_GROUPS, SITEMAP_EXTRA } from '../data/nav';
import { NEWS, STATUS_DATE, WATCH } from '../data/news';
import { QA } from '../data/qa';
import { adBox } from './layout';
import { SITE } from '../data/site';
import type { BillStatus, NewsItem, Page, Suggestion } from './types';
import { badge, dkDate, dkDateShort, esc } from './util';

export interface Ctx {
  pages: Page[];
  bills: Record<string, BillStatus>;
  suggestions: Suggestion[];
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

/** Ét læserforslag som listepunkt (kun titel, type, status og dato). */
export function suggestionItem(x: Suggestion): string {
  const type = x.type === 'rettelse' ? 'Rettelse' : 'Emne';
  const status = x.status === 'lavet' ? '<span class="sg-st lavet">Lavet</span>' : '<span class="sg-st aaben">Under overvejelse</span>';
  const side = x.side ? ` · <a href="${esc(x.side)}">Gå til siden</a>` : '';
  return `    <li class="sg" data-status="${x.status}" data-type="${x.type}">
      <span class="sg-ico">${badge(x.type === 'rettelse' ? 'i-clip-check' : 'i-bulb')}</span>
      <div><strong>${esc(x.title)}</strong><p>${type} · ${status} · Modtaget ${dkDate(x.created)}${side}</p></div>
    </li>`;
}

export function suggestions(ctx: Ctx): string {
  const items = ctx.suggestions.map(suggestionItem).join('\n');
  return `  <div class="sg-tools" hidden>
    <div class="sg-filter" role="group" aria-label="Vis">
      <button type="button" data-f="alle" aria-pressed="true">Alle</button><button type="button" data-f="aaben" aria-pressed="false">Under overvejelse</button><button type="button" data-f="lavet" aria-pressed="false">Lavet</button>
    </div>
  </div>
  <ol class="sg-list">
${items}
  </ol>
  <p class="sg-empty"${ctx.suggestions.length ? ' hidden' : ''}>Der er ingen forslag på listen endnu. Bliv den første til at foreslå et emne.</p>`;
}

/** Link til kontaktformularen med forudvalgt emne og side. */
export function contactLink(subject: string, side?: string): string {
  const q = new URLSearchParams({ emne: subject });
  if (side) q.set('side', side);
  return `/kontakt-os/?${q.toString()}#kontakt`;
}

/** "Var siden nyttig?" og forslag/rettelser via kontaktformularen. Vises i bunden af alle artikler. */
export function feedback(p: Page): string {
  const side = SITE.origin + '/' + p.path;
  return `<section class="fb" data-page="${esc(p.path || '/')}" aria-labelledby="fb-h">
  <p class="fb-h" id="fb-h">Var siden nyttig?</p>
  <div class="fb-btns"><button type="button" data-v="ja">${'👍'} Ja</button><button type="button" data-v="nej">${'👎'} Nej</button></div>
  <p class="fb-thanks" hidden aria-live="polite"></p>
  <ul class="fb-links">
    <li><a href="${esc(contactLink('Rettelse', side))}">Foreslå en rettelse</a></li>
    <li><a href="${esc(contactLink('Forslag til nyt emne', side))}">Foreslå et nyt emne</a></li>
    <li><a href="/forslag.html">Se læsernes forslag</a></li>
  </ul>
  <p class="fb-note">Forslag og rettelser sendes til redaktionen via kontaktformularen. Godkendte forslag kan blive vist uden navn på siden Læserforslag.</p>
</section>`;
}

/** Kontaktformularen. Sendes til Workeren (SITE.contactApi), som tjekker bot, land og regnestykke og sender mailen. */
export function contactForm(): string {
  const opts = SITE.contactSubjects.map((s) => `<option>${esc(s)}</option>`).join('');
  return `  <form class="kf" id="kf" novalidate data-api="${SITE.contactApi}" data-sitekey="${SITE.turnstileSiteKey}">
    <div class="kf-grid">
      <label>Navn<input name="name" autocomplete="name" required minlength="2" maxlength="100"></label>
      <label>E-mail<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
    </div>
    <label>Emne<select name="subject">${opts}</select></label>
    <label>Besked<textarea name="message" rows="7" required minlength="10" maxlength="5000"></textarea></label>
    <input type="hidden" name="page">
    <div class="kf-hp" aria-hidden="true"><label>Lad dette felt være tomt<input name="website" tabindex="-1" autocomplete="off"></label></div>
    <fieldset class="kf-check">
      <legend>Bekræft, at du ikke er en robot</legend>
      <label><span class="kf-q">Henter regnestykke …</span><input name="answer" inputmode="numeric" autocomplete="off" maxlength="3" pattern="[0-9]{1,3}" required placeholder="Svar med tal"></label>
      <div class="kf-ts"></div>
    </fieldset>
    <p class="kf-note">Beskeden sendes til redaktionen. Formularen kan kun bruges fra Danmark. Vi bruger dine oplysninger til at svare dig og gemmer dem ikke på siden. Læs mere i <a href="/privatlivspolitik.html#kontaktformular">privatlivspolitikken</a>.</p>
    <p><button type="submit" class="bt-btn kf-send">Send besked</button></p>
    <p class="kf-status" role="status" aria-live="polite"></p>
  </form>
  <noscript><p>Kontaktformularen kræver JavaScript.</p></noscript>`;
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
    forslag: () => suggestions(ctx),
    'forslag-knapper': () => `  <p class="sg-cta"><a class="bt-btn sg-primary" href="${esc(contactLink('Forslag til nyt emne'))}">Foreslå et emne</a> <a class="bt-btn" href="${esc(contactLink('Rettelse'))}">Foreslå en rettelse</a></p>`,
    kontaktform: () => contactForm(),
  };
  return body.replace(/^([ \t]*)<!--@([a-z-]+)-->/gm, (m, _indent: string, name: string) => {
    const fn = map[name];
    if (!fn) throw new Error(`Ukendt pladsholder: ${m}`);
    return _indent + fn();
  });
}
