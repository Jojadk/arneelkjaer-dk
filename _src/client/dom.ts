/** Små DOM-hjælpere. */
export const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T | null => root.querySelector<T>(sel);
export const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] => Array.from(root.querySelectorAll<T>(sel));

/** Henter JSON fra sitets eget API (fx /api/nyheder.json). */
export async function api<T>(name: string): Promise<T> {
  const r = await fetch(`/api/${name}.json`, { headers: { Accept: 'application/json' } });
  if (!r.ok) throw new Error(`API ${name}: ${r.status}`);
  return (await r.json()) as T;
}

export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
