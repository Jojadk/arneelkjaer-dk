import { MONTHS, SITE } from '../data/site';

/** Escaper tekst til HTML-indhold og attributter. */
export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Escaper kun det nødvendige i attributter (bevarer fx ’ og –). */
export const attr = esc;

/** "2026-12-11" → "11. december 2026"; "2026-10" → "Oktober 2026". */
export function dkDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  const month = MONTHS[Number(m) - 1];
  if (!d) return month.charAt(0).toUpperCase() + month.slice(1) + ' ' + y;
  return `${Number(d)}. ${month} ${y}`;
}

/** Kort form til lister: "3. dec. 2026" / "Okt. 2026". */
export function dkDateShort(iso: string): string {
  const [y, m, d] = iso.split('-');
  const mm = MONTHS[Number(m) - 1];
  const ab = mm.length > 4 ? mm.slice(0, 3) + '.' : mm;
  if (!d) return ab.charAt(0).toUpperCase() + ab.slice(1) + ' ' + y;
  return `${Number(d)}. ${ab} ${y}`;
}

/** Fjerner tags og samler mellemrum: til JSON-LD og søgning. */
export function plain(html: string): string {
  return decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

export function decode(s: string): string {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&');
}

export const url = (path: string): string => `${SITE.origin}/${path}`;

export function icon(id: string, cls = 'ico'): string {
  return `<svg class="${cls}" aria-hidden="true"><use href="/assets/icons.svg#${id}"/></svg>`;
}

export function badge(id: string): string {
  return `<span class="ico-badge">${icon(id)}</span>`;
}
