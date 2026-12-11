# Sikkerhed

Har du fundet en sikkerhedsfejl på arneelkjaer.dk (Rådgiverguiden), så skriv til os via
[kontaktsiden](https://arneelkjaer.dk/kontakt-os/) eller opret en privat sikkerhedsrapport under
fanen **Security → Report a vulnerability** i dette repository. Opret ikke et offentligt issue.

Se også [security.txt](https://arneelkjaer.dk/.well-known/security.txt).

## Hvad sitet gør for sikkerheden

- Statisk site på GitHub Pages: ingen server, database, login eller formularer.
- Content Security Policy på alle sider: kun egne scripts og Googles annonce- og statistiktjenester.
- Ingen inline-scripts eller -handlere ud over ét, der er tilladt via hash.
- Skrifttyper hostes selv; ingen kald til Google Fonts.
- Referrer-politik `strict-origin-when-cross-origin` og `rel="noopener"` på eksterne links.
- E-mailadressen samles først i browseren, så den ikke kan høstes fra kildekoden.
- Build: npm-pakker låst i `package-lock.json`, installeres uden install-scripts og auditeres.
  GitHub Actions er låst til commit-SHA og kører med mindst mulige rettigheder. Dependabot holder alt opdateret.
