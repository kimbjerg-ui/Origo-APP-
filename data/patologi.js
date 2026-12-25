// Origo · Kapitel X: Patologi og farmakologi (1. semester). Tekst og diagrammer: Origo, skrevet til dette kapitel.
// Tjek altid mod din egen undervisning. Retningslinjer for genoplivning og medicin ændrer sig.
Object.assign(OB.PLANCHER, {
  'd-inflammation': { t: 'Akut inflammation', d: 'Fra skade til de fem kardinaltegn: rubor, calor, tumor, dolor og functio laesa.', src: 'img/d-inflammation.svg' },
  'd-heling': { t: 'Vævets heling i fire faser', d: 'Hæmostase, inflammation, proliferation og ombygning. Fasernes længde er cirka og varierer med vævstype.', src: 'img/d-heling.svg' },
  'd-celleskade': { t: 'Celleskade', d: 'Reversibel og irreversibel skade, nekrose og apoptose.', src: 'img/d-celleskade.svg' },
  'd-smittekaede': { t: 'Smittekæden', d: 'Fem led fra smittekilde til modtagelig person. Bryd ét led, og smitten stopper.', src: 'img/d-smittekaede.svg' },
  'd-farmakokinetik': { t: 'Lægemidlets vej gennem kroppen', d: 'Koncentrationen i blodet over tid, med det terapeutiske vindue og tre doser.', src: 'img/d-farmakokinetik.svg' },
  'd-hlr': { t: 'Hjerte-lunge-redning', d: 'Se og ryst, ring 112, tryk og hent hjertestarteren. Forholdet er 30 tryk til 2 indblæsninger.', src: 'img/d-hlr.svg' }
});

