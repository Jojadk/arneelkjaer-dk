/* "Var siden nyttig?": svaret måles anonymt og huskes i browseren, så man ikke bliver spurgt igen. */
import { $ } from './dom';

const box = document.querySelector<HTMLElement>('section.fb');
if (box) {
  const page = box.dataset.page || location.pathname;
  const key = 'rg_fb:' + page;
  const thanks = $('.fb-thanks', box)!;
  const btns = $('.fb-btns', box)!;

  const show = (v: string) => {
    btns.hidden = true;
    thanks.hidden = false;
    thanks.textContent = v === 'ja'
      ? 'Tak! Godt at høre, at siden kunne bruges.'
      : 'Tak for svaret. Hjælp os med at gøre siden bedre: foreslå en rettelse eller et emne herunder.';
    if (v === 'nej') box.classList.add('fb-nej');
  };

  let saved: string | null = null;
  try { saved = localStorage.getItem(key); } catch { /* privat vindue */ }
  if (saved) show(saved);

  btns.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button[data-v]');
    if (!b) return;
    const v = b.dataset.v!;
    try { localStorage.setItem(key, v); } catch { /* privat vindue */ }
    try { window.gtag?.('event', 'side_nyttig', { svar: v, side: page }); } catch { /* ingen måling */ }
    show(v);
  });

  // Mål klik på forslag og rettelser (hvor mange går videre til GitHub)
  box.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('.fb-links a');
    if (!a) return;
    const kind = /template=rettelse/.test(a.href) ? 'rettelse' : /template=forslag/.test(a.href) ? 'forslag' : 'andet';
    try { window.gtag?.('event', 'feedback_link', { type: kind, side: page }); } catch { /* ingen måling */ }
  });
}
