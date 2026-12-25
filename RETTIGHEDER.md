# Rettigheder og kilder i Origo (ren udgave)

Sidst gennemgået: 10. december 2026. Dette er et arbejdsdokument, ikke juridisk rådgivning. Alt indhold i den rene variant skal kunne bruges kommercielt, fordi appen på sigt skal tage betaling.

Hvad der vises styres af `data/ren.js` (kapitler, 3D, Gray, OpenStax) og `config.js` (`variant: 'ren'`, `kpMateriale: false`). Hvad der krediteres står i `data/credits.js` (kreditsiden `#kreditering`) og i fodnoten i `app.html`. De tre steder skal altid sige det samme.

## Regler

- Nye tekster skrives selv på dansk. Bøger bruges kun som faglig reference.
- Billeder kommer kun fra grønne kilder eller tegnes selv.
- Et billede flyttes først ind, når kilde, ophav og licens er skrevet i `data/credits.js` fil for fil.
- CC BY-NC og CC BY-NC-SA er røde. CC BY-SA er gul: brugbar, men kopierede dele skal deles på samme vilkår.
- Skolens materiale (`data/privat.bin`) bruges ikke i den rene variant.

## Grønne kilder (vises i appen)

| Kilde | Licens | Bruges til | Status i appen |
|---|---|---|---|
| Servier Medical Art | CC BY 4.0 | 107 illustrationer, markører på 16 | Vises. Kreditering på kreditsiden og i fodnoten |
| Health Icons | CC0 | 8 ikoner på forsiden | Vises. Kreditering ikke påkrævet, nævnt alligevel |
| Gray's Anatomy (1918) | Offentligt domæne | 131 plancher i brug (140 filer i `img/`) | Vises fra 10. dec. 2026 (`gray: true`). Se tjek nedenfor |
| BodyParts3D | CC BY 4.0 | Grundlag for 3D-modeller | Vises. Krediteret |
| Egne tekster, quizzer og SVG-diagrammer | Origo | Alle kapitler, også XV Biomekanik, XVII Biokemi og metabolisme, XVIII Hygiejne og smitteforebyggelse og XIX Forflytning og løft samt XVI Øvelsesbibliotek (11. dec. 2026) | Vises |

### Tjek af Gray-plancherne (10. dec. 2026)

Alle 140 filer `img/g*.webp` (131 af dem er i brug) er gennemset som kontaktark. Alle ligner tegninger fra Gray, Anatomy of the Human Body, 20. udgave (1918), med og uden farvelægning. Stikprøve: `g235.webp` stemmer med Fig. 235, Right hip bone, external surface. Henry Gray døde i 1861, og bogen udkom i 1918, så den er også udløbet uden for USA. Commons og Picryl markerer filerne som offentligt domæne.

Det der ikke er gjort: hver fil er ikke sammenlignet pixel for pixel med Commons-originalen, og filnavnet er nummeret på figuren, ikke en kildeangivelse. Skal det dokumenteres fuldt ud, kan Commons-filnavnet (Gray235.png osv.) skrives ind i `data/credits.js` pr. planche.

## Gule kilder (vises ikke uden videre)

| Kilde | Licens | Bruges til | Status |
|---|---|---|---|
| Open3DModel (AnatomyTOOL) | CC BY-SA 4.0 | 3D-modeller | Vises. De ændrede modeller deles under CC BY-SA, se `3d/LICENSE.md` |
| Z-Anatomy | CC BY-SA 4.0 | Tre muskelgrupper i `ryg.glb` | Vises. Samme vilkår som ovenfor |
| Human Physiology (LibreTexts) | Modstridende oplysninger | Ikke brugt | Venter. Tjek bogens "Detailed Licensing" side |
| Guelph og Ottawa lab-manual | Pr. billede | Ikke brugt | Hvert billede skal tjekkes for sig |
| Oregon State, Anatomy & Physiology 2e | CC BY-SA, afledt af OpenStax | Ikke brugt | Venter på jurist |

## Røde og afviste kilder (vises ikke)

| Kilde | Licens eller grund |
|---|---|
| OpenStax Anatomy & Physiology 2e | CC BY-NC-SA 4.0 på OpenStax' egen forside (tjekket 10. dec. 2026). Forsiden angiver også, at kommercielle aktører skal kontakte OpenStax, og at bogen ikke må bruges i generative AI-tjenester uden skriftlig tilladelse. `openstax: false` i `data/ren.js` |
| OpenStax Concepts of Biology | CC BY-NC-SA 4.0 (tjekket 10. dec. 2026) |
| OpenStax Microbiology | CC BY-NC-SA 4.0 og forbud mod brug i AI-modeller uden skriftlig tilladelse (tjekket 11. dec. 2026 på bogens forord). Min tidligere antagelse om CC BY var forkert |
| OpenStax Biology 2e | CC BY-NC-SA 4.0 og samme AI-forbud på bogens forord (tjekket 11. dec. 2026). Ældre udgaver og afledte værker kan stå som CC BY, men er ikke afklaret |
| OpenStax Introduction to Behavioral Neuroscience | CC BY-NC-SA 4.0 |
| UW Physiology | Ikke fundet, eller "All Rights Reserved" |
| Skolens materiale (`privat.bin`) | Ikke ryddet. `kpMateriale: false` |
| Fundamentals of Biochemistry (Jakubowski/Flatt) | CC BY-NC-SA 4.0 (LibreTexts, tjekket 10. dec. 2026) |
| Cell Biology, Genetics and Biochemistry for Pre-Clinical Students | CC BY-NC-SA 4.0 |
| Human Biology (Wakim & Grewal) | LibreTexts: "Applicable Restrictions: Noncommercial" |
| Digital Histology (VCU) | CC BY-NC-SA 4.0 |
| Histology Atlas for Anatomy and Physiology (Bich) | CC BY-NC-ND 4.0 |
| Foundations of Neuroscience (Henley, MSU), Open Neuroscience Initiative | CC BY-NC-SA og CC BY-NC |
| Anatomical Illustrations, Biology 351 (Iowa State) | CC BY-NC-SA 3.0 |
| Anatomy Quizbook | CC BY-NC-ND |

## Kandidater til næste kapitler (kun reference, intet kopieret)

| Kapitel | Kandidat | Licens | Forbehold |
|---|---|---|---|
| Neurovidenskab | Neuroscience: Canadian Open Textbook (Ju) | CC BY 4.0 | "Except where otherwise noted". Figurerne har ingen enkeltlicens angivet, så tjek hver figur |
| Biomekanik | Biomechanics of Human Movement (Hamm, Douglas College) | CC BY 4.0 | Afledt af OpenStax College Physics (2016). Ingen samlet billedliste |
| Anatomi (billeder) | Visible Human Project (NLM) | Offentligt domæne | Skive- og scanningsbilleder, ikke tegninger |
| Biokemi | Ingen ren kilde fundet | | "Human Biochemistry" (LibreTexts) som CC BY er kun set i en vejledning, ikke på bogen selv. Elsevier-bogen af samme navn er kommerciel |
| Histologi | Ingen ren kilde fundet | | Open Histology (Galway) er CC BY, men afledt af OpenStax 2013 |
| Anatomy Illustrations (cirka 300 tegninger) | Kataloger skriver CC BY | | Selve kilden og forfatteren er ikke fundet. Bruges ikke endnu |

## Åbne punkter

1. Privatlivssiden nævner nu Cloudflare som levering af appen (tjekket 24. dec. 2026). Mangler stadig: en databehandleraftale med Supabase og Cloudflare i dokumentationen til skoler. Supabase-projektet ligger i EU (eu-west-1, Irland).
2. OpenStax: afgør, om figurerne skal bruges. Se vejen i samtalen. Indtil da er de slået fra.
3. Tilladelse fra skolen til materialet i `privat.bin` (kun betaen).
4. Kilde til muskeldata.
5. Jurist (en time): OpenStax' ældre CC BY-udgaver og afledte værker, CC BY-SA på 3D-modellerne, Oregon State.
6. A-kasse, CVR, moms, Stripe og varemærkesøgning på "Origo".
7. Ikke testet: en rigtig telefon, Lighthouse, lektionsvisningen med de nye knapper og lektion III i Klinisk fysiologi.

## Kilder til dette dokument (tjekket 10. dec. 2026)

