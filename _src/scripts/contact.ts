/**
 * Krypterer kontakt-e-mailen bag regnestykker skrevet med ord.
 * Adressen gemmes ALDRIG i klartekst i repoet eller på sitet; kun krypteret med svaret som nøgle.
 * Svaret gemmes ingen steder: den besøgende skal regne det, og hvert gæt koster
 * PBKDF2 med 600.000 iterationer, så automatisk gætteri bliver dyrt for spam-robotter.
 *
 *   CONTACT_EMAIL=ny@adresse.dk npm run contact
 *
 * Skriver data/contact.json. Kør igen, når e-mailen skal skiftes.
 */
import { createCipheriv, createHmac, pbkdf2Sync } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const email = process.env.CONTACT_EMAIL?.trim();
if (!email || !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) {
  console.error('Angiv e-mail: CONTACT_EMAIL=navn@domæne.dk npm run contact');
  process.exit(1);
}

export const ITERATIONS = 600_000;
const WORDS = ['nul', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten', 'tyve'];

// Faste, varierede regnestykker (deterministisk, så buildet giver samme output hver gang)
const QUESTIONS: [string, number][] = [];
let seed = 20261212;
const rnd = (n: number) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
while (QUESTIONS.length < 24) {
  const kind = rnd(3);
  const a = 2 + rnd(11), b = 2 + rnd(9);
  let q: string, ans: number;
  if (kind === 0) { q = `${WORDS[a]} plus ${WORDS[b]}`; ans = a + b; }
  else if (kind === 1) { const x = a + b; q = `${WORDS[Math.min(x, 20)]} minus ${WORDS[b]}`; ans = Math.min(x, 20) - b; }
  else { const x = 2 + rnd(4), y = 2 + rnd(5); q = `${WORDS[x]} gange ${WORDS[y]}`; ans = x * y; }
  if (!QUESTIONS.some(([qq]) => qq === q)) QUESTIONS.push([q, ans]);
}

const b64 = (b: Buffer) => b.toString('base64');
const derive = (label: string, q: string, len: number) => createHmac('sha256', email).update(label + q).digest().subarray(0, len);

const out = QUESTIONS.map(([q, ans]) => {
  const salt = derive('salt', q, 16);
  const iv = derive('iv', q, 12);
  const key = pbkdf2Sync(String(ans), salt, ITERATIONS, 32, 'sha256');
  const c = createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([c.update(email, 'utf8'), c.final(), c.getAuthTag()]);
  return { q: `Hvad er ${q}?`, s: b64(salt), i: b64(iv), c: b64(ct) };
});

const file = join(dirname(fileURLToPath(import.meta.url)), '../data/contact.json');
writeFileSync(file, JSON.stringify({ iterations: ITERATIONS, questions: out }, null, 1) + '\n');
console.log(`Kontakt: ${out.length} krypterede regnestykker skrevet til data/contact.json (e-mailen er ikke gemt i klartekst).`);
