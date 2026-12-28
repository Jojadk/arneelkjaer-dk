# Sikkerhed

Har du fundet en sikkerhedsfejl på arneelkjaer.dk (Rådgiverguiden), så skriv til os via
[kontaktsiden](https://arneelkjaer.dk/kontakt-os/) eller opret en privat sikkerhedsrapport under
fanen **Security → Report a vulnerability** i dette repository. Opret ikke et offentligt issue.

Se også [security.txt](https://arneelkjaer.dk/.well-known/security.txt).

## Hvad sitet gør for sikkerheden

- Statisk site: ingen database eller login. Den eneste serverdel er kontaktformularens Worker (`_src/worker`).
- Content Security Policy på alle sider: kun egne scripts og Googles annonce- og statistiktjenester.
- Ingen inline-scripts eller -handlere ud over ét, der er tilladt via hash.
- Skrifttyper hostes selv; ingen kald til Google Fonts.
- Referrer-politik `strict-origin-when-cross-origin` og `rel="noopener"` på eksterne links.
- Ingen sårbare filtyper udgives (ingen PHP, .env, databaser, backups eller logfiler); repoet er scannet for hemmeligheder.
- Scannere, der leder efter kendte sårbare stier (WordPress, PHP, .env, .git, phpMyAdmin m.m.), får en tom
  404-afvisning uden links, annoncer eller måling (`_src/client/probe.ts`).
- Ingen e-mailadresse på siden. Kontaktformularen sendes til en Cloudflare Worker, der kun accepterer Danmark, tjekker Turnstile, honeypot, minimumstid og et signeret regnestykke, rate-limiter pr. IP, krypterer beskeden og sender den til GitHub Actions, som sender mailen via SMTP. Logs i det offentlige repo viser aldrig beskedens indhold.
- Build: npm-pakker låst i `package-lock.json`, installeres uden install-scripts og auditeres.
  GitHub Actions er låst til commit-SHA og kører med mindst mulige rettigheder. Dependabot holder alt opdateret.

## Blokering før trafikken når sitet (valgfrit, Cloudflare)

GitHub Pages kan ikke blokere forespørgsler. Ligger domænet bag Cloudflare (gratis), kan denne
WAF-regel (Security → WAF → Custom rules, handling **Block**) stoppe scannere, før de når sitet:

```
(http.request.uri.path contains "/wp-") or (http.request.uri.path contains "xmlrpc")
or (http.request.uri.path contains ".php") or (http.request.uri.path contains "/.env")
or (http.request.uri.path contains "/.git") or (http.request.uri.path contains "phpmyadmin")
or (http.request.uri.path contains "/cgi-bin") or (http.request.uri.path contains "/.aws")
or (http.request.uri.path contains "/vendor/phpunit") or (http.request.uri.path contains "/actuator")
or (ends_with(http.request.uri.path, ".sql")) or (ends_with(http.request.uri.path, ".bak"))
or (ends_with(http.request.uri.path, ".zip"))
```
