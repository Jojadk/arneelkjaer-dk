/** Typer for indholdsdata (ordbog og hurtige svar). */
export interface GlossaryEntry {
  /** Anker-id i ordbogen, fx "bbr". */
  id: string;
  term: string;
  /** Ikon fra /assets/icons.svg */
  icon: string;
  /** Forklaring i HTML; må slutte med et "Læs mere"-link. */
  def: string;
}

export interface QaItem { id: string; q: string; /** HTML */ a: string; more?: { href: string; label: string } }
export interface QaGroup { id: string; title: string; items: QaItem[] }