- OpenStax: https://openstax.org/books/anatomy-and-physiology-2e/pages/preface og https://openstax.org/books/concepts-biology/pages/preface
- Gray 1918 på Commons: https://commons.wikimedia.org/wiki/Gray%27s_Anatomy
- LibreTexts, Fundamentals of Biochemistry: https://bio.libretexts.org/Bookshelves/Biochemistry/Fundamentals_of_Biochemistry_%28Jakubowski_and_Flatt%29
- Neuroscience (Ju): https://ecampusontario.pressbooks.pub/neuroscience/
- Biomechanics of Human Movement: https://pressbooks.bccampus.ca/humanbiomechanics
- Digital Histology: https://scholarscompass.vcu.edu/oacc/9

## Nye kapitler 11. dec. 2026 (XVII, XVIII, XIX)

Tekster skrevet af Claude som Origos egne, på dansk og engelsk. Tegningerne (`img/d-atp`, `d-glukose`, `d-forbraending`, `d-smittekaede`, `d-fem-oejeblikke`, `d-smittevej`, `d-loft-arm`, `d-forflytning-valg`, `d-forebyg`, alle `.svg`) er tegnet med kode og indeholder ingen kopierede elementer. Kapitlerne gengiver faglige hovedlinjer og kopierer ingen formuleringer.

Faglig reference (kun som baggrund, intet kopieret): standardlærebøger i human fysiologi og biokemi, WHO's retningslinjer for håndhygiejne (de fem øjeblikke), Statens Serum Instituts og Sundhedsstyrelsens hygiejnevejledninger og Arbejdstilsynets vejledninger om manuelt arbejde.

Ikke gjort: en faglig gennemgang af en kyndig person (fx en sygeplejerske eller en klinisk biokemiker). Det anbefales, før kapitlerne bruges i betalt undervisning. Kapitlerne XVIII og XIX er undervisning og ikke instruktioner til en bestemt patient.


## Mikrobiologi og infektion (XX), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-mikrober`, `d-forsvar` og `d-resistens` (`.svg`) er tegnet med kode og indeholder ingen kopierede elementer. Der er ikke hentet tekst eller figurer fra OpenStax Microbiology eller Biology 2e, da begge er CC BY-NC-SA.

Faglig reference (kun som baggrund, intet kopieret): Statens Serum Instituts og Sundhedsstyrelsens vejledninger om infektion, antibiotika og vaccination samt WHO's materiale om antimikrobiel resistens.

Ikke gjort: faglig gennemgang af en kyndig person (fx en sygeplejerske eller klinisk mikrobiolog) før betalt brug.

## Kilder undersøgt til mere indhold, 11. dec. 2026

| Kilde | Licens og vurdering |
|---|---|
| Open RN (Chippewa Valley Technical College), fx Nursing Fundamentals | Grøn. CC BY 4.0 "except where otherwise noted" (tjekket på bogens side). Kræver kreditering og angivelse af ændringer. Amerikansk praksis, så tekst skal tilpasses dansk praksis. Hvert billede tjekkes for sig. Ikke brugt endnu |
| NIH BioArt Source | Grøn med forbehold. Vilkårene siger gratis til alle formål inkl. kommercielle. Kreditlinje: "Illustration from NIAID NIH BioArt Source (bioart.niaid.nih.gov/bioart/###)". Licensen skal tjekkes pr. billede. Ikke brugt endnu |
| Wellcome Collection | Gul. Mange værker er Public Domain Mark eller CC BY 4.0, men tjekkes pr. værk. Ikke brugt endnu |
| Applied Human Anatomy (Virginia Tech) | Gul. CC BY 4.0 kun set i en tredjepartsliste. Skal tjekkes på bogens egen side |
| Åbne bøger til ergoterapi, radiografi, tandpleje og jordemødre | Rød. Dem, der er fundet, er CC BY-NC eller CC BY-NC-SA, eller licensen er uklar |
| NCBI Bookshelf | Kunne ikke læses (adgangskontrol). Omgås ikke. Tjekkes manuelt, hvis den bruges |

## Nervesystem og sanser (XXI) og Vitale tegn og observation (XXII), 11. dec. 2026

Tekster skrevet af Claude som Origos egne, på dansk og engelsk. Tegningerne `img/d-nervecelle`, `d-nervesystem`, `d-refleksbue`, `d-puls-tryk`, `d-tre-tegn` og `d-sbar` (`.svg`) er tegnet med kode og indeholder ingen kopierede elementer. Der er ikke hentet tekst eller figurer fra OpenStax (CC BY-NC-SA).

Faglig reference (kun som baggrund, intet kopieret): standardlærebøger i fysiologi, neurologi og sygepleje samt almindelig klinisk praksis.

Bevidst valgt: kapitlet om vitale tegn angiver ingen talgrænser for normalt, fordi grænser, målemetoder og meldekriterier aftales på den enkelte arbejdsplads. Kapitlet henviser til stedets egne instrukser.

Ikke gjort: faglig gennemgang af en kyndig person (fx en sygeplejerske eller neurolog) før betalt brug. Især XXII bør gennemgås af en sygeplejerske.

## Fem kapitler åbnet i den rene variant, 11. dec. 2026

Åbnet i `data/ren.js`: VIII Hjerte, lunger og kredsløb (`kredslob`), IX Fysiologi under arbejde (`fysiologi`), X Patologi og farmakologi (`patologi`), XI Fordøjelse og ernæring (`fordoejelse`) og XII Farmakologi (`farmakologi`).

Grundlag: filhovederne siger, at tekst og diagrammer er skrevet af Origo, og at plancherne er Gray (1918, offentligt domæne). Der er søgt efter OpenStax, Servier og andre kilder i filerne uden fund, og alle egne diagrammer og Gray-filer findes i `img/`. Det er en gennemgang af filerne, ikke en uafhængig kontrol af hver sætning.

OpenStax-plancher fjernes automatisk i den rene variant (`os-...`, 10 i kredsløb og 11 i fysiologi). `app.js` fjerner nu plancher, der ikke findes, fra lektionerne. Lektionerne er derfor uden de figurer og er ikke ændret i øvrigt. Egne erstatningstegninger kan laves senere.

Farmakologi indeholder links til Medicin.dk som henvisning. Teksten er skrevet af Origo, har ingen doser, og siderne er ikke kopieret.

Ikke gjort: faglig gennemgang. Patologi indeholder genoplivning og farmakologi medicin, så begge skal gennemgås af en kyndig person, før betalt brug.

Stadig skjult: de anatomiske kapitler (Bevægelser, Knogler, Skulder, Albue, Hofte, Fod, Ryg). Åbent punkt 4 (kilde til muskeldata) skal afklares først.

## Nyre, væske og hormoner (XXIII), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-nefron`, `d-vaeskerum`, `d-kirtler` og `d-feedback` (`.svg`) er tegnet med kode og indeholder ingen kopierede elementer.

Tal og hovedlinjer er faktatjekket mod NIDDK (offentligt domæne i USA, kilde skal angives ved gengivelse; vi gengiver ikke tekst), Sundhed.dk (ca. 180 liter filtrat og 1-2 liter urin i døgnet) og Lex (nyrefunktion og GFR). Intet er kopieret. Der er ikke hentet tekst eller figurer fra OpenStax (CC BY-NC-SA).

Ikke gjort: faglig gennemgang af en kyndig person (fx en sygeplejerske eller læge) før betalt brug. Kapitlet angiver ingen talgrænser for blodprøver eller medicin.

## Psykologi og kommunikation (XXIV), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-kommunikation`, `d-samtale`, `d-stress` og `d-forandring` (`.svg`) er tegnet med kode og indeholder ingen kopierede elementer.

Indholdet er almindeligt kendte modeller i sundhedsfaglig kommunikation (afsender-budskab-modtager, åbne spørgsmål, aktiv lytning, stress som ubalance mellem krav og ressourcer, forandringens trin, motiverende samtale), skrevet i egne ord. Ingen tekst eller figurer er kopieret, og intet er hentet fra OpenStax (CC BY-NC-SA). Modellernes navne og idéer er ikke ophavsretligt beskyttede, men vi bruger ikke andres formuleringer eller figurer.

Ikke gjort: faglig gennemgang af en psykolog eller sygeplejerske før betalt brug. Kapitlet er undervisning og ikke behandling; det henviser til 112, læge og lægevagt ved akut krise.

