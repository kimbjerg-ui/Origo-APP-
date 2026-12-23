# Origo (ren udgave)

Studieapp til sundhedsfaglige. Denne udgave viser kun indhold, der er afklaret rettighedsmæssigt, plus brugerens egne uploads.
Bygget fra kimbjerg-ui/Origo (variant: 'ren').

## Udgivelse på Cloudflare

- Workeren `origo-app` udgiver automatisk alt, der lægges på `main`: https://origo-app.kimbjerg.workers.dev
- Grenen `cloudflare-pages` bruges ikke længere (ændret 23. december 2026). Byg af prøveudgaver er slået fra.
- `wrangler.jsonc` er opsætningen, `_headers` er sikkerhedshovederne, og `.assetsignore` er filer, der ikke lægges ud.
- Den tidlige beta ligger i repoet `Origo` på GitHub Pages og må ikke ændres herfra. De to apps deler database i Supabase.

### Hvis Origo får sit eget domæne

1. Tilføj domænet under Workers → `origo-app` → Domains. Opdater derefter `hreflang`-links i `index.html` og `en/index.html` til det nye domæne.
2. Supabase → Authentication → URL Configuration: tilføj det nye domæne som Redirect URL. Betaen bruger samme projekt, så dens adresse skal blive stående.
