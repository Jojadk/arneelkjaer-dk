/**
 * Bygger og sender kontaktmailen. Bruges af send.ts (GitHub Actions) og af testene.
 * Beskeden er allerede tjekket af kontakt-serveren; her valideres den igen, før den sendes.
 */
import type { ContactMessage } from '../../worker/src/payload.ts';

export interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  /** Modtager. Standard: samme som user. */
  to: string;
}

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,}$/;
const MAX_AGE_MS = 60 * 60 * 1000;
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, ' ').trim();

/** Kaster en fejl, hvis beskeden ikke ser ud som noget, kontakt-serveren har godkendt. */
export function validate(m: ContactMessage, now = Date.now()): ContactMessage {
  if (typeof m !== 'object' || !m) throw new Error('tom besked');
  const name = oneLine(String(m.name ?? '')).slice(0, 100);
  const email = String(m.email ?? '').trim();
  const subject = oneLine(String(m.subject ?? 'Andet')).slice(0, 60);
  const message = String(m.message ?? '').slice(0, 5000);
  if (name.length < 2) throw new Error('navn mangler');
  if (!EMAIL_RE.test(email)) throw new Error('ugyldig e-mail');
  if (message.trim().length < 10) throw new Error('besked for kort');
  if (!Number.isFinite(m.ts) || now - m.ts > MAX_AGE_MS || m.ts - now > 5 * 60 * 1000) throw new Error('besked for gammel');
  const page = /^https:\/\/arneelkjaer\.dk\/[A-Za-z0-9\-_/.#?=&%]*$/.test(m.page ?? '') ? m.page : '';
  const country = /^[A-Z]{2}$/.test(m.country ?? '') ? m.country : '';
  return { name, email, subject, message, page, country, ts: m.ts };
}

export function buildMail(m: ContactMessage, cfg: SmtpConfig) {
  const lines = [
    'Ny besked fra kontaktformularen på arneelkjaer.dk',
    '',
    `Navn:   ${m.name}`,
    `E-mail: ${m.email}`,
    `Emne:   ${m.subject}`,
    ...(m.page ? [`Side:   ${m.page}`] : []),
    ...(m.country ? [`Land:   ${m.country}`] : []),
    `Sendt:  ${new Date(m.ts).toLocaleString('da-DK', { timeZone: 'Europe/Copenhagen' })}`,
    '',
    m.message,
    '',
    '--',
    'Svar direkte på denne mail for at svare afsenderen.',
  ];
  return {
    from: { name: 'Rådgiverguiden kontaktformular', address: cfg.user },
    to: cfg.to,
    replyTo: { name: m.name, address: m.email },
    subject: `[Rådgiverguiden] ${m.subject}`,
    text: lines.join('\n'),
    headers: { 'X-Raadgiverguiden': 'kontaktformular' },
  };
}