## Etik, jura og patientrettigheder (XXV), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-etik`, `d-samtykke` og `d-uheld` (`.svg`) er tegnet med kode.

Faktatjekket mod sundhedslovens regler om informeret samtykke (retsinformation.dk, §§ 15 ff.) og sundhed.dk/borger.dk om samtykke, tavshedspligt og klagevejene. Intet er kopieret. Teksten holder sig til hovedlinjer og henviser til gældende lovtekst og stedets instrukser, fordi reglerne ændrer sig (fx er der lovforslag om rapportering af utilsigtede hændelser og klageadgang). Detaljer om hvem der kan samtykke for børn og inhabile er med vilje ikke gengivet.

Ikke juridisk rådgivning. Ikke gjort: gennemgang af jurist eller underviser før betalt brug (indgår i "jurist-timen").

## Videnskabelig metode og evidens (XXVI), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-evidens`, `d-forsoeg` og `d-kritisk` (`.svg`) er tegnet med kode.

Almindeligt kendte begreber i evidensbaseret praksis (evidenspyramide, PICO, randomisering, blinding, bias, relativ og absolut risiko, p-værdi, konfidensinterval, peer review), skrevet i egne ord. Ingen tekst eller figurer er kopieret. Ingen tal fra bestemte studier er brugt; eksemplerne er opdigtede og markeret som sådan.

Ikke gjort: faglig gennemgang af en underviser i metode/statistik før betalt brug.

## Folkesundhed og forebyggelse (XXVII), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-forebyggelse`, `d-bestemmere` og `d-kram` (`.svg`) er tegnet med kode.

Faktatjekket mod Sundhedsstyrelsen (anbefalinger om fysisk aktivitet fra 2023: mindst 30 min. dagligt for voksne; alkohol 10-4), borger.dk (motionsråd), Lex (alkohol) og Den Nationale Sundhedsprofil (hovedtendenser). Intet er kopieret. Kun få tal er med, og teksten henviser til sst.dk for de nyeste anbefalinger, fordi de opdateres.

Ikke gjort: faglig gennemgang før betalt brug.

## Genetik (XXVIII), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-dna`, `d-arv` og `d-genklinik` (`.svg`) er tegnet med kode.

Grundbegreber faktatjekket mod NHGRI (genome.gov) og CDC (46 kromosomer i 23 par, to alleler pr. gen, dominant arv 50 %, recessiv arv 25 % når begge forældre er bærere). Intet er kopieret, og intet er hentet fra OpenStax (CC BY-NC-SA). Kapitlet giver ingen genetisk rådgivning og henviser til læge og klinisk genetik.

Ikke gjort: faglig gennemgang før betalt brug.

## Akut og førstehjælp (XXIX), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-foerstehjaelp`, `d-hlr`, `d-bevidstloes` og `d-genkend` (`.svg`) er tegnet med kode.

Faktatjekket mod Dansk Råd for Genoplivning / ERC Guidelines 2025 (ring 112 ved bevidstløshed, 30:2, 100-120 tryk i minuttet, 5-6 cm), Dansk Cardiologisk Selskabs NBV, sundhed.dk (stabilt sideleje, blødning) og Falcks førstehjælpsprincipper (tre hovedpunkter). Intet er kopieret. Kapitlet står kun for de bærende hovedlinjer og henviser til kursus og genoplivning.dk, fordi retningslinjerne opdateres cirka hvert femte år.

Ikke gjort: gennemgang af en førstehjælpsinstruktør eller læge før betalt brug. Det er særligt vigtigt her, fordi fejl kan koste liv. Kapitlet er mærket "erstatter ikke et kursus".

## Ernæring og sundhed (XXX), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-energi`, `d-kostraad` og `d-undernaering` (`.svg`) er tegnet med kode. Kostrådscirklen er tegnet på ny som simple søjler uden Fødevarestyrelsens grafik eller logo. Søjlernes længde er kun vejledende. Fødevarestyrelsens egne materialer må ikke ændres, og vi bruger dem ikke.

Faktatjekket mod Fødevarestyrelsen (De officielle Kostråd 2021, seks fødevaregrupper), Nordic Nutrition Recommendations 2023 via sundhed.dk (mættet fedt højst 10 E %, ældre 15-20 E % protein) og Sundhedsstyrelsens vejledning om underernæring og NRS-2002. Intet er kopieret. Energiværdier (4/4/9 kcal pr. g) er almen viden.

Ikke gjort: gennemgang af en klinisk diætist før betalt brug.

## Blod og immunsystem (XXXI), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-blodceller`, `d-immun` og `d-blodtype` (`.svg`) er tegnet med kode.

Faktatjekket mod Sundhed.dk (hæmoglobin, immunsystemet, blodtyper/AB0, rhesus) og Lex (blodtyper og immunitet). Danske Hb-intervaller siden 2013: kvinder 117-153 g/L, mænd 134-170 g/L (offentliggjort i Biochemia Medica 2017). Fordeling af blodtyper i Danmark er fra Lex. Intet er kopieret.

Ikke gjort: faglig gennemgang af bioanalytiker eller læge før betalt brug. Referenceintervaller varierer mellem laboratorier.

## Kemi for sundhedsfag (XXXII), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-atomer`, `d-ph` og `d-organisk` (`.svg`) er tegnet med kode. Almen kemi er stabil basisviden. Blodets pH (7,35-7,45), kulsyre/bikarbonat-bufferen og acidose/alkalose er faktatjekket mod Sundhed.dk og Lex. Intet er kopieret.

Ikke gjort: faglig gennemgang af en kemi- eller bioanalytikerunderviser før betalt brug.

## Laboratorieteknik og kvalitetssikring (XXXIII), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-proevensvej`, `d-kvalitet` og `d-lab` (`.svg`) er tegnet med kode.

Faktatjekket mod Sundhed.dk (patientforberedelse, prøvetagning og prøvehåndtering; blodprøvetagning i almen praksis) og Ugeskrift for Læger (præanalytiske fejl). Præcision, rigtighed, kontrolkort og Lambert-Beer er standard laboratoriemetode. Intet er kopieret.

Ikke gjort: gennemgang af en bioanalytiker. Laboratoriets egne instrukser går altid forud.

## Hæmostase og klinisk biokemi (XXXIV), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-haemostase`, `d-koag` og `d-nyrekem` (`.svg`) er tegnet med kode.

Faktatjekket mod Lex (hæmostase, blodkoagulation, nyrefunktionstest) og Sundhed.dk (INR, blødningstendens, kreatinin, eGFR og stadier af kronisk nyresygdom). Intet er kopieret. APTT beskrives efter almindelig laboratorieviden.

Ikke gjort: gennemgang af bioanalytiker eller læge før betalt brug. Doser og INR-mål er ikke med, de fastsættes af lægen.

## Strålefysik og strålebeskyttelse (XXXV), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-straaling`, `d-dosis` og `d-beskyttelse` (`.svg`) er tegnet med kode.

Faktatjekket mod Lex (røntgenstråling, røntgenundersøgelse, billeddannelsen) og strålebeskyttelsesloven (lov nr. 23 af 15. januar 2018, retsinformation.dk) samt Sundhedsstyrelsens vejledninger (berettigelse, optimering, dosisgrænser). Tal for dosisgrænser og baggrundsstråling er med vilje udeladt, fordi de ændres. Intet er kopieret.

Ikke gjort: gennemgang af en radiograf eller stråle­fysiker før betalt brug.

## Billeddiagnostiske metoder (XXXVI), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-ct`, `d-mr` og `d-metode` (`.svg`) er tegnet med kode.

Faktatjekket mod Lex (CT-scanning, MR-scanning, ultralydsscanning) og Sundhed.dk (CT og kontraststoffer, MR-skanninger, ultralyd) samt Ugeskrift for Læger (ultralyd hos børn). Intet er kopieret.

Ikke gjort: gennemgang af en radiograf eller radiolog før betalt brug. Kontrast- og MR-sikkerhed følger altid stedets procedurer.

## Snitanatomi (XXXVII), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-planer`, `d-snit` og `d-graatoner` (`.svg`) er tegnet med kode. Faktagrundlag: standard anatomisk terminologi om snitplaner samt Lex og Sundhed.dk om CT, MR og ultralyd. Intet er kopieret.

