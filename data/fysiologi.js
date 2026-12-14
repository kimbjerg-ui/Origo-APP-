// Origo · Kapitel IX: Fysiologi under arbejde. Diagrammer: Origo. Plancher: Gray's Anatomy (1918), offentligt domæne.
Object.assign(OB.PLANCHER, {
  g365: { t: 'Muskelformer', d: 'Parallelfibret (A), unipennat (B) og bipennat (C). Fjerformede muskler har flere fibre og mere kraft.' },
  'd-sarkomer': { t: 'Sarkomeret afslappet og kontraheret', d: 'Myosin trækker actin ind mod midten. Filamenterne bliver ikke kortere, de glider forbi hinanden.', src: 'img/d-sarkomer.svg' },
  'd-energi': { t: 'Energisystemerne ved maksimalt arbejde', d: 'ATP-CP dominerer de første sekunder, glykolysen op til et par minutter, derefter den aerobe forbrænding.', src: 'img/d-energi.svg' }
});

OB.LEKTIONER.fysiologi = [
  {
    nr: 'I', titel: 'Sådan trækker en muskel sig sammen', min: 10,
    intro: 'Fra en nerveimpuls til en bevægelse tager det et par tusindedele af et sekund. Her er de trin, der sker undervejs.',
    plancher: ['d-sarkomer', 'g365'],
    afsnit: [
      { h: 'Den motoriske enhed', p: '<p>En <b>motorisk enhed</b> er én motorisk nervecelle og alle de muskelfibre, den forsyner. I øjets muskler styrer én nervecelle få fibre, så bevægelsen bliver præcis. I lårets muskler styrer én nervecelle hundredvis af fibre, så der kommer kraft.</p>' },
      { h: 'Fra nerve til muskel', p: '<ol><li>Nerveimpulsen når <b>den motoriske endeplade</b>, hvor nerven frigiver <b>acetylcholin</b>.</li><li>Muskelfiberens membran depolariseres, og et aktionspotentiale løber ind gennem <b>T-tubuli</b>.</li><li><b>Sarkoplasmatisk reticulum</b> frigiver <b>Ca²⁺</b>.</li><li>Calcium binder til <b>troponin</b>, der flytter <b>tropomyosin</b>, så bindingsstederne på actin bliver frie.</li><li>Myosinhovederne binder sig til actin og trækker: et <b>krydsbrotræk</b>.</li><li><b>ATP</b> løsner myosinhovedet, så det kan trække igen. Når impulsen stopper, pumpes calcium tilbage, og musklen slapper af.</li></ol>' },
      { h: 'Glidefilamentteorien', p: '<p>Sarkomeret er musklens mindste kontraktile enhed, mellem to <b>Z-linjer</b>. Tynde filamenter af <b>actin</b> sidder fast i Z-linjerne, tykke filamenter af <b>myosin</b> ligger i midten. Ved kontraktion glider de forbi hinanden: Z-linjerne nærmer sig, I-båndet og H-zonen bliver kortere, men A-båndet (myosinets længde) er uændret.</p>' },
      { h: 'Længde og kraft', p: '<p>En muskel er stærkest ved en mellemlængde, hvor flest myosinhoveder kan nå actin. Er den meget strakt, overlapper filamenterne for lidt. Er den meget forkortet, støder de ind i hinanden. Det forklarer fx, hvorfor gastrocnemius er svag med bøjet knæ.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved <b>dødsstivhed</b> efter døden er der ikke mere ATP, så myosinhovederne kan ikke slippe actin. Det viser, at ATP ikke kun bruges til at trække, men også til at slippe.</p>',
    quiz: [
      { q: 'Hvilket signalstof frigives ved den motoriske endeplade?', a: ['Noradrenalin', 'Acetylcholin', 'Dopamin', 'Serotonin'], r: 1, x: 'Acetylcholin binder til receptorer på muskelfiberen.' },
      { q: 'Hvad binder calcium til for at starte kontraktionen?', a: ['Actin', 'Myosin', 'Troponin', 'Tropomyosin'], r: 2, x: 'Calcium binder til troponin, der flytter tropomyosin væk fra actins bindingssteder.' },
      { q: 'Hvad bliver ikke kortere, når sarkomeret kontraherer?', a: ['I-båndet', 'H-zonen', 'A-båndet', 'Afstanden mellem Z-linjerne'], r: 2, x: 'A-båndet svarer til myosinets længde og ændrer sig ikke.' },
      { q: 'Hvad bruges ATP til i krydsbrocyklus?', a: ['Kun til at give myosinhovedet kraft til at trække', 'Til at løsne myosinhovedet fra actin', 'Til at frigive acetylcholin fra nerveenden', 'Til at danne calcium i sarkoplasmatisk reticulum'], r: 1, x: 'ATP løsner myosinhovedet, så det kan gøre klar til et nyt træk.' },
      { t: 'sf', q: 'I øjets muskler styrer én nervecelle få fibre, så bevægelsen bliver præcis.', r: true, x: 'I lårets muskler styrer én nervecelle hundredvis af fibre, så der kommer kraft.' },
      { t: 'sf', q: 'Ved kontraktion bliver A-båndet i sarkomeret kortere.', r: false, x: 'A-båndet (myosinets længde) er uændret. Det er I-båndet og H-zonen, der bliver kortere.' },
      { t: 'raek', q: 'Sæt trinnene fra nerveimpuls til krydsbrotræk i rækkefølge.', a: ['Nerven frigiver acetylcholin ved endepladen', 'Aktionspotentialet løber ind gennem T-tubuli', 'Sarkoplasmatisk reticulum frigiver Ca²⁺', 'Calcium binder til troponin, og tropomyosin flyttes', 'Myosinhovederne binder til actin og trækker'], x: 'ATP løsner derefter myosinhovedet, så det kan trække igen.' },
      { t: 'par', q: 'Match delen af sarkomeret med dens rolle.', p: [['Actin', 'Tynde filamenter, der sidder fast i Z-linjerne'], ['Myosin', 'Tykke filamenter i midten af sarkomeret'], ['Troponin', 'Binder calcium og flytter tropomyosin'], ['Z-linjen', 'Afgrænser sarkomeret i hver ende']], x: 'Ved kontraktion glider de tynde og tykke filamenter forbi hinanden.' },
      { q: 'Hvilken af disse sker IKKE, når en muskel trækker sig sammen?', a: ['Z-linjerne nærmer sig hinanden', 'H-zonen bliver kortere', 'I-båndet bliver kortere', 'A-båndet bliver kortere'], r: 3, x: 'A-båndet svarer til myosinets længde og ændrer sig ikke.' },
      { q: 'Hvorfor er gastrocnemius svag, når knæet er bøjet?', a: ['Musklen er for forkortet, så filamenterne støder sammen', 'Musklen er for strakt, så filamenterne overlapper for lidt', 'Der er ikke acetylcholin nok i knæet', 'Musklen er type I og kan ikke yde kraft'], r: 0, x: 'En muskel er stærkest ved en mellemlængde, hvor flest myosinhoveder kan nå actin.' },
      { q: 'Hvad er markeret med C?', fig: 'sarkomer', a: ['Z-linjen', 'H-zonen', 'Myosinfilamentet', 'Actinfilamentet'], r: 0, x: 'Z-linjerne afgrænser sarkomeret i hver ende, og de tynde filamenter sidder fast i dem.' },
      { q: 'Hvad hedder de tykke filamenter, markeret med B?', fig: 'sarkomer', a: ['Myosin', 'Actin', 'Troponin', 'Tropomyosin'], r: 0, x: 'Myosinhovederne binder til actin og trækker.' },
      { q: 'Hvad sker der med området D, når musklen trækker sig sammen?', fig: 'sarkomer', a: ['Det bliver kortere', 'Det bliver længere', 'Det ændrer sig ikke', 'Det deler sig i to'], r: 0, x: 'De tynde filamenter glider ind mod midten, så H-zonen og I-båndet bliver kortere. A-båndet ændrer sig ikke.' }
    ]
  },
  {
    nr: 'II', titel: 'Fibertyper og muskelarbejde', min: 8,
    intro: 'Ikke alle muskelfibre er ens. Nogle er bygget til udholdenhed, andre til kraft og fart.',
    plancher: ['d-sarkomer', 'g365'],
    afsnit: [
      { h: 'Fibertyperne', p: '<table class="rom"><thead><tr><th></th><th>Type I</th><th>Type IIa</th><th>Type IIx</th></tr></thead><tbody><tr><td>Hastighed</td><td>Langsom</td><td>Hurtig</td><td>Meget hurtig</td></tr><tr><td>Energi</td><td>Aerob</td><td>Aerob og anaerob</td><td>Mest anaerob</td></tr><tr><td>Udtrætning</td><td>Langsom</td><td>Middel</td><td>Hurtig</td></tr><tr><td>Typisk i</td><td>Soleus, rygmusklerne</td><td>De fleste muskler</td><td>Sprintere, vægtløftere</td></tr></tbody></table>' },
      { h: 'Rekruttering', p: '<p>Når du skal bruge lidt kraft, aktiveres først de små motoriske enheder med type I-fibre. Jo mere kraft der skal til, jo flere og større enheder kobles på. Det kaldes <b>Hennemans størrelsesprincip</b>. Kroppen kan også øge kraften ved at sende impulserne hurtigere.</p>' },
      { h: 'Typer af muskelarbejde', p: '<ul><li><b>Koncentrisk</b>: musklen forkortes, fx når du løfter en vægt.</li><li><b>Excentrisk</b>: musklen forlænges under spænding, fx når du sænker vægten langsomt. Her kan du yde mest kraft, og det giver oftest muskelømhed dagen efter.</li><li><b>Isometrisk</b>: musklen arbejder uden at ændre længde, fx når du holder en planke.</li></ul>' },
      { h: 'Styrketræning', p: '<p>I de første uger af styrketræning kommer fremgangen mest fra, at nervesystemet bliver bedre til at aktivere musklerne. Senere vokser musklerne, fordi fibrene bliver tykkere. Muskelkraften afhænger af musklens <b>tværsnitsareal</b>.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved genoptræning bruges <b>excentrisk træning</b> meget, fx til senesmerter i achillessenen og knæet. Efter immobilisering svinder især type I-fibrene i posturale muskler som soleus og vastus medialis.</p>',
    quiz: [
      { q: 'Hvilken fibertype er mest udholdende?', a: ['Type I', 'Type IIa', 'Type IIx', 'De er lige udholdende'], r: 0, x: 'Type I-fibre er langsomme, aerobe og trættes langsomt.' },
      { q: 'Hvad kaldes muskelarbejde, hvor musklen forlænges under spænding?', a: ['Koncentrisk', 'Excentrisk', 'Isometrisk', 'Isokinetisk'], r: 1, x: 'Excentrisk arbejde, fx når du sænker en vægt kontrolleret.' },
      { q: 'Hvilke motoriske enheder aktiveres først ved lille kraft?', a: ['De største enheder med type IIx-fibre', 'De små enheder med type I-fibre', 'Enheder med type IIa-fibre først', 'Tilfældige enheder i musklen'], r: 1, x: 'Hennemans størrelsesprincip: små enheder først.' },
      { q: 'Hvad giver den første fremgang i styrketræning?', a: ['At de enkelte fibre bliver tykkere', 'At nervesystemet aktiverer musklen bedre', 'At der dannes flere nye muskelfibre', 'At der kommer flere kapillærer i musklen'], r: 1, x: 'De første uger er fremgangen mest neural.' },
      { t: 'sf', q: 'Type I-fibre er langsomme og udtrættes langsomt.', r: true, x: 'De er aerobe og typiske i soleus og rygmusklerne.' },
      { t: 'sf', q: 'Excentrisk arbejde giver sjældent muskelømhed dagen efter.', r: false, x: 'Her kan du yde mest kraft, og det giver oftest muskelømhed dagen efter.' },
      { t: 'par', q: 'Match fibertypen med dens kendetegn.', p: [['Type I', 'Langsom, aerob og udtrættes langsomt'], ['Type IIa', 'Hurtig, både aerob og anaerob, middel udtrætning'], ['Type IIx', 'Meget hurtig, mest anaerob, udtrættes hurtigt']], x: 'Sprintere og vægtløftere har mange type IIx-fibre.' },
      { t: 'par', q: 'Match muskelarbejdet med eksemplet.', p: [['Koncentrisk', 'Du løfter en vægt, og musklen forkortes'], ['Excentrisk', 'Du sænker vægten langsomt, og musklen forlænges'], ['Isometrisk', 'Du holder en planke uden at ændre længde']], x: 'Excentrisk arbejde bruges meget i genoptræning, fx ved senesmerter i achillessenen og knæet.' },
      { t: 'raek', q: 'Sæt rekrutteringen i rækkefølge, når kraftbehovet stiger.', a: ['Små enheder med type I-fibre', 'Flere og større enheder kobles på', 'De største enheder med type IIx-fibre'], x: 'Det kaldes Hennemans størrelsesprincip.' },
      { q: 'En patient har senesmerter i achillessenen. Hvilken træningsform bruges meget?', a: ['Excentrisk træning', 'Kun hvile i gips', 'Kun koncentrisk sprint', 'Statisk hold med maksimal kraft'], r: 0, x: 'Excentrisk træning bruges meget i genoptræning ved senesmerter i achillessenen og knæet.' }
    ]
  },
  {
    nr: 'III', titel: 'Energisystemerne', min: 9,
    intro: 'Musklerne kan kun bruge ATP direkte, og de har kun nok til et par sekunder. Resten skal dannes undervejs, og kroppen har tre måder at gøre det på.',
    plancher: ['d-energi'],
    afsnit: [
      { h: 'De tre systemer', p: '<table class="rom"><thead><tr><th>System</th><th>Brændstof</th><th>Dominerer</th><th>Eksempel</th></tr></thead><tbody><tr><td>ATP-CP (kreatinfosfat)</td><td>Kreatinfosfat i musklen</td><td>Op til ca. 10 sekunder</td><td>Et spring, et 60 m-løb</td></tr><tr><td>Anaerob glykolyse</td><td>Glukose og glykogen, uden ilt</td><td>Ca. 30 sekunder til 2 minutter</td><td>Et 400 m-løb</td></tr><tr><td>Aerob forbrænding</td><td>Kulhydrat og fedt, med ilt i mitokondrierne</td><td>Fra et par minutter og frem</td><td>Et 5 km-løb, en lang gåtur</td></tr></tbody></table>' },
      { h: 'Laktat', p: '<p>Ved anaerob glykolyse dannes <b>laktat</b> og hydrogenioner. Det er især syren, der får musklen til at “brænde”. Laktat er ikke et affaldsstof: det bruges som brændstof i hjertet og andre muskler og omdannes til glukose i leveren.</p>' },
      { h: 'Efterforbrænding', p: '<p>Efter hårdt arbejde bruger kroppen stadig ekstra ilt et stykke tid. Det kaldes <b>EPOC</b> (excess post-exercise oxygen consumption) og bruges til at genopbygge kreatinfosfat, fjerne laktat og nedkøle kroppen.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved <b>intervaltræning</b> veksler man mellem hårdt arbejde og pauser, så de anaerobe systemer belastes, mens den samlede mængde arbejde bliver stor. Det bruges også i rehabilitering, fx til hjerte- og lungepatienter, hvor intensiteten tilpasses den enkelte.</p>',
    quiz: [
      { q: 'Hvilket system dominerer de første ca. 10 sekunder af maksimalt arbejde?', a: ['Aerob forbrænding', 'Anaerob glykolyse', 'ATP-CP', 'Fedtforbrænding'], r: 2, x: 'Kreatinfosfat gendanner ATP meget hurtigt, men lageret er lille.' },
      { q: 'Hvor foregår den aerobe forbrænding?', a: ['I cytoplasmaet', 'I mitokondrierne', 'I sarkoplasmatisk reticulum', 'I blodet'], r: 1, x: 'Mitokondrierne bruger ilt til at forbrænde kulhydrat og fedt.' },
      { q: 'Hvad sker der med laktat?', a: ['Det er et rent affaldsstof uden nytte', 'Det bruges som brændstof og omdannes til glukose i leveren', 'Det giver ømhed dagen efter hårdt arbejde', 'Det lagres i musklen til næste gang'], r: 1, x: 'Laktat genbruges, bl.a. i hjertet og leveren.' },
      { q: 'Hvad kaldes det ekstra iltforbrug efter hårdt arbejde?', a: ['VO₂max', 'EPOC', 'Respiratorisk kvotient', 'Laktattærskel'], r: 1, x: 'Excess post-exercise oxygen consumption.' },
      { t: 'sf', q: 'Laktat er et rent affaldsstof, som kroppen ikke kan bruge.', r: false, x: 'Det bruges som brændstof i hjertet og andre muskler og omdannes til glukose i leveren.' },
      { t: 'par', q: 'Match energisystemet med, hvornår det dominerer.', p: [['ATP-CP', 'Op til ca. 10 sekunder'], ['Anaerob glykolyse', 'Ca. 30 sekunder til 2 minutter'], ['Aerob forbrænding', 'Fra et par minutter og frem']], x: 'Systemerne overlapper, og de tre arbejder altid sammen i et vist omfang.' },
      { t: 'par', q: 'Match energisystemet med et eksempel.', p: [['ATP-CP', 'Et spring eller et 60 m-løb'], ['Anaerob glykolyse', 'Et 400 m-løb'], ['Aerob forbrænding', 'Et 5 km-løb eller en lang gåtur']], x: 'Jo længere arbejdet varer, jo mere afhænger kroppen af ilt.' },
      { q: 'Hvad bruges den ekstra ilt til efter hårdt arbejde (EPOC)?', a: ['At genopbygge kreatinfosfat og fjerne laktat', 'At danne nyt myosin i musklerne', 'At sænke hjerterytmen ved at hæmme SA-knuden', 'At danne laktat i musklen'], r: 0, x: 'EPOC bruges også til at nedkøle kroppen.' },
      { q: 'Hvilket brændstof bruger anaerob glykolyse?', a: ['Glukose og glykogen, uden ilt', 'Fedt, med ilt i mitokondrierne', 'Kreatinfosfat i musklen', 'Proteiner fra blodet'], r: 0, x: 'Det giver laktat og hydrogenioner som biprodukter.' }
    ]
  },
  {
    nr: 'IV', titel: 'Kredsløb, vejrtrækning og varme under arbejde', min: 10,
    intro: 'Når du arbejder hårdt, skal ilten frem til musklerne, og varmen skal væk. Hjertet, lungerne og huden arbejder sammen om det.',
    plancher: ['d-kredslob', 'g975', 'g970'],
    afsnit: [
      { h: 'Hvile mod maksimalt arbejde', p: '<table class="rom"><thead><tr><th></th><th>Hvile</th><th>Maksimalt arbejde, utrænet</th></tr></thead><tbody><tr><td>Puls</td><td>60–80 slag/min</td><td>Ca. 220 minus alder (meget groft)</td></tr><tr><td>Slagvolumen</td><td>Ca. 70 ml</td><td>Ca. 100–120 ml</td></tr><tr><td>Minutvolumen</td><td>Ca. 5 l/min</td><td>Ca. 20 l/min</td></tr><tr><td>Andel af blodet til musklerne</td><td>Ca. 15–20 %</td><td>Ca. 80 %</td></tr><tr><td>Ventilation</td><td>Ca. 6–8 l/min</td><td>Over 100 l/min</td></tr></tbody></table><p class="note">Typiske, afrundede værdier. Veltrænede udholdenhedsatleter kan nå meget højere minutvolumen.</p>' },
      { h: 'VO₂max', p: '<p>Den største mængde ilt, kroppen kan optage og bruge pr. minut. Den begrænses mest af, hvor meget blod hjertet kan pumpe. Den angives tit pr. kg kropsvægt og er et godt mål for kondition.</p>' },
      { h: 'Temperaturen', p: '<p>Kun omkring en fjerdedel af energien i musklerne bliver til arbejde. Resten bliver til varme. Kroppen slipper af med varmen ved at sende mere blod ud til huden og ved <b>svedfordampning</b>. Under langt arbejde i varme kan man miste over en liter sved i timen, så det er vigtigt at drikke.</p>' },
      { h: 'Tilpasning til træning', p: '<p>Med udholdenhedstræning bliver hjertet større og stærkere, slagvolumen stiger, og <b>hvilepulsen falder</b>. Musklerne får flere kapillærer og mitokondrier og bliver bedre til at forbrænde fedt.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Brug <b>Borgskalaen</b> (oplevet anstrengelse) eller pulsen til at styre intensiteten hos patienter. Husk, at visse hjertemediciner, fx betablokkere, holder pulsen nede, så pulsen er en dårlig rettesnor for dem.</p>',
    quiz: [
      { q: 'Hvad er minutvolumen ca. ved maksimalt arbejde hos en utrænet?', a: ['5 l/min', '10 l/min', '20 l/min', '50 l/min'], r: 2, x: 'Omkring fire gange hvileværdien.' },
      { q: 'Hvad sker der med hvilepulsen ved udholdenhedstræning?', a: ['Den stiger', 'Den falder', 'Den er uændret', 'Den bliver uregelmæssig'], r: 1, x: 'Slagvolumen stiger, så hjertet behøver færre slag for at pumpe det samme.' },
      { q: 'Hvordan slipper kroppen af med det meste af varmen under hårdt arbejde?', a: ['Ved at trække vejret hurtigere', 'Ved svedfordampning', 'Gennem urinen', 'Ved at sænke stofskiftet'], r: 1, x: 'Sved, der fordamper fra huden, fjerner meget varme.' },
      { q: 'Hvorfor er pulsen en dårlig rettesnor hos patienter i betablokkere?', a: ['Medicinen hæver pulsen', 'Medicinen holder pulsen nede', 'Medicinen giver uregelmæssig puls', 'Pulsen kan ikke måles'], r: 1, x: 'Brug i stedet fx Borgskalaen til at styre intensiteten.' },
      { t: 'sf', q: 'Kun omkring en fjerdedel af energien i musklerne bliver til arbejde.', r: true, x: 'Resten bliver til varme, som kroppen slipper af med via huden og sved.' },
      { t: 'sf', q: 'Med udholdenhedstræning stiger hvilepulsen.', r: false, x: 'Hjertet bliver større og stærkere, slagvolumen stiger, og hvilepulsen falder.' },
      { t: 'par', q: 'Match størrelsen med værdien i hvile eller ved maksimalt arbejde (utrænet).', p: [['Minutvolumen i hvile', 'Ca. 5 l/min'], ['Minutvolumen ved maksimalt arbejde', 'Ca. 20 l/min'], ['Slagvolumen i hvile', 'Ca. 70 ml'], ['Andel af blodet til musklerne ved maksimalt arbejde', 'Ca. 80 %']], x: 'Typiske, afrundede værdier. Veltrænede atleter kan nå meget højere minutvolumen.' },
      { q: 'Hvad begrænser VO₂max mest?', a: ['Hvor meget blod hjertet kan pumpe', 'Hvor meget laktat musklen kan lagre', 'Hvor mange sarkomerer der er i en fiber', 'Hvor meget ilt der er opløst i plasma'], r: 0, x: 'VO₂max angives tit pr. kg kropsvægt og er et godt mål for kondition.' },
      { q: 'Hvorfor er pulsen en dårlig rettesnor for en patient i betablokkere?', a: ['Medicinen holder pulsen nede', 'Medicinen hæver pulsen kraftigt', 'Medicinen fjerner blodtrykket helt', 'Medicinen gør musklerne type I'], r: 0, x: 'Brug i stedet fx Borgskalaen (oplevet anstrengelse) til at styre intensiteten.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'fysiologi'), {
  klar: true,
  intro: 'Hvad sker der i musklerne, hjertet og lungerne, når du arbejder? Det er grundlaget for al træning, du kommer til at planlægge.'
});

// ---------- Tilføjet: statisk arbejde ----------
Object.assign(OB.PLANCHER, {
  'd-statisk': { t: 'Kredsløbet ved dynamisk og statisk arbejde', d: 'Blodtryk, puls, modstand og gennemstrømning ved de to arbejdsformer.', src: 'img/d-statisk.svg' }
});
OB.LEKTIONER.fysiologi.push({
  nr: 'V', titel: 'Statisk arbejde', min: 8,
  intro: 'Når du holder en vægt stille, flytter intet sig, og alligevel bliver du hurtigt træt. Statisk arbejde virker anderledes på kredsløbet end dynamisk arbejde, og det er vigtigt, når du træner patienter.',
  plancher: ['d-statisk'],
  afsnit: [
    { h: 'Hvad er statisk arbejde', p: '<p>Ved <b>statisk</b> (isometrisk) arbejde udvikler musklen kraft uden at ændre længde. Eksempler er at holde en planke, bære en tung kasse eller trykke mod en væg. Fysikkens arbejde er kraft × vej, så det ydre arbejde er nul. Muskelcellerne bruger dog meget energi til at holde spændingen.</p>' },
    { h: 'Blodforsyningen bliver dårligere', p: '<p>Når en muskel spænder kraftigt, trykker den på de kar, der løber igennem den. Fra cirka 20 til 30 % af maksimal kraft begynder gennemstrømningen at falde, og ved høj kraft er den næsten stoppet. Musklen får altså lidt ilt og kan ikke komme af med stofskiftets affaldsstoffer.</p><p>Derfor er musklen afhængig af energi uden ilt, affaldsstoffer ophobes, og trætheden kommer hurtigt. Jo højere kraft, jo kortere tid kan man holde den.</p>' },
    { h: 'Kredsløbets svar', p: '<p>Trods en lille muskelmasse stiger blodtrykket kraftigt. Både det <b>systoliske</b> og det <b>diastoliske</b> tryk stiger, mens pulsen stiger moderat. Det skyldes, at:</p><ul><li>de sammenpressede kar i musklen giver stor modstand (TPR stiger),</li><li>stoffer fra den iltfattige muskel aktiverer receptorer, som øger sympatikus (<b>pressorrefleksen</b>).</li></ul><p>Til sammenligning stiger kun det systoliske tryk ved dynamisk arbejde, og den samlede modstand falder.</p>' },
    { h: 'Valsalva-manøvren', p: '<p>Ved tunge løft holder mange vejret og presser mod lukket stemmespalte. Det kaldes <b>Valsalva</b>. Trykket i brystkassen stiger, den venøse retur falder, og blodtrykket stiger først og falder derefter. Det belaster hjerte og kredsløb og kan give svimmelhed. Bed derfor patienterne ånde jævnt under belastning.</p>' },
    { h: 'Brug i praksis', p: '<ul><li><b>Smerter i led:</b> isometrisk træning belaster leddet mindre end bevægelse og kan bruges tidligt efter skader eller operationer.</li><li><b>Test:</b> maksimal isometrisk kraft kan måles, fx med et håndtryksdynamometer (grebsstyrke), og bruges som mål for generel muskelstyrke.</li><li><b>Hjerte og blodtryk:</b> hjertepatienter og patienter med forhøjet blodtryk bør undgå lange, tunge statiske spændinger. Brug lav til moderat kraft, korte hold og jævn vejrtrækning.</li></ul>' }
  ],
  strukturer: [],
  klinik: '<p>Til en patient med forhøjet blodtryk er et løft med Valsalva en dårlig idé. Vælg dynamisk træning med lav belastning og mange gentagelser, og mål blodtrykket før start.</p>',
  quiz: [
    { q: 'Hvad sker der med blodtrykket under kraftigt statisk arbejde?', a: ['Kun det systoliske tryk stiger', 'Både systolisk og diastolisk tryk stiger', 'Begge tryk falder en smule', 'Trykket er næsten uændret'], r: 1, x: 'Karrene i musklen presses sammen, så modstanden stiger, og begge tryk stiger.' },
    { q: 'Hvorfor bliver man hurtigt træt af statisk arbejde ved høj kraft?', a: ['Musklen får for meget ilt tilført', 'Blodgennemstrømningen falder, så affaldsstoffer ophobes', 'Nervesystemet er i hvile under holdet', 'Musklen mister alt ATP med det samme'], r: 1, x: 'Musklens egne spændinger klemmer karrene sammen.' },
    { q: 'Hvad er Valsalva-manøvren?', a: ['At trække vejret meget langsomt og dybt', 'At presse mod lukket stemmespalte ved et tungt løft', 'At hoste kraftigt under belastning', 'At hyperventilere før løftet'], r: 1, x: 'Det øger trykket i brystkassen og belaster kredsløbet.' },
      { t: 'sf', q: 'Ved statisk arbejde er det ydre arbejde nul, fordi musklen ikke flytter noget.', r: true, x: 'Arbejde er kraft × vej. Muskelcellerne bruger dog meget energi til at holde spændingen.' },
      { t: 'sf', q: 'Ved dynamisk arbejde stiger både det systoliske og det diastoliske tryk kraftigt.', r: false, x: 'Ved dynamisk arbejde stiger kun det systoliske tryk, og den samlede modstand falder. Det er ved statisk arbejde, at begge stiger.' },
      { t: 'raek', q: 'Sæt trætheden ved statisk arbejde i rækkefølge.', a: ['Musklen spænder kraftigt', 'Musklen trykker på karrene i sig selv', 'Blodgennemstrømningen falder', 'Affaldsstoffer ophobes', 'Trætheden kommer hurtigt'], x: 'Jo højere kraft, jo kortere tid kan man holde den.' },
      { t: 'par', q: 'Match brugen af isometrisk træning med begrundelsen.', p: [['Tidligt efter skader eller operationer', 'Leddet belastes mindre end ved bevægelse'], ['Test af generel muskelstyrke', 'Maksimal isometrisk kraft kan måles, fx grebsstyrke'], ['Patienter med forhøjet blodtryk', 'Undgå lange, tunge statiske spændinger']], x: 'Brug lav til moderat kraft, korte hold og jævn vejrtrækning til hjertepatienter.' },
      { q: 'Hvad stiger fra 20–30 % af maksimal kraft i en muskel under statisk arbejde?', a: ['Trykket på karrene, så gennemstrømningen falder', 'Blodgennemstrømningen, så musklen får mere ilt', 'Mængden af ilt i musklen', 'Evnen til at komme af med affaldsstoffer'], r: 0, x: 'Ved høj kraft er gennemstrømningen næsten stoppet.' }
  ]
});
