// Origo · Kapitel I: Bevægelser og planer, og kapitel II: Knogler og led.
// Diagrammer: Origo. Plancher: Gray's Anatomy (1918), offentligt domæne.
Object.assign(OB.PLANCHER, {
  'd-retninger': { t: 'Anatomisk grundstilling og retninger', d: 'Alle retninger beskrives ud fra grundstillingen, uanset hvordan patienten ligger.', src: 'img/d-retninger.svg' },
  'd-planer': { t: 'Tre planer, tre akser', d: 'Sagittal-, frontal- og transversalplanet med deres akser og bevægelser.', src: 'img/d-planer.svg' },
  'd-loftestang': { t: 'Kroppens tre slags løftestænger', d: 'Hvor leddet, muskelkraften og belastningen sidder i forhold til hinanden.', src: 'img/d-loftestang.svg' },
  'd-ledtyper': { t: 'De seks slags synoviale led', d: 'Leddets form bestemmer, hvor mange akser det kan bevæge sig om.', src: 'img/d-ledtyper.svg' },
  'd-knogle': { t: 'En lang knogles opbygning', d: 'Diafyse, metafyse, epifyse, epifyseskive, periost og marvhule.', src: 'img/d-knogle.svg' },
  g300: { t: 'Et led i snit', d: 'Ledbrusk på knogleenderne, ledkapslens fibrøse og synoviale lag og en ledskive.' },
  g295: { t: 'Fibrøs brusk i mikroskop', d: 'Tætte kollagenfibre med bruskceller imellem. Findes i menisker, disci og symfyser.' },
  g309: { t: 'Kæbeleddet fra siden', d: 'Det eneste led i kroppen, hvor to led skal bevæge sig samtidig.' },
  g311: { t: 'Kæbeleddet i snit', d: 'En ledskive deler leddet i to kamre.' }
});

const SKEL = ['b_cranium', 'b_vertebraecervicales', 'b_vertebraethoracicae', 'b_vertebraelumbales', 'b_ossacrum', 'b_oscoxae', 'b_costae', 'b_cartilagocostalis', 'b_sternum', 'b_clavicula', 'b_scapula', 'b_humerus', 'b_radius', 'b_ulna', 'b_ossacarpi', 'b_ossametacarpi', 'b_phalangeshnd', 'b_femur', 'b_patella', 'b_tibia', 'b_fibula', 'b_talus', 'b_calcaneus', 'b_ossatarsi', 'b_ossametatarsi', 'b_phalangesfod'];

