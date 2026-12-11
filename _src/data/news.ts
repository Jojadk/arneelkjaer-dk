// Nyt i byggeriet. Nyeste øverst. Tilføj nye punkter øverst i NEWS og ret STATUS_DATE.
// "bill" kobler en nyhed til et lovforslag, så status kan hentes automatisk fra Folketinget (scripts/fetch-ft.ts).
import type { NewsItem, WatchItem } from '../build/types';

export const STATUS_DATE = "2026-12-11";

export const WATCH: WatchItem[] = [
  { icon: "i-shield", title: "Byggeskadeforsikringen udfases 1. januar 2027", text: "Loven er vedtaget. Søger du byggetilladelse fra 1. januar 2027, er der ikke længere krav om byggeskadeforsikring. Sager søgt før den dato følger de gamle regler. Følg med i, om der kommer en arbejdsgruppe om forbrugerbeskyttelse ved nybyggeri. <a href=\"#2026-12-l77-vedtaget\">Læs mere</a>", bill: { nr: "L 77", samling: "20261" } },
  { icon: "i-wave", title: "L 22: Skærpede krav om klimatilpasning", text: "Lovforslaget er på vej gennem Folketinget, og udvalget har afgivet betænkning. Det ventes at træde i kraft 1. januar 2027 og stiller krav om sikring mod oversvømmelse og erosion, før der kan lokalplanlægges i fareområder. <a href=\"#2026-10-l22\">Læs mere</a>", bill: { nr: "L 22", samling: "20261" } },
  { icon: "i-paragraph", title: "Lovforslagene om EU's bygningsdirektiv", text: "Ændringen af byggeloven (ladepunkter, bygningsautomatik, solenergi og cykelparkering) og lovforslaget om energimærkning, minimumskrav og renoveringspas stod i lovprogrammet til fremsættelse i anden halvdel af november. Vi har ikke kunnet finde dem fremsat pr. 11. december 2026, så de er stadig udkast." },
  { icon: "i-book", title: "Statusrapport om det nye bygningsreglement", text: "En statusrapport om det helhedsorienterede bygningsreglement er planlagt til udgangen af 2026 og skal danne grundlag for den politiske beslutning om det videre ambitionsniveau." },
];

