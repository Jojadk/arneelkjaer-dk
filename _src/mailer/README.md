# GitHub-mailer

Sender kontaktformularens beskeder som e-mail. Kører i workflowet `.github/workflows/kontaktmail.yml`,
når kontakt-serveren (`_src/worker`) sender en krypteret besked (repository_dispatch `kontakt`).

1. Dekrypterer beskeden med `PAYLOAD_KEY` (samme nøgle som serveren).
2. Validerer den igen (navn, e-mail, længde, alder under 1 time, kun egne sideadresser).
3. Sender den via SMTP (standard iCloud: `smtp.mail.me.com:587`) med afsenderen som svaradresse.

Loggen i det offentlige repo viser aldrig navn, e-mail eller besked, kun emnet.

```bash
npm ci
npm run typecheck
npm test     # 5 test uden rigtig SMTP
```
