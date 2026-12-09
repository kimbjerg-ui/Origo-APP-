# Origo (ren udgave)

Studieapp til sundhedsfaglige. Denne udgave viser kun indhold, der er afklaret rettighedsmæssigt, plus brugerens egne uploads.
Bygget fra kimbjerg-ui/Origo (variant: 'ren').

## Hosting på Cloudflare Pages

1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → vælg dette repo.
2. Framework preset: None. Build command: (tom). Build output directory: `/`.
3. Production branch: `main`. Filen `_headers` giver sikkerhedshoveder (CSP, HSTS m.m.).
4. Tilføj eget domæne under Custom domains. Opdater derefter `hreflang`-links i `index.html` og `en/index.html` fra github.io til det nye domæne.
5. Supabase → Authentication → URL Configuration: tilføj det nye domæne som Site URL og Redirect URL.
