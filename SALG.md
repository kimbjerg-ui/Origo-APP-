# Origo: salg, lærerværktøj og tjeklister

Skrevet 24. dec. 2026. Priser og tal er skøn eller fra offentlige kilder og skal tjekkes igen, før de bruges.

## 1. Hvem sælger vi til?

Rækkefølge: studerende først, undervisere som døråbner, skolelicens til sidst.

- Studerende: kan købe selv uden udbud. Giver hurtig feedback.
- Undervisere: en gratis lærerkonto og en klassekode, så de kan prøve det med et hold.
- Skoler: større beløb, men langsomt salg. Kræver fagligt tjek, databehandleraftale og en kontaktperson. Professionshøjskoler køber ofte sammen.

Prisforslag (skøn): studerende cirka 249-349 kr. om året med en gratis grundversion. Skole cirka 50-150 kr. pr. studerende om året. Skolepris skal findes i en pilot.

## 2. Lærerværktøj, første version

Mål: underviseren kan se, hvad holdet har øvet, uden at se private oplysninger om den enkelte mere end nødvendigt.

1. Lærerkonto og hold. Underviseren opretter et hold og får en klassekode. Studerende skriver koden og kommer med i holdet.
2. Samtykke. Den studerende ser, hvad læreren kan se, og siger ja. Den studerende kan forlade holdet.
3. Holdoversigt. Antal aktive, antal gennemførte lektioner og øvelser pr. kapitel, og de emner med flest fejl. Som standard samlet for holdet, ikke pr. person.
4. Tildel. Læreren peger på kapitler eller øvelser, og holdet ser dem som "Opgaver fra din underviser" med en frist.
5. Eksport. En enkel oversigt (CSV eller PDF) til brug på læringsplatformen.
6. Senere: egne spørgsmål, så læreren kan skrive quiz til holdet.

Teknik: nye tabeller i Supabase (hold, medlemskab, samtykke, aktivitet) med rækkeniveau-sikkerhed. Læreren må kun læse det, de studerende har givet samtykke til.

## 3. Hvad en skole vil bede om

- Databehandleraftale. Origo er databehandler for skolen. Supabase (EU, Irland) og Cloudflare er underdatabehandlere. Skal skrives og underskrives.
- Oplysninger om, hvilke personoplysninger der gemmes, hvor længe, og hvordan man sletter en bruger.
- Fagligt tjek af indholdet af en navngiven underviser.
- Tilgængelighed og kontaktperson til support.
- Pris, kontraktperiode og hvad der sker ved opsigelse.

## 4. Fagligt tjek (til en fysioterapeut eller underviser)

- Kroppen: alle teksterne i bevægelserne (data/krop.js), især gangafvigelserne, smertefuld bue, Short foot, Abdominal hollowing og de to løft.
- Rolle-angivelser (agonist, synergist, antagonist) og nerver pr. muskel.
- Kapitlet Hjælpemidler i hverdagen (ergoterapeut).
- Medicinregneren (sygeplejerske eller underviser i medicinregning).

## 5. Det kun ejeren kan gøre

- Oprette CVR og tjekke moms, a-kasse og forsikring.
- Oprette betalingskonto (fx Stripe) og give den videre til mig uden at skrive nøgler i chatten.
- Varemærkesøgning på "Origo".
- En time hos en jurist (se Åbne punkter i RETTIGHEDER.md).