OB.LEKTIONER.patologi = [
  {
    nr: 'I', titel: 'Inflammation', min: 9,
    intro: 'Når du forstuver en ankel, bliver den rød, varm og hævet. Det er ikke skaden selv, men kroppens svar på den.',
    plancher: ['d-inflammation', 'd-heling'],
    afsnit: [
      { h: 'Et forsvar, ikke en fejl', p: '<p><b>Inflammation</b> (betændelse) er kroppens umiddelbare svar på skade eller infektion. Den skal fjerne årsagen, rydde op efter døde celler og gøre vævet klar til heling. Den er altså nødvendig, og den bliver først et problem, når den er for kraftig eller varer for længe.</p>' },
      { h: 'Hvad der sker', p: '<ol><li>Skadede celler og <b>mastceller</b> frigiver signalstoffer, bl.a. <b>histamin</b>.</li><li>Karrene i området <b>udvider sig</b>, og væggene bliver <b>mere gennemtrængelige</b>.</li><li>Væske og proteiner siver ud i vævet og giver hævelse.</li><li><b>Neutrofile granulocytter</b> kommer først og æder bakterier og snavs (<b>fagocytose</b>). Senere kommer <b>monocytter</b>, der bliver til <b>makrofager</b> og rydder videre op.</li></ol>' },
      { h: 'De fem kardinaltegn', p: '<table class="rom"><thead><tr><th>Tegn</th><th>Betyder</th><th>Skyldes</th></tr></thead><tbody><tr><td>Rubor</td><td>Rødme</td><td>Mere blod i de udvidede kar</td></tr><tr><td>Calor</td><td>Varme</td><td>Øget gennemblødning</td></tr><tr><td>Tumor</td><td>Hævelse</td><td>Væske og celler i vævet</td></tr><tr><td>Dolor</td><td>Smerte</td><td>Tryk og signalstoffer påvirker nerveender</td></tr><tr><td>Functio laesa</td><td>Nedsat funktion</td><td>Smerte og hævelse gør det svært at bruge området</td></tr></tbody></table>' },
      { h: 'Akut og kronisk', p: '<p><b>Akut inflammation</b> opstår inden for minutter og varer timer til dage. <b>Kronisk inflammation</b> varer uger til måneder, og her er makrofager og lymfocytter fremtrædende. Vedvarende inflammation kan give vævsskade og øget dannelse af arvæv. Betændelse kan også være <b>systemisk</b>, og så mærker man feber, træthed og ser forhøjet <b>CRP</b> og flere hvide blodlegemer i en blodprøve.</p>' },
      { h: 'Senesmerter er ikke altid betændelse', p: '<p>Langvarige senesmerter, fx i achillessenen, kaldes oftest <b>tendinopati</b> og ikke tendinitis. Det skyldes, at forandringerne i senen mest handler om ændret opbygning og belastning, ikke en klassisk betændelsesreaktion. Det har betydning for, hvordan du behandler.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved akutte skader er inflammationen nødvendig for heling. Derfor anbefales det i dag at undgå længerevarende hvile og i stedet gradvist at belaste. Mange bruger principperne <b>PEACE &amp; LOVE</b> (Dubois og Esculier, British Journal of Sports Medicine, 2019): PEACE dækker den akutte pleje, og LOVE dækker den videre behandling med bl.a. gradvis belastning. Forfatterne mener, at antiinflammatoriske lægemidler kan forstyrre vævets reparation. Fordi smertestillende af typen NSAID dæmper inflammationen, er der uenighed om, hvor tidligt og hvor meget de skal bruges (se lektion V). Spørg dine undervisere, hvilken model I skal bruge.</p>',
    quiz: [
      { q: 'Hvilket stof frigiver mastcellerne først og fremmest ved en akut skade?', a: ['Insulin', 'Histamin', 'Adrenalin', 'Kollagen'], r: 1, x: 'Histamin udvider karrene og gør væggene mere gennemtrængelige.' },
      { q: 'Hvad hedder tegnet "calor"?', a: ['Rødme', 'Smerte', 'Varme', 'Hævelse'], r: 2, x: 'Calor er varme, fordi området får mere blod.' },
      { q: 'Hvilke celler kommer typisk først til skadestedet?', a: ['Neutrofile granulocytter, der æder bakterier', 'Makrofager, der rydder op senere', 'Fibroblaster, der danner arvæv', 'Røde blodlegemer, der fylder såret'], r: 0, x: 'Neutrofile kommer først. Makrofagerne dukker op senere og rydder videre op.' },
      { q: 'Hvorfor opstår hævelsen (tumor)?', a: ['Musklerne trækker sig kraftigt sammen', 'Væske og celler siver ud af mere gennemtrængelige kar', 'Der dannes nyt kollagen med det samme', 'Lymfen stopper helt i området'], r: 1, x: 'Øget permeabilitet lader væske og proteiner trænge ud i vævet.' },
      { q: 'Case: En patient har haft smerter i achillessenen i fire måneder, uden tegn på akut betændelse. Hvilken betegnelse er mest præcis?', a: ['Akut inflammation', 'Tendinopati', 'Nekrose', 'Systemisk infektion'], r: 1, x: 'Langvarige senesmerter er oftest tendinopati, hvor opbygningen af senen er ændret, mere end en klassisk betændelse.' },
      { t: 'sf', q: 'Inflammation er en fejl i kroppen, der altid bør dæmpes hurtigst muligt.', r: false, x: 'Den er kroppens nødvendige svar på skade og bliver først et problem, når den er for kraftig eller varer for længe.' },
      { t: 'par', q: 'Match kardinaltegnet med det, det betyder.', p: [['Rubor', 'Rødme'], ['Calor', 'Varme'], ['Tumor', 'Hævelse'], ['Dolor', 'Smerte'], ['Functio laesa', 'Nedsat funktion']], x: 'Rødme og varme skyldes mere blod i de udvidede kar.' },
      { t: 'raek', q: 'Sæt hændelserne i inflammationen i rækkefølge.', a: ['Skadede celler og mastceller frigiver histamin', 'Karrene udvider sig og bliver mere gennemtrængelige', 'Væske og proteiner siver ud og giver hævelse', 'Neutrofile granulocytter æder bakterier og snavs', 'Monocytter bliver til makrofager og rydder op'], x: 'Neutrofile kommer først, makrofagerne senere.' },
      { q: 'Hvilket af disse er IKKE et af de fem kardinaltegn?', a: ['Rubor', 'Calor', 'Dolor', 'Sanguis'], r: 3, x: 'De fem tegn er rubor, calor, tumor, dolor og functio laesa.' },
      { q: 'Hvad kendetegner kronisk inflammation?', a: ['Den varer uger til måneder, og makrofager og lymfocytter er fremtrædende', 'Den opstår inden for minutter og varer kun få timer', 'Den består næsten kun af neutrofile granulocytter', 'Den ses kun i hud og slimhinder, aldrig i led'], r: 0, x: 'Vedvarende inflammation kan give vævsskade og øget dannelse af arvæv.' }
    ]
  },
  {
    nr: 'II', titel: 'Hvordan væv heler', min: 9,
    intro: 'Efter inflammationen begynder kroppen at bygge. Hvad den bygger, afhænger af vævet, og af hvordan du belaster det.',
    plancher: ['d-heling', 'd-inflammation'],
    afsnit: [
      { h: 'De fire faser', p: '<ol><li><b>Hæmostase</b> (minutter til timer): karrene trækker sig sammen, blodplader og fibrin danner en prop.</li><li><b>Inflammation</b> (de første ca. 3-4 dage): neutrofile og makrofager renser sårområdet.</li><li><b>Proliferation</b> (fra ca. dag 3 og op til ca. 3 uger): <b>fibroblaster</b> danner kollagen (type III), nye kar vokser ind, og <b>granulationsvæv</b> fylder området.</li><li><b>Ombygning</b> (uger til op mod et år): kollagen type III erstattes af den stærkere type I, og fibrene retter sig efter belastningen.</li></ol><p>Faserne glider over i hinanden. Tidsangivelserne er cirka.</p>' },
      { h: 'Arvæv', p: '<p>Arvæv er rigtigt væv, men det er sjældent identisk med det oprindelige. Det har færre elastiske fibre og er mindre fleksibelt. Arvævet bliver stærkere over tid, især hvis det belastes passende i ombygningsfasen.</p>' },
      { h: 'Heling i forskellige væv', p: '<ul><li><b>Knogle</b> heler godt og med ny knogle: hæmatom, blød callus, hård callus og ombygning. Det tager typisk uger til måneder.</li><li><b>Sener og ledbånd</b> heler langsomt, fordi de har lav blodforsyning. Resultatet er ofte arvæv.</li><li><b>Muskel</b> kan nydannes fra <b>satellitceller</b>, men store skader giver også arvæv.</li><li><b>Ledbrusk</b> har næsten ingen kar og heler dårligt.</li></ul>' },
      { h: 'Primær og sekundær heling', p: '<p>Ved <b>primær heling</b> ligger sårkanterne tæt, fx et syet snit, og det giver et lille ar. Ved <b>sekundær heling</b> er såret åbent og fyldes op nedefra med granulationsvæv. Det tager længere tid og giver et større ar.</p>' },
      { h: 'Hvad forsinker heling', p: '<p>Høj alder, rygning, diabetes, dårlig blodforsyning, dårlig ernæring (især protein), infektion i såret og kortisonbehandling. Dem kan du aldrig se bort fra, når du planlægger genoptræning.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Belastning styrer, hvordan vævet bygges om. For lidt belastning giver et svagt og uorganiseret væv, og for meget for tidligt kan gentage skaden. Derfor trappes genoptræning gradvist op, og smerte bruges som rettesnor.</p>',
    quiz: [
      { q: 'Hvilken fase kommer efter hæmostasen?', a: ['Ombygning', 'Proliferation', 'Inflammation', 'Apoptose'], r: 2, x: 'Rækkefølgen er hæmostase, inflammation, proliferation og ombygning.' },
      { q: 'Hvilken celletype danner kollagen i proliferationsfasen?', a: ['Neutrofile granulocytter', 'Fibroblaster', 'Mastceller', 'Blodplader'], r: 1, x: 'Fibroblasterne producerer kollagen og bygger granulationsvævet.' },
      { q: 'Hvad sker der med kollagenet i ombygningsfasen?', a: ['Type I erstattes af type III', 'Type III erstattes af type I', 'Det nedbrydes helt', 'Det ændrer sig ikke'], r: 1, x: 'Det hurtigt dannede type III erstattes gradvist af det stærkere type I.' },
      { q: 'Hvilket væv heler dårligst, fordi det næsten ikke har blodkar?', a: ['Knogle', 'Hud', 'Ledbrusk', 'Muskel'], r: 2, x: 'Ledbrusk har ingen egen blodforsyning og heler derfor dårligt.' },
      { q: 'Case: Din patient er 74 år, ryger og har diabetes. Hvad skal du regne med om sårheling?', a: ['Den går hurtigere end normalt', 'Den kan være langsommere', 'Alder har ingen betydning', 'Kun rygning har betydning'], r: 1, x: 'Alder, rygning og diabetes forsinker alle heling, og de kan lægge sig oven i hinanden.' },
      { t: 'sf', q: 'Arvæv er rigtigt væv, men sjældent identisk med det oprindelige.', r: true, x: 'Det har færre elastiske fibre og er mindre fleksibelt, men bliver stærkere, hvis det belastes passende.' },
      { t: 'raek', q: 'Sæt de fire faser i vævsheling i rækkefølge.', a: ['Hæmostase', 'Inflammation', 'Proliferation', 'Ombygning'], x: 'Faserne glider over i hinanden, og tidsangivelserne er cirka.' },
      { t: 'par', q: 'Match fasen med det, der sker.', p: [['Hæmostase', 'Blodplader og fibrin danner en prop'], ['Inflammation', 'Neutrofile og makrofager renser sårområdet'], ['Proliferation', 'Fibroblaster danner kollagen type III, og nye kar vokser ind'], ['Ombygning', 'Kollagen type III erstattes af type I']], x: 'I ombygningsfasen retter fibrene sig efter belastningen.' },
      { t: 'par', q: 'Match vævet med, hvordan det heler.', p: [['Knogle', 'Heler godt og med ny knogle'], ['Sener og ledbånd', 'Heler langsomt og ofte med arvæv'], ['Ledbrusk', 'Heler dårligt, fordi det næsten ikke har kar'], ['Muskel', 'Kan nydannes fra satellitceller']], x: 'Store muskelskader giver også arvæv.' },
      { q: 'Hvad kendetegner sekundær heling?', a: ['Såret er åbent og fyldes op nedefra med granulationsvæv', 'Sårkanterne ligger tæt, fx et syet snit', 'Såret heler uden dannelse af nyt væv', 'Der dannes altid et mindre ar end ved primær heling'], r: 0, x: 'Det tager længere tid og giver et større ar end primær heling.' },
      { q: 'Hvilket af disse forsinker IKKE normalt heling?', a: ['Rygning', 'Diabetes', 'Kortisonbehandling', 'God proteinernæring'], r: 3, x: 'Dårlig ernæring, især protein, forsinker derimod helingen.' }
    ]
  },
  {
    nr: 'III', titel: 'Celleskade og vævsskader', min: 9,
    intro: 'Skader kan ramme celler, væv og hele led. Her ser du, hvad der sker, og hvad du skal være opmærksom på.',
    plancher: ['d-celleskade', 'd-heling'],
    afsnit: [
      { h: 'Hvad skader celler?', p: '<p>Iltmangel (<b>hypoxi</b> eller <b>iskæmi</b>), mekanisk kraft, varme og kulde, kemikalier og infektion. Cellens membran og energiproduktion er sårbare, og når pumperne svigter, svulmer cellen.</p>' },
      { h: 'Reversibel og irreversibel skade', p: '<p>Ved <b>reversibel skade</b> kan cellen komme sig, hvis årsagen fjernes i tide. Ved <b>irreversibel skade</b> brister membranen, og cellen dør. Det afgørende er skadens størrelse og varighed. Hjertemuskelceller tåler kun kort iltmangel.</p>' },
      { h: 'Nekrose og apoptose', p: '<p><b>Nekrose</b> er uplanlagt celledød, hvor indholdet siver ud og udløser inflammation. <b>Apoptose</b> er planlagt, kontrolleret celledød og er en normal del af vævets fornyelse, uden inflammation. Et <b>infarkt</b> er et område med nekrose, fordi blodtilførslen er stoppet.</p>' },
      { h: 'Typiske skader i bevægeapparatet', p: '<ul><li><b>Kontusion</b>: stump kraft giver blødning i muskel.</li><li><b>Forstrækning</b> (strain): skade på muskel eller sene.</li><li><b>Forstuvning</b> (sprain): skade på ledbånd.</li><li><b>Luksation</b>: leddet er gået af led. <b>Subluksation</b>: delvist af led.</li><li><b>Fraktur</b>: knoglebrud.</li></ul><p>Både forstrækninger og forstuvninger inddeles ofte i <b>grad 1</b> (få fibre overrevet), <b>grad 2</b> (delvist overrevet) og <b>grad 3</b> (helt overrevet).</p>' },
      { h: 'Røde flag', p: '<p>Nogle tegn kræver, at du handler hurtigt: stærke smerter, som er ude af proportion med skaden, kold og bleg hud, manglende puls eller følelse i lemmet, tegn på fraktur eller udtalt hævelse efter et slag. Ved mistanke om <b>kompartmentsyndrom</b> skal patienten til akut vurdering. Her stiger trykket i en muskelloge, så blodforsyningen er truet.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved en forstuvet ankel undersøger du ledbåndenes stabilitet og vurderer graden. Er der tegn på fraktur, fx smerte ved tryk på malleolerne eller manglende evne til at støtte på foden, skal patienten henvises til røntgen. Husk at tjekke føleevne og kredsløb i foden.</p>',
    quiz: [
      { q: 'Hvad er forskellen på forstrækning og forstuvning?', a: ['Forstrækning rammer ledbånd, forstuvning rammer muskel', 'Forstrækning rammer muskel eller sene, forstuvning rammer ledbånd', 'Begge dele rammer kun knoglehinden', 'Der er ingen forskel på de to skader'], r: 1, x: 'Strain er muskel eller sene, sprain er ledbånd.' },
      { q: 'Hvad kendetegner nekrose?', a: ['Planlagt celledød uden inflammation', 'Uplanlagt celledød, der udløser inflammation', 'Celledeling, der danner nye celler', 'Heling med arvæv efter en skade'], r: 1, x: 'Ved nekrose siver cellens indhold ud, og det udløser inflammation.' },
      { q: 'Hvad er apoptose?', a: ['Planlagt celledød', 'Betændelse', 'Et brud på knogle', 'Iltmangel i hjertet'], r: 0, x: 'Apoptose er kontrolleret celledød som del af vævets normale fornyelse.' },
      { q: 'Hvad menes med grad 3 ved en ledbåndsskade?', a: ['Få fibre er overrevet', 'Ledbåndet er delvist overrevet', 'Ledbåndet er helt overrevet', 'Ledbåndet er uskadt'], r: 2, x: 'Grad 3 er en komplet overrivning.' },
      { q: 'Case: Efter et slag på underbenet har en patient stærke smerter, der er ude af proportion med skaden, og benet er hårdt og spændt. Hvad er det vigtigste at overveje?', a: ['Det er almindelig træthed efter et slag', 'Kompartmentsyndrom og akut vurdering', 'Varmebehandling og hvile i flere dage', 'Mere træning i dag for at løsne benet'], r: 1, x: 'Smerter ude af proportion og et spændt ben er røde flag for kompartmentsyndrom. Patienten skal vurderes akut.' },
      { t: 'sf', q: 'Apoptose er planlagt, kontrolleret celledød uden inflammation.', r: true, x: 'Nekrose er derimod uplanlagt og udløser inflammation.' },
      { t: 'sf', q: 'En forstuvning (sprain) er en skade på en muskel eller sene.', r: false, x: 'Forstuvning er skade på ledbånd. Forstrækning (strain) er skade på muskel eller sene.' },
      { t: 'par', q: 'Match skaden med beskrivelsen.', p: [['Kontusion', 'Stump kraft giver blødning i muskel'], ['Forstrækning', 'Skade på muskel eller sene'], ['Forstuvning', 'Skade på ledbånd'], ['Luksation', 'Leddet er gået af led'], ['Fraktur', 'Knoglebrud']], x: 'Subluksation er et led, der kun er delvist af led.' },
      { t: 'par', q: 'Match graden med beskrivelsen af forstrækning eller forstuvning.', p: [['Grad 1', 'Få fibre er overrevet'], ['Grad 2', 'Delvist overrevet'], ['Grad 3', 'Helt overrevet']], x: 'Graden vurderer du ved undersøgelsen.' },
      { q: 'Hvilket af disse er IKKE en typisk årsag til celleskade?', a: ['Iltmangel', 'Mekanisk kraft', 'Varme og kulde', 'For meget søvn'], r: 3, x: 'Typiske årsager er iltmangel, mekanisk kraft, varme og kulde, kemikalier og infektion.' },
      { q: 'En patient har forstuvet ankel og kan ikke støtte på foden. Hvad er rimeligt?', a: ['Henvis til røntgen for at udelukke fraktur', 'Giv massage og hold øvelserne som planlagt', 'Træn videre, hvis patienten siger, det går', 'Vent en uge, før du gør noget'], r: 0, x: 'Manglende evne til at støtte på foden og smerte ved tryk på malleolerne er tegn på mulig fraktur. Tjek også føleevne og kredsløb.' }
    ]
  },
  {
    nr: 'IV', titel: 'Infektion og hygiejne', min: 10,
    intro: 'Du kommer til at røre ved mange mennesker hver dag. Det gør håndhygiejne til en af de vigtigste færdigheder i faget.',
    plancher: ['d-smittekaede', 'd-inflammation'],
    afsnit: [
      { h: 'Mikroorganismer', p: '<p><b>Bakterier</b>, <b>vira</b>, <b>svampe</b> og <b>parasitter</b> kan give infektion. Det er vigtigt at skelne mellem bakterier og vira, fordi <b>antibiotika virker mod bakterier, ikke mod vira</b>. Overforbrug af antibiotika fører til <b>resistens</b>, hvor bakterier ikke længere kan bekæmpes med medicinen.</p>' },
      { h: 'Smittekæden', p: '<p>For at smitte kan ske, skal alle fem led være der: <b>smittekilde</b>, <b>udgang</b> fra kilden, <b>overførsel</b>, <b>indgang</b> hos modtageren og en <b>modtagelig person</b>. Brydes ét led, stopper smitten.</p>' },
      { h: 'Smitteveje', p: '<ul><li><b>Kontaktsmitte</b>, direkte eller indirekte, fx via hænder, udstyr og overflader. Det er den vigtigste vej i sundhedsvæsenet.</li><li><b>Dråbesmitte</b> ved hoste og nys, over kort afstand.</li><li><b>Luftbåren smitte</b> via meget små partikler, der svæver længe.</li><li><b>Fækal-oral smitte</b> via afføring til mund, fx ved opkastningssyge.</li><li><b>Blodbåren smitte</b>, fx ved stik med forurenet kanyle.</li></ul>' },
      { h: 'Kroppens forsvar', p: '<p>Huden og slimhinderne er første forsvarslinje. Derefter kommer det uspecifikke forsvar (inflammation, fagocytter) og det specifikke forsvar med lymfocytter og antistoffer. Ældre, syge og patienter med sår eller nedsat immunforsvar er mest modtagelige.</p>' },
      { h: 'Håndhygiejne', p: '<p>WHO’s <b>fem øjeblikke</b> fortæller, hvornår du skal have rene hænder:</p><ol><li>Før berøring af patienten.</li><li>Før en ren procedure, fx at røre ved et sår.</li><li>Efter risiko for kontakt med kropsvæsker.</li><li>Efter berøring af patienten.</li><li>Efter berøring af patientens omgivelser.</li></ol><p>Til hænder, der ikke er synligt snavsede, bruges <b>håndsprit</b> (alkoholbaseret) i mindst 30 sekunder, til de er tørre. Er hænderne synligt snavsede eller våde, vaskes de med vand og sæbe, tørres helt og sprittes af. Ved mistanke om opkastningssyge (norovirus) eller <i>Clostridioides difficile</i> vaskes der også med vand og sæbe. Handsker erstatter ikke håndhygiejne, og de naturlige negle bør holdes korte.</p>' }
    ],
    strukturer: [],
    klinik: '<p>I fysioterapien rører du ved mange patienter, træningsudstyr og briks. Håndhygiejne før og efter hver patient og tørring af briks og udstyr mellem patienter er grundlaget. Træn ikke patienter med mistænkt smitsom sygdom sammen med andre.</p>',
    quiz: [
      { q: "Hvorfor skal antibiotika kun bruges, når der er brug for dem?", a: ["For at bremse udviklingen af resistente bakterier", "Fordi de gør vira stærkere og mere smitsomme", "Fordi kroppen kun tåler én kur i livet", "Fordi de kun virker på sygehuse"], r: 0, x: "Hver kur giver de resistente bakterier en fordel." },
      { q: 'Hvad er den vigtigste smittevej i sundhedsvæsenet?', a: ['Kontaktsmitte via hænder', 'Luftbåren smitte i lange gange', 'Smitte via drikkevand på afdelingen', 'Smitte via dyr på besøg'], r: 0, x: 'Hænderne er den vigtigste vej for smitte mellem patienter og personale.' },
      { q: 'Hvor lang tid bruges der normalt på at gnide hænderne med håndsprit?', a: ['5 sekunder', '10 sekunder', 'Mindst 30 sekunder', '3 minutter'], r: 2, x: 'Håndsprit gnides ind i mindst 30 sekunder, til hænderne er tørre.' },
      { q: 'Hvornår skal du vaske hænder med sæbe og vand i stedet for at bruge håndsprit?', a: ['Altid, uanset om hænderne er snavsede eller rene', 'Når hænderne er synligt snavsede eller ved fx norovirus', 'Aldrig, for håndsprit er altid nok i alle situationer', 'Kun efter frokost og efter toiletbesøg'], r: 1, x: 'Ved synligt snavs og ved mistanke om norovirus eller C. difficile virker sæbe og vand bedre.' },
      { q: 'Case: Du har lige taget handsker af efter at have undersøgt et sår på en patient. Hvad gør du?', a: ['Intet, for handskerne beskyttede dig', 'Giver håndhygiejne, når handskerne er taget af', 'Venter med det til dagens slutning', 'Tørrer hænderne i din egen kittel'], r: 1, x: 'Handsker erstatter ikke håndhygiejne. Du skal give håndhygiejne, når handskerne er taget af.' },
      { t: 'sf', q: 'Antibiotika virker mod bakterier, ikke mod vira.', r: true, x: 'Overforbrug af antibiotika fører til resistens.' },
      { t: 'sf', q: "Ringe og ure kan gøre håndhygiejnen dårligere.", r: true, x: "Mikroorganismer kan sidde under dem, og spritten når ikke ind." },
      { t: 'par', q: 'Match smitteveje med eksemplet.', p: [['Kontaktsmitte', 'Via hænder, udstyr og overflader'], ['Dråbesmitte', 'Hoste og nys over kort afstand'], ['Luftbåren smitte', 'Meget små partikler, der svæver længe'], ['Fækal-oral smitte', 'Fx ved opkastningssyge'], ['Blodbåren smitte', 'Fx stik med forurenet kanyle']], x: 'Kontaktsmitte er den vigtigste vej i sundhedsvæsenet.' },
      { t: 'raek', q: 'Sæt leddene i smittekæden i rækkefølge.', a: ['Smittekilde', 'Udgang fra kilden', 'Overførsel', 'Indgang hos modtageren', 'Modtagelig person'], x: 'Brydes ét led, stopper smitten.' },
      { q: 'Hvilket af disse er IKKE et af WHO’s fem øjeblikke for håndhygiejne?', a: ['Før berøring af patienten', 'Efter berøring af patientens omgivelser', 'Efter risiko for kontakt med kropsvæsker', 'Når du møder ind om morgenen'], r: 3, x: 'De fem øjeblikke knytter sig til patienten, rene procedurer og kropsvæsker.' },
      { q: 'Hvilken første forsvarslinje har kroppen mod smitte?', a: ['Huden og slimhinderne', 'Lymfocytter og antistoffer', 'Fagocytter og inflammation', 'Milten og thymus'], r: 0, x: 'Derefter kommer det uspecifikke forsvar og det specifikke forsvar med lymfocytter og antistoffer.' }
    ]
  },
  {
    nr: 'V', titel: 'Almen farmakologi', min: 11,
    intro: 'Dine patienter tager medicin. Det påvirker både, hvordan de reagerer på træning, og hvad du skal være opmærksom på.',
    plancher: ['d-farmakokinetik', 'd-inflammation'],
    afsnit: [
      { h: 'Grundbegreber', p: '<p>Et <b>lægemiddel</b> indeholder et <b>virkestof</b>, der giver effekten. Samme virkestof kan sælges under flere handelsnavne. <b>Farmakokinetik</b> er, hvad kroppen gør ved lægemidlet. <b>Farmakodynamik</b> er, hvad lægemidlet gør ved kroppen.</p>' },
      { h: 'ADME', p: '<ul><li><b>Absorption</b>: optagelsen i blodet. Afhænger af indgivelsesvej.</li><li><b>Distribution</b>: fordelingen i kroppen.</li><li><b>Metabolisme</b>: omsætningen, især i leveren.</li><li><b>Ekskretion</b>: udskillelsen, især via nyrerne.</li></ul><p><b>Halveringstiden</b> er den tid, det tager, før koncentrationen i blodet er halveret. Den bestemmer, hvor ofte medicinen skal gives. Det <b>terapeutiske vindue</b> er området mellem det mindste virksomme og det giftige niveau.</p>' },
      { h: 'Indgivelsesveje', p: '<p>Via munden (<b>peroral</b>), under tungen (<b>sublingual</b>), indåndet (<b>inhalation</b>), gennem huden (<b>transdermal</b>, fx plaster), som <b>injektion</b> (i en vene, under huden eller i en muskel) og lokalt på huden. Medicin gennem munden skal først forbi tarm og lever, og noget af virkestoffet går tabt (<b>first pass</b>).</p>' },
      { h: 'Virkning på kroppen', p: '<p>Mange lægemidler virker ved at binde til <b>receptorer</b>. En <b>agonist</b> aktiverer receptoren, og en <b>antagonist</b> blokerer den. Bivirkninger opstår, når et lægemiddel virker på andre steder end det tilsigtede, eller når dosis er for høj.</p>' },
      { h: 'Medicin du møder oftest', p: '<ul><li><b>NSAID</b> (fx ibuprofen) hæmmer dannelsen af prostaglandiner. Det dæmper smerte og inflammation. Bivirkninger er mavesår, nedsat nyrefunktion og øget risiko for hjerte-kar-sygdom og forhøjet blodtryk.</li><li><b>Paracetamol</b> virker smertestillende og febernedsættende. Overdosering kan give alvorlig leverskade, så anbefalet døgndosis må ikke overskrides.</li><li><b>Opioider</b> (fx morfin) virker stærkt smertestillende. De hyppigste bivirkninger er kvalme og forstoppelse. Den største risiko ved overdosis er nedsat vejrtrækning.</li><li><b>Blodtryksmedicin</b>, især <b>betablokkere</b>, holder pulsen nede og gør puls til en dårlig rettesnor for træningens intensitet.</li><li><b>Blodfortyndende medicin</b> giver øget blødningstendens, og småblødninger i hud og slimhinder er almindelige.</li></ul>' },
      { h: 'Ældre og flere slags medicin', p: '<p>Hos ældre er nyrer og lever ofte nedsat, og mange tager flere slags medicin samtidig (<b>polyfarmaci</b>). Det øger risikoen for bivirkninger og interaktioner.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Som fysioterapeut ordinerer du ikke medicin, men du skal vide, hvad patienten tager, og hvordan det kan påvirke træning, balance og blødning. Spørg ind til medicin, og henvis til læge eller apotek, hvis du er i tvivl.</p>',
    quiz: [
      { q: 'Hvad dækker "farmakokinetik" over?', a: ['Hvad lægemidlet gør ved kroppen', 'Hvad kroppen gør ved lægemidlet', 'Hvad lægemidlet koster i apoteket', 'Hvilken farve lægemidlet har'], r: 1, x: 'Farmakokinetik handler om optagelse, fordeling, omsætning og udskillelse.' },
      { q: 'Hvad står E for i ADME?', a: ['Effekt', 'Eliminering via leveren', 'Ekskretion', 'Enzym'], r: 2, x: 'E står for ekskretion, altså udskillelse, især via nyrerne.' },
      { q: 'Hvad gør en agonist?', a: ['Blokerer receptoren', 'Aktiverer receptoren', 'Nedbryder receptoren helt', 'Fjerner virkestoffet fra blodet'], r: 1, x: 'Agonisten aktiverer receptoren, mens en antagonist blokerer den.' },
      { q: "En patient får blodfortyndende medicin. Hvad holder du særligt øje med?", a: ["Blødninger og blå mærker", "Høj puls i hvile", "Stive led om morgenen", "Nedsat hørelse"], r: 0, x: "Et fald eller et slag mod hovedet er mere alvorligt hos dem." },
      { q: 'Hvilken risiko er størst ved NSAID?', a: ['Mavesår og nedsat nyrefunktion', 'Hårtab og tørre øjne', 'Forstoppelse som hovedproblem', 'Der er ingen kendte risici'], r: 0, x: 'NSAID kan give mavesår, nyrepåvirkning og øge risikoen for hjerte-kar-sygdom.' },
      { q: 'Case: Din patient er 80 år og tager seks slags medicin. Hun føler sig svimmel, når hun rejser sig. Hvad er rimeligt at overveje?', a: ['Det skyldes kun hendes alder', 'Bivirkning eller interaktion mellem medicin', 'Hun skal bare træne hårdere', 'Der kan ikke gøres noget ved det'], r: 1, x: 'Polyfarmaci øger risikoen for bivirkninger og interaktioner, og blodtryksmedicin kan give svimmelhed. Giv besked til patientens læge.' },
      { t: 'sf', q: 'Farmakokinetik er, hvad kroppen gør ved lægemidlet.', r: true, x: 'Farmakodynamik er, hvad lægemidlet gør ved kroppen.' },
      { t: 'sf', q: 'Paracetamol kan ved overdosering give alvorlig leverskade.', r: true, x: 'Anbefalet døgndosis må ikke overskrides.' },
      { t: 'raek', q: 'Sæt ADME i rækkefølge.', a: ['Absorption', 'Distribution', 'Metabolisme', 'Ekskretion'], x: 'Metabolismen sker især i leveren, og udskillelsen især via nyrerne.' },
      { t: 'par', q: 'Match lægemidlet med en vigtig ting at vide.', p: [['NSAID', 'Kan give mavesår, nedsat nyrefunktion og forhøjet blodtryk'], ['Paracetamol', 'Overdosering kan give alvorlig leverskade'], ['Opioider', 'Største risiko ved overdosis er nedsat vejrtrækning'], ['Betablokkere', 'Holder pulsen nede, så puls er en dårlig rettesnor'], ['Blodfortyndende', 'Øget blødningstendens']], x: 'Som fysioterapeut ordinerer du ikke medicin, men du skal vide, hvad patienten tager.' },
      { q: 'Hvad er et terapeutisk vindue?', a: ['Området mellem det mindste virksomme og det giftige niveau', 'Det tidspunkt på dagen, medicinen virker bedst', 'Den tid, det tager, før koncentrationen er halveret', 'Det sted i kroppen, hvor medicinen optages'], r: 0, x: 'Halveringstiden er den tid, det tager, før koncentrationen i blodet er halveret.' },
      { q: 'Hvad betyder first pass-effekten?', a: ['Noget af virkestoffet går tabt, når medicin gennem munden passerer tarm og lever', 'Medicinen virker allerede efter den første dosis og kan så stoppes', 'Medicinen optages direkte gennem huden uden om leveren', 'Det første virkestof, der skilles ud via nyrerne, bestemmer virkningen'], r: 0, x: 'Derfor virker medicin gennem munden ofte anderledes end en injektion.' }
    ]
  },
  {
    nr: 'VI', titel: 'Hjerte-lunge-redning', min: 8,
    intro: 'Hjertestop kan ramme enhver, også i en træningssal. De første minutter afgør meget, og du skal kunne handle.',
    plancher: ['d-hlr', 'd-farmakokinetik'],
    afsnit: [
      { h: 'Hvad er et hjertestop?', p: '<p>Ved et <b>hjertestop</b> holder hjertet op med at pumpe blod rundt, og personen mister bevidstheden. Uden hjælp dør hjernen på få minutter. Hurtig hjerte-lunge-redning (<b>HLR</b>) og en <b>hjertestarter</b> (AED) øger overlevelsen markant.</p>' },
      { h: 'Fire handlinger', p: '<ol><li><b>Se og ryst</b>: reagerer personen ikke på tiltale og rusk i skuldrene, er personen bevidstløs.</li><li><b>Ring 112</b> med det samme, sæt telefonen på højttaler, åbn luftvejen, og se, om personen trækker vejret normalt.</li><li><b>Giv hjertemassage</b>, hvis personen ikke trækker vejret normalt: nederste halvdel af brystbenet, <b>5–6 cm dybt</b>, <b>100–120 tryk i minuttet</b>. Lad brystkassen rette sig helt op mellem trykkene.</li><li><b>Hent en hjertestarter</b>, tænd den og følg stemmen. Alle kan bruge den.</li></ol>' },
      { h: 'Indblæsninger', p: '<p>Hvis du har lært det og kan, gives der <b>2 indblæsninger</b> efter hver <b>30 tryk</b>. Forholdet er 30:2, og afbrydelserne i hjertemassagen skal være så korte som muligt. Er du usikker, eller har du ikke lært det, giver du kun hjertemassage uden pause.</p>' },
      { h: 'Hvem kan hjælpe', p: '<p>Hjertemassage er hårdt arbejde, så skift gerne hver andet minut, hvis I er flere. Brug ikke tid på at flytte personen unødigt. Fortsæt, til hjælpen tager over, eller personen begynder at reagere.</p>' },
      { h: 'Forebyggelse', p: '<p>Mange hjertestop sker pludseligt, men der er advarselstegn: brystsmerter, åndenød, svimmelhed eller besvimelse under anstrengelse. Stop træningen og tilkald hjælp ved sådanne tegn.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Hvis du arbejder i en klinik eller et træningscenter, skal du vide, hvor den nærmeste hjertestarter hænger, og hvordan du ringer 112. Patienter med hjerte-kar-sygdom træner ofte hos dig. Øv HLR i praksis på en dukke, og tag kurset, hvis I tilbydes det.</p><p class="mut small">Retningslinjerne opdateres jævnligt. Tjek den aktuelle vejledning hos Dansk Råd for Genoplivning.</p>',
    quiz: [
      { q: 'Hvad er forholdet mellem tryk og indblæsninger ved basal HLR hos voksne?', a: ['15:2', '30:2', '5:1', '60:4'], r: 1, x: 'Forholdet er 30 tryk til 2 indblæsninger.' },
      { q: 'Hvor dybt skal trykkene være hos en voksen?', a: ['2–3 cm', '5–6 cm', '8–9 cm', '10 cm'], r: 1, x: 'Tryk 5–6 cm dybt, men ikke dybere.' },
      { q: 'Hvor hurtigt skal du give hjertemassage?', a: ['60–80 i minuttet', '100–120 i minuttet', '150–180 i minuttet', 'Så hurtigt som muligt'], r: 1, x: 'Tempoet er 100–120 tryk i minuttet.' },
      { q: 'Hvad skal du gøre, hvis en hjertestarter er tæt på?', a: ['Vente på ambulancen uden at røre den', 'Hente og tænde den og følge stemmen', 'Kun bruge den, hvis du er læge', 'Slukke den igen efter første chok'], r: 1, x: 'Alle kan bruge en hjertestarter. Den vurderer selv, om der skal gives stød.' },
      { q: 'Case: En patient besvimer under træning og reagerer ikke på tiltale. Hvad gør du først?', a: ['Venter og ser, om han vågner af sig selv', 'Rusker i skuldrene, kalder på hjælp og ringer 112', 'Giver ham vand at drikke', 'Løfter benene og går efter hjælp alene'], r: 1, x: 'Reagerer personen ikke, ringer du 112, starter hjertemassage og får en hjertestarter hentet.' },
      { t: 'sf', q: 'Hjertemassage gives på nederste halvdel af brystbenet.', r: true, x: 'Lad brystkassen rette sig helt op mellem trykkene.' },
      { t: 'sf', q: 'Er du usikker på indblæsninger, giver du kun hjertemassage uden pause.', r: true, x: 'Afbrydelserne i hjertemassagen skal være så korte som muligt.' },
      { t: 'raek', q: 'Sæt de fire handlinger ved hjertestop i rækkefølge.', a: ['Se og ryst', 'Ring 112', 'Giv hjertemassage', 'Hent en hjertestarter'], x: 'Sæt telefonen på højttaler, så du kan fortsætte hjertemassagen.' },
      { q: 'Hvilket af disse er et advarselstegn, der kræver, at du stopper træningen og tilkalder hjælp?', a: ['Brystsmerter eller besvimelse under anstrengelse', 'Let træthed efter en lang opvarmning', 'Svedige hænder i et varmt, lukket lokale', 'Muskelømhed dagen efter en hård træning'], r: 0, x: 'Mange hjertestop er pludselige, men der er ofte advarselstegn som brystsmerter, åndenød og svimmelhed.' },
      { q: 'Hvorfor skifter man gerne hver andet minut under hjertemassage?', a: ['Det er hårdt arbejde, og kvaliteten falder, når man bliver træt', 'Hjertestarteren kræver, at man skifter hver andet minut', 'Patienten skal flyttes til en ny stilling hvert andet minut', 'Man skal måle puls og blodtryk hvert andet minut'], r: 0, x: 'Fortsæt, til hjælpen tager over, eller personen begynder at reagere.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'patologi'), {
  klar: true,
  intro: 'Hvad sker der, når væv skades og heler, og hvordan beskytter du patienter og dig selv? Her finder du også grundlæggende farmakologi og hjerte-lunge-redning.'
});
