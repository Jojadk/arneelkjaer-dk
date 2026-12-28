# Kontakt-server (Cloudflare Worker)

Kontaktformularen på arneelkjaer.dk sender beskeder hertil. Workeren:

1. tillader kun forespørgsler fra arneelkjaer.dk (CORS),
2. tillader kun besøgende fra Danmark (`request.cf.country`),
3. begrænser til 5 afsendelser pr. minut pr. IP,
4. afviser robotter med et skjult felt (honeypot) og en minimumstid, der ligger i det signerede token,
5. tjekker Cloudflare Turnstile (bot-tjek uden cookies),
6. tjekker regnestykket (svaret gemmes ikke, kun en HMAC-signatur, der udløber efter 15 minutter),
7. sender beskeden som e-mail til redaktionen via Resend (standard) eller Cloudflare Email Routing, med afsenderen som svaradresse.

Redaktionens e-mail findes kun som hemmelighed (`MAIL_TO`) i Workeren, aldrig på siden eller i repoet.

```bash
npm ci
npm run typecheck
npm test            # 16 test uden Cloudflare (Turnstile og mail simuleres)
npx wrangler deploy --dry-run
```

Udgives automatisk af `.github/workflows/worker.yml`, når secrets er sat.
