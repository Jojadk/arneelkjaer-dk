/** Fælles typer for data og skabeloner. */

export type Layout = 'article' | 'raw' | 'redirect';
export type Schema = 'article' | 'website' | 'glossary' | 'none';

/** [tekst, link]; sidste led har intet link. */
export type Crumb = [label: string, href: string | null];

export interface Page {
  /** Nøgle = filnavn i content/pages uden .ts */
  key: string;
  /** Sti relativt til domænets rod, fx "aflevering.html" eller "raadgivning/konstruktioner/". */
  path: string;
  layout: Layout;
  title: string;
  /** Overskrift i JSON-LD, hvis den skal afvige fra <title>. */
  headline?: string;
  description?: string;
  ogType?: string;
  h1?: string;
  kicker?: string;
  /** HTML tilladt. */
  lead?: string;
  crumbs?: Crumb[];
  readMins?: number;
  published?: string;
  /** ISO-dato for seneste reelle ændring. */
  modified?: string;
  priority?: number;
  /** Viser note om, at siden ikke har tilknytning til Arne Elkjær A/S (gamle URL'er). */
  legacyNote?: boolean;
  noindex?: boolean;
  /** Stylesheets i /assets (uden .css). Standard: article, ui. */
  css?: string[];
  /** Ekstra scripts i /assets (uden .js), indlæses efter site.js. */
  scripts?: string[];
  /** Sidens eget klientscript: client/pages/<navn>.ts → /assets/pages/<navn>.js */
  pageScript?: string;
  /** Inline <style> fra styles/<navn>.css */
  inlineStyle?: string;
  schema?: Schema;
  redirectTo?: string;
  nav?: boolean;
  footer?: boolean;
  adsense?: boolean;
  /** Vis "Var siden nyttig?" og forslag i bunden (standard: ja for artikler). */
  feedback?: boolean;
}

export interface NavItem { href: string; icon: string; label: string; sub: string }
export interface NavGroup { title: string; items: NavItem[] }
export interface NavLink { href: string; icon: string; label: string; cta?: boolean }

export type NewsTag = 'vedtaget' | 'fremsat' | 'hoering' | 'forslag' | 'ikraft' | 'info';

export interface NewsItem {
  /** Anker-id på Nyt i byggeriet, fx "2026-12-l77-vedtaget". */
  id: string;
  /** ISO-dato eller "ÅÅÅÅ-MM", når kun måneden kendes. */
  date: string;
  title: string;
  /** Kort titel til forsidens boks. */
  short?: string;
  /** HTML-afsnit og -lister. */
  body: string;
  guides?: { label: string; href: string }[];
  sources: { label: string; url: string }[];
  /** Lovforslag i Folketinget, fx { nr: "L 77", samling: "20261" }, så status kan hentes automatisk. */
  bill?: { nr: string; samling: string };
}

export interface WatchItem {
  icon: string;
  title: string;
  /** HTML. */
  text: string;
  bill?: { nr: string; samling: string };
}

export interface BillStatus {
  nr: string;
  samling: string;
  title?: string;
  status?: string;
  /** ISO-dato for seneste statusændring. */
  updated?: string;
  url?: string;
  /** Hvor status kommer fra: "oda.ft.dk" (automatisk) eller "manuel". */
  source?: string;
}

/** Et læserforslag eller en rettelse fra GitHub (kun issues med label "vist"). */
export interface Suggestion {
  number: number;
  type: 'forslag' | 'rettelse';
  title: string;
  status: 'aaben' | 'lavet';
  votes: number;
  comments: number;
  created: string;
  closed?: string;
  url: string;
  /** Den side på arneelkjaer.dk, en rettelse gælder (kun egne adresser). */
  side?: string;
}
