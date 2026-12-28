/**
 * Krypteret besked mellem kontakt-serveren (Cloudflare) og GitHub-maileren.
 * Repoet er offentligt, så beskeden krypteres, før den sendes til GitHub.
 * Nøgle: SHA-256 af hemmeligheden PAYLOAD_KEY. Algoritme: AES-256-GCM (12 bytes IV, 16 bytes tag sidst).
 * Bruger kun WebCrypto, så samme kode virker i Cloudflare Workers og Node.
 */

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  page: string;
  country: string;
  /** Tidspunkt (ms), hvor serveren godkendte beskeden. */
  ts: number;
}

export interface Sealed { v: 1; iv: string; data: string }

const toB64 = (b: Uint8Array) => btoa(String.fromCharCode(...b));
const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function keyFrom(secret: string, usage: 'encrypt' | 'decrypt'): Promise<CryptoKey> {
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret));
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, [usage]);
}

export async function seal(secret: string, msg: ContactMessage): Promise<Sealed> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await keyFrom(secret, 'encrypt');
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(msg)));
  return { v: 1, iv: toB64(iv), data: toB64(new Uint8Array(ct)) };
}

export async function open(secret: string, s: Sealed): Promise<ContactMessage> {
  if (s?.v !== 1 || typeof s.iv !== 'string' || typeof s.data !== 'string') throw new Error('ugyldigt format');
  const key = await keyFrom(secret, 'decrypt');
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(s.iv) }, key, fromB64(s.data));
  return JSON.parse(new TextDecoder().decode(pt)) as ContactMessage;
}
