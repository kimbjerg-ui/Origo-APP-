// Origo · Kapitel VI: Fod og ankel. Plancher: Gray's Anatomy (1918), offentligt domæne.
Object.assign(OB.PLANCHER, {
  g258: { t: 'Tibia og fibula forfra', d: 'Malleolus medialis er tibias ende, malleolus lateralis er fibulas.' },
  g268: { t: 'Fodens knogler, fodryggen', d: 'Talus, calcaneus, naviculare, cuboideum, de tre cuneiformia, metatarsi og phalanges.' },
  g357: { t: 'Ankelleddet i frontalsnit', d: 'Talus sidder i gaflen mellem de to malleoler.' },
  g354: { t: 'Fodens ledbånd medialt', d: 'Det trekantede lig. deltoideum.' },
  g355: { t: 'Fodens ledbånd lateralt', d: 'Lig. talofibulare anterius, calcaneofibulare og talofibulare posterius.' },
  g358: { t: 'Fodsålens ledbånd', d: 'De lange plantare ledbånd og peroneus longus’ sene under foden.' },
  g437: { t: 'Underbenets forside', d: 'Tibialis anterior, extensor hallucis longus og extensor digitorum longus.' },
  g438: { t: 'Læggen, overfladisk', d: 'Gastrocnemius’ to hoveder og soleus under dem.' },
  g439: { t: 'Læggen, dybt', d: 'Popliteus, tibialis posterior og de lange tåfleksorer.' },
  g439pop: { t: 'M. popliteus', d: 'Den lille muskel i knæhasen, der låser knæet op.' },
  g441: { t: 'Seneskederne ved anklen, lateralt og fortil', d: 'Peronealsenerne løber bag malleolus lateralis.' },
  g442: { t: 'Seneskederne ved anklen, medialt', d: 'Senerne, a. tibialis posterior og n. tibialis bag malleolus medialis.' },
  g444: { t: 'Fodsålens muskler, første lag', d: 'Abductor hallucis, flexor digitorum brevis og abductor digiti minimi.' },
  g445: { t: 'Fodsålens muskler, andet lag', d: 'Quadratus plantae og lumbricales.' },
  g446: { t: 'Fodens dorsale interossei', d: 'De spreder tæerne ud fra 2. tå.' }
});

