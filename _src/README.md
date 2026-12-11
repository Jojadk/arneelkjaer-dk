# Rådgiverguiden: kildekode

Hele sitet bygges med TypeScript fra denne mappe. Alle sider går gennem **én skabelon**
(`build/layout.ts`), og indholdet ligger som data og fragmenter. Den færdige HTML skrives til
repoets rod, som GitHub Pages udgiver. Mappen `_src` udgives ikke (GitHub Pages springer mapper
med `_` over).

## Mapper

| Mappe | Indhold |
|---|---|
| `data/pages.ts` | Alle sider: titel, beskrivelse, overskrift, datoer, brødkrummer, scripts. |
| `data/news.ts` | Nyt i byggeriet: nyheder, "holder øje med"-listen og statusdato. |
| `data/glossary.ts` | Ordbogen (147 ord). |
| `data/qa.ts` | Hurtige svar. |
| `data/nav.ts` | Hovedmenu og sitemap-grupper. |
| `data/site.ts` | Faste oplysninger: domæne, AdSense, redaktør, sidefod. |
| `data/ft-status.json` | Status på lovforslag (hentes automatisk fra Folketinget). |
| `content/pages/*.html` | Artiklernes brødtekst. Pladsholdere som `<!--@news-->` udfyldes fra data. |
| `build/` | Skabelon, komponenter, JSON-LD og selve buildet. |
| `client/` | Browserkode i TypeScript (menu, værktøjer, måling). Bundles til `/assets/*.js`. |
| `static/` | CSS, ikoner, `robots.txt`, `ads.txt`, `CNAME`, `llms.txt`. |
| `scripts/fetch-ft.ts` | Henter status på lovforslag fra `oda.ft.dk`. |

## Kommandoer

```bash
cd _src
npm ci              # første gang
npm run fetch       # hent status på lovforslag (beholder kendt status ved fejl)
npm run typecheck   # TypeScript-tjek
npm run build       # byg sitet til repoets rod
```

## Typiske opgaver

- **Ny nyhed:** tilføj øverst i `NEWS` i `data/news.ts`, ret `STATUS_DATE`, og giv den `short`, hvis den skal på forsiden. Tilføj `bill: { nr: 'L 77', samling: '20261' }` for automatisk status fra Folketinget.
- **Ret en artikel:** ret teksten i `content/pages/<side>.html`, og sæt `modified` i `data/pages.ts` til dagens dato. Datoen slår igennem i siden, JSON-LD og `sitemap.xml`.
- **Ny side:** opret `content/pages/<nøgle>.html`, tilføj siden i `data/pages.ts` og evt. i menuen i `data/nav.ts`.
- **Nyt ord i ordbogen:** tilføj i `data/glossary.ts`.

## JSON-API

Buildet laver statiske JSON-filer fra de samme data:
`/api/index.json`, `/api/nyheder.json`, `/api/ordbog.json`, `/api/hurtige-svar.json`, `/api/sider.json`, `/api/lovforslag.json`.

## Automatisk build

`.github/workflows/build.yml` bygger ved hvert push til `_src/`, mandag og torsdag kl. 06.17 (status på
lovforslag) og manuelt under **Actions → Byg sitet → Run workflow**.
