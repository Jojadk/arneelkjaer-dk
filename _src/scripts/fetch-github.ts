/**
 * Henter godkendte læserforslag og rettelser fra GitHub (issues med label "vist").
 * Kun titel, status, stemmer (👍) og dato bruges; brødteksten vises aldrig på sitet.
 * Bruger GITHUB_TOKEN i Actions; fejler kaldet, beholdes de senest kendte data.
 *
 *   npm run fetch
 */
import { existsSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../data/site';
import type { Suggestion } from '../build/types';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '../data/github.json');

interface GhIssue {
  number: number;
  title: string;
  state: 'open' | 'closed';
  state_reason?: 'completed' | 'not_planned' | 'reopened' | 'duplicate' | null;
  labels: { name: string }[];
  reactions?: { '+1': number };
  comments: number;
  created_at: string;
  closed_at?: string | null;
  html_url: string;
  body?: string | null;
  pull_request?: unknown;
}

/** Fjerner "Forslag: " / "Rettelse: " og begrænser længden. */
function cleanTitle(t: string): string {
  return t.replace(/^\s*(forslag|rettelse)\s*:\s*/i, '').replace(/\s+/g, ' ').trim().slice(0, 140);
}

/** Finder sidens adresse i formularens felt "side", men kun hvis den peger på vores eget domæne. */
function pageFromBody(body?: string | null): string | undefined {
  const m = body?.match(/https:\/\/arneelkjaer\.dk\/[A-Za-z0-9\-_/.#]*/);
  return m?.[0];
}

async function main() {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'raadgiverguiden-build' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const r = await fetch(`https://api.github.com/repos/${SITE.repo}/issues?labels=vist&state=all&per_page=100`, { headers });
    if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
    const issues = (await r.json()) as GhIssue[];
    const list: Suggestion[] = issues
      .filter((i) => !i.pull_request && i.state_reason !== 'not_planned' && i.state_reason !== 'duplicate')
      .map((i) => {
        const names = i.labels.map((l) => l.name);
        const type = names.includes('rettelse') ? 'rettelse' : 'forslag';
        return {
          number: i.number,
          type,
          title: cleanTitle(i.title),
          status: i.state === 'closed' ? 'lavet' : 'aaben',
          votes: i.reactions?.['+1'] ?? 0,
          comments: i.comments,
          created: i.created_at.slice(0, 10),
          ...(i.closed_at ? { closed: i.closed_at.slice(0, 10) } : {}),
          url: i.html_url,
          ...(type === 'rettelse' && pageFromBody(i.body) ? { side: pageFromBody(i.body) } : {}),
        } satisfies Suggestion;
      })
      .sort((a, b) => b.votes - a.votes || b.created.localeCompare(a.created));
    writeFileSync(FILE, JSON.stringify(list, null, 1) + '\n');
    console.log(`Læserforslag: ${list.length} hentet fra GitHub.`);
  } catch (e) {
    console.warn(`! GitHub: ${(e as Error).message}. Beholder kendte forslag.`);
    if (!existsSync(FILE)) writeFileSync(FILE, '[]\n');
  }
}

main();
