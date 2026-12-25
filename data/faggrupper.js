// Origo · Hvilke kapitler der hører til hvilke fag og uddannelser, og hvad der står på forsiden for hvert studie.
// Fag og lag. Hvert kapitel hører til ét fag. For hver uddannelse er hvert fag enten
// K = kerne (vises først), T = tværfagligt (foldet, men let at nå) eller - = skjult (kan opsøges under "Udforsk andre fag" og i søgning).
// Første udkast, ikke fagligt tjekket. Ret her, så følger forsiden med. Intet slettes, og fremgang bevares, når man skifter uddannelse.
OB.FAGOMR = [
  { id: 'anat', navn: 'Anatomi', kaps: ['ergohaand', 'bevaegelser', 'knogler', 'skulder', 'albue', 'hofte', 'fod', 'ryg', 'snitanatomi', 'skelet', 'led', 'muskler', 'nerverkar', 'regioner', 'stamme', 'hjertelunge', 'organer', 'spinalnerver', 'baevsener', 'sprog', 'tunge', 'armrum', 'kroprum', 'hovedhals'] },
  { id: 'fys', navn: 'Fysiologi', kaps: ['fysiologi', 'kredslob', 'fordoejelse', 'nervesystem', 'nyrehormon', 'klinfys', 'cellebiologi', 'cellelivdod'] },
  { id: 'syg', navn: 'Sygdom og behandling', kaps: ['patologi', 'farmakologi', 'mikrobiologi', 'genetik', 'akut'] },
  { id: 'kem', navn: 'Kemi og biokemi', kaps: ['kemi', 'biokemi'] },
  { id: 'blod', navn: 'Blod og laboratorie', kaps: ['blodimmun', 'haemostase', 'labteknik'] },
  { id: 'straal', navn: 'Stråling og billeder', kaps: ['straaling', 'billeddiag', 'nuklear', 'straalebehandling', 'thoraxbilleder'] },
  { id: 'klin', navn: 'Klinisk praksis', kaps: ['patientcases', 'testpraksis', 'anamnese', 'vitale', 'opsporing', 'sygdomsforloeb', 'ergopraksis', 'radpraksis', 'sygeplejeproces', 'sygecases', 'sosupraksis', 'sosudelegation', 'livetsafslutning', 'icf', 'vaevheling', 'skadesundersoegelse', 'idraetspraksis', 'hygiejne', 'forflytning', 'sygeplejebilleder', 'sygeplejepraksis', 'sygeplejepraksis2', 'ergonomi', 'hjaelpemidler', 'aktivitetsanalyse', 'klinundersoegelse', 'biomekanik', 'oevelser', 'ernaering', 'traeningslaere', 'holdtraening', 'undervisning', 'vaevgreb'] },
  { id: 'samf', navn: 'Fag og samfund', kaps: ['psykologi', 'etikjura', 'evidens', 'folkesundhed', 'journalfoering', 'studieteknik'] }
];
OB.LAG = {
  //        anat  fys   syg   kem   blod  straal klin samf
  fys:   { anat: 'K', fys: 'K', syg: 'K', kem: 'T', blod: 'T', straal: 'T', klin: 'K', samf: 'K' },
  syg:   { anat: 'T', fys: 'K', syg: 'K', kem: 'T', blod: 'T', straal: '-', klin: 'K', samf: 'K' },
  sosu:  { anat: 'T', fys: 'K', syg: 'K', kem: '-', blod: 'T', straal: '-', klin: 'K', samf: 'K' },
  erg:   { anat: 'K', fys: 'K', syg: 'K', kem: '-', blod: '-', straal: '-', klin: 'K', samf: 'K' },
  idr:   { anat: 'K', fys: 'K', syg: 'T', kem: 'T', blod: '-', straal: '-', klin: 'T', samf: 'T' },
  med:   { anat: 'K', fys: 'K', syg: 'K', kem: 'K', blod: 'K', straal: 'T', klin: 'T', samf: 'T' },
  rad:   { anat: 'K', fys: 'K', syg: 'T', kem: 'T', blod: 'T', straal: 'K', klin: 'T', samf: 'K' },
  bio:   { anat: '-', fys: 'K', syg: 'K', kem: 'K', blod: 'K', straal: '-', klin: '-', samf: 'T' },
  andre: { anat: 'K', fys: 'K', syg: 'K', kem: 'T', blod: 'T', straal: 'T', klin: 'K', samf: 'K' }
};
// Kernen for hvert studie, i den rækkefølge kapitlerne vises. Resten ligger under "Mere, der kan være relevant" (eller er skjult, hvis faget er '-' i OB.LAG).
// Udvalgt af Origo som et første bud. En studerende eller underviser fra hvert fag bør rette til, se GENNEMSYN.md.
// Forsidens tre genveje for hvert studie: [link, tegning (img/fl-…), titel, undertitel]. 'dansk|engelsk'. Det vigtigste først.
// Udvalget er Origos bud og må gerne rettes af en fra faget. Alle øvelser ligger under Øvelser. 'andre' bruges også, når man ikke har valgt studie.
OB.FORSIDE = {
  fys: [['oev/anat', 'anatomi', 'Anatomi-quiz|Anatomy quiz', 'Kan du navnene? 10 spørgsmål i 3D|Do you know the names? 10 questions in 3D'], ['undersoeg', 'undersoeg', 'Undersøg en patient|Examine a patient', 'Hvad spørger og tester du?|What do you ask and test?'], ['program', 'program', 'Byg et program|Build a programme', 'Hvilke øvelser vælger du?|Which exercises do you choose?']],
  syg: [['vitale', 'vitale', 'Vitale tegn|Vital signs', 'Mål, forstå og reagér|Measure, understand and respond'], ['medregn', 'medregn', 'Medicinregning|Medication calculation', 'Find din fejl, og øv den|Find your mistake and practise it'], ['sygeplejepraksis', 'seng', 'Sygepleje i praksis|Nursing in practice', 'Det, du møder på afdelingen|What you meet on the ward']],
  sosu: [['forflytning', 'forflyt', 'Forflytning og løft|Transfers and lifting', 'Pas på borgeren og din ryg|Look after the person and your back'], ['anderledes', 'opdag', 'Noget er anderledes|Something is different', 'Se det, før det bliver alvorligt|See it before it gets serious'], ['hygiejne', 'haender', 'Hygiejne|Hygiene', 'Rene hænder stopper smitte|Clean hands stop infection']],
  erg: [['hjemmet', 'hjemmet', 'Gør hjemmet klar|Get the home ready', 'Find det, der spænder ben|Find what gets in the way'], ['aktivitetsanalyse', 'koekken', 'Analysér en aktivitet|Analyse an activity', 'Hvad kræver en frokost?|What does a lunch require?'], ['oev/anat', 'anatomi', 'Anatomi-quiz|Anatomy quiz', 'Kan du navnene? 10 spørgsmål i 3D|Do you know the names? 10 questions in 3D']],
  idr: [['uge', 'uge', 'Planlæg ugen|Plan the week', 'Hvor meget træning, og hvornår?|How much training, and when?'], ['oev/anat', 'anatomi', 'Anatomi-quiz|Anatomy quiz', 'Kan du navnene? 10 spørgsmål i 3D|Do you know the names? 10 questions in 3D'], ['program', 'program', 'Byg et program|Build a programme', 'Hvilke øvelser vælger du?|Which exercises do you choose?']],
  med: [['klinundersoegelse', 'undersoeg', 'Undersøg patienten|Examine the patient', 'Se, føl, bank og lyt|Look, feel, tap and listen'], ['lommekort/abcde', 'akut', 'Akut syg: ABCDE|Acutely ill: ABCDE', 'Det farligste først|The most dangerous first'], ['oev/anat', 'anatomi', 'Anatomi-quiz|Anatomy quiz', 'Kan du navnene? 10 spørgsmål i 3D|Do you know the names? 10 questions in 3D']],
  rad: [['billedtjek', 'billedtjek', 'Er billedet godt nok?|Is the image good enough?', 'Godkend det, eller tag det om|Accept it or take it again'], ['billeddiag', 'roentgen', 'Røntgen, CT og MR|X-ray, CT and MRI', 'Hvad viser hvilket billede?|What does each image show?'], ['oev/anat', 'anatomi', 'Anatomi-quiz|Anatomy quiz', 'Kan du navnene? 10 spørgsmål i 3D|Do you know the names? 10 questions in 3D']],
  bio: [['labteknik', 'lab', 'I laboratoriet|In the laboratory', 'Fra prøve til svar|From sample to result'], ['labsvar', 'labsvar', 'Find fejlen i prøvesvaret|Find the error in the result', 'Prøven, apparatet eller patienten?|The sample, the analyser or the patient?'], ['blodimmun', 'celler', 'Blod og immunforsvar|Blood and the immune system', 'Cellerne og deres opgaver|The cells and their jobs']],
  andre: [['oev/anat', 'anatomi', 'Anatomi-quiz|Anatomy quiz', 'Kan du navnene? 10 spørgsmål i 3D|Do you know the names? 10 questions in 3D'], ['samtale', 'samtale', 'Øv en samtale|Practise a conversation', 'Hvad ville du sige?|What would you say?'], ['lommekort', 'lommekort', 'Lommekort|Pocket cards', 'Hurtig hjælp i praktikken|Quick help on placement']]
};
// De samtaler, der ligner hverdagen på studiet mest, står først. Resten følger efter.
OB.SAMFAG = { fys: ['oevelser', 'holdet', 'vaner', 'gensvar'], syg: ['bange', 'doede', 'vred', 'tolk'], sosu: ['nejtak', 'hjem', 'nysgerrig', 'truer'], erg: ['oevelser', 'nejtak', 'nikker', 'holdet'], idr: ['oevelser', 'holdet', 'vaner', 'gensvar'], med: ['nikker', 'doede', 'vaner', 'tolk'], rad: ['bange', 'nikker', 'tolk', 'uenige'], bio: ['bange', 'vred', 'uenige', 'gensvar'] };
// Studier, der låner patienter og eksamenscases fra et andet fag, til de får deres egne.
OB.LAAN = { idr: 'fys' };
// Kapitler, der er skrevet til bestemte studier. De vises ikke på de andre studier, heller ikke i søgning. Står et kapitel ikke her, afgør OB.LAG det.
OB.KUN = { idraetspraksis: ['idr'], radpraksis: ['rad'], ergopraksis: ['erg'], sygeplejeproces: ['syg'], sygecases: ['syg', 'sosu'], sosupraksis: ['sosu'], sosudelegation: ['sosu'], livetsafslutning: ['sosu'], sygdomsforloeb: ['syg'], opsporing: ['syg', 'sosu'], sygeplejepraksis: ['syg'], sygeplejepraksis2: ['syg', 'sosu'], sygeplejebilleder: ['syg', 'sosu'], aktivitetsanalyse: ['erg'], hjaelpemidler: ['erg'], ergohaand: ['erg', 'fys'], klinundersoegelse: ['med'], labteknik: ['bio'], straaling: ['rad'], nuklear: ['rad'], straalebehandling: ['rad'], billeddiag: ['rad', 'med'], snitanatomi: ['rad', 'med'], oevelser: ['fys', 'erg', 'idr'], holdtraening: ['fys', 'idr'], vaevgreb: ['fys', 'erg'], tunge: ['fys', 'idr'], biomekanik: ['fys', 'erg', 'idr'] };
OB.KERNE = {
  fys: ['muskler', 'led', 'regioner', 'nerverkar', 'skelet', 'spinalnerver', 'tunge', 'testpraksis', 'vaevgreb', 'patientcases', 'biomekanik', 'traeningslaere', 'oevelser', 'holdtraening', 'undervisning', 'fysiologi', 'kredslob', 'nervesystem', 'patologi', 'baevsener', 'stamme', 'forflytning', 'ergonomi', 'psykologi', 'journalfoering', 'icf', 'vaevheling', 'skadesundersoegelse', 'armrum', 'kroprum', 'cellelivdod', 'hovedhals'],
  syg: ['vitale', 'opsporing', 'sygdomsforloeb', 'sygeplejeproces', 'sygecases', 'sygeplejepraksis', 'sygeplejepraksis2', 'sygeplejebilleder', 'hygiejne', 'akut', 'patientcases', 'testpraksis', 'kredslob', 'farmakologi', 'patologi', 'mikrobiologi', 'ernaering', 'nyrehormon', 'fordoejelse', 'psykologi', 'undervisning', 'etikjura', 'journalfoering', 'icf', 'anamnese'],
  sosu: ['vitale', 'opsporing', 'sosupraksis', 'sosudelegation', 'livetsafslutning', 'icf', 'sygecases', 'hygiejne', 'forflytning', 'traeningslaere', 'sygeplejepraksis2', 'sygeplejebilleder', 'ernaering', 'akut', 'patientcases', 'testpraksis', 'psykologi', 'undervisning', 'etikjura', 'journalfoering', 'folkesundhed', 'ergonomi', 'kredslob', 'fordoejelse'],
  erg: ['ergopraksis', 'ergohaand', 'aktivitetsanalyse', 'hjaelpemidler', 'ergonomi', 'patientcases', 'testpraksis', 'vaevgreb', 'undervisning', 'traeningslaere', 'muskler', 'led', 'nerverkar', 'nervesystem', 'skelet', 'regioner', 'biomekanik', 'forflytning', 'psykologi', 'patologi', 'journalfoering', 'icf', 'vaevheling', 'armrum'],
  idr: ['idraetspraksis', 'fysiologi', 'biomekanik', 'muskler', 'traeningslaere', 'led', 'skelet', 'oevelser', 'holdtraening', 'skadesundersoegelse', 'kredslob', 'hjertelunge', 'nervesystem', 'nerverkar', 'regioner', 'baevsener', 'ernaering', 'biokemi', 'undervisning', 'psykologi', 'folkesundhed', 'evidens', 'akut', 'tunge', 'vaevheling'],
  med: ['klinundersoegelse', 'kredslob', 'patologi', 'farmakologi', 'hjertelunge', 'nyrehormon', 'nervesystem', 'patientcases', 'testpraksis', 'mikrobiologi', 'blodimmun', 'haemostase', 'biokemi', 'cellebiologi', 'genetik', 'organer', 'stamme', 'regioner', 'nerverkar', 'spinalnerver', 'akut', 'psykologi', 'armrum', 'kroprum', 'thoraxbilleder', 'anamnese', 'cellelivdod', 'hovedhals'],
  rad: ['radpraksis', 'straaling', 'billeddiag', 'snitanatomi', 'nuklear', 'straalebehandling', 'skelet', 'led', 'regioner', 'stamme', 'hjertelunge', 'organer', 'kredslob', 'hygiejne', 'akut', 'etikjura', 'psykologi', 'kroprum', 'thoraxbilleder'],
  bio: ['labteknik', 'blodimmun', 'haemostase', 'kemi', 'biokemi', 'cellebiologi', 'mikrobiologi', 'genetik', 'hygiejne', 'nyrehormon', 'patologi', 'patientcases', 'evidens', 'etikjura', 'psykologi', 'cellelivdod']
};
