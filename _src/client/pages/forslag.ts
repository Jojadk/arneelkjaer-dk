/* Læserforslag: henter de nyeste stemmer og statusser direkte fra GitHub og giver filtrering.
   Listen findes allerede i HTML'en fra buildet; her opdateres den live. Alt indsættes som tekst. */
import { $, $$ } from '../dom';

interface GhIssue {
  number: number;
  title: string;
  state: 'open' | 'closed';
  state_reason?: string | null;
  labels: { name: string }[];
  reactions?: { '+1': number };
  created_at: string;
  html_url: string;
  pull_request?: unknown;
}

const MONTHS = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];
const dk = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split('-'); return `${Number(d)}. ${MONTHS[Number(m) - 1]} ${y}`; };

const list = $<HTMLOListElement>('.sg-list');
const tools = $('.sg-tools');
const live = $('.sg-live');
const empty = $('.sg-empty');

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function render(issues: GhIssue[]) {
  if (!list) return;
  const items = issues
    .filter((i) => !i.pull_request && i.state_reason !== 'not_planned' && i.state_reason !== 'duplicate')
    .sort((a, b) => (b.reactions?.['+1'] ?? 0) - (a.reactions?.['+1'] ?? 0) || b.created_at.localeCompare(a.created_at));
  list.replaceChildren(...items.map((i) => {
    const status = i.state === 'closed' ? 'lavet' : 'aaben';
    const type = i.labels.some((l) => l.name === 'rettelse') ? 'rettelse' : 'forslag';
    const li = el('li', 'sg');
    li.dataset.status = status;
    li.dataset.type = type;
    const vote = el('a', 'sg-vote');
    vote.href = i.html_url;
    vote.rel = 'noopener';
    const n = i.reactions?.['+1'] ?? 0;
    vote.setAttribute('aria-label', `${n} stemmer. Stem på GitHub`);
    vote.append(el('span', 'sg-n', String(n)), el('span', undefined, '👍'));
    const div = el('div');
    div.append(el('strong', undefined, i.title.replace(/^\s*(forslag|rettelse)\s*:\s*/i, '').slice(0, 140)));
    const p = el('p');
    const st = el('span', 'sg-st ' + status, status === 'lavet' ? 'Lavet' : 'Under overvejelse');
    const link = el('a', undefined, 'Se og stem på GitHub');
    link.href = i.html_url;
    link.rel = 'noopener';
    p.append(`${type === 'rettelse' ? 'Rettelse' : 'Emne'} · `, st, ` · Oprettet ${dk(i.created_at)} · `, link);
    div.append(p);
    li.append(vote, div);
    return li;
  }));
  if (empty) empty.hidden = items.length > 0;
  applyFilter();
}

let filter = 'alle';
function applyFilter() {
  $$<HTMLElement>('.sg', list ?? document).forEach((li) => { li.hidden = filter !== 'alle' && li.dataset.status !== filter; });
}

if (list && tools) {
  tools.hidden = false;
  tools.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button[data-f]');
    if (!b) return;
    filter = b.dataset.f!;
    $$('button[data-f]', tools).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    applyFilter();
  });

  const repo = list.dataset.repo;
  fetch(`https://api.github.com/repos/${repo}/issues?labels=vist&state=all&per_page=100`, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? (r.json() as Promise<GhIssue[]>) : Promise.reject(new Error(String(r.status)))))
    .then((issues) => {
      render(issues);
      if (live) live.textContent = 'Stemmer og status er hentet direkte fra GitHub lige nu.';
    })
    .catch(() => { /* listen fra buildet vises uændret */ });
}