export const NEWS: NewsItem[] = [
  {
    id: "2026-12-l77-vedtaget",
    date: "2026-12-03",
    title: "Vedtaget: Byggeskadeforsikringen er ikke lovpligtig fra 1. januar 2027",
    short: "Vedtaget: Byggeskadeforsikringen er ikke lovpligtig fra 1. januar 2027",
    bill: { nr: "L 77", samling: "20261" },
    body: `<p>Folketinget vedtog L 77. Byggelovens regler om obligatorisk byggeskadeforsikring ophæves fra 1. januar 2027. Det har betydning for, hvad du skal sende med ved færdigmelding:</p>
<ul>
  <li><strong>Byggetilladelse søgt før 1. januar 2027:</strong> De gamle regler gælder. Forsikringen skal tegnes og dokumenteres ved færdigmelding efter BR18 § 40.</li>
  <li><strong>Byggetilladelse søgt fra 1. januar 2027:</strong> Der er ikke krav om forsikring, men bygherren kan tegne den frivilligt. Ifølge DI Byggeri vil ét selskab fortsat tilbyde den.</li>
  <li><strong>Eksisterende policer</strong> løber videre på deres vilkår, og entreprenørens ansvar for fejl og mangler er uændret.</li>
</ul>
<p>Bygherrer, der bygger boliger til salg eller udlejning, bør tage stilling til, om køberne skal tilbydes en frivillig forsikring, og hvordan 1- og 5-årsgennemgangene i så fald skal håndteres. DI Byggeri har foreslået en arbejdsgruppe om alternativer, der kan beskytte forbrugerne.</p>`,
    guides: [{ label: "Færdigmelding og ibrugtagning", href: "/ibrugtagning.html#paragraf-40" }, { label: "Ordbog: Byggeskadeforsikring", href: "/ordbog.html#byggeskadeforsikring" }],
    sources: [
      { label: "DI Byggeri, 8. december 2026", url: "https://www.danskindustri.dk/brancher/di-byggeri/nyheder/arkiv/nyheder/2026/12/farvel-til-obligatorisk-byggeskadeforsikring-i-2027" },
    ],
  },
  {
    id: "2026-12-status",
    date: "2026-12-06",
    title: "Bygningsdirektivet: lovforslagene er endnu ikke fremsat",
    short: "Bygningsdirektivet: lovforslagene er endnu ikke fremsat",
    body: `<p>Ifølge lovprogrammet skulle ændringen af byggeloven og lovforslaget om energibesparelser i bygninger fremsættes i anden halvdel af november 2026. Pr. 11. december kan vi ikke finde dem på listen over fremsatte lovforslag. Indholdet kendes fra høringsudkastene fra december 2025, men det kan ændre sig, før forslagene fremsættes. Vi opdaterer, når de kommer.</p>`,
    guides: [{ label: "Energimærke", href: "/energimaerke.html#lovforslag" }, { label: "Bygningsreglementet", href: "/bygningsreglementet.html#aendringer" }],
    sources: [
      { label: "Lovforslag i folketingsåret 2026-27", url: "https://ftdoks.dk/sager/2026-27/lovforslag" },
      { label: "Statsministeriet, lovprogram 2026/27", url: "https://stm.dk/media/bnzpe5j3/lovgivning-folketingsaaret-2026-2027.pdf" },
    ],
  },
  {
    id: "2026-10-l77",
    date: "2026-10-21",
    title: "L 77: Lovforslag om at udfase byggeskadeforsikringen fremsat",
    bill: { nr: "L 77", samling: "20261" },
    body: `<p>Lovforslaget ophæver byggelovens kapitel 4 A med virkning fra 1. januar 2027. Professionelle bygherrer skal så ikke længere tegne byggeskadeforsikring for de boligbyggerier, der i dag er omfattet, men de kan fortsat tegne den frivilligt. Begrundelsen er blandt andet, at forsikringen kun har dækket en lille del af de anmeldte skader, og at kun ét selskab i dag tilbyder den til alle.</p>
<p>Overgangsregler: Byggesager, hvor der er søgt byggetilladelse før 1. januar 2027, følger de gamle regler og skal stadig dokumentere forsikringen ved færdigmelding. Eksisterende policer løber videre på deres vilkår. Forslaget var i høring fra 1. september 2026 og blev <a href="#2026-12-l77-vedtaget">vedtaget 3. december 2026</a>.</p>`,
    guides: [{ label: "Færdigmelding og ibrugtagning", href: "/ibrugtagning.html#paragraf-40" }],
    sources: [
      { label: "DLA Piper, Nyt fra Entrepriseret, november 2026", url: "https://denmark.dlapiper.com/da/nyhed/nyt-fra-entrepriseret-november-2026" },
      { label: "Lovguiden, 1. september 2026", url: "https://www.lovguiden.dk/det-offentlige/aeldreministeriet/2026-09-01-byggeskadeforsikringen-udfases-fra-2027-i-nyt-lovforslag" },
    ],
  },
  {
    id: "2026-10-l22",
    date: "2026-10-07",
    title: "L 22: Skærpede krav om klimatilpasning i planlægningen",
    short: "L 22: Skærpede krav om klimatilpasning i fareområder",
    bill: { nr: "L 22", samling: "20261" },
    body: `<p>Lovforslaget ændrer planloven, naturbeskyttelsesloven og byggeloven. Fra 1. januar 2027 skal kommunen tage stilling til, om et område på statens kort over potentielle fareområder skal udpeges som fareområde, før der vedtages en lokalplan. I udpegede fareområder skal kommuneplanen fastsætte et sikringsniveau mod oversvømmelse og erosion, og i landzone skal byggestart og ibrugtagning være betinget af, at sikringen er på plads. Byggeloven giver samtidig kommunen mulighed for at kræve sikkerhedsstillelse.</p>
<p>Forslaget var til 1. behandling 12. november 2026 og er sendt i udvalg. En ny vejledning om klimatilpasning i kommune- og lokalplaner var i høring til 18. november 2026. Planforslag, der er offentliggjort før 1. januar 2027, er ikke omfattet.</p>`,
    guides: [{ label: "Byggemodning", href: "/raadgivning/byggemodning/" }],
    sources: [
      { label: "Lovguiden, 21. oktober 2026", url: "https://www.lovguiden.dk/dokument/hoeringsportalen/21-10-2026-ny-vejledning-om-klimatilpasning-i-kommune-og-lokalplaner-understoetter-de-skaerpede-planlovsregler-om-fareomraader-og-sikringsniveauer-fra-1-januar-2027" },
      { label: "PlanAssist, L 22", url: "https://planassist.dk/l22/" },
      { label: "Folketinget, L 22", url: "https://www.ft.dk/samling/20261/lovforslag/l22/index.htm" },
    ],
  },
  {
    id: "2026-10-lovprogram",
    date: "2026-10",
    title: "Regeringens lovprogram: tre lovforslag rammer byggeriet",
    body: `<p>Regeringens lovprogram for folketingsåret 2026/27 indeholder tre lovforslag af betydning for byggeriet:</p>
<ul>
  <li><strong>Ændring af byggeloven (november, 2. halvdel):</strong> bemyndigelser og definitioner til at gennemføre dele af EU's bygningsdirektiv, herunder ladepunkter, bygningsautomatik, solenergianlæg og cykelparkering.</li>
  <li><strong>Ændring af lov om fremme af energibesparelser i bygninger (november, 2. halvdel):</strong> minimumsstandarder for energimæssig ydeevne for erhvervsbygninger, ændringer af energimærkningsordningen og en frivillig ordning med renoveringspas.</li>
  <li><strong>Ændring af byggeloven (oktober, 2. halvdel):</strong> udfasning af byggeskadeforsikringsordningen. Fremsat 21. oktober som <a href="#2026-10-l77">L 77</a>.</li>
</ul>`,
    guides: [{ label: "Energimærke", href: "/energimaerke.html#lovforslag" }, { label: "Færdigmelding og ibrugtagning", href: "/ibrugtagning.html#paragraf-40" }, { label: "Bygningsreglementet", href: "/bygningsreglementet.html#aendringer" }],
    sources: [
      { label: "Statsministeriet, Lovgivning folketingsåret 2026/27", url: "https://stm.dk/media/bnzpe5j3/lovgivning-folketingsaaret-2026-2027.pdf" },
    ],
  },
  {
    id: "2026-05-udskudt",
    date: "2026-05-27",
    title: "Bygningsdirektivet bliver forsinket i Danmark",
    body: `<p>EU-fristen for at gennemføre det reviderede bygningsdirektiv var 29. maj 2026. Vedtagelsen af de nye regler blev udskudt, da der blev udskrevet folketingsvalg, og de tilhørende ændringer af bygningsreglementet er forsinket med dem. Kravene, blandt andet om nulemissionsbygninger, bygningsautomatik, solenergi og en ny metode til at beregne energiforbruget, ventes indfaset fra 2027 til 2031 med forskellige frister for offentlige og private bygherrer.</p>`,
    sources: [
      { label: "Byens Ejendom, 27. maj 2026", url: "https://byensejendom.dk/article/indforer-nyt-bygningsreglement-br27---5-milliarder-43981" },
    ],
  },
  {
    id: "2026-02-hoering-br18",
    date: "2026-02-16",
    title: "Høring om ændringer af BR18 efter bygningsdirektivet",
    body: `<p>Social- og Boligstyrelsen sendte et udkast til ændring af bygningsreglementet i høring. Udkastet omfatter blandt andet krav til nulemissionsbygninger, bygningsautomatik og solenergi. Høringsfristen var 17. marts 2026.</p>`,
    sources: [
      { label: "Høringsportalen", url: "https://hoeringsportalen.dk/Hearing/Details/71068" },
    ],
  },
  {
    id: "2026-02-omnibus",
    date: "2026-02",
    title: "EU's forenkling af bæredygtighedsrapportering endeligt godkendt",
    body: `<p>EU's forenklingspakke Omnibus I blev endeligt godkendt. Rapporteringskravene efter CSRD og dermed EU-taksonomien gælder nu for virksomheder med over 1.000 ansatte og over 450 mio. euro i omsætning, og de virksomheder, der skulle i gang senere, skal først rapportere i 2028 for regnskabsåret 2027.</p>`,
    guides: [{ label: "EU-taksonomien", href: "/eu-taksonomi.html#hvem" }],
    sources: [
      { label: "Novisto", url: "https://novisto.com/resources/blogs/eu-simplified-csrd-omnibus-final-approval-2026" },
    ],
  },
  {
    id: "2025-12-hoeringer",
    date: "2025-12",
    title: "Lovforslag om bygningsdirektivet i høring",
    body: `<p>To lovforslag blev sendt i høring: en ændring af byggeloven om ladestandere, bygningsautomatik, solenergi, cykelparkering og nulemissionsbygninger (15. december) og et lovforslag om energimærkning og renovering (8. december). Høringsudkastet om energi indeholdt blandt andet minimumskrav til erhvervsbygninger på 190 kWh/m²/år inden 2030 og 168 kWh/m²/år inden 2033, så de dårligste bygninger skal renoveres først.</p>`,
    sources: [
      { label: "Lovguiden (byggeloven)", url: "https://www.lovguiden.dk/dokument/hoeringsportalen/15-12-2025-hoering-over-lovforslag-om-aendring-af-byggeloven-vedroerende-implementering-af-bygningsdirektivet-med-krav-til-ladestandere-solenergi-og-cykelparkering" },
      { label: "Lovguiden (energimærkning)", url: "https://www.lovguiden.dk/afgorelse/08-12-2025-lovforslag-om-implementering-af-bygningsdirektivet-og-energieffektivitetsdirektivet-med-nye-krav-til-energimaerkning-og-renovering" },
    ],
  },
  {
    id: "2025-07-klimakrav",
    date: "2025-07-01",
    title: "Skærpede klimakrav til nybyggeri",
    body: `<p>Grænseværdierne for nybyggeriets klimaaftryk blev skærpet og udvidet til de fleste nye bygninger over 150 m², og der kom en særskilt grænse for byggeprocessen. Den næste skærpelse for enfamiliehuse, rækkehuse og sommerhuse er planlagt i 2027.</p>`,
    guides: [{ label: "Klimakrav og LCA", href: "/klimakrav-lca.html#graensevaerdier" }],
    sources: [
      { label: "DLA Piper", url: "https://denmark.dlapiper.com/da/nyhed/aendringer-til-klimakrav-ved-nybyggeri" },
    ],
  },
  {
    id: "2025-06-transformation",
    date: "2025-06-01",
    title: "Lempede energikrav ved transformation",
    body: `<p>Energikravene ved transformation af eksisterende bygninger, fx fra kontor til bolig, blev lempet, så de svarer til kravene ved større renoveringer. Ændringen er en del af arbejdet med et helhedsorienteret bygningsreglement.</p>`,
    sources: [
      { label: "Social- og Boligstyrelsen", url: "https://www.sbst.dk/byggeri/helhedsorienteret-bygningsreglement/strategi-for-helhedsorienteret-bygningsreglement/status-paa-strategi-for-helhedsorienteret-bygningsreglement" },
    ],
  },
];