OB.LEKTIONER.bevaegelser = [
  {
    nr: 'I', titel: 'Grundstilling og retninger', min: 7,
    intro: 'Anatomi har sit eget sprog for retninger. Når du kan det, kan du beskrive præcist, hvor noget sidder, uanset hvordan patienten ligger.',
    tredje: { both: true, vis: SKEL, fokus: [], frame: SKEL, view: 'front' },
    plancher: ['d-retninger', 'd-planer'],
    afsnit: [
      { h: 'Anatomisk grundstilling', p: '<p>Alle retninger beskrives ud fra den samme stilling: personen står oprejst, ser lige frem, har armene ned langs siden og <b>håndfladerne vendt fremad</b>. Derfor ligger radius lateralt og ulna medialt i underarmen, selvom de krydser hinanden, når du står med håndfladerne mod låret.</p>' },
      { h: 'Retningerne', p: '<table class="rom"><thead><tr><th>Ord</th><th>Betyder</th></tr></thead><tbody><tr><td>Kranial / kaudal</td><td>Mod hovedet / mod halen (fødderne)</td></tr><tr><td>Superior / inferior</td><td>Over / under</td></tr><tr><td>Anterior (ventral) / posterior (dorsal)</td><td>Fortil / bagtil</td></tr><tr><td>Medial / lateral</td><td>Mod midtlinjen / væk fra midtlinjen</td></tr><tr><td>Proksimal / distal</td><td>Tæt på kroppen / længere ude på en ekstremitet</td></tr><tr><td>Superficiel / profund</td><td>Tæt på overfladen / dybt</td></tr><tr><td>Ipsilateral / kontralateral</td><td>Samme side / modsatte side</td></tr><tr><td>Palmar / plantar</td><td>Håndfladen / fodsålen</td></tr></tbody></table>' },
      { h: 'Et eksempel', p: '<p>“Albuen er <b>proksimal</b> for håndleddet, og tommelen er <b>lateral</b> for lillefingeren.” “Sternum ligger <b>anteriort</b> for hjertet, og columna ligger <b>posteriort</b>.”</p>' }
    ],
    strukturer: [],
    klinik: '<p>I journalen skal du kunne beskrive præcist, hvor patienten har ondt eller en skade, fx “ømhed 2 cm proksimalt for malleolus lateralis på den posteriore kant af fibula”. Det gør det muligt for kolleger at finde det samme sted.</p>',
    quiz: [
      { q: 'Hvordan vender håndfladerne i anatomisk grundstilling?', a: ['Ind mod låret', 'Bagud', 'Fremad', 'Opad'], r: 2, x: 'Håndfladerne vender fremad. Derfor ligger radius lateralt.' },
      { q: 'Hvad betyder distal?', a: ['Tæt på kroppens midtlinje', 'Længere ude på en ekstremitet', 'Bagtil på kroppen', 'Mod hovedet på kroppen'], r: 1, x: 'Distal betyder længere væk fra kroppen, fx er hånden distal for albuen.' },
      { q: 'Tommelen ligger … i forhold til lillefingeren.', a: ['Medialt', 'Lateralt', 'Proksimalt', 'Posteriort'], r: 1, x: 'I grundstillingen med håndfladerne fremad sidder tommelen lateralt.' },
      { q: 'Hvad betyder kontralateral?', a: ['Samme side', 'Modsatte side', 'Fortil', 'I midtlinjen'], r: 1, x: 'Kontralateral = modsatte side. Ipsilateral = samme side.' },
      { t: 'sf', q: 'Alle retninger beskrives ud fra anatomisk grundstilling med håndfladerne vendt fremad.', r: true, x: 'Derfor ligger radius lateralt og ulna medialt.' },
      { t: 'sf', q: 'Proksimal betyder længere ude på en ekstremitet.', r: false, x: 'Det er distal. Proksimal betyder tæt på kroppen.' },
      { t: 'par', q: 'Match ord og betydning.', p: [['Kranial', 'Mod hovedet'], ['Anterior', 'Fortil'], ['Medial', 'Mod midtlinjen'], ['Superficiel', 'Tæt på overfladen']], x: 'Kaudal er mod halen, altså fødderne.' },
      { q: 'Er brystbenet (sternum) anteriort eller posteriort for hjertet?', a: ['Anteriort', 'Posteriort', 'Lateralt', 'Distalt'], r: 0, x: 'Columna ligger posteriort for hjertet.' }
    ]
  },
  {
    nr: 'II', titel: 'Planer, akser og bevægelser', min: 9,
    intro: 'Alle bevægelser kan beskrives som en drejning om en akse i et plan. Det er nøglen til at forstå, hvad en muskel gør.',
    tredje: { both: true, vis: SKEL, fokus: [], frame: SKEL, view: 'front' },
    plancher: ['d-planer', 'd-retninger'],
    afsnit: [
      { h: 'De tre planer', p: '<table class="rom"><thead><tr><th>Plan</th><th>Akse</th><th>Bevægelser</th></tr></thead><tbody><tr><td>Sagittalplanet (deler i højre og venstre)</td><td>Frontal (fra side til side)</td><td>Fleksion og ekstension, dorsal- og plantarfleksion</td></tr><tr><td>Frontalplanet (deler i for- og bagside)</td><td>Sagittal (forfra og bagud)</td><td>Abduktion og adduktion, lateralfleksion, inversion og eversion</td></tr><tr><td>Transversalplanet (deler i over- og underdel)</td><td>Longitudinal (lodret)</td><td>Ind- og udadrotation, pronation og supination</td></tr></tbody></table>' },
      { h: 'Bevægelserne', p: '<ul><li><b>Fleksion</b>: bøjning, vinklen bliver mindre. <b>Ekstension</b>: strækning.</li><li><b>Abduktion</b>: væk fra midtlinjen. <b>Adduktion</b>: ind mod midtlinjen.</li><li><b>Indad- og udadrotation</b> (medial og lateral rotation) om knoglens længdeakse.</li><li><b>Pronation</b>: håndfladen nedad. <b>Supination</b>: håndfladen opad.</li><li><b>Dorsalfleksion</b>: foden op. <b>Plantarfleksion</b>: foden ned.</li><li><b>Inversion</b>: fodsålen indad. <b>Eversion</b>: fodsålen udad.</li><li><b>Elevation og depression</b>, <b>protraktion og retraktion</b> af skulderbladet.</li><li><b>Circumduktion</b>: en kombination, så ekstremiteten tegner en kegle.</li><li><b>Opposition</b>: tommelen hen mod de andre fingre.</li></ul>' },
      { h: 'Frihedsgrader', p: '<p>Et led med én akse, fx albuens hængselled, har én frihedsgrad. Håndleddet har to, og skulder og hofte har tre. Jo flere frihedsgrader, jo mere bevægeligt, men også mindre stabilt.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Når du måler bevægeudslag med et goniometer, placeres omdrejningspunktet ud for leddets akse, og de to arme følger knoglerne i det plan, bevægelsen sker i.</p>',
    quiz: [
      { q: 'I hvilket plan sker fleksion og ekstension?', a: ['Frontalplanet', 'Sagittalplanet', 'Transversalplanet', 'I alle tre'], r: 1, x: 'Fleksion og ekstension sker i sagittalplanet om en frontal akse.' },
      { q: 'Om hvilken akse sker abduktion?', a: ['Frontal akse', 'Sagittal akse', 'Longitudinal akse', 'Transversal akse'], r: 1, x: 'Abduktion sker i frontalplanet om en sagittal akse.' },
      { q: 'Hvad hedder bevægelsen, hvor fodsålen drejes indad?', a: ['Eversion', 'Inversion', 'Pronation', 'Dorsalfleksion'], r: 1, x: 'Inversion: fodsålen vender indad.' },
      { q: 'Hvor mange frihedsgrader har hofteleddet?', a: ['1', '2', '3', '6'], r: 2, x: 'Et kugleled kan bevæge sig om tre akser.' },
      { t: 'sf', q: 'Fleksion og ekstension sker i sagittalplanet.', r: true, x: 'Bevægelsen sker om en frontal akse.' },
      { t: 'sf', q: 'Håndleddet har tre frihedsgrader, og hofteleddet har to.', r: false, x: 'Håndleddet har to, og skulder og hofte har tre.' },
      { t: 'par', q: 'Match plan og bevægelse.', p: [['Sagittalplanet', 'Fleksion og ekstension'], ['Frontalplanet', 'Abduktion og adduktion'], ['Transversalplanet', 'Rotation, pronation og supination']], x: 'Hver bevægelse hører til et plan og en akse.' },
      { t: 'par', q: 'Match bevægelse og beskrivelse.', p: [['Pronation', 'Håndfladen nedad'], ['Supination', 'Håndfladen opad'], ['Dorsalfleksion', 'Foden op'], ['Inversion', 'Fodsålen indad']], x: 'Plantarfleksion er foden ned, eversion er fodsålen udad.' }
    ]
  },
  {
    nr: 'III', titel: 'Muskelarbejde og løftestænger', min: 9,
    intro: 'Musklerne arbejder i hold, og knoglerne er løftestænger. Det afgør, hvor meget kraft der skal til for at bevæge noget.',
    tredje: { vis: ['bic', 'brach', 'tri', 'b_humerus', 'b_radius', 'b_ulna', 'b_scapula', 'b_clavicula', 'b_ossacarpi', 'b_ossametacarpi', 'b_phalangeshnd'], fokus: ['bic', 'tri'], frame: ['b_humerus', 'b_radius', 'b_ulna'], view: 'right' },
    plancher: ['d-loftestang', 'g365', 'g410'],
    afsnit: [
      { h: 'Musklernes roller', p: '<ul><li><b>Agonist</b>: den muskel, der udfører bevægelsen, fx biceps ved albuefleksion.</li><li><b>Antagonist</b>: den, der modvirker den, fx triceps.</li><li><b>Synergist</b>: hjælper agonisten eller fjerner uønskede bevægelser, fx brachialis.</li><li><b>Stabilisator</b>: holder et andet led i ro, så bevægelsen kan ske, fx skulderens muskler, når du bøjer albuen.</li></ul>' },
      { h: 'Typer af muskelarbejde', p: '<ul><li><b>Koncentrisk</b>: musklen forkortes, mens den arbejder.</li><li><b>Excentrisk</b>: musklen forlænges, mens den arbejder, fx når du sætter dig langsomt ned på en stol.</li><li><b>Isometrisk</b>: musklen arbejder uden at ændre længde.</li></ul>' },
      { h: 'Åben og lukket kæde', p: '<p>I <b>åben kæde</b> bevæger den yderste del sig frit, fx knæekstension i en maskine. I <b>lukket kæde</b> står den yderste del fast, fx et squat. Lukket kæde aktiverer flere muskler omkring flere led på én gang.</p>' },
      { h: 'Løftestænger', p: '<p>Et led er et omdrejningspunkt, og knoglen er stangen. <b>Kraftmoment = kraft × momentarm</b>. De fleste muskler i kroppen er <b>3. klasses løftestænger</b>: de hæfter tæt på leddet og skal derfor yde stor kraft, men til gengæld flytter de enden af knoglen hurtigt og langt.</p>' }
    ],
    strukturer: ['bic', 'tri', 'brach'],
    klinik: '<p>Når du giver en patient en øvelse, kan du gøre den lettere eller sværere ved at ændre <b>momentarmen</b>: en strakt arm i sideløft er meget tungere end en bøjet, selv med samme vægt i hånden.</p>',
    quiz: [
      { q: 'Hvilken rolle har triceps, når biceps bøjer albuen?', a: ['Agonist', 'Antagonist', 'Synergist', 'Stabilisator'], r: 1, x: 'Triceps modvirker albuefleksion og er antagonist.' },
      { q: 'Hvad kaldes det, når musklen forlænges under arbejde?', a: ['Koncentrisk', 'Excentrisk', 'Isometrisk', 'Lukket kæde'], r: 1, x: 'Excentrisk arbejde, fx når du sætter dig langsomt.' },
      { q: 'Hvilken slags løftestang er biceps ved albuefleksion?', a: ['1. klasse', '2. klasse', '3. klasse', 'Ingen af dem'], r: 2, x: 'Muskelkraften sidder mellem leddet og belastningen i hånden.' },
      { q: 'Hvad er kraftmomentet?', a: ['Kraft + momentarm', 'Kraft × momentarm', 'Kraft ÷ momentarm', 'Kun kraften'], r: 1, x: 'Kraftmoment = kraft × den vinkelrette afstand til leddet.' },
      { t: 'sf', q: 'Triceps er antagonist, når biceps bøjer albuen.', r: true, x: 'Brachialis er synergist.' },
      { t: 'sf', q: 'Ved excentrisk arbejde forkortes musklen.', r: false, x: 'Musklen forlænges, mens den arbejder, fx når du sætter dig langsomt ned på en stol.' },
      { t: 'par', q: 'Match rolle og eksempel.', p: [['Agonist', 'Biceps ved albuefleksion'], ['Antagonist', 'Triceps ved albuefleksion'], ['Synergist', 'Brachialis'], ['Stabilisator', 'Skulderens muskler, når du bøjer albuen']], x: 'Stabilisatoren holder et andet led i ro.' },
      { t: 'par', q: 'Match muskelarbejde og kendetegn.', p: [['Koncentrisk', 'Musklen forkortes'], ['Excentrisk', 'Musklen forlænges'], ['Isometrisk', 'Musklen ændrer ikke længde'], ['Lukket kæde', 'Den yderste del står fast, fx squat']], x: 'Lukket kæde aktiverer flere muskler omkring flere led.' }
    ]
  }
];

OB.LEKTIONER.knogler = [
  {
    nr: 'I', titel: 'Knoglevævet', min: 9,
    intro: 'Knogler er levende væv, der hele tiden bygges op og nedbrydes. De tilpasser sig den belastning, de får.',
    tredje: { both: true, vis: SKEL, fokus: ['b_femur', 'b_humerus', 'b_tibia'], frame: SKEL, view: 'front' },
    plancher: ['d-knogle', 'g244', 'g207', 'g255'],
    afsnit: [
      { h: 'Knoglernes opgaver', p: '<p>Skelettet bærer kroppen, beskytter organerne, giver musklerne noget at trække i, er depot for <b>calcium og fosfat</b> og danner blodceller i den <b>røde knoglemarv</b>.</p>' },
      { h: 'Knogletyper', p: '<table class="rom"><thead><tr><th>Type</th><th>Eksempel</th></tr></thead><tbody><tr><td>Lange</td><td>Femur, humerus, phalanges</td></tr><tr><td>Korte</td><td>Carpalknoglerne</td></tr><tr><td>Flade</td><td>Sternum, scapula, kraniets knogler</td></tr><tr><td>Uregelmæssige</td><td>Hvirvlerne</td></tr><tr><td>Sesamknogler</td><td>Patella, ligger i en sene</td></tr></tbody></table>' },
      { h: 'En lang knogle', p: '<p>Skaftet hedder <b>diafysen</b>, enderne <b>epifyserne</b> og overgangen <b>metafysen</b>. Hos børn vokser knoglen i længden i <b>epifyseskiven</b>, der lukker sig efter puberteten. Udenpå sidder <b>periost</b> (benhinden) med blodkar og nerver. Skaftet er tyk, <b>kompakt knogle</b>, og enderne er <b>spongiøs knogle</b> med bjælker, der følger belastningslinjerne.</p>' },
      { h: 'Knoglecellerne', p: '<ul><li><b>Osteoblaster</b> bygger ny knogle.</li><li><b>Osteocytter</b> er osteoblaster, der er muret inde i knoglen. De mærker belastningen.</li><li><b>Osteoklaster</b> nedbryder knogle.</li></ul><p>Knoglen tilpasser sig sin belastning (<b>Wolffs lov</b>): den bliver stærkere, hvor den belastes, og svagere, hvor den ikke gør.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved <b>osteoporose</b> nedbrydes mere knogle, end der bygges, og knoglerne brækker lettere, typisk håndled, hvirvler og hofte. Vægtbærende træning og styrketræning er med til at forebygge det. En almindelig fraktur er typisk helet nok til at blive belastet efter omkring 6–12 uger, men det afhænger af knoglen, bruddet og patientens alder.</p>',
    quiz: [
      { q: 'Hvilke celler nedbryder knoglevæv?', a: ['Osteoblaster', 'Osteocytter', 'Osteoklaster', 'Kondrocytter'], r: 2, x: 'Osteoklaster nedbryder, osteoblaster bygger op.' },
      { q: 'Hvor vokser en lang knogle i længden hos børn?', a: ['I diafysen', 'I epifyseskiven', 'I periost', 'I marvhulen'], r: 1, x: 'Epifyseskiven er vækstzonen, der lukker efter puberteten.' },
      { q: 'Hvilken slags knogle er patella?', a: ['Lang knogle', 'Kort knogle', 'Sesamknogle', 'Flad knogle'], r: 2, x: 'Patella ligger i quadricepssenen og er kroppens største sesamknogle.' },
      { q: 'Hvad siger Wolffs lov?', a: ['Knogler vokser hele livet uden at stoppe', 'Knogler tilpasser sig den belastning, de får', 'Knogler heler altid på præcis seks uger', 'Knogler kan ikke ændre form efter voksenalderen'], r: 1, x: 'Knoglen bliver stærkere, hvor den belastes.' },
      { t: 'sf', q: 'Osteoklaster nedbryder knogle, og osteoblaster bygger ny knogle.', r: true, x: 'Osteocytter er osteoblaster, der er muret inde i knoglen.' },
      { t: 'sf', q: 'Hos børn vokser en lang knogle i længden i diafysen.', r: false, x: 'Den vokser i længden i epifyseskiven.' },
      { t: 'par', q: 'Match knogletype og eksempel.', p: [['Lange knogler', 'Femur og humerus'], ['Korte knogler', 'Carpalknoglerne'], ['Flade knogler', 'Sternum og scapula'], ['Sesamknogler', 'Patella, i en sene']], x: 'Hvirvlerne er uregelmæssige knogler.' },
      { t: 'par', q: 'Match del af den lange knogle og beskrivelse.', p: [['Diafyse', 'Skaftet, tyk kompakt knogle'], ['Epifyse', 'Enden, spongiøs knogle'], ['Metafyse', 'Overgangen mellem skaft og ende'], ['Periost', 'Benhinden med blodkar og nerver']], x: 'Wolffs lov: knoglen tilpasser sig sin belastning.' }
    ]
  },
  {
    nr: 'II', titel: 'Ledtyperne', min: 9,
    intro: 'Et led er der, hvor to knogler mødes. Nogle led bevæger sig slet ikke, andre kan bevæge sig i alle retninger.',
    tredje: { both: true, vis: SKEL, fokus: ['b_humerus', 'b_femur', 'b_ulna', 'b_radius'], frame: SKEL, view: 'front' },
    plancher: ['d-ledtyper', 'g300', 'g321', 'g342', 'g309', 'g311'],
    afsnit: [
      { h: 'Tre hovedtyper', p: '<table class="rom"><thead><tr><th>Type</th><th>Forbundet af</th><th>Eksempel</th></tr></thead><tbody><tr><td>Fibrøse led</td><td>Bindevæv</td><td>Kraniets suturer, mellem tibia og fibula distalt</td></tr><tr><td>Kartilaginøse led</td><td>Brusk</td><td>Symphysis pubica, disci mellem hvirvlerne, epifyseskiven</td></tr><tr><td>Synoviale led</td><td>En ledkapsel med ledvæske</td><td>Skulder, albue, hofte, knæ og de fleste andre</td></tr></tbody></table>' },
      { h: 'Et synovialt led', p: '<p>Knogleenderne er dækket af glat <b>hyalin ledbrusk</b>. Rundt om sidder en <b>ledkapsel</b> med et ydre fibrøst lag og et indre <b>synovialt lag</b>, der danner <b>ledvæsken</b>. Ledvæsken smører og ernærer brusken. Mange led har desuden <b>ledbånd</b>, og nogle har en ledskive, en menisk eller et labrum.</p>' },
      { h: 'De seks synoviale ledtyper', p: '<table class="rom"><thead><tr><th>Ledtype</th><th>Akser</th><th>Eksempel</th></tr></thead><tbody><tr><td>Kugleled</td><td>3</td><td>Skulder, hofte</td></tr><tr><td>Hængselled</td><td>1</td><td>Albuen (humeroulnar), fingrenes IP-led</td></tr><tr><td>Tapled (drejeled)</td><td>1</td><td>Atlas om dens, caput radii mod ulna</td></tr><tr><td>Ellipseled (æggeled)</td><td>2</td><td>Håndleddet</td></tr><tr><td>Sadelled</td><td>2</td><td>Tommelens CMC-led</td></tr><tr><td>Planled (glideled)</td><td>Glidning</td><td>Facetled, mellem carpalknoglerne</td></tr></tbody></table>' }
    ],
    strukturer: [],
    klinik: '<p>Ved <b>artrose</b> nedbrydes ledbrusken gradvist, og leddet bliver stift og smertefuldt. Træning, der belaster leddet passende, er førstevalg i behandlingen af knæ- og hofteartrose, fx programmet GLA:D.</p>',
    quiz: [
      { q: 'Hvilken slags led er symphysis pubica?', a: ['Fibrøst', 'Kartilaginøst', 'Synovialt kugleled', 'Synovialt planled'], r: 1, x: 'De to pubisknogler er forbundet af en fibrobruskskive.' },
      { q: 'Hvor mange akser har et sadelled?', a: ['1', '2', '3', 'Ingen, det glider'], r: 1, x: 'Sadelleddet, fx tommelens CMC-led, har to akser.' },
      { q: 'Hvad danner ledvæsken?', a: ['Ledbrusken på knogleenderne', 'Ledkapslens synoviale lag', 'Ledbåndene, der holder leddet', 'Knoglemarven inde i knoglen'], r: 1, x: 'Synovialmembranen danner ledvæsken.' },
      { q: 'Hvilket af disse er et tapled?', a: ['Hofteleddet mellem lårben og bækken', 'Leddet mellem atlas og dens axis', 'Håndleddet mellem underarm og hånd', 'Knæleddet mellem lårben og skinneben'], r: 1, x: 'Atlas drejer om dens som om en tap.' },
      { t: 'sf', q: 'Synoviale led har en ledkapsel med ledvæske.', r: true, x: 'Ledvæsken smører og ernærer brusken.' },
      { t: 'sf', q: 'Symphysis pubica er et synovialt led.', r: false, x: 'Det er et kartilaginøst led, forbundet af brusk.' },
      { t: 'par', q: 'Match ledtype og eksempel.', p: [['Kugleled', 'Skulder og hofte'], ['Hængselled', 'Albuen og fingrenes IP-led'], ['Ellipseled', 'Håndleddet'], ['Sadelled', 'Tommelens CMC-led']], x: 'Planled glider, og tapled (drejeled) har én akse.' },
      { t: 'par', q: 'Match ledtype og antal akser.', p: [['Kugleled', 'Tre akser'], ['Ellipseled', 'To akser (ellipse)'], ['Hængselled', 'Én akse (hængsel)']], x: 'Sadelled har også to akser.' }
    ]
  },
  {
    nr: 'III', titel: 'Brusk, sener og ledbånd', min: 8,
    intro: 'Det bløde væv omkring leddene skal holde det hele sammen. Det har en dårlig blodforsyning, og derfor heler det langsomt.',
    tredje: { both: true, vis: SKEL, fokus: ['b_patella', 'b_tibia', 'b_femur'], frame: ['b_femur', 'b_tibia', 'b_patella'], view: 'front' },
    plancher: ['g295', 'g300', 'g349', 'g442'],
    afsnit: [
      { h: 'Tre slags brusk', p: '<table class="rom"><thead><tr><th>Type</th><th>Findes i</th></tr></thead><tbody><tr><td>Hyalin brusk</td><td>Ledfladerne, costalbrusken, luftrøret</td></tr><tr><td>Fibrøs brusk</td><td>Menisker, disci, symphysis pubica</td></tr><tr><td>Elastisk brusk</td><td>Øret, epiglottis</td></tr></tbody></table><p>Brusk har <b>ingen blodkar</b> og ernæres gennem ledvæsken. Bevægelse og skiftende belastning er derfor vigtig for bruskens sundhed.</p>' },
      { h: 'Sener, ledbånd og fascier', p: '<ul><li><b>Sener</b> forbinder muskel med knogle.</li><li><b>Ledbånd</b> forbinder knogle med knogle og styrer leddets bevægelse.</li><li><b>Fascier</b> er hinder af bindevæv, der omgiver musklerne og deler dem i rum.</li><li><b>Bursae</b> er små væskefyldte poser, der mindsker gnidning, hvor en sene glider over knogle.</li><li><b>Seneskeder</b> omgiver lange sener, fx ved håndleddet og anklen.</li></ul>' },
      { h: 'Sådan heler bløddele', p: '<table class="rom"><thead><tr><th>Fase</th><th>Varighed (ca.)</th><th>Det sker</th></tr></thead><tbody><tr><td>Inflammation</td><td>De første dage</td><td>Hævelse, rødme, varme og smerter. Oprydning.</td></tr><tr><td>Proliferation</td><td>Fra dage til ca. 3–6 uger</td><td>Nyt, uordnet kollagen dannes.</td></tr><tr><td>Remodellering</td><td>Måneder til over et år</td><td>Kollagenet ordnes efter belastningen og bliver stærkere.</td></tr></tbody></table>' }
    ],
    strukturer: [],
    klinik: '<p>Ledbåndsforstuvninger inddeles i <b>grad I</b> (strækning), <b>grad II</b> (delvis ruptur) og <b>grad III</b> (total ruptur). Gradvis øget belastning i remodelleringsfasen er med til at ordne det nye kollagen og gøre vævet stærkt igen.</p>',
    quiz: [
      { q: 'Hvad forbinder et ledbånd?', a: ['Muskel med knogle', 'Knogle med knogle', 'Muskel med muskel', 'Sene med knogle'], r: 1, x: 'Ledbånd: knogle til knogle. Sene: muskel til knogle.' },
      { q: 'Hvilken slags brusk findes i meniskerne?', a: ['Hyalin', 'Fibrøs', 'Elastisk', 'Spongiøs'], r: 1, x: 'Menisker, disci og symfyser er fibrøs brusk.' },
      { q: 'Hvordan ernæres ledbrusken?', a: ['Gennem egne blodkar', 'Gennem ledvæsken', 'Gennem knoglemarven', 'Gennem senerne'], r: 1, x: 'Brusken har ingen blodkar og får næring fra ledvæsken.' },
      { q: 'I hvilken fase ordnes det nye kollagen efter belastningen?', a: ['Inflammation', 'Proliferation', 'Remodellering', 'Ingen af dem'], r: 2, x: 'Remodelleringen varer måneder og styres af belastningen.' },
      { t: 'sf', q: 'Brusk har ingen blodkar og ernæres gennem ledvæsken.', r: true, x: 'Bevægelse og skiftende belastning er derfor vigtig.' },
      { t: 'sf', q: 'Ledbånd forbinder muskel med knogle.', r: false, x: 'Sener forbinder muskel med knogle. Ledbånd forbinder knogle med knogle.' },
      { t: 'par', q: 'Match bruskype og sted.', p: [['Hyalin brusk', 'Ledfladerne, costalbrusken og luftrøret'], ['Fibrøs brusk', 'Menisker, disci og symphysis pubica'], ['Elastisk brusk', 'Øret og epiglottis']], x: 'Fibrøs brusk findes i meniskerne.' },
      { t: 'raek', q: 'Sæt vævets helingsfaser i rækkefølge.', a: ['Inflammation: hævelse, rødme, varme og smerter', 'Proliferation: nyt, uordnet kollagen dannes', 'Remodellering: kollagenet ordnes efter belastningen'], x: 'Remodellering tager måneder til over et år.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'bevaegelser'), { klar: true, side: 'Hele skelettet', intro: 'Anatomiens sprog: retninger, planer, akser og bevægelser. Start her, så resten af kapitlerne giver mening.' });
Object.assign(OB.KAPITLER.find(k => k.id === 'knogler'), { klar: true, side: 'Hele skelettet', intro: 'Hvordan knogler, led, brusk og ledbånd er bygget, og hvordan de heler.' });