Object.assign(OB.MUSKLER, {
  gas: { n: 'M. gastrocnemius', g: 'Underbenets muskler', o: 'Femurs mediale og laterale condyl', i: 'Tuber calcanei via achillessenen', inn: 'N. tibialis', rod: 'S1–S2', f: 'Plantarflekterer foden og flekterer knæet.' },
  sol: { n: 'M. soleus', g: 'Underbenets muskler', o: 'Caput og bagside af fibula og linea m. solei på tibia', i: 'Tuber calcanei via achillessenen', inn: 'N. tibialis', rod: 'S1–S2', f: 'Plantarflekterer foden. Holder dig oprejst, når du står.' },
  ta: { n: 'M. tibialis anterior', g: 'Underbenets muskler', o: 'Tibias laterale flade og membrana interossea', i: 'Os cuneiforme mediale og basis af metatarsale I', inn: 'N. peroneus profundus', rod: 'L4–L5', f: 'Dorsalflekterer og inverterer foden.' },
  edl: { n: 'M. extensor digitorum longus', g: 'Underbenets muskler', o: 'Tibias laterale condyl og fibulas forside', i: 'Dorsalaponeurosen på 2.–5. tå', inn: 'N. peroneus profundus', rod: 'L5–S1', f: 'Ekstenderer 2.–5. tå og dorsalflekterer foden.' },
  ehl: { n: 'M. extensor hallucis longus', g: 'Underbenets muskler', o: 'Fibulas forside, midt på', i: 'Yderste phalanx på storetåen', inn: 'N. peroneus profundus', rod: 'L5', f: 'Ekstenderer storetåen og dorsalflekterer foden.' },
  perl: { n: 'M. peroneus longus', g: 'Underbenets muskler', o: 'Caput fibulae og fibulas øverste to tredjedele', i: 'Os cuneiforme mediale og basis af metatarsale I, under foden', inn: 'N. peroneus superficialis', rod: 'L5–S1', f: 'Everterer og plantarflekterer foden. Støtter tværbuen.' },
  perb: { n: 'M. peroneus brevis', g: 'Underbenets muskler', o: 'Fibulas nederste to tredjedele', i: 'Tuberositas ossis metatarsalis V', inn: 'N. peroneus superficialis', rod: 'L5–S1', f: 'Everterer og plantarflekterer foden. Beskytter mod at vride om.' },
  tp: { n: 'M. tibialis posterior', g: 'Underbenets muskler', o: 'Bagsiden af tibia, fibula og membrana interossea', i: 'Os naviculare og ossa cuneiformia', inn: 'N. tibialis', rod: 'L4–L5', f: 'Inverterer og plantarflekterer foden. Bærer den mediale fodbue.' },
  fdl: { n: 'M. flexor digitorum longus', g: 'Underbenets muskler', o: 'Tibias bagside', i: 'Yderste phalanx på 2.–5. tå', inn: 'N. tibialis', rod: 'L5–S2', f: 'Flekterer 2.–5. tå og plantarflekterer foden.' },
  fhl: { n: 'M. flexor hallucis longus', g: 'Underbenets muskler', o: 'Fibulas bagside', i: 'Yderste phalanx på storetåen', inn: 'N. tibialis', rod: 'S1–S2', f: 'Flekterer storetåen. Vigtig i afsættet, når du går.' },
  fdb: { n: 'M. flexor digitorum brevis', g: 'Fodens muskler', o: 'Tuber calcanei og aponeurosis plantaris', i: 'Mellemphalanx på 2.–5. tå', inn: 'N. plantaris medialis', rod: 'S1–S2', f: 'Flekterer 2.–5. tå og støtter længdebuen.' },
  abdhal: { n: 'M. abductor hallucis', g: 'Fodens muskler', o: 'Tuber calcanei, medialt', i: 'Proksimale phalanx på storetåen, medialt', inn: 'N. plantaris medialis', rod: 'S1–S2', f: 'Abducerer storetåen og støtter den mediale fodbue.' },
  abddm: { n: 'M. abductor digiti minimi', g: 'Fodens muskler', o: 'Tuber calcanei og aponeurosis plantaris', i: 'Proksimale phalanx på lilletåen, lateralt', inn: 'N. plantaris lateralis', rod: 'S1–S3', f: 'Abducerer lilletåen og støtter den laterale fodbue.' },
  intp: { n: 'Mm. interossei pedis', g: 'Fodens muskler', o: 'Mellem ossa metatarsi', i: 'Proksimale phalanx og dorsalaponeurosen', inn: 'N. plantaris lateralis', rod: 'S2–S3', f: 'De dorsale spreder tæerne ud fra 2. tå, de plantare samler dem.' },
  lumbp: { n: 'Mm. lumbricales pedis', g: 'Fodens muskler', o: 'Senerne fra flexor digitorum longus', i: 'Proksimale phalanx og dorsalaponeurosen, 2.–5. tå', inn: 'N. plantaris medialis (1.) og lateralis (2.–4.)', rod: 'S2–S3', f: 'Flekterer grundleddene og holder tæerne strakte mod underlaget.' }
});

Object.assign(OB.KNOGLER, {
  b_fibula: { n: 'Fibula', da: 'Lægben', punkter: ['Caput fibulae', 'Collum fibulae', 'Malleolus lateralis'] },
  b_talus: { n: 'Talus', da: 'Springben', punkter: ['Trochlea tali', 'Caput tali', 'Collum tali'] },
  b_calcaneus: { n: 'Calcaneus', da: 'Hælben', punkter: ['Tuber calcanei', 'Sustentaculum tali'] },
  b_ossatarsi: { n: 'Ossa tarsi', da: 'Fodrodsknoglerne', punkter: ['Talus og calcaneus', 'Os naviculare med tuberositas', 'Os cuboideum', 'Os cuneiforme mediale, intermedium og laterale'] }
});