Ikke gjort: gennemgang af en radiograf eller radiolog før betalt brug.

## Nuklearmedicin og strålebehandling (XXXVIII), 11. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-nuklear`, `d-straaleterapi` og `d-straaletyper` (`.svg`) er tegnet med kode. Faktatjekket mod Lex (nuklearmedicin, scintigrafi, SPECT-scanning, radioaktive lægemidler, strålebehandling) og Sundhed.dk (strålebehandling og bivirkninger). Intet er kopieret. Doser og halveringstider er bevidst udeladt.

Ikke gjort: gennemgang af en radiograf eller onkolog før betalt brug.

## Kapitelcovers (13. dec. 2026)

`img/cover/<kapitel-id>.svg` (37 filer) er tegnet med kode (`gen/cover.py`, Python) af Claude som Origos egne enkle ikoner: cirkler, linjer og kurver. Ingen eksterne billeder, fonte eller forlæg. Farven følger fag (Anatomi, Fysiologi osv.). Kan bruges kommercielt uden kilde.

## Knæfigur fra SPL Knee Atlas (15. dec. 2026)

`img/knae-3d.webp` er gengivet af Claude som billede ud fra 3D-modellerne i SPL Knee Atlas (Brigham and Women's Hospital, Harvard; Open Anatomy Project), udgivet under 3D Slicer License Part B (tillader kommerciel brug og indlejring i proprietære produkter, hvis licensteksten og oprindelsen følger med, ophavsretsnotitser bevares, og ændringer markeres). Licenstekst: `licenser/3d-slicer-license.txt`. Oprindelse og ændringer: `licenser/knae-atlas.txt`. Krediteres i selve figuren. Brigham, Harvard og bidragydere må ikke bruges til at reklamere for Origo. Materialet er til forskning og undervisning, ikke klinisk brug.

Ikke gjort: juridisk gennemgang, og bekræftelse fra info@openanatomy.org om brug i en betalt app.

**Sådan fjernes knæbilledet fra atlasset hurtigt:** i `data/figurer.js` sættes `BRUG_ATLAS = false`. Så bruges Origos egen tegning. Derefter kan `img/knae-3d.webp` og mappen `licenser/` slettes. Bump `?v=` for figurer.js i app.html og `CACHE` i sw.js.

## Skelettet og knoglerne (XXXIX), 16. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-knogle`, `d-heling` og `d-rygsoejle` (`.svg`) er tegnet med kode. Skrevet fra bunden ud fra almen anatomisk viden, uden at åbne eller bruge skolemateriale (slides, kompendier eller de skjulte kapitler `knogler`, `skulder`, `albue`, `hofte`, `fod`, `ryg`). Kapitlet erstatter ikke dem og ændrer ikke på, at de er skjulte.

Ikke gjort: faktatjek mod kilder (fx Lex og Sundhed.dk) og gennemgang af en anatom eller fysioterapeut før betalt brug. Rygsøjlens og knoglernes antal og navne er standardviden, men bør stikprøvetjekkes.

## Led og muskler (XL), 16. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Tegningerne `img/d-led` og `d-sarkomer` (`.svg`) er tegnet med kode. Skrevet fra bunden ud fra almen anatomisk viden, uden at åbne eller bruge skolemateriale (slides, kompendier eller de skjulte kapitler `skulder`, `albue`, `hofte`, `fod`, `bevaegelser`). Kapitlet ændrer ikke på, at de er skjulte.

Ikke gjort: faktatjek mod kilder (fx Lex og Sundhed.dk) og gennemgang af en anatom eller fysioterapeut før betalt brug.

## Musklerne i krop og lemmer (XLI), 16. dec. 2026

Tekst skrevet af Claude som Origos egen, på dansk og engelsk. Figurerne `img/d-muskler-for` og `d-muskler-bag` (`.svg`) bruger billeder genereret med AI (Artlist, modellen Nano Banana 3, 16. dec. 2026, uden tekst i billedet). Pile og tekster er egne. OBS: Artlist-licensens vilkår for kommerciel brug og AI-genererede billeder i en betalt app er ikke afklaret og skal tjekkes før salg. Anatomien er kontrolleret ved syn, ikke af en fagperson. Skrevet fra bunden ud fra almen anatomisk viden, uden at åbne eller bruge skolemateriale (slides, kompendier eller de skjulte kapitler). Kapitlet ændrer ikke på, at de er skjulte.

Ikke gjort: faktatjek mod kilder (fx Lex og Sundhed.dk) og gennemgang af en anatom eller fysioterapeut før betalt brug. Muskelfunktioner og nerveforsyning er forenklet til hovedfunktioner.

## AI-genererede anatomibilleder, 16. dec. 2026

`img/d-skelet`, `d-rygsoejle`, `d-knogle` og `d-led` (`.svg`) bruger billeder genereret med AI (Artlist, modellen Nano Banana 3, uden tekst i billedet). De erstatter de tidligere kodetegnede versioner af `d-knogle`, `d-rygsoejle` og `d-led`. Pile og tekster er egne. Samme forbehold som for musklerne: Artlist-licensens vilkår for kommerciel brug i en betalt app skal afklares før salg, og anatomien er kontrolleret ved syn, ikke af en fagperson.

## Mundtlig anatomi og synopsis-hjælper (16. dec. 2026)
- `mundtlig.js`: egne tekster, skrevet fra bunden af almindelig anatomisk viden uden skolemateriale. Regioner og generelle spørgsmål er Origos egen inddeling. Bruger kun egne tegninger fra kapitlerne.
- `synopsis.js`: egne tekster. I den rene variant er skolens rammer (tid, antal deltagere) fjernet fra indledningen.
- Ikke gennemgået af en fagperson. Må ikke fremstå som pensum eller facit.

## XLII Nerver og kar i lemmerne (16. dec. 2026)
- `data/nerverkar.js`: egne tekster, skrevet fra bunden af almindelig anatomisk viden uden skolemateriale. Ingen doser eller grænseværdier.
- `img/d-nerver-arm.svg`, `d-nerver-ben.svg`, `d-kar-lemmer.svg`: AI-genererede billeder (Artlist) med egne streger og tekster. Licensvilkår for kommerciel brug i betalt app er ikke afklaret og skal tjekkes før salg. Anatomien er kun set efter visuelt, ikke af en fagperson.

## XLIII Skulder, albue, hofte og knæ (16. dec. 2026)
- `data/regioner.js`: egne tekster, skrevet fra bunden af almindelig anatomisk viden uden skolemateriale (de skjulte skolekapitler er ikke åbnet). Ingen doser eller grænseværdier.
- `img/d-skulder.svg`, `d-albue.svg`, `d-hofte.svg`, `d-knae.svg`: AI-genererede billeder (Artlist) med egne streger og tekster. Licensvilkår for kommerciel brug er ikke afklaret og skal tjekkes før salg. Anatomien er kun set efter visuelt, ikke af en fagperson.

## Artlist-vilkår læst, 16. dec. 2026 (AI-genererede billeder)
Kilde: Artlists brugsvilkår, afsnit 14 "AI Services". Ikke en juridisk vurdering.
- Artlist gør ikke krav på resultatet og overdrager sine rettigheder til brugeren (14.9a). Kommerciel brug er ikke begrænset (14.9b), men betinget af vilkårene og gældende licensvilkår.
- Brugeren er selv ansvarlig for, at brugen overholder vilkår, love og tredjeparts vilkår (14.5). Resultater er ikke garanteret originale, beskyttede eller ikke-krænkende, og kan ligne andre brugeres (14.10). Artlist fraskriver sig ansvar for krænkelser.
- Åbent: (1) Artlist License (gælder Artlists egne assets) er ikke læst, og det er uklart, om den rammer genererede billeder. (2) Rene AI-billeder er ikke beskyttet af ophavsret alle steder. (3) Den konkrete plan skal tjekkes mod 14.20 (ubegrænsede planer kræver individuel brug) og evt. begrænsninger for brug i betalte produkter. (4) Gem egne kopier af billederne (14.14).
- Skal tjekkes af en jurist før salg.

## Mundtlig anatomi, opbygning efter eksamensform (16. dec. 2026)
- Opbygningen (region, fem anatomi-spørgsmål og tolv generelle spørgsmål) følger en almindelig anatomi-eksamens struktur, som brugeren har vist. Regionnavne er almindelige anatomiske betegnelser.
- Alle stikord og formuleringer er skrevet af Origo fra almindelig anatomisk viden. Intet er kopieret fra skolens opgavetekst eller materiale.

### XLIV Hoved, hals og stamme (`data/stamme.js`)
- Egne tekster, skrevet fra bunden af almindelig anatomisk viden uden skolemateriale (de skjulte skolekapitler er ikke åbnet). Ingen doser eller grænseværdier.
- Figurerne `d-hovedhals`, `d-rygsoejle2`, `d-thorax`, `d-bugvaeg` er AI-billeder fra Artlist (Nano Banana) med egne tekster. Artlist-vilkår er læst (se ovenfor); "Artlist License" og anatomisk faglig gennemgang mangler før salg.

### XLV Hjerte, lunger og lymfe (`data/hjertelunge.js`)
- Egne tekster, skrevet fra bunden af almindelig anatomisk viden uden skolemateriale. Ingen doser eller grænseværdier.
- Figurerne `d-hjerte` og `d-lunger` er AI-billeder fra Artlist (Nano Banana) med egne tekster. Artlist License og faglig gennemgang mangler før salg.

### XLVI Bug- og bækkenorganer, XLVII Rygmarv, spinalnerver og plexus (`data/organer.js`, `data/spinalnerver.js`)
- Egne tekster, skrevet fra bunden af almindelig anatomisk viden uden skolemateriale. Ingen doser eller grænseværdier.
- Figurerne `d-organer` og `d-spinalnerve` er AI-billeder fra Artlist (Nano Banana) med egne tekster. Artlist License og faglig gennemgang mangler før salg.

### XLVIII Brusk, led og sener (`data/baevsener.js`)
- Egne tekster, skrevet fra bunden af almindelig anatomisk viden uden skolemateriale. Ingen billeder. Ingen doser eller grænseværdier.

### XLIX Anatomiens sprog (`data/sprog.js`)
- Egne tekster, skrevet fra bunden af almindelig viden. Figuren `d-retninger` er tegnet som egen vektorgrafik (ingen AI, ingen kilde). Ingen doser eller grænseværdier.

### L De tunge emner, trin for trin (`data/tunge.js`)
- Egne tekster, skrevet fra bunden af almindelig anatomisk viden uden skolemateriale. Figurerne `d-plexus-brachialis` og `d-blodets-vej` er tegnet som egen vektorgrafik (ingen AI, ingen kilde). Ingen doser eller grænseværdier.

### Regionsmapper i dybden (`dybde-oe.js`, `dybde-ue.js`, `dybde-st.js`)
- Egne tekster, skrevet fra bunden af almindelig anatomisk viden uden skolemateriale (hverken skolens materiale eller betaklassens indhold er kopieret; kun mappernes struktur følger de fem eksamensspørgsmål). Ingen billeder, doser eller grænseværdier. Faglig gennemgang af en anatom/fysioterapeut mangler før salg.

### L, lektion IV–VII (`data/tunge.js`) og figuren `d-knae-ledbaand`
- Egne tekster uden skolemateriale. Figuren `d-knae-ledbaand` er tegnet som egen vektorgrafik (ingen AI, ingen kilde). Ingen doser eller grænseværdier. Faglig gennemgang mangler før salg.

### Genererede kort (`dybdekort.js`), "Skjul svar" i mapperne og L lektion VIII (myotomer, dermatomer, nerveskader)
- Kortene genereres i browseren ud fra Origos egne regionstabeller (`dybde-*.js`). Lektion VIII og figuren `d-myotomer` er egne tekster og egen vektorgrafik. Ideen til kort fra strukturerede data og "skjul svar" er hentet fra en beskrivelse af betaappen. Intet indhold fra skolemateriale, eksamensark eller betaens fulde indhold er brugt eller læst. Faglig gennemgang mangler før salg.

### Gray-plancher: fornyet rettighedstjek (17. dec. 2026)
- Kilde: Gray, Anatomy of the Human Body, 20. udgave, Lea & Febiger, Philadelphia 1918, redigeret af Warren H. Lewis. Tegninger oprindeligt af Henry Vandyke Carter (død 1897), senere tilføjelser af Westmacott, tekst af Henry Gray (død 1861). Commons-filerne (Gray###.png) er mærket som offentligt domæne (scan af PD-original, og PD i USA fordi bogen udkom før 1929).
- USA: sikkert offentligt domæne (udgivet 1918). Troværdig billedgengivelse af 2D-værk giver ikke ny ophavsret (Bridgeman v. Corel).
- Uden for USA (fx Danmark/EU, ophavsret til 70 år efter ophavspersonens død): figurer af Gray, Carter og Westmacott er udløbet. Usikkerheden er figurer, som den 20. udgave tilføjede eller tegnede om af andre, ikke navngivne tegnere, og redaktørens (Lewis, død 1964) eget bidrag, hvis det skulle være ophavsretligt beskyttet til 2034. Det er ikke afklaret figur for figur, og det kan en websøgning ikke afklare.
- Ikke gjort: sammenligning af hver fil med Commons-originalen, og ingen af filerne er verificeret mod, at de ikke er en nyere bearbejdning (fx en moderne indfarvning) med egen licens. Anbefaling før salg: bed en jurist bekræfte, eller begræns brugen til figurer, hvor Commons/Wikisource angiver Carter som tegner, eller tegn egne erstatninger for de plancher, der er mest brugt.
- Flere plancher: Commons har over 1200 Gray-plancher. Shell og WebFetch kan ikke hente billedfiler her, så nye plancher kræver, at de lægges i mappen af brugeren. Tilføj først efter at figurnummer og Commons-side er noteret i `data/credits.js`.

### Gray-plancher: hvem tegnede figurerne? (17. dec. 2026)
- Forordet til 20. udgave (1918) nævner ingen tegnere. Det oplyser kun, at der er tilføjet illustrationer overalt, hvor et punkt blev tydeligere, at farvebilleder bruges mere end før (især centralnervesystemet og musklerne), og at seks figurer i ledlæren er hentet fra Quain's Anatomy (Longmans, Green & Co.). Redaktøren underskriver kun "W. H. L.".
- Konsekvens: det er ikke muligt at udskille "kun Gray og Carter" fra bogen selv. En figur kan i 20. udgave være Carters, en senere tilføjelse eller en omtegning, og bogen siger ikke hvilken.
- Min vurdering (ikke juridisk rådgivning): tegnere er ikke navngivet, så værkerne behandles normalt som anonyme, hvor beskyttelsen regnes fra udgivelsen (1918, altså udløbet). Resten af risikoen er, at en tegner senere kan identificeres, og at vedkommende døde i 1956 eller senere. Det kan kun en jurist vurdere.
- Anbefaling: bed en jurist bekræfte vurderingen før salg, og erstat gradvist de mest brugte plancher med egne tegninger. De seks Quain-figurer i leddene er en særskilt kilde (Longmans' udgave fra 1890'erne) og bør ses på særskilt.

### Spalteholz-plancher (17. dec. 2026): 13 nye figurer, `data/spalteholz.js`
- Kilde: Werner Spalteholz, *Hand Atlas of Human Anatomy*, engelsk udgave ved Lewellys F. Barker, J. B. Lippincott, Philadelphia og London, 1930 (Wellcome Collection, værk d8quuwxg, bind 1–3, Public Domain Mark). Brugte figurer: 281, 287, 300, 306, 309, 311, 315 (led), 397, 400 (skulder og rotatorcuff), 424, 718, 725 (bækken) og 879 (hudnerver bagtil). Filerne ligger som `img/sp-*.webp`, beskåret til selve figuren (billedtekst og brødtekst er klippet væk).
- Dødsår (EU: 70 år efter død): Spalteholz (1861–1940), Barker (1867–1943). Begge udløbet. USA: værker udgivet i 1930 er frie fra 1. januar 2026.
- Usikkerhed 1: udgivelsesåret 1930 stammer fra Wellcomes katalog ("[1930?]", 6. engelske udgave efter den 12. tyske, Leipzig 1929). Det er ikke kontrolleret i bogens egen kolofon. Er det i virkeligheden 1931 eller senere, er plancherne først frie i USA fra 2027 eller senere.
- Usikkerhed 2: tegnerne er ikke undersøgt. Figur 879 bærer initialerne "H. B." nederst. Er en tegner død efter 1955, er den pågældende figur ikke udløbet i EU. Spalteholz' atlas er et kendt værk fra 1896 og frem, så de fleste figurer er fra før 1930, men det er ikke kontrolleret figur for figur.
- Sikrere alternativ: den engelske 1923-udgave på Internet Archive (`handatlashumananatomy1923v1`, `v2`, `v3`) er frit i både USA og EU på udgivelsesdatoen alene. Figurnumrene er de samme, så plancherne kan udskiftes med de samme figurer derfra. Internet Archives billedservere er ikke tilladt fra arbejdsmiljøet her, så det kræver, at filerne hentes manuelt.
- Ikke brugt, med vilje: Wellcomes andre Spalteholz-scanninger er mærket "In copyright" (1899–1903, 1913–14) eller CC BY-NC (1906-udgaven, Barker-udgaven, Toldt 1900). Kun scanningen med Public Domain Mark er brugt.
- Rettelse til afsnittet "Gray-plancher: fornyet rettighedstjek": billedfiler kan nu hentes fra `iiif.wellcomecollection.org` (domænet er tilladt for sessionen), men ikke fra Wikimedia Commons (HTTP 429) eller Internet Archives billedservere.
- Ikke juridisk rådgivning. Bed en jurist bekræfte, før appen sælges.

## Spalteholz, anden runde (17. dec. 2026): 28 figurer mere, i alt 41

Samme kilde og samme vurdering som første runde (Hand Atlas of Human Anatomy, engelsk udgave 1930, Wellcome Collection b31362126, Public Domain Mark; Spalteholz d. 1940, Barker d. 1943; udgivet 1930, i USA frit fra 1. jan. 2026). Nye figurer: 254, 260, 263, 266, 290, 350, 359, 364, 370, 376, 379, 433, 463, 466, 471, 477, 480, 510, 548, 550, 611, 631, 640, 671, 675, 680, 847, 883. Figurer hvor sidens tekst løb ind i billedet er udeladt. Billederne er beskåret (tekstlinjer med figurtekst fjernet) og gemt som webp. De nye billeder er ikke forhåndscachet i sw.js (hentes ved første visning). Samme to usikkerheder som før: udgivelsesåret er kun taget fra Wellcomes katalog, og tegnerne er ikke identificeret. Ikke juridisk rådgivning; jurist bør bekræfte før salg.

## Cunningham-plancher (17. dec. 2026): 14 figurer, `data/cunningham.js`

Kilde: D. J. Cunningham (død 1909), Text-book of Anatomy, W. Wood and Company, New York 1909, scannet af Wellcome Collection (b21225059, Public Domain Mark). Både forfatter (død for over 70 år siden) og udgivelse (før 1931) er uden for beskyttelse i EU og USA. Figurer: 265, 266, 267, 268, 272, 276, 278, 285, 288, 291, 294, 295, 299, 309 (underarm, hånd, lår, sæde, underben, fod, rygmuskler). Billederne er beskåret, så sidetekst og figurtekst er fjernet, og gemt som webp. Tegnerne er ikke identificeret (som for Spalteholz). Ikke juridisk rådgivning; jurist bør bekræfte før salg.

Tilføjelse (17. dec. 2026): yderligere 18 Cunningham-figurer (hoved, hals, bryst, bugvæg, lyske, bækken): 310, 314, 320–325, 334, 335, 337a, 337b, 339, 340, 342, 344, 345, 346, 350. Samme kilde og vurdering som ovenfor, i alt 32 figurer fra Cunningham. De nye billeder er ikke forhåndscachet.

## Sobotta-plancher (17. dec. 2026): 31 hele plancher, `data/sobotta.js`

Kilde: Johannes Sobotta (død 1945), Atlas of Human Anatomy, 4. engelske udgave ved J. P. McMurrich (død 1939), G. E. Stechert, New York 1930, scannet af Wellcome Collection (b31359723, Public Domain Mark). Udgivet 1930, så frit i USA fra 1. jan. 2026; forfatter og redaktør døde for over 70 år siden (EU). Usikkerhed: tegnerne (Sobottas atlas er tegnet af flere kunstnere) er ikke identificeret, og det kan ikke udelukkes, at en af dem døde senere end 1955. Figurnumre er læst fra scanningen; sider hvor numrene ikke kunne læses, er ikke brugt. Ikke juridisk rådgivning; jurist bør bekræfte før salg.


## Sygeplejeplancher (18. dec. 2026): 57 figurer, `data/sygepleje.js`

**Opdateret 23. dec. 2026:** Kapitlet "Sygepleje i billeder" bruger nu Origos egne tegninger (`img/sb-*.svg`, lavet med `gen/sygepleje.py`). De gamle figurer kan stadig findes under Opslag.

Kilder, begge scannet af Wellcome Collection med Public Domain Mark: Walter Pye, Elementary Bandaging and Surgical Dressing (London 1886, b21778656; 25 figurer) og A. S. Woodwark, Medical Nursing (London 1914, b21165488; Woodwark døde 1945; 32 figurer inkl. 6 feberkurver). Begge frie i USA (udgivet før 1931) og i EU for Woodwarks vedkommende. Pye: udgivet 1886, så forfatteren skulle være død efter 1955 for at være beskyttet i EU, hvilket er usandsynligt, men dødsåret er ikke verificeret. Illustratørerne er ikke identificeret. Ikke brugt: Practical Nursing (Maxwell og Pope, 1914), da medforfatteren Amy Popes dødsår ikke kunne findes; Bowsers bandageringsbog og Humphrys Manual of Nursing (begge "In copyright" hos Wellcome). Figurnumre er aflæst fra siderne; feberkurvernes sygdomsnavne er udledt af teksten omkring dem. Ikke juridisk rådgivning; jurist bør bekræfte før salg.

## Kapitel LI "Sygepleje i billeder" (18. dec. 2026): `data/sygeplejebilleder.js`

Fire lektioner (bandagering, skinner og nødhjælp, sengeleje og tryksår, puls og feberkurver) med Origos egne tekster og 28 quiz-spørgsmål, skrevet fra almen sygeplejefaglig viden uden skolemateriale. Tegningerne er plancherne fra `data/sygepleje.js` (Pye 1886, Woodwark 1914). Ingen doser og ingen grænseværdier. De gamle metoder (fx genoplivning, dampbade) vises ikke som anvisninger; teksten henviser til moderne retningslinjer. Faktatjek mod en sygeplejefaglig kilde (fx Dansk Sygeplejeråd eller Sundhed.dk) anbefales før salg. Ikke juridisk rådgivning.


## Cabot-plancher til lægeområdet (18. dec. 2026): 29 figurer, `data/cabot.js`

Kilde: Richard C. Cabot (død 1939), Physical Diagnosis, 5. udgave, William Wood and Company, New York 1912, scannet af Wellcome Collection (b21175883, Public Domain Mark; originalen fra Countway Library via Medical Heritage Library). Udgivet 1912, så frit i USA; Cabot døde for over 70 år siden (EU). Usikkerhed: illustratørerne er ikke identificeret. Kun tegninger, diagrammer og instrumentbilleder er brugt; fotografier af patienter er bevidst udeladt (patienternes værdighed). Titler og beskrivelser er Origos egne og udledt af figurerne og deres labels; en læge bør gennemse dem. Ikke juridisk rådgivning; jurist bør bekræfte før salg.

## Kapitel LJ "Klinisk undersøgelse i billeder" (18. dec. 2026)

`data/klinisk-undersoegelse.js`: 3 lektioner, 18 quizspørgsmål, dansk og engelsk. Egne tekster, brugt med Cabot-planchernes rettighedsstatus (se ovenfor). Ingen doser eller grænseværdier. Skal gennemses af en læge før salg.

## Ergoterapi: kilder undersøgt, ingen brugt (18. dec. 2026)

Ingen af nedenstående er brugt i appen. Ergoterapi skal bygges med egne tegninger (Origo-diagrammer), hvis det bliver aktuelt.

- Dunton, *Occupation Therapy: a manual for nurses* (1915): Dunton døde 1966, så værket er stadig beskyttet i EU. Må ikke bruges.
- McKenzie, *Reclaiming the maimed* (1918, Wellcome-værk brfvdsnn): McKenzie døde 1938, men Wellcome mærker værket "In copyright". Bruges ikke, samme princip som Bowser og Humphry.
- Wellcomes øvrige ergoterapi-materiale (fx Devine 1921): "In copyright". Må ikke bruges.
- Deane, *Gymnastic treatment for joint and muscle disabilities* (1918): Wellcome Public Domain Mark, men Deanes dødsår er ikke fundet, og bogen hører til fysioterapi. Ikke brugt.
- Husk: Wellcomes "Public Domain Mark" er ikke en juridisk garanti.

## NCI-tegninger af normale og kræftceller (19. dec. 2026): 3 figurer, `data/nci.js`

Kilde: National Cancer Institute, NCI Visuals Online, nr. 2493 (Normal And Cancer Cells, Labeled), 2512 (Normal And Cancer Cells Structure) og 2513 (Cell Division). Tegner: Pat Kenny (1989–1990). Kreditering: "Pat Kenny, National Cancer Institute".

Tjek: NCI-siderne for alle tre viser "Reuse Restrictions: None, this image is in the public domain" (læst via søgning 19. dec. 2026; NCI var ikke direkte tilgængelig fra byggemiljøet den dag). Wikimedia Commons har kopier med licens "Public domain" og "Copyrighted: False". Filerne er hentet af Kim fra Commons, ikke fra NCI. Billederne er konverteret til webp og ellers uændrede; teksten på billederne er engelsk.

Vist i: Cellebiologi, lektion III (Celledeling og DNA), og i planchevisningen under "Celler og kræft (NCI)".

Ikke brugt: de stadie- og metastasetegninger af Terese Winslow (fx nr. 13328, 13326, 13301, 7285, 9153, 9232, 8277). Siderne er mærket "copyright protected", så de må ikke bruges uden tilladelse fra rettighedshaveren. Prostatabilledet 12161 kunne ikke læses, men har samme tegner. Mitosis (nr. 1761) og Cell Characteristics (nr. 2514) er læst som public domain, men er endnu ikke hentet.

Ikke juridisk rådgivning; jurist bør bekræfte før salg.

## Sygepleje i praksis (kapitel LK, 19. dec. 2026)
- Tre egne tegninger: `img/sy-pulspunkter.svg`, `img/sy-injektionssteder.svg`, `img/sy-lejring.svg` (samt engelske `-en.svg`, endnu ikke koblet til appen). Tegnet af Origo som forenklede skemaer, intet kopieret fra andre tegninger eller fotos.
- Tekster skrevet af Origo ud fra almen sygeplejefaglig viden. Ingen doser og ingen grænseværdier. Skal gennemses af en sygeplejerske før salg.
- Injektionstekst er princip og stedvalg, ikke teknik. Teksten siger, at man kun må give injektion med uddannelse og beføjelse.

## Sygepleje i praksis, del 2 (kapitel LL, 19. dec. 2026)
- Tre egne tegninger: `img/sy-vener.svg`, `img/sy-smerte.svg`, `img/sy-tryksaar.svg` (samt engelske `-en.svg`, endnu ikke koblet til appen). Tegnet af Origo som forenklede skemaer, intet kopieret.
- Tekster skrevet af Origo ud fra almen sygeplejefaglig viden. Ingen doser og ingen grænseværdier. Blodprøvetagning er beskrevet som anatomi og stedvalg, ikke teknik. Skal gennemses af en sygeplejerske før salg.

## Ergoterapi og strålebehandling (kapitel LM, LN, LO, LP, 19. dec. 2026)
- LM Hånd og finmotorik, LN Ergonomi og arbejdsstillinger, LO Aktivitetsanalyse og LP Strålebehandling i dybden.
- Tolv egne tegninger: `img/ergo-*.svg` og `img/straale-*.svg` (samt engelske `-en.svg`, endnu ikke koblet til appen). Tegnet af Origo som forenklede skemaer, intet kopieret.
- Tekster skrevet af Origo ud fra almen faglig viden. Ingen doser og ingen grænseværdier (strålebehandling uden antal gange eller styrke). Skal gennemses af en ergoterapeut (LM, LN, LO) og en radiograf eller onkolog (LP) før salg.

## Studieteknik og Journalføring (kapitel LQ og LR, 19. dec. 2026)

Egne tekster og seks egne tegninger (`img/st-*.svg`, `img/jf-*.svg` med `-en`-udgaver). Intet er kopieret fra bøger, kurser eller sider. Studieteknik bygger på almindeligt kendte principper (spredt gentagelse, selvtest, forklaring med egne ord). Journalføring beskriver almindelig praksis for dokumentation og fortrolighed og er ikke juridisk rådgivning. Regler om journal, indsigt og tavshedspligt ændrer sig og bør tjekkes af en jurist eller underviser før salg.

## Engelske tegninger (19. dec. 2026)

De egne tegninger har en engelsk udgave (`-en.svg`). `app.js` bruger den, når sproget er engelsk. Ingen nye kilder.

## BodyParts3D: licensen afklaret (19. dec. 2026)

Kildens egen licenside (https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html, sidst opdateret 27. feb. 2025) angiver **Creative Commons Attribution 4.0 International (CC BY 4.0)**, uden share-alike, med kravet om at nævne "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International". Det passer med appens kreditering og med `data/credits.js`. De README-filer, der blev downloadet tidligere, angav CC BY-SA 2.1 Japan, sandsynligvis en ældre licens. Origo deler allerede de ændrede 3D-modeller under CC BY-SA 4.0 (via Z-Anatomy og Open3DModel), så et share-alike-krav er opfyldt i praksis. Siden blev hentet fra en gemt kopi; en jurist bør bekræfte, at den licens, der gjaldt, da filerne blev hentet, ikke stiller strengere krav til modeller, der stammer fra de ældre filer.

## Holdtræning (kapitel LS, 19. dec. 2026)

Egne tekster og tre egne tegninger (`img/ht-*.svg` med `-en`-udgaver). Almindeligt kendte principper for at opbygge og lede et hold i egne ord, intet kopieret. Ingen gentagelser, tider eller belastninger. Det færdige pas med tidtager (listet som "kommer" for fysioterapi) er ikke bygget, fordi det kræver konkrete doser, som en fysioterapeut bør afgøre. Kapitlet bør gennemses af en fysioterapeut.


## Cabot-plancher: titler og udklip rettet (22. dec. 2026)

Alle 29 titler og beskrivelser i `data/cabot.js` er sammenholdt med billedteksterne i bogen, og figurnumrene er sat på. Flere titler var forkerte (bl.a. fig. 86, 171, 192, 199 og 216). `img/cb-191-tryk.webp` er et udsnit af fig. 130 uden navne, brugt til "tryk på tegningen". Fig. 139 er ifølge Cabot tegnet efter Spalteholz (Werner Spalteholz, død 1940). Kapitlerne vises nu med almindelige tal i appen; romertallene i dette dokument er de gamle numre.

## Test i praksis og patientcases (22. dec. 2026)

Egne tekster og ti egne tegninger (`img/te-*.svg` og `img/ca-*.svg` med `-en`-udgaver). Personerne i casene er opdigtede. Kendte test er beskrevet i egne ord: Timed Up and Go, 30 sekunders rejse-sætte-sig, tre stående stillinger, 6-minutters gangtest, gribestyrke, TOBS, AVPU og Glasgow Coma Scale. Ingen manual, skema eller tabel er kopieret, og der er ingen grænseværdier for et normalt resultat.

Slået op hos: sundhed.dk (validerede balancetest, GCS, delir, apopleksi, hoftebrud, karpaltunnelsyndrom), Region Hovedstadens manual til 6-minutters gangtest, fysio.dk (rejse-sætte-sig), Shirley Ryan AbilityLab (gribestyrke), Brøndby og Fredericia Kommunes TOBS-instrukser. Resten er almen faglig viden og skal gennemses.

**Bevidst udeladt, fordi kommerciel brug kræver tilladelse eller licens:**

- Barthel-indeks (Maryland State Medical Society: frit til ikke-kommerciel brug)
- MMSE (PAR)
- MoCA (mocacognition.com)
- Clinical Frailty Scale (Dalhousie University)

TOBS nævnes ved navn og princip. Selve pointskemaet er ikke gengivet. Rettighederne til Berg Balance Scale, DEMMI, Braden, COPM og AMPS er ikke undersøgt, og de er derfor heller ikke med.

## Dagens patient (23. dec. 2026)

24 korte, opdigtede cases i egne ord (`data/dagens.js`), ingen billeder og intet kopieret. Ingen doser og ingen grænseværdier. Slået op hos sundhed.dk: anafylaksi, hjernerystelse og lavt blodsukker. Forbrænding følger ERC 2021. Resten er almen faglig viden og skal gennemses.

## Lommekort (23. dec. 2026)

18 tjeklister i egne ord (`data/lommekort.js`). Almindeligt kendte huskeregler (ISBAR, ABCDE, de fem øjeblikke, stræk-snak-smil) er beskrevet uden at kopiere skemaer eller plakater. Slået op hos: Ugeskrift for Læger 172/47 (ABCDE), Gribskov og Faxe Kommuners faldinstrukser, sundhed.dk (apopleksi, delir) og SSI (håndhygiejne). Resten er almen faglig viden og skal gennemses.

## Samtaletræning (23. dec. 2026)

Tolv opdigtede samtaler i egne ord (`data/samtaler.js`) og to fælles lommekort. Intet er kopieret fra kommunikationsmodeller eller undervisningsmateriale. Slået op hos: Sundhedsstyrelsens lommekort om tolkning (maj 2025), Nationalt Videnscenter for Demens og sundhed.dk (råd om kommunikation ved demens) og AHRQ (teach-back), sundhed.dk og Røde Kors (krisereaktioner) og Barrett m.fl. 2019 (følelser kan ikke aflæses sikkert ud fra ansigtet alene). Siden om konflikter bruger Origos egen trappe med fire trin og ikke den kendte konflikttrappes trin, tekst eller tegning. En samtale om selvmordstanker er bevidst ikke med, før en fagperson har skrevet eller godkendt den.

## Psykologi V og VI og "Teorien bag" (23. dec. 2026)

Egne tekster og fire egne tegninger (`img/ps-moed`, `ps-kompetence`, `ps-isbjerg`, `ps-mestring`, dansk og engelsk). Teorierne er almen viden og gengivet med egne ord; ingen figurer, spørgeskemaer eller definitioner er kopieret (fx ikke Antonovskys skema eller sundhedskompetence-skemaer). Slået op hos: Howick m.fl. 2018 (empati), Sundhedsstyrelsen 2022 (sundhedskompetence), Lazarus og Folkman 1984, FitzGerald og Hurst 2017 (ubevidste fordomme), Maunder og Hunter 2016 (tilknytning), Talevski m.fl. 2020 og Vick m.fl. 2026 (teach-back), Cochrane 2018 og 2023 (nedtrapning og motiverende samtale).

## At lære fra sig (LW) og engelske billedtekster (23. dec. 2026)

Egne tekster og fem egne tegninger (`img/un-zone`, `un-faser`, `un-tiltro`, `un-hold`, `un-plan`, dansk og engelsk). Teorierne (Vygotsky, Fitts og Posner, Bandura, Hiim og Hippe) er gengivet med egne ord og egne tegninger; modellernes originale figurer er ikke kopieret. Slået op hos: Pashler m.fl. 2008 (læringsstile), McKay m.fl. 2024 (ydre fokus), O'Keeffe m.fl. 2017 (hold og individuel træning), Essery m.fl. 2016 og Bachmann m.fl. 2018 (hjemmeøvelser), en samlet oversigt i Systematic Reviews 2024 (tiltag for at følge fysioterapi). To nye opdigtede samtaler og ét lommekort. De engelske billedtekster er Origos egne oversættelser.

## Eksamenscases og otte nye daglige patienter (23. dec. 2026)

21 opdigtede mundtlige cases (`data/proeve.js`) og otte nye korte cases til radiografi og bioanalyse (`data/dagens.js`). Egne tekster ud fra almindelig faglig viden. Ingen tidligere eksamensopgaver, modelbesvarelser eller skolemateriale er brugt. Ingen doser eller grænseværdier.

## Træningslære, Byg et program og ny tegnestil (23. dec. 2026)

Egne tekster. Tal er offentlige anbefalinger eller fund fra oversigter, gengivet med egne ord og kilde i filen `data/traeningslaere.js`: Sundhedsstyrelsen 2023, WHO 2020, ACSM 2026, Cochrane 2011, 2019 og 2024 og Smith m.fl. 2017. ACSM-teksten kunne ikke åbnes i fuld længde; tallene er læst i omtaler af den og bør tjekkes i originalen.

De 16 øvelsestegninger, gangens faser, rejse-sætte-sig, gribestyrke, Timed Up and Go, skrivebordet, taletesten, "Alene eller på hold" og isbjerget er tegnet med Origos egen tegnemotor (`gen/figur.py`, `gen/oevelser.py`, `gen/mennesker.py`, `gen/klinik.py`). Ingen skabeloner, fotos, modeller eller AI-billeder er brugt, og personerne er opdigtede.

## Skemaer som scener og engelske skemaer (23. dec. 2026)

Elleve skemaer er tegnet om med Origos egen tegnemotor (`gen/scener.py`), med samme faglige tekst som før. Resten af skemaerne har fået en engelsk version (`-en.svg`). Oversættelsen er vores egen, og billederne i dem er de samme som i den danske version med samme licens.

## Anden runde scener og billedfelter (natten til 23. dec. 2026)

Atten skemaer mere og forsidens fire billedfelter er tegnet med Origos egen tegnemotor (`gen/scener2.py`). Den faglige tekst er den samme som før, enkelte steder kortet ned. Velkomstsiderne laves nu af `gen/velkomst.py`. HLR-tegningen viser princippet og bør ses af en førstehjælpsinstruktør.

## Forside efter studie (23. dec. 2026)

Tyve nye billedfelter er tegnet med Origos egen tegnemotor (`gen/felter.py`). Hvilke fire felter hvert studie får, står i `OB.FORSIDE` i `data/faggrupper.js`. Udvalget er Origos eget bud og bør ses af en studerende eller fagperson fra hvert fag.

## Ansigter (23. dec. 2026)

24 tegnede ansigter (`img/a-*.svg`) er lavet med Origos egen kode (`gen/ansigter.py`) til de opdigtede patienter og borgere. Ingen af dem forestiller en rigtig person, og der er ikke brugt fotos. Hvem der har hvilket ansigt, står i `data/ansigter.js`.

## Væv og greb samt journalnotat (23. dec. 2026)

Kapitlet "Væv og greb" (`data/vaevgreb.js`), den bevægelige tegning (`anim/lag.js`) og tegningerne `img/vg-*.svg`, `img/fl-greb.svg` og `img/jf-notat.svg` (`gen/vaev.py`) er lavet af Origo. Der er ikke brugt skolemateriale, fotos eller tekst fra andre. Begreber er slået op i Lex og Lægehåndbogen, og forskningen om massage og palpation er gengivet i egne ord med kildens navn. Lektionen "Fra samtale til plan" beskriver en almindelig opbygning af et notat. Skolers egne huskeord er ikke gengivet. Alt mangler gennemsyn af en fysioterapeut.

## Artlist-billeder

De fem fotos i kapitlet Hjælpemidler i hverdagen er genereret med Artlist. Artlists hjælpecenter skriver, at genereret indhold må bruges kommercielt, også efter at abonnementet udløber, så længe licensvilkårene følges og forbudte brugsformer undgås. Tjekket 24. dec. 2026 mod help.artlist.io. Gem gerne en kopi af vilkårene, mens abonnementet er aktivt.

### CXIX Hoved og hals i dybden (25. dec. 2026)

- Tekster, spørgsmål og de fire tegninger `d-kraniebund`, `d-halsfascier`, `d-karotis` og `d-oejenmuskler` er lavet til Origo. Tegningerne kommer fra `gen/hovedhals.py`.
- Emnevalget er holdt op mod kompendiet "Bevægeapparatet og hoved og halsens anatomi" (Studybox iBog). Det er en udgivet bog med ophavsret. Ingen tekst, tabeller, huskeregler eller figurer er taget derfra, og filen må ikke lægges i repoet eller i appen.
- Øvrige plancher i kapitlet er dem, der allerede bruges i Origo (Gray, Spalteholz, Cunningham, Sobotta, Servier).
