/* Læserforslag: filtrering af listen (Alle / Under overvejelse / Lavet). */
import { $, $$ } from '../dom';

const list = $<HTMLOListElement>('.sg-list');
const tools = $('.sg-tools');

if (list && tools && list.children.length) {
  tools.hidden = false;
  tools.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button[data-f]');
    if (!b) return;
    const f = b.dataset.f!;
    $$('button[data-f]', tools).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$<HTMLElement>('.sg', list).forEach((li) => { li.hidden = f !== 'alle' && li.dataset.status !== f; });
  });
}
