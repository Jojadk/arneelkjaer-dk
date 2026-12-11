import { NAV_GROUPS, NAV_LINKS } from '../data/nav';
import { icon, badge } from './util';

/** Hovedmenu. `current` er sidens URL, fx "/aflevering.html". */
export function renderNav(current: string): string {
  const inPanel = NAV_GROUPS.some((g) => g.items.some((i) => i.href === current));
  const cols = NAV_GROUPS.map((g) => {
    const items = g.items
      .map((i) => `              <li><a class="mn-item" href="${i.href}"${i.href === current ? ' aria-current="page"' : ''}>${badge(i.icon)}<span><strong>${i.label}</strong><small>${i.sub}</small></span></a></li>`)
      .join('\n');
    return `            <div class="mn-col">
              <p class="mn-h">${g.title}</p>
              <ul>
${items}
              </ul>
            </div>`;
  }).join('\n');
  const links = NAV_LINKS.map(
    (l) => `        <li><a class="mn-link${l.cta ? ' mn-cta' : ''}" href="${l.href}"${l.href === current ? ' aria-current="page"' : ''}>${icon(l.icon, 'ico mn-ico')}${l.label}</a></li>`,
  ).join('\n');
  return `<header class="topbar">
  <div class="wrap">
    <a class="brand" href="/">Rådgiver<span>guiden</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mainnav">
      <span class="mb-open">${icon('i-menu')}</span><span class="mb-close">${icon('i-close')}</span><span class="mb-label">Menu</span>
    </button>
    <nav class="mainnav" id="mainnav" aria-label="Hovedmenu">
      <ul class="mn-top">
        <li class="has-panel">
          <button class="mn-trigger${inPanel ? ' is-active' : ''}" type="button" aria-expanded="false" aria-controls="mn-emner">${icon('i-folder', 'ico mn-ico')}Emner${icon('i-chev', 'ico chev')}</button>
          <div class="mn-panel" id="mn-emner">
${cols}
          </div>
        </li>
${links}
      </ul>
    </nav>
  </div>
</header>`;
}

/** Alle sider i menuen, fladt, til sitemap og llms.txt. */
export function navItems() {
  return NAV_GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title })));
}
