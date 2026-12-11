/**
 * Henter status på de lovforslag, som nyhederne følger, fra Folketingets åbne data (ODA).
 * Kører ved build i GitHub Actions. Fejler kaldet, beholdes den senest kendte status,
 * så sitet altid kan bygges.
 *
 *   npm run fetch
 *
 * API: https://oda.ft.dk/api (OData). Dokumentation: https://www.ft.dk/da/dokumenter/aabne_data
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NEWS, WATCH } from '../data/news';
import type { BillStatus } from '../build/types';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '../data/ft-status.json');
const BASE = 'https://oda.ft.dk/api';

interface OdaSag {
  id: number;
  nummer: string;
  titel: string;
  titelkort?: string;
  opdateringsdato: string;
  statusid: number;
  Sagsstatus?: { status: string };
  Periode?: { kode: string };
}

const key = (b: { nr: string; samling: string }) => `${b.samling}:${b.nr.replace(/\s+/g, '').toUpperCase()}`;

async function getJson<T>(url: string): Promise<T> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch(url, { headers: { Accept: 'application/json' }, signal: ctrl.signal });
    if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
    return (await r.json()) as T;
  } finally {
    clearTimeout(t);
  }
}

async function fetchBill(nr: string, samling: string): Promise<BillStatus | null> {
  const filter = encodeURIComponent(`nummer eq '${nr}'`);
  const url = `${BASE}/Sag?$filter=${filter}&$expand=Sagsstatus,Periode&$orderby=opdateringsdato desc&$format=json`;
  const data = await getJson<{ value: OdaSag[] }>(url);
  const sag = data.value.find((s) => s.Periode?.kode === samling);
  if (!sag) return null;
  const slug = nr.replace(/\s+/g, '').toLowerCase();
  return {
    nr,
    samling,
    title: sag.titelkort || sag.titel,
    status: sag.Sagsstatus?.status,
    updated: sag.opdateringsdato?.slice(0, 10),
    url: `https://www.ft.dk/samling/${samling}/lovforslag/${slug}/index.htm`,
  };
}

async function main() {
  const known: BillStatus[] = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : [];
  const byKey = new Map(known.map((b) => [key(b), b]));
  const wanted = new Map<string, { nr: string; samling: string }>();
  for (const x of [...NEWS, ...WATCH]) if (x.bill) wanted.set(key(x.bill), x.bill);

  let ok = 0;
  for (const [k, b] of wanted) {
    try {
      const s = await fetchBill(b.nr, b.samling);
      if (s) {
        byKey.set(k, { ...byKey.get(k), ...s, source: 'oda.ft.dk' } as BillStatus);
        ok++;
        console.log(`✓ ${b.nr} (${b.samling}): ${s.status}`);
      } else console.warn(`? ${b.nr} (${b.samling}) ikke fundet, beholder kendt status`);
    } catch (e) {
      console.warn(`! ${b.nr}: ${(e as Error).message}. Beholder kendt status.`);
    }
  }
  const list = [...byKey.values()].sort((a, b) => key(a).localeCompare(key(b)));
  writeFileSync(FILE, JSON.stringify(list, null, 1) + '\n');
  console.log(`Lovforslag: ${ok}/${wanted.size} opdateret fra Folketinget.`);
}

main();
