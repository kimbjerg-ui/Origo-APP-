# Origo · sikkerhed og backend (intern, ikke til offentligheden)

Status ved gennemgang af koden den 9. december 2026.

## Gennemgået i koden (ok)
- Ingen hemmeligheder i koden eller git-historikken (nøgler, `service_role`, Anthropic-nøgle). `config.js` har tomme felter.
- Tekst fra andre brugere (gruppenavne, kort, filnavne, medlemmer) vises med `esc()` før den sættes ind i siden.
- Billeder fra filer sendes aldrig til serveren (kun tekst), og `Lav-Kort` kaldes gennem Supabase, ikke direkte.
- Sikkerhedsheaders og CSP ligger i `_headers` på grenen `cloudflare-pages`.

## Gennemgået i Supabase den 9. dec. 2026 (rettet)
- RLS er slået til på alle 13 tabeller, og reglerne følger `auth.uid()` eller gruppemedlemskab. Alt brugerdata slettes ved `slet_mig` (CASCADE). Region: EU (Irland). Storage bruges ikke.
- RETTET: loggede brugere kunne kalde `ai_tilbage()` og nulstille deres AI-grænse (10 pr. måned). Nu kun serveren (`ai_tael_for`/`ai_tilbage_for`), og `Lav-Kort` er opdateret (v5). Se `supabase/sikkerhedsrettelser-2026-12-09.sql`.
- RETTET: trigger-funktionerne `begrens`, `filer_kvote`, `origo_ping_trigger` kunne kaldes uden login.
- Tjekket: beta-tabellerne har allerede længdegrænser på alle felter. Gruppekoden (6 tegn, ca. 1 mia. kombinationer) kan i teorien gættes uden grænse, men en grænse kræver ændret fejlhåndtering i appen. Risikoen er lav og lad ligge indtil videre. "Leaked password protection" er slået fra (dashboard, kræver evt. Pro-plan).
- Bemærk: de gamle Supabase-nøgler (anon/service_role) udløber ved udgangen af 2026. `Lav-Kort` har reserve til de nye nøgler. Appens `config.js` skal have den nye publishable key, når den gamle lukkes.

## Ikke gennemgået endnu
SQL-filerne og Edge Function `Lav-Kort` ligger ikke i repoet. Derfor er følgende IKKE gennemgået:
1. Row Level Security og reglerne på alle tabeller → kør `supabase/sikkerhedstjek.sql`.
2. Funktionerne `opret_gruppe`, `join_gruppe`, `ny_kode`, `forlad_gruppe`, `slet_mig` (tjekker de `auth.uid()`?).
3. `Lav-Kort`: kræver den login, har den loft pr. bruger og pr. dag, og begrænser den størrelsen på teksten?
4. Fillager (Storage): er bøtter private?

## Gør i dashboards (kan ikke gøres fra koden)
- Supabase: Authentication → slå e-mailbekræftelse, rate limits og CAPTCHA til. Tilføj kun dine egne domæner under URL Configuration.
- Supabase: slå automatiske backups til og test en gendannelse. Vælg EU-region.
- Anthropic og Supabase: sæt udgiftsloft og alarmer.
- GitHub, Cloudflare, Supabase: tofaktorlogin. GitHub: slå secret scanning og Dependabot til.
- Kør `auto-slet.sql`. Indgå databehandleraftaler (DPA'er). Afklar alder/forældresamtykke.
- Skriv en kort plan for databrud (anmeldelse til Datatilsynet inden 72 timer).