Object.assign(OB.NERVER, {
  ti: { n: 'N. tibialis', rod: 'L4–S3', fra: 'N. ischiadicus', til: 'Alle muskler bag på underbenet og via nn. plantares fodsålens muskler. Huden under foden.', note: 'Går bag malleolus medialis gennem tarsaltunnelen.' },
  pc: { n: 'N. peroneus communis', rod: 'L4–S2', fra: 'N. ischiadicus', til: 'Deler sig i n. peroneus superficialis og profundus.', note: 'Ligger lige under huden omkring collum fibulae og kan klemmes her, fx af gips eller korslagte ben.' },
  pp: { n: 'N. peroneus profundus', rod: 'L4–S1', fra: 'N. peroneus communis', til: 'Musklerne på underbenets forside. Huden mellem 1. og 2. tå.', note: 'Skade giver dropfod.' },
  ps: { n: 'N. peroneus superficialis', rod: 'L5–S1', fra: 'N. peroneus communis', til: 'Peroneus longus og brevis. Huden på det meste af fodryggen.', note: '' }
});

const FOOT = ['gas', 'sol', 'pop', 'ta', 'edl', 'ehl', 'perl', 'perb', 'tp', 'fdl', 'fhl', 'fdb', 'abdhal', 'abddm', 'intp', 'lumbp', 'b_femur', 'b_patella', 'b_tibia', 'b_fibula', 'b_talus', 'b_calcaneus', 'b_ossatarsi', 'b_ossametatarsi', 'b_phalangesfod'];
const FOOTB = ['b_tibia', 'b_fibula', 'b_talus', 'b_calcaneus', 'b_ossatarsi', 'b_ossametatarsi', 'b_phalangesfod'];

