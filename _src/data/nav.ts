// Hovedmenuen. Rækkefølgen her er rækkefølgen i menuen.
import type { NavGroup, NavLink } from '../build/types';

export const NAV_GROUPS: NavGroup[] = [
  { title: "Fokusområder", items: [
    { href: "/kvalitetssikring.html", icon: "i-shield", label: "Kvalitetssikring", sub: "Kontrolplaner og fagtilsyn" },
    { href: "/funktionsafproevning.html", icon: "i-test", label: "Funktionsafprøvning", sub: "Test af installationerne" },
    { href: "/performancetest.html", icon: "i-medal", label: "Performancetest", sub: "Bygningsstyrelsens milepæle" },
    { href: "/commissioning.html", icon: "i-gauge", label: "Commissioning", sub: "Bygningen virker som bestilt" },
    { href: "/aflevering.html", icon: "i-key", label: "Aflevering", sub: "Før-gennemgang og overgang til drift" },
    { href: "/raadgivning/bygherreraadgivning/", icon: "i-briefcase", label: "Bygherrerådgivning", sub: "Din uafhængige sparringspartner" },
    { href: "/teknisk-due-diligence.html", icon: "i-house-search", label: "Teknisk due diligence", sub: "Kend ejendommen før køb" },
    { href: "/eu-taksonomi.html", icon: "i-eu", label: "EU-taksonomi", sub: "Hvornår er en bygning grøn?" },
  ] },
  { title: "Rådgivningsområder", items: [
    { href: "/ikt.html", icon: "i-cube", label: "IKT", sub: "Strategisk IKT og projekt-IKT" },
    { href: "/raadgivning/konstruktioner/", icon: "i-beam", label: "Konstruktioner", sub: "Statik og bærende dele" },
    { href: "/raadgivning/installationsteknik/", icon: "i-pipe", label: "Installationsteknik", sub: "Varme, ventilation, VVS og el" },
    { href: "/raadgivning/energi-og-indeklima/", icon: "i-house-bolt", label: "Energi og indeklima", sub: "Lavt forbrug, godt indeklima" },
    { href: "/raadgivning/byggemodning/", icon: "i-map", label: "Byggemodning", sub: "Veje, kloak og forsyning" },
    { href: "/brandraadgivning.html", icon: "i-flame", label: "Brandrådgivning", sub: "Brandklasser og brandrådgivere" },
    { href: "/bygningssyn-vedligeholdelsesplan.html", icon: "i-clip-check", label: "Bygningssyn", sub: "Vedligeholdelsesplaner" },
    { href: "/hvad-koster-raadgivning.html", icon: "i-coins", label: "Hvad koster rådgivning?", sub: "Priser og honorarer" },
    { href: "/karriere.html", icon: "i-users", label: "Karriere", sub: "Uddannelse, specialer og løn" },
  ] },
  { title: "Regler og krav", items: [
    { href: "/nyt-i-byggeriet.html", icon: "i-calendar", label: "Nyt i byggeriet", sub: "Lovforslag og ændringer" },
    { href: "/bygningsreglementet.html", icon: "i-paragraph", label: "Bygningsreglementet", sub: "Overblik over BR18" },
    { href: "/ibrugtagning.html", icon: "i-door", label: "Færdigmelding og ibrugtagning", sub: "BR18 § 40, § 43 og BBR" },
    { href: "/energimaerke.html", icon: "i-energy-label", label: "Energimærke", sub: "Skalaen fra A til G" },
    { href: "/indeklima.html", icon: "i-heart", label: "Indeklima", sub: "Klasser og krav" },
    { href: "/klimakrav-lca.html", icon: "i-cycle", label: "Klimakrav og LCA", sub: "Grænseværdier for nybyggeri" },
    { href: "/entrepriseformer.html", icon: "i-handshake", label: "Entrepriseformer", sub: "Aftaler og AB 18" },
  ] },
];

export const NAV_LINKS: NavLink[] = [
  { href: "/raadgivning/", icon: "i-users", label: "Rådgivning" },
  { href: "/vaelg-raadgiver.html", icon: "i-compass", label: "Vælg rådgiver", cta: true },
  { href: "/ordbog.html", icon: "i-book", label: "Ordbog" },
  { href: "/om-os/", icon: "i-info", label: "Om siden" },
];

/** Ekstra grupper på sitemap-siden (ud over menuens grupper). Beskrivelsen hentes fra sidens metabeskrivelse. */
export const SITEMAP_EXTRA: { title: string; items: { href: string; icon: string; label: string }[] }[] = [
  { title: "Overblik og opslag", items: [
    { href: "/", icon: "i-house-bolt", label: "Forside" },
    { href: "/raadgivning/", icon: "i-users", label: "Rådgivning" },
    { href: "/ordbog.html", icon: "i-book", label: "Ordbog" },
    { href: "/hurtige-svar.html", icon: "i-bulb", label: "Hurtige svar" },
    { href: "/vaelg-raadgiver.html", icon: "i-compass", label: "Vælg rådgiver" },
  ] },
  { title: "Om siden", items: [
    { href: "/om-os/", icon: "i-info", label: "Om Rådgiverguiden" },
    { href: "/forslag.html", icon: "i-bulb", label: "Læserforslag" },
    { href: "/kontakt-os/", icon: "i-megaphone", label: "Kontakt" },
    { href: "/privatlivspolitik.html", icon: "i-shield", label: "Privatlivspolitik" },
    { href: "/sitemap.html", icon: "i-map", label: "Sitemap" },
  ] },
];
