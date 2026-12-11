/* Ordbogen: sortering, bogstavnavigation og søgning. */
import { $, $$ } from '../dom';

const gl = document.getElementById('gl');
if (gl) {
  const termOf = (el: Element) => ($('dt .t', el)?.textContent || '').trim();
  const coll = new Intl.Collator('da');
  const items = $$('.gl-item', gl).sort((a, b) => coll.compare(termOf(a), termOf(b)));
  items.forEach((i) => gl.appendChild(i));

  const letters = new Map<string, HTMLElement>();
  for (const i of items) {
    const l = termOf(i).charAt(0).toUpperCase();
    if (!letters.has(l)) { letters.set(l, i); i.setAttribute('data-first', l); }
  }
  const nav = document.getElementById('glletters')!;
  for (const l of 'ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ') {
    const target = letters.get(l);
    if (target) {
      const a = document.createElement('a');
      a.href = '#' + target.id;
      a.textContent = l;
      a.setAttribute('aria-label', 'Ord med ' + l);
      nav.appendChild(a);
    } else {
      const sp = document.createElement('span');
      sp.className = 'off';
      sp.textContent = l;
      sp.setAttribute('aria-hidden', 'true');
      sp.title = 'Ingen ord på ' + l;
      nav.appendChild(sp);
    }
  }

  const q = document.getElementById('glq') as HTMLInputElement;
  const cnt = document.getElementById('glcount')!;
  const empty = document.getElementById('glempty');
  const upd = () => {
    const v = q.value.trim().toLowerCase();
    let n = 0;
    for (const i of items) {
      const ok = !v || (i.textContent || '').toLowerCase().includes(v);
      i.hidden = !ok;
      if (ok) n++;
    }
    cnt.textContent = v ? `${n} ord fundet` : `${items.length} ord i ordbogen`;
    if (empty) empty.hidden = n > 0;
    nav.hidden = !!v;
  };
  q.addEventListener('input', upd);
  upd();
}