OB.LEKTIONER.fod = [
  {
    nr: 'I', titel: 'Fodens knogler og led', min: 10,
    intro: 'Foden har 26 knogler og en lang række led. Den skal både være et stift løftestangsarm og en blød støddæmper, alt efter hvor du er i skridtet.',
    tredje: { vis: FOOTB, fokus: ['b_talus', 'b_calcaneus'], frame: FOOTB.slice(2), view: 'right' },
    plancher: ['g268', 'g258', 'g357', 'g355', 'g354', 'g358'],
    afsnit: [
      { h: 'Knoglerne', p: '<p>Bagest ligger <b>talus</b> oven på <b>calcaneus</b>. Foran dem ligger <b>os naviculare</b> medialt og <b>os cuboideum</b> lateralt, og foran naviculare de tre <b>ossa cuneiformia</b>. Så følger fem <b>metatarsi</b> og 14 <b>phalanges</b>. Storetåen har to phalanges, de andre tæer tre.</p>' },
      { h: 'Ankelleddet og det subtalare led', p: '<ul><li><b>Art. talocruralis</b> (ankelleddet): talus sidder i en gaffel mellem tibia og de to malleoler. Et hængselled til dorsal- og plantarfleksion. Talus er bredest fortil, så leddet er mest stabilt i dorsalfleksion og mest ustabilt i plantarfleksion.</li><li><b>Art. subtalaris</b> mellem talus og calcaneus står for det meste af inversion og eversion.</li></ul>' },
      { h: 'Ledbåndene', p: '<p>Lateralt sidder tre ledbånd: <b>lig. talofibulare anterius</b>, <b>lig. calcaneofibulare</b> og <b>lig. talofibulare posterius</b>. Medialt sidder det kraftige, trekantede <b>lig. deltoideum</b>. Det forreste talofibulare ledbånd er det, der oftest rives.</p>' },
      { h: 'Fodens buer', p: '<p>Foden har en <b>medial længdebue</b> (den højeste), en <b>lateral længdebue</b> og en <b>tværbue</b>. De holdes oppe af knoglernes form, af ledbånd som <b>aponeurosis plantaris</b> og spring-ligamentet, og af muskler, især <b>tibialis posterior</b> og <b>peroneus longus</b>. Når du går op på tæerne, strammes aponeurosis plantaris, og buen hæver sig. Det kaldes <b>windlass-mekanismen</b>.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Normalt udslag i ankelen er omkring 20° dorsalfleksion og 40–50° plantarfleksion. <b>Inversionstraume</b>, hvor foden vrides indad i plantarfleksion, er den hyppigste idrætsskade. Det rammer først lig. talofibulare anterius. Brug <b>Ottawa-reglerne</b> til at afgøre, om der skal tages røntgen: ømhed på bagkanten eller spidsen af malleolerne, på os naviculare eller basis af metatarsale V, eller manglende evne til at gå fire skridt.</p>',
    quiz: [
      { q: 'Hvilket ledbånd rives oftest ved et inversionstraume?', a: ['Lig. deltoideum', 'Lig. talofibulare anterius', 'Lig. calcaneofibulare', 'Lig. talofibulare posterius'], r: 1, x: 'Det forreste talofibulare ledbånd er spændt i plantarfleksion og rives først.' },
      { q: 'I hvilket led sker det meste af inversion og eversion?', a: ['Art. talocruralis', 'Art. subtalaris', 'Lisfrancs led', 'MTP-leddene'], r: 1, x: 'Det subtalare led mellem talus og calcaneus.' },
      { q: 'Hvornår er ankelleddet mest stabilt?', a: ['I plantarfleksion', 'I dorsalfleksion', 'I inversion', 'Det er lige stabilt hele vejen'], r: 1, x: 'Talus er bredest fortil og kiles ind i gaflen ved dorsalfleksion.' },
      { q: 'Hvilken muskel bærer især den mediale fodbue?', a: ['M. peroneus brevis', 'M. tibialis anterior', 'M. tibialis posterior', 'M. soleus'], r: 2, x: 'Tibialis posterior hæfter under naviculare og cuneiformia og løfter den mediale bue.' },
      { t: 'sf', q: 'Ankelleddet er mest stabilt i dorsalfleksion, fordi talus er bredest fortil.', r: true, x: 'I plantarfleksion er leddet mest ustabilt.' },
      { t: 'sf', q: 'Lig. deltoideum sidder lateralt og er det ledbånd, der oftest rives.', r: false, x: 'Lig. deltoideum sidder medialt. Det er lig. talofibulare anterius lateralt, der oftest rives.' },
      { t: 'par', q: 'Match strukturen med dens rolle.', p: [['Lig. deltoideum', 'Kraftigt, trekantet ledbånd medialt'], ['Lig. talofibulare anterius', 'Lateralt ledbånd, der oftest rives'], ['Aponeurosis plantaris', 'Holder fodbuen oppe og strammes ved windlass-mekanismen']], x: 'Lateralt sidder tre ledbånd: talofibulare anterius, calcaneofibulare og talofibulare posterius.' },
      { t: 'raek', q: 'Sæt fodens knogler i rækkefølge fra hælen og fremad.', a: ['Calcaneus og talus', 'Os naviculare og os cuboideum', 'Ossa cuneiformia', 'Metatarsi', 'Phalanges'], x: 'Foden har 26 knogler: fem metatarsi og 14 phalanges.' },
      { q: 'Hvad er den hyppigste idrætsskade?', a: ['Inversionstraume af ankelen', 'Eversionstraume af ankelen', 'Achillesseneruptur', 'Fraktur af scaphoideum'], r: 0, x: 'Foden vrides indad i plantarfleksion og rammer først lig. talofibulare anterius.' },
      { q: 'Hvad hører til Ottawa-reglerne for røntgen af ankel?', a: ['Manglende evne til at gå fire skridt', 'Hævelse i knæet', 'Smerter ved dyb indånding', 'Hård hud under foden'], r: 0, x: 'Reglerne dækker også ømhed på bagkanten eller spidsen af malleolerne, på os naviculare og basis af metatarsale V.' },
      { q: 'Hvad er windlass-mekanismen?', a: ['Fodbuen hæver sig, når aponeurosis plantaris strammes på tæerne', 'Achillessenen slækkes, når foden dorsalflekteres', 'Talus drejer ud af ankelgaflen ved tåafsæt', 'Tværbuen falder sammen, når foden belastes'], r: 0, x: 'Når du går op på tæerne, strammes aponeurosis plantaris, og buen hæver sig.' }
    ]
  },
  {
    nr: 'II', titel: 'Underbenets muskler', min: 10,
    intro: 'Underbenet er delt i tre rum af knogler og fascier. Hvert rum har sin funktion og sin nerve.',
    tredje: { vis: FOOT, fokus: ['ta', 'ehl', 'edl', 'perl', 'perb', 'gas', 'sol', 'tp', 'fdl', 'fhl'], frame: ['b_tibia', 'b_fibula'], view: 'front' },
    plancher: ['g437', 'g438', 'g439', 'g441', 'g442', 'g439pop'],
    afsnit: [
      { h: 'De tre rum', p: '<table class="rom"><thead><tr><th>Rum</th><th>Muskler</th><th>Funktion</th><th>Nerve</th></tr></thead><tbody><tr><td>Forreste</td><td>Tibialis anterior, extensor hallucis longus, extensor digitorum longus</td><td>Dorsalfleksion, ekstension af tæerne</td><td>N. peroneus profundus</td></tr><tr><td>Laterale</td><td>Peroneus longus og brevis</td><td>Eversion</td><td>N. peroneus superficialis</td></tr><tr><td>Bageste</td><td>Gastrocnemius, soleus, popliteus, tibialis posterior, flexor digitorum longus, flexor hallucis longus</td><td>Plantarfleksion, inversion, fleksion af tæerne</td><td>N. tibialis</td></tr></tbody></table>' },
      { h: 'Triceps surae og achillessenen', p: '<p><b>Gastrocnemius</b> og <b>soleus</b> kaldes tilsammen triceps surae. De hæfter med kroppens stærkeste sene, <b>achillessenen</b>, på tuber calcanei. Gastrocnemius krydser også knæet, så den er svagest som plantarfleksor med bøjet knæ. Soleus arbejder lige godt i alle knæstillinger.</p>' },
      { h: 'Bag malleolus medialis', p: '<p>Fra fortil til bagtil: <b>T</b>ibialis posterior, flexor <b>D</b>igitorum longus, <b>A</b>rterie og <b>V</b>ene (tibialis posterior), <b>N</b>. tibialis og flexor <b>H</b>allucis longus. Huskeord: “Tom, Dick And Very Nervous Harry”.</p>' }
    ],
    strukturer: ['ta', 'ehl', 'edl', 'perl', 'perb', 'gas', 'sol', 'tp', 'fdl', 'fhl'],
    klinik: '<p><b>Achillesseneruptur</b> giver et smæld bag hælen, som om nogen sparkede en. Test med <b>Thompsons test</b>: patienten ligger på maven, og når du klemmer læggen, plantarflekterer foden ikke. <b>Kompartmentsyndrom</b> i forreste rum giver stærke smerter, der ikke passer til skaden, og er en akut tilstand.</p>',
    quiz: [
      { q: 'Hvilken nerve innerverer underbenets forreste rum?', a: ['N. tibialis', 'N. peroneus superficialis', 'N. peroneus profundus', 'N. saphenus'], r: 2, x: 'N. peroneus profundus: tibialis anterior og de lange ekstensorer.' },
      { q: 'Hvilke muskler everterer foden?', a: ['Tibialis anterior og posterior', 'Peroneus longus og brevis', 'Gastrocnemius og soleus', 'De lange tåfleksorer'], r: 1, x: 'Det laterale rum, peronealmusklerne, everterer.' },
      { q: 'Hvorfor er gastrocnemius svagest med bøjet knæ?', a: ['Fordi den krydser knæet og bliver slap', 'Fordi soleus hæmmer den', 'Fordi n. tibialis strækkes', 'Den er ikke svagere'], r: 0, x: 'Gastrocnemius udspringer på femur. Med bøjet knæ er den forkortet og kan ikke yde så meget.' },
      { q: 'Hvad viser en positiv Thompsons test?', a: ['Forreste korsbåndsruptur (ACL)', 'Achillesseneruptur', 'Brud på ankelleddet', 'Dropfod ved nerveskade'], r: 1, x: 'Foden plantarflekterer ikke, når læggen klemmes, fordi senen er overrevet.' },
      { t: 'sf', q: 'Soleus arbejder lige godt i alle knæstillinger.', r: true, x: 'Gastrocnemius krydser også knæet og er svagest som plantarfleksor med bøjet knæ.' },
      { t: 'sf', q: 'Gastrocnemius er stærkest som plantarfleksor med bøjet knæ.', r: false, x: 'Den krydser også knæet, så den er svagest med bøjet knæ.' },
      { t: 'par', q: 'Match underbenets rum med nerven.', p: [['Forreste rum', 'N. peroneus profundus'], ['Laterale rum', 'N. peroneus superficialis'], ['Bageste rum', 'N. tibialis']], x: 'Hvert rum har sin funktion og sin nerve.' },
      { t: 'raek', q: 'Sæt strukturerne bag malleolus medialis i rækkefølge fra fortil til bagtil.', a: ['M. tibialis posterior', 'M. flexor digitorum longus', 'A. og v. tibialis posterior', 'N. tibialis', 'M. flexor hallucis longus'], x: 'Huskeord: Tom, Dick And Very Nervous Harry.' },
      { q: 'Hvad tester Thompsons test?', a: ['Achillesseneruptur', 'Ruptur af lig. talofibulare', 'Dropfod ved nerveskade', 'Plantar fasciitis'], r: 0, x: 'Patienten ligger på maven, og når du klemmer læggen, plantarflekterer foden ikke.' },
      { q: 'En patient har stærke smerter i forreste rum af underbenet, som ikke passer til skaden. Hvad er det?', a: ['Kompartmentsyndrom, en akut tilstand', 'Almindelig muskelømhed efter træning', 'Plantar fasciitis i hælen', 'Dropfod efter nerveskade'], r: 0, x: 'Det er akut og kræver hurtig vurdering.' }
    ]
  },
  {
    nr: 'III', titel: 'Fodens muskler og gangen', min: 9,
    intro: 'Fodsålens små muskler holder buerne oppe og tæerne mod jorden. Sammen med underbenets muskler gør de det muligt at gå.',
    tredje: { vis: FOOT, fokus: ['fdb', 'abdhal', 'abddm', 'intp', 'lumbp'], frame: ['b_ossatarsi', 'b_ossametatarsi', 'b_phalangesfod', 'b_calcaneus'], view: 'top' },
    plancher: ['g444', 'g445', 'g446', 'g358'],
    afsnit: [
      { h: 'Fodsålens muskler', p: '<p>Fodsålen har fire lag muskler. I det yderste lag ligger <b>abductor hallucis</b>, <b>flexor digitorum brevis</b> og <b>abductor digiti minimi</b>. Dybere ligger quadratus plantae, lumbricales og interossei. De innerveres af <b>n. plantaris medialis og lateralis</b>, grene af n. tibialis. Under dem alle ligger den stramme <b>aponeurosis plantaris</b>.</p>' },
      { h: 'Gangcyklus', p: '<p>Et skridt for ét ben er en <b>standfase</b> (ca. 60 %) og en <b>svingfase</b> (ca. 40 %). Standfasen deles i hælisæt, fodfladekontakt, midtstand, hælløft og tåafsæt.</p><table class="rom"><thead><tr><th>Fase</th><th>Det arbejder</th></tr></thead><tbody><tr><td>Hælisæt</td><td>Tibialis anterior sænker foden blødt (excentrisk)</td></tr><tr><td>Midtstand</td><td>Gluteus medius holder bækkenet vandret, soleus styrer tibia frem</td></tr><tr><td>Tåafsæt</td><td>Triceps surae og flexor hallucis longus skubber fra</td></tr><tr><td>Svingfase</td><td>Iliopsoas trækker benet frem, tibialis anterior løfter foden fri af jorden</td></tr></tbody></table>' }
    ],
    strukturer: ['abdhal', 'fdb', 'abddm', 'intp', 'lumbp'],
    klinik: '<p><b>Plantar fasciitis</b> giver smerter under hælen, værst ved de første skridt om morgenen. Det er en overbelastning af aponeurosis plantaris’ fæste på calcaneus. <b>Dropfod</b> ses som en “slapping” fod ved hælisæt eller et højt løft af knæet i svingfasen, så tæerne ikke slæber.</p>',
    quiz: [
      { q: 'Hvor stor en del af gangcyklus er standfase?', a: ['Ca. 40 %', 'Ca. 50 %', 'Ca. 60 %', 'Ca. 80 %'], r: 2, x: 'Standfasen er omkring 60 % og svingfasen omkring 40 %.' },
      { q: 'Hvad gør tibialis anterior ved hælisæt?', a: ['Plantarflekterer foden kraftigt', 'Sænker foden blødt mod underlaget', 'Everterer foden', 'Låser knæet'], r: 1, x: 'Den arbejder excentrisk og forhindrer, at forfoden smækker ned.' },
      { q: 'Hvilken nerve innerverer fodsålens muskler?', a: ['N. peroneus superficialis', 'N. peroneus profundus', 'N. tibialis via nn. plantares', 'N. saphenus'], r: 2, x: 'N. plantaris medialis og lateralis er grene af n. tibialis.' },
      { q: 'Hvornår er smerterne typisk værst ved plantar fasciitis?', a: ['Om aftenen efter en lang dag', 'Ved de første skridt om morgenen', 'Når man sidder ned og hviler', 'Kun under selve løbeturen'], r: 1, x: 'Aponeurosen strammes ved de første skridt efter hvile.' },
      { t: 'sf', q: 'En gangcyklus for ét ben er cirka 60 % standfase og 40 % svingfase.', r: true, x: 'Standfasen deles i hælisæt, fodfladekontakt, midtstand, hælløft og tåafsæt.' },
      { t: 'sf', q: 'Ved hælisæt hæver tibialis anterior foden koncentrisk.', r: false, x: 'Tibialis anterior sænker foden blødt, altså excentrisk.' },
      { t: 'raek', q: 'Sæt standfasens trin i rækkefølge.', a: ['Hælisæt', 'Fodfladekontakt', 'Midtstand', 'Hælløft', 'Tåafsæt'], x: 'Derefter følger svingfasen.' },
      { t: 'par', q: 'Match gangfasen med det, der arbejder.', p: [['Hælisæt', 'Tibialis anterior sænker foden blødt'], ['Midtstand', 'Gluteus medius holder bækkenet vandret'], ['Tåafsæt', 'Triceps surae og flexor hallucis longus skubber fra'], ['Svingfase', 'Iliopsoas trækker benet frem']], x: 'I svingfasen løfter tibialis anterior også foden fri af jorden.' },
      { q: 'Hvilken tilstand giver smerter under hælen, værst ved de første skridt om morgenen?', a: ['Plantar fasciitis', 'Achillesseneruptur', 'Dropfod', 'Inversionstraume'], r: 0, x: 'Det er en overbelastning af aponeurosis plantaris’ fæste på calcaneus.' },
      { q: 'Hvilke nerver innerverer fodsålens muskler?', a: ['N. plantaris medialis og lateralis', 'N. peroneus profundus', 'N. peroneus superficialis', 'N. femoralis'], r: 0, x: 'De er grene af n. tibialis.' }
    ]
  },
  {
    nr: 'IV', titel: 'Nerver, kar og klinik', min: 9,
    intro: 'N. ischiadicus deler sig i to nerver over knæet. Den ene ligger beskyttet bag på benet, den anden lige under huden ved fibula.',
    tredje: { vis: FOOT, fokus: ['ta', 'edl', 'ehl', 'perl', 'perb', 'gas', 'sol'], frame: ['b_tibia', 'b_fibula', 'b_talus'], view: 'front' },
    plancher: ['g832', 'g827', 'g442', 'g441'],
    afsnit: [
      { h: 'N. tibialis', p: '<p>Fortsætter lige ned gennem knæhasen og læggen, innerverer alle muskler i det bageste rum og går bag malleolus medialis gennem tarsaltunnelen. Under foden deler den sig i <b>n. plantaris medialis og lateralis</b>.</p>' },
      { h: 'N. peroneus communis', p: '<p>Slynger sig om <b>collum fibulae</b> lige under huden og deler sig i <b>n. peroneus profundus</b> til det forreste rum og <b>n. peroneus superficialis</b> til peronealmusklerne og huden på fodryggen. Skade giver <b>dropfod</b>: patienten kan ikke dorsalflektere foden og løfter knæet højt for at få tæerne fri.</p>' },
      { h: 'Arterierne og pulsene', p: '<p><b>A. poplitea</b> deler sig under knæet i <b>a. tibialis anterior</b> og <b>a. tibialis posterior</b>. A. tibialis anterior fortsætter som <b>a. dorsalis pedis</b> på fodryggen, hvor pulsen mærkes lateralt for extensor hallucis longus’ sene. Pulsen fra a. tibialis posterior mærkes bag malleolus medialis.</p>' }
    ],
    strukturer: [],
    nerver: ['ti', 'pc', 'pp', 'ps'],
    klinik: '<p>Mærk altid <b>dorsalis pedis- og tibialis posterior-pulsen</b> ved mistanke om dårligt kredsløb i benet. Tryk på n. peroneus communis ved fibulahovedet, fx fra en stram gips eller lang tid med korslagte ben, kan give en forbigående dropfod.</p>',
    quiz: [
      { q: 'Hvor er n. peroneus communis mest udsat?', a: ['I knæhasen', 'Om collum fibulae', 'Bag malleolus medialis', 'I tarsaltunnelen'], r: 1, x: 'Den ligger lige under huden, hvor den slynger sig om fibulas hals.' },
      { q: 'Hvad er dropfod tegn på?', a: ['Skade på n. tibialis ved tarsaltunnelen', 'Skade på n. peroneus (communis eller profundus)', 'Achillesseneruptur med manglende plantarfleksion', 'Fraktur af malleolerne med hævelse'], r: 1, x: 'Musklerne i forreste rum er lammede, så foden kan ikke dorsalflekteres.' },
      { q: 'Hvor mærker du a. dorsalis pedis?', a: ['Bag malleolus medialis, mellem sener og hælen', 'I knæhasen midt bag knæleddet', 'På fodryggen lateralt for extensor hallucis longus’ sene', 'Under hælen på midten af calcaneus'], r: 2, x: 'A. dorsalis pedis ligger på fodryggen lige lateralt for storetåens ekstensorsene.' },
      { q: 'Hvilken nerve løber gennem tarsaltunnelen?', a: ['N. tibialis', 'N. peroneus profundus', 'N. suralis', 'N. saphenus'], r: 0, x: 'N. tibialis går bag malleolus medialis gennem tarsaltunnelen.' },
      { t: 'sf', q: 'N. peroneus communis slynger sig om collum fibulae lige under huden.', r: true, x: 'Derfor kan tryk dér give dropfod.' },
      { t: 'sf', q: 'Pulsen fra a. tibialis posterior mærkes bag malleolus lateralis.', r: false, x: 'Den mærkes bag malleolus medialis.' },
      { t: 'par', q: 'Match nerven med det, den forsyner.', p: [['N. tibialis', 'Alle muskler i det bageste rum'], ['N. peroneus profundus', 'Det forreste rum'], ['N. peroneus superficialis', 'Peronealmusklerne og huden på fodryggen']], x: 'N. ischiadicus deler sig over knæet i n. tibialis og n. peroneus communis.' },
      { t: 'raek', q: 'Sæt arteriens vej fra knæhasen til fodryggen i rækkefølge.', a: ['A. poplitea', 'A. tibialis anterior', 'A. dorsalis pedis'], x: 'Pulsen mærkes på fodryggen lateralt for extensor hallucis longus’ sene.' },
      { q: 'Efter lang tid med korslagte ben har en patient en forbigående dropfod. Hvilken nerve er trykket?', a: ['N. peroneus communis ved fibulahovedet', 'N. tibialis i tarsaltunnelen', 'N. ischiadicus i balden', 'N. femoralis i lysken'], r: 0, x: 'Patienten kan ikke dorsalflektere foden og løfter knæet højt for at få tæerne fri.' },
      { q: 'Hvilke pulse mærker du ved mistanke om dårligt kredsløb i benet?', a: ['Dorsalis pedis og tibialis posterior', 'Kun a. radialis ved håndleddet', 'Kun a. carotis på halsen', 'Kun a. brachialis i albuebøjningen'], r: 0, x: 'Mærk dem altid ved mistanke om dårligt kredsløb i benet.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'fod'), {
  klar: true, titel: 'Underben, fod og ankel',
  intro: 'Fra knæet til tæerne. Ankelforstuvninger, achillessener og dropfod: alt det, du skal kunne genkende på idrætsbanen og i klinikken.',
  r3d: FOOT, f3d: ['b_tibia', 'b_fibula', 'b_talus', 'b_calcaneus'], view3d: 'front', side: 'Højre underben og fod',
  front: ['ta', 'edl', 'ehl', 'perl', 'perb', 'b_tibia', 'b_fibula']
});
Object.assign(OB.PL_M, { g437: ['ta', 'ehl', 'edl', 'perl'], g438: ['gas', 'sol'], g439: ['pop', 'tp', 'fdl', 'fhl', 'sol'], g439pop: ['pop'], g441: ['perl', 'perb', 'edl', 'ehl', 'ta'], g442: ['tp', 'fdl', 'fhl'], g444: ['abdhal', 'fdb', 'abddm'], g445: ['lumbp', 'fdl'], g446: ['intp'] });
