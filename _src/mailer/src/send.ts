/**
 * Kører i GitHub Actions, når kontakt-serveren sender en krypteret besked (repository_dispatch "kontakt").
 * Dekrypterer beskeden med PAYLOAD_KEY og sender den via SMTP til redaktionen.
 * Skriver ALDRIG navn, e-mail eller besked i loggen, fordi loggen i et offentligt repo kan ses af alle.
 *
 * Miljøvariabler (GitHub secrets): PAYLOAD_KEY, SMTP_USER, SMTP_PASS, MAIL_TO (valgfri), SMTP_HOST (valgfri), SMTP_PORT (valgfri)
 */
import { readFileSync } from 'node:fs';
import nodemailer from 'nodemailer';
import { open, type Sealed } from '../../worker/src/payload.ts';
import { buildMail, validate, type SmtpConfig } from './mail.ts';

function need(name: string): string {
  const v = process.env[name]?.trim();
  if (!v) throw new Error(`Mangler secret ${name}`);
  return v;
}

async function main() {
  const event = JSON.parse(readFileSync(need('GITHUB_EVENT_PATH'), 'utf8')) as { action?: string; client_payload?: Sealed };
  if (event.action !== 'kontakt' || !event.client_payload) throw new Error('Ikke en kontaktbesked');

  let msg;
  try {
    msg = validate(await open(need('PAYLOAD_KEY'), event.client_payload));
  } catch (e) {
    // Forkert nøgle, manipuleret eller gammel besked: afvis uden at vise indhold
    throw new Error(`Beskeden blev afvist (${(e as Error).message})`);
  }

  const user = need('SMTP_USER');
  const cfg: SmtpConfig = {
    host: process.env.SMTP_HOST?.trim() || 'smtp.mail.me.com',
    port: Number(process.env.SMTP_PORT?.trim() || 587),
    user,
    pass: need('SMTP_PASS'),
    to: process.env.MAIL_TO?.trim() || user,
  };

  // SMTP_HOST=dry-run bruges i test: mailen bygges, men sendes ikke
  const transport = cfg.host === 'dry-run' ? nodemailer.createTransport({ jsonTransport: true }) : nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.port === 465,
    requireTLS: cfg.port !== 465,
    auth: { user: cfg.user, pass: cfg.pass },
    connectionTimeout: 20000,
  });
  await transport.sendMail(buildMail(msg, cfg));
  console.log(`Kontaktmail sendt (emne: ${msg.subject}).`);
}

main().catch((e) => {
  console.error(`Fejl: ${(e as Error).message}`);
  process.exit(1);
});
