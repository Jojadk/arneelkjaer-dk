/** Strukturerede data (JSON-LD), bygget ud fra sidedata og indhold. */
import { SITE } from '../data/site';
import type { Page } from './types';
import { plain, url } from './util';

type Json = Record<string, unknown>;

export function breadcrumb(p: Page): Json | null {
  if (!p.crumbs) return null;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: p.crumbs.map(([name, href], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: href ? SITE.origin + href : url(p.path),
    })),
  };
}

export function article(p: Page): Json {
  const org = { '@type': 'Organization', name: SITE.name };
  return {
    '@type': 'Article',
    headline: p.headline ?? p.title,
    inLanguage: 'da-DK',
    url: url(p.path),
    ...(p.published ? { datePublished: p.published } : {}),
    ...(p.modified ? { dateModified: p.modified } : {}),
    mainEntityOfPage: url(p.path),
    author: org,
    editor: { '@type': 'Person', name: SITE.editor.name, url: SITE.editor.url },
    publisher: org,
  };
}

/** Finder spørgsmål og svar i indholdet: <details><summary> og <h3 class="qa-q">. */
export function faqFrom(html: string): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  for (const m of html.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)) {
    out.push({ q: plain(m[1]), a: plain(m[2]) });
  }
  for (const m of html.matchAll(/<h3[^>]*class="qa-q"[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)) {
    out.push({ q: plain(m[1]), a: plain(m[2]) });
  }
  return out;
}

export function faqPage(items: { q: string; a: string }[]): Json | null {
  if (!items.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export function ldScript(graph: (Json | null)[]): string {
  const g = graph.filter(Boolean);
  if (!g.length) return '';
  return `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': g }, null, 1).replace(/</g, '\\u003c')}\n</script>`;
}
