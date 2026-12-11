/**
 * Tagged template til sidernes indhold: `html\`<p>…</p>\``.
 * Indholdet skrives som HTML-markup i TypeScript og kan bruge ${...} til værdier.
 */
export function html(strings: TemplateStringsArray, ...values: unknown[]): string {
  return strings.reduce((out, s, i) => out + s + (i < values.length ? String(values[i]) : ''), '');
}
