// Origo · Mundtlig anatomi: træk en region eller et generelt spørgsmål, svar højt på tid, og tjek dig selv mod stikord.
// Indholdet er skrevet af Origo fra almindelig anatomisk viden. Regionerne er Origos egen inddeling og er ikke pensum.
// Tjek altid mod jeres undervisning og de krav, jeres eksamen stiller.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const REGIONER = [
  { id: 'hoved', t: 'Hoved og hals', plan: ['d-skelet'], kap: ['skelet', 'muskler'],
    opg: 'Gør rede for anatomien i hoved og hals: knogler, led, muskler og nerver, og hvad man ser af skader og problemer.',
    g: [
      ['Knogler', ['Kraniet: os frontale, parietale, temporale, occipitale, sphenoidale og ethmoidale', 'Ansigtsknogler og mandibel', 'Os hyoideum', 'Syv halshvirvler, C1 (atlas) og C2 (axis med dens)']],
      ['Led', ['Kæbeleddet (temporomandibulærleddet)', 'Atlantooccipitalleddet: nik (fleksion og ekstension)', 'Atlantoaksialleddet: rotation, dens som akse']],
      ['Muskler', ['Tyggemuskler: masseter, temporalis, pterygoideus medialis og lateralis', 'M. sternocleidomastoideus (SCM): rotation til modsat side, lateralfleksion til samme side', 'Mm. scaleni: løfter 1. og 2. ribben og bøjer halsen lateralt', 'Dybe nakkemuskler og øvre del af m. trapezius', 'Supra- og infrahyoide muskler: synkning og tale']],
      ['Nerver og kar', ['N. trigeminus (V): tyggemuskler og følesans i ansigtet', 'N. facialis (VII): mimiske muskler', 'N. accessorius (XI): SCM og trapezius', 'Plexus cervicalis (C1–C4) og n. phrenicus (C3–C5)', 'A. carotis communis og v. jugularis interna']],
      ['Klinik', ['Piskesmæld (whiplash) og nakkesmerter', 'Spændingshovedpine', 'Kæbeledsdysfunktion', 'Fraktur af dens og risiko for medullaskade']]
    ],
    spm: ['Hvilken bevægelse sker i atlantooccipitalleddet, og hvilken i atlantoaksialleddet?', 'Hvilke muskler drejer hovedet mod højre, og hvilken nerve styrer dem?', 'Hvad sker der med ansigtet ved skade på n. facialis?'] },

  { id: 'ryg', t: 'Rygsøjle og ryg', plan: ['d-rygsoejle'], kap: ['skelet', 'led', 'muskler'],
    opg: 'Gør rede for rygsøjlens opbygning, bevægelser og stabilitet, rygmusklerne og rygmarvens nerver.',
    g: [
      ['Knogler', ['Cirka 33 hvirvler: 7 cervikale, 12 thorakale, 5 lumbale, 5 sammenvoksede sakrale og 3–5 coccygeale', 'Hvirvlens dele: corpus, arcus, proc. spinosus, proc. transversus og foramen vertebrale', 'Kurver: cervikal og lumbal lordose, thorakal og sakral kyfose']],
      ['Led og ligamenter', ['Facetled (zygapofysealled) og intervertebrale led med discus', 'Discus: nucleus pulposus inderst og anulus fibrosus yderst', 'Lig. longitudinale anterius og posterius, lig. flavum, lig. interspinale og supraspinale', 'Bevægelser: fleksion, ekstension, lateralfleksion og rotation. Rotationen er størst i hals og thorax']],
      ['Muskler', ['M. erector spinae: iliocostalis, longissimus og spinalis', 'Transversospinale muskler: multifidus, semispinalis og rotatores', 'M. quadratus lumborum og m. psoas major', 'Mavemusklerne som stabilisering af lænden']],
      ['Nerver', ['31 par spinalnerver', 'Medulla spinalis ender omkring L1–L2 (conus medullaris)', 'Cauda equina', 'Dermatomer og myotomer']],
      ['Klinik', ['Diskusprolaps, oftest L4–L5 og L5–S1', 'Spinalstenose', 'Skoliose', 'Lumbago (uspecifikke lænderygsmerter)', 'Cauda equina syndrom: akut tilstand']]
    ],
    spm: ['Hvorfor har rygsøjlen kurver, og hvad gør de ved belastningen?', 'Hvordan kan en diskusprolaps give smerter ned i benet?', 'Hvilke muskler stabiliserer lænden?'] },

  { id: 'thorax', t: 'Thorax og åndedræt', plan: ['d-skelet'], kap: ['skelet', 'muskler'],
    opg: 'Gør rede for brystkassens opbygning, åndedrætsmusklerne og de organer, brystkassen beskytter.',
    g: [
      ['Knogler', ['Sternum: manubrium, corpus og proc. xiphoideus', '12 par ribben: 7 ægte, 3 falske og 2 flydende', '12 thorakale hvirvler']],
      ['Led', ['Costovertebrale led', 'Sternocostale led med brusk', 'Ribbenenes bevægelse ved ind- og udånding ("pumpehåndtag" og "spandehank")']],
      ['Muskler', ['Diaphragma: den vigtigste indåndingsmuskel, n. phrenicus (C3–C5)', 'Mm. intercostales externi: indånding. Mm. intercostales interni: udånding ved kraftigt åndedræt', 'Hjælpemuskler: SCM, scaleni og pectoralis minor', 'Mavemusklerne ved kraftig udånding']],
      ['Organer og nerver', ['Lunger: højre har 3 lapper, venstre har 2', 'Pleura: parietalt og viskeralt blad', 'Hjertet i mediastinum', 'N. vagus (X) og n. phrenicus']],
      ['Klinik', ['Ribbensbrud', 'Pneumothorax', 'Nedsat brystkasseudvidelse ved smerter eller stivhed', 'Åndedrætsfysioterapi og stillinger']]
    ],
    spm: ['Hvad sker der med diaphragma og ribbenene ved indånding?', 'Hvorfor er højre lunge opdelt i tre lapper og venstre i to?', 'Hvilke muskler hjælper ved meget anstrengt vejrtrækning?'] },

  { id: 'mave', t: 'Mave, bækken og bækkenbund', plan: ['d-skelet', 'd-muskler-for'], kap: ['skelet', 'muskler'],
    opg: 'Gør rede for mavemusklerne, bækkenets knogler og led og bækkenbundens opbygning og funktion.',
    g: [
      ['Mavemuskler', ['M. rectus abdominis: fleksion af truncus', 'M. obliquus externus og internus: rotation og lateralfleksion', 'M. transversus abdominis: dybeste lag, øger det intraabdominale tryk og stabiliserer', 'Linea alba og rectusskeden']],
      ['Bækken', ['Os coxae: ilium, ischium og pubis', 'Sacrum og coccyx', 'Sacroiliacaleddet (SI-led): lille bevægelse, stærke ledbånd', 'Symfysen']],
      ['Bækkenbund', ['M. levator ani og m. coccygeus', 'Funktion: støtte for bækkenorganerne, lukkemekanisme og samarbejde med mave- og rygmuskler', 'N. pudendus (S2–S4)']],
      ['Klinik', ['Diastase af mavemusklerne', 'Lyskebrok', 'Bækkenløsning', 'Inkontinens og bækkenbundstræning']]
    ],
    spm: ['Hvordan samarbejder transversus abdominis, bækkenbunden, diaphragma og multifidus?', 'Hvorfor bevæger SI-leddet sig kun lidt?', 'Hvilken rolle har bækkenbunden ved hoste og løft?'] },

  { id: 'skulder', t: 'Skulder og overarm', plan: ['d-skelet', 'd-muskler-for', 'd-led'], kap: ['skelet', 'led', 'muskler'],
    opg: 'Gør rede for skulderkompleksets knogler, led og muskler, nerver og typiske skader.',
    g: [
      ['Knogler', ['Scapula, clavicula og humerus', 'Proc. coracoideus og acromion', 'Tuberculum majus og minus på humerus']],
      ['Led', ['Glenohumeralleddet: kugleled, meget bevægeligt og mindre stabilt', 'Acromioclaviculærleddet (AC-led) og sternoclaviculærleddet (SC-led)', 'Scapulothorakal bevægelse: skulderbladet glider på thorax', 'Skulderrytmen: bevægelse i både glenohumeral- og scapulothorakal-leddet ved løft af armen']],
      ['Rotatorcuff', ['Supraspinatus: abduktion de første grader', 'Infraspinatus og teres minor: udadrotation', 'Subscapularis: indadrotation', 'Samlet: centrerer humerushovedet i cavitas glenoidalis']],
      ['Andre muskler', ['M. deltoideus: abduktion, n. axillaris', 'M. trapezius, m. rhomboideus og m. serratus anterior (n. thoracicus longus): skulderbladets stilling', 'M. pectoralis major og m. latissimus dorsi', 'Overarm: biceps brachii og brachialis (n. musculocutaneus), triceps brachii (n. radialis)']],
      ['Nerver og kar', ['Plexus brachialis (C5–Th1)', 'A. axillaris og a. brachialis']],
      ['Klinik', ['Impingement i subacromialrummet', 'Frossen skulder', 'Luksation af skulderen, oftest fortil', 'Clavikelfraktur']]
    ],
    spm: ['Hvorfor er skulderen så bevægelig, og hvad koster det på stabiliteten?', 'Hvad sker der, hvis n. axillaris skades?', 'Hvordan hænger bevægelsen i glenohumeralleddet og skulderbladet sammen ved løft af armen?'] },

  { id: 'albue', t: 'Albue, underarm og hånd', plan: ['d-led', 'd-muskler-for'], kap: ['skelet', 'led', 'muskler'],
    opg: 'Gør rede for albuens, underarmens og håndens knogler, led, muskler og nerver og typiske skader.',
    g: [
      ['Knogler', ['Humerus (epikondyler), radius og ulna', 'Carpus: 8 håndrodsknogler. Metacarpalia: 5. Falanger']],
      ['Led', ['Humeroulnarleddet og humeroradialleddet: fleksion og ekstension', 'Radioulnarleddene: pronation og supination', 'Håndleddet og fingrenes led']],
      ['Muskler', ['Fleksorer på underarmens forside, udspringer fra mediale epikondyl', 'Ekstensorer på underarmens bagside, udspringer fra laterale epikondyl', 'Pronator teres, pronator quadratus og supinator', 'Thenar- og hypothenarmuskler: tommel og lillefinger']],
      ['Nerver', ['N. medianus: går gennem carpaltunnelen og styrer fleksorerne og tommelmusklerne', 'N. ulnaris: løber bag mediale epikondyl og giver en lille finger-side', 'N. radialis: ekstensorerne. Skade giver faldhånd']],
      ['Klinik', ['Tennisalbue (lateral epikondylalgi) og golfalbue (medial)', 'Carpaltunnelsyndrom', 'Distal radiusfraktur (Colles)', 'Scaphoideumfraktur']]
    ],
    spm: ['Hvilke bevægelser foregår i albueregionen, og i hvilke led?', 'Hvilke symptomer giver carpaltunnelsyndrom, og hvorfor?', 'Hvilke muskler belastes ved tennisalbue?'] },

  { id: 'hofte', t: 'Hofte og lår', plan: ['d-skelet', 'd-muskler-for', 'd-muskler-bag'], kap: ['skelet', 'led', 'muskler'],
    opg: 'Gør rede for hofteleddets opbygning og stabilitet, lårets muskler og nerver og typiske skader.',
    g: [
      ['Knogler', ['Os coxae med acetabulum', 'Femur: caput, collum, trochanter major og minor, linea aspera']],
      ['Led', ['Hofteleddet: kugleled, stabilt med dyb ledpande og labrum', 'Lig. iliofemorale er kroppens stærkeste ledbånd', 'Bevægelser: fleksion, ekstension, abduktion, adduktion og rotation']],
      ['Muskler', ['Gluteus maximus: ekstension og udadrotation, n. gluteus inferior', 'Gluteus medius og minimus: abduktion og stabilitet af bækkenet i gang, n. gluteus superior', 'M. iliopsoas: den vigtigste hoftebøjer', 'Adduktorerne: n. obturatorius', 'Quadriceps femoris: n. femoralis', 'Hamstrings: semitendinosus, semimembranosus og biceps femoris, n. ischiadicus']],
      ['Nerver og kar', ['N. ischiadicus (L4–S3)', 'N. femoralis (L2–L4)', 'A. og v. femoralis']],
      ['Klinik', ['Lårbenshalsbrud', 'Hofteartrose', 'Trendelenburgs tegn ved svag gluteus medius', 'Trochanter-smerter']]
    ],
    spm: ['Hvorfor falder bækkenet til den ene side, hvis gluteus medius er svag?', 'Hvilke muskler styrer bøjning og strækning i hoften?', 'Hvorfor er lårbenshalsbrud et problem for blodforsyningen til caput femoris?'] },

  { id: 'knae', t: 'Knæ, underben og fod', plan: ['d-led', 'd-muskler-for', 'd-muskler-bag'], kap: ['skelet', 'led', 'muskler'],
    opg: 'Gør rede for knæets, anklens og fodens opbygning, underbenets muskler og nerver og typiske skader.',
    g: [
      ['Knogler', ['Femurs kondyler, tibia, fibula og patella', 'Tarsalknogler: talus og calcaneus m.fl. Metatarsalia og falanger']],
      ['Led og ligamenter', ['Tibiofemoralleddet (hængselled med rotation) og patellofemoralleddet', 'Korsbånd: forreste (ACL) forhindrer forskydning af tibia fremad, bageste (PCL) bagud', 'Kollateralledbånd: mediale (MCL) og laterale (LCL)', 'Menisker: mediale og laterale, støddæmpning og stabilitet', 'Ankelleddet: dorsal- og plantarfleksion. Lateralt ligamentkompleks (lig. talofibulare anterius oftest skadet) og deltoidligamentet medialt']],
      ['Muskler', ['Quadriceps: ekstension', 'Hamstrings: fleksion', 'Gastrocnemius og soleus: plantarfleksion via akillessenen, n. tibialis', 'M. tibialis anterior: dorsalfleksion, n. peroneus profundus', 'Mm. peronei: eversion, n. peroneus superficialis']],
      ['Fodens buer', ['Mediale og laterale længdebue og tværbuen', 'Plantar aponeurose og korte fodmuskler som støtte', 'Gangcyklus: standfase og svingfase']],
      ['Klinik', ['Forreste korsbåndsruptur', 'Meniskskade', 'Ankelforstuvning', 'Akillessenesmerter og -ruptur', 'Plantar fasciitis']]
    ],
    spm: ['Hvilke strukturer skal man mistænke, hvis knæet "giver sig" ved vridning?', 'Hvilke muskler løfter foden, og hvad sker der ved skade på n. peroneus?', 'Hvad gør fodens buer for belastningen?'] }
];

const GENERELLE = [
  { id: 'led', t: 'Synoviale led: opbygning og typer', plan: ['d-led'], kap: ['led'],
    opg: 'Forklar, hvordan et synovialt led er opbygget, og hvilke typer led der findes. Hvad betyder det for bevægelighed og stabilitet?',
    g: [
      ['Opbygning', ['Ledkapsel: fibrøst lag og synovialmembran', 'Ledbrusk (hyalin) på ledfladerne', 'Ledhule med synovialvæske: smøring og ernæring af brusken', 'Ligamenter, evt. menisker, labrum og bursae']],
      ['Typer', ['Kugleled (hofte, skulder)', 'Hængselled (albue, finger)', 'Drejeled (radioulnare, atlantoaksial)', 'Sadelled (tommelens rodled)', 'Ellipsoidled (håndled)', 'Planled (små led i fod og hånd)']],
      ['Funktion', ['Sammenhæng mellem bevægelighed og stabilitet: mere bevægelse giver typisk mindre stabilitet', 'Aktiv stabilitet (muskler) og passiv stabilitet (ledbånd, kapsel, knoglefacon)', 'Ledbevægelse og proprioception']]
    ],
    spm: ['Hvorfor er brusk så afhængig af bevægelse for at være sund?', 'Hvad adskiller et kugleled fra et hængselled?', 'Hvad betyder ledkapslen og ligamenterne for stabiliteten?'] },

  { id: 'muskel', t: 'Muskelkontraktion: fra nerve til kraft', plan: ['d-sarkomer'], kap: ['led'],
    opg: 'Forklar, hvordan en skeletmuskel trækker sig sammen, fra nerveimpuls til kraftudvikling.',
    g: [
      ['Forbindelsen til nerven', ['Alfamotorneuron og den motoriske endeplade', 'Acetylcholin frigives og giver et aktionspotentiale i muskelcellen', 'Aktionspotentialet breder sig i T-tubuli']],
      ['Calcium og krydsbroer', ['Calcium frigives fra det sarkoplasmatiske reticulum', 'Calcium binder til troponin, og tropomyosin flytter sig fra aktins bindingssteder', 'Myosinhoveder danner krydsbroer med aktin og trækker (kraftslag)', 'ATP løsner krydsbroen igen og gør hovedet klar til næste cyklus']],
      ['Sarkomeren', ['Sarkomeren er den kontraktile enhed mellem to Z-skiver', 'Glidende filamenter: aktin og myosin glider ind mellem hinanden, filamenterne forkortes ikke', 'A-bånd, I-bånd og H-zone']],
      ['Kontraktionsformer og fibre', ['Koncentrisk, excentrisk og isometrisk', 'Type I-fibre: langsomme og udholdende. Type II-fibre: hurtige og kraftige', 'Motoriske enheder og rekruttering: mere kraft kræver flere motoriske enheder']]
    ],
    spm: ['Hvad sker der, hvis der ikke er ATP til stede?', 'Hvad er forskellen på en koncentrisk og en excentrisk kontraktion?', 'Hvordan øger kroppen kraften i en muskel?'] },

  { id: 'knogle', t: 'Knoglevæv, vækst og heling', plan: ['d-knogle', 'd-heling'], kap: ['skelet'],
    opg: 'Forklar, hvordan knoglevæv er opbygget, hvordan knogler vokser og ombygges, og hvordan et brud heler.',
    g: [
      ['Opbygning', ['Kompakt (kortikalt) og spongiøst (trabekulært) væv', 'Periost og endost', 'Osteoblaster bygger op, osteocytter vedligeholder, osteoklaster nedbryder', 'Mineralindhold (calcium og fosfat) og kollagen giver hårdhed og elasticitet']],
      ['Vækst og ombygning', ['Epifysefugerne giver længdevækst, som lukker efter puberteten', 'Remodellering hele livet: knoglen tilpasses belastningen (Wolffs lov)', 'D-vitamin, calcium, hormoner og fysisk belastning påvirker knogletætheden']],
      ['Heling', ['Hæmatom og inflammation', 'Blød callus (brusk og bindevæv)', 'Hård callus (knoglevæv)', 'Remodellering til normal form']],
      ['Klinik', ['Osteoporose og risiko for frakturer, især håndled, hofte og ryg', 'Tegn på forsinket heling og faktorer som rygning og dårlig blodforsyning', 'Betydningen af belastning og træning']]
    ],
    spm: ['Hvorfor taber knoglerne tæthed ved manglende belastning?', 'Hvilke faser gennemgår et brud, når det heler?', 'Hvorfor er epifysefugerne vigtige hos børn?'] },

  { id: 'planer', t: 'Bevægelsesplaner, akser og begreber', plan: [], kap: ['led'],
    opg: 'Beskriv de tre bevægelsesplaner, de tilhørende akser og de vigtigste bevægelser og retningsbetegnelser.',
    g: [
      ['Anatomisk grundstilling', ['Stående, fremadvendt blik, arme langs siden med håndfladerne fremad']],
      ['Planer og akser', ['Sagittalplan med transversal akse: fleksion og ekstension', 'Frontalplan med sagittal akse: abduktion, adduktion og lateralfleksion', 'Transversalplan med longitudinal akse: rotation (indad og udad)']],
      ['Særlige bevægelser', ['Pronation og supination (underarm)', 'Dorsal- og plantarfleksion (ankel)', 'Inversion og eversion (fod)', 'Elevation, depression, protraktion og retraktion (skulderbælte)', 'Cirkumduktion']],
      ['Retninger', ['Proksimalt og distalt', 'Anteriort og posteriort, ventralt og dorsalt', 'Mediat og lateralt', 'Superiort og inferiort']]
    ],
    spm: ['I hvilket plan sker en abduktion af armen, og hvilken akse bevæger den sig om?', 'Hvad er forskellen på inversion og supination?', 'Hvordan beskriver man en bevægelse præcist?'] },

  { id: 'muskelfunk', t: 'Musklers funktion og samarbejde', plan: ['d-muskler-for', 'd-muskler-bag'], kap: ['muskler'],
    opg: 'Forklar, hvordan muskler samarbejder om en bevægelse, og hvordan man beskriver en muskels funktion.',
    g: [
      ['Begreber', ['Origo (udspring) og insertion (hæfte)', 'Agonist (primær bevæger), antagonist (modvirker) og synergist (hjælper)', 'Stabilisatorer: holder led og led-kæder på plads', 'Reciprok innervation: antagonisten slappes af, når agonisten arbejder']],
      ['Muskelbygning og kraft', ['Muskelfibre, fascikler og senehinder', 'Længde–spænding: kraften afhænger af muskellængden', 'Momentarm: afstanden mellem leddets akse og kraftens retning', 'Fibre i fjerform giver mere kraft, parallelle fibre giver større bevægeudslag']],
      ['Kæder og belastning', ['Åben og lukket kinetisk kæde', 'Bi- og monoartikulære muskler: passiv insufficiens og aktiv insufficiens', 'Eksempel: gang, rejse sig fra stol eller løft af arm']]
    ],
    spm: ['Hvem er agonist og antagonist ved bøjning af albuen?', 'Hvorfor er en monoartikulær muskel ofte bedre til at stabilisere?', 'Giv et eksempel på en lukket kinetisk kæde.'] },

  { id: 'nerver', t: 'Perifere nerver, plexus og segmenter', plan: [], kap: ['nervesystem'],
    opg: 'Forklar, hvordan de perifere nerver er opbygget, hvordan plexus opstår, og hvad dermatomer og myotomer er.',
    g: [
      ['Opbygning', ['31 par spinalnerver med rødder: ventralrod (motorisk) og dorsalrod (sensorisk)', 'Spinalganglion i dorsalroden', 'Ramus anterior og posterior']],
      ['Plexus', ['Plexus cervicalis (C1–C4)', 'Plexus brachialis (C5–Th1): armen', 'Plexus lumbalis (L1–L4) og sacralis (L4–S4): benet', 'En plexus blander rødder, så en perifer nerve får fibre fra flere segmenter']],
      ['Segmenter', ['Dermatom: hudområde fra ét rodsegment', 'Myotom: muskelgruppe fra ét rodsegment', 'Brug i klinisk undersøgelse: sensibilitet, kraft og reflekser']],
      ['Eksempler', ['N. radialis: ekstension i håndled og fingre', 'N. medianus: tommelmusklerne', 'N. ulnaris: små håndmuskler', 'N. ischiadicus og dens grene n. tibialis og n. peroneus communis']]
    ],
    spm: ['Hvad er forskellen på en perifer nerve og en nerverod?', 'Hvorfor giver en rodskade andre symptomer end en perifer nerveskade?', 'Hvilke bevægelser testes for C5–C8?'] },

  { id: 'gang', t: 'Gang og belastning', plan: [], kap: ['muskler', 'led'],
    opg: 'Beskriv gangcyklussen, og hvilke led og muskler der er aktive i de enkelte faser.',
    g: [
      ['Faser', ['Standfase (cirka 60 procent): hælisætning, fodflad, midtstand, hælafløft og tåafsæt', 'Svingfase (cirka 40 procent): acceleration, midtsving og deceleration', 'Dobbeltstøtte i standfasen']],
      ['Led og muskler', ['Hofte: gluteus maximus og hamstrings ved hælisætning, gluteus medius stabiliserer bækkenet', 'Knæ: quadriceps tager imod belastningen ved hælisætning', 'Ankel: tibialis anterior kontrollerer fodens sænkning, gastrocnemius og soleus skubber fra', 'Overkroppens modsatrettede rotation og armenes sving']],
      ['Klinik', ['Faldfod ved svækket dorsalfleksion', 'Trendelenburg-gang ved svag gluteus medius', 'Skånegang ved smerte']]
    ],
    spm: ['Hvad er forskellen på stand- og svingfase?', 'Hvad ser du, hvis en patient ikke kan løfte foden?', 'Hvilke muskler bremser foden i hælisætningen?'] },

  { id: 'bindevaev', t: 'Sener, ledbånd og bindevæv', plan: [], kap: ['led', 'skelet'],
    opg: 'Forklar, hvordan sener og ledbånd er opbygget, hvad de bruges til, og hvordan de heler.',
    g: [
      ['Opbygning', ['Tæt kollagent bindevæv med parallelle kollagenfibre', 'Sener forbinder muskel og knogle, ledbånd forbinder knogle og knogle', 'Få celler (fibroblaster/tenocytter) og dårlig blodforsyning']],
      ['Funktion', ['Sener overfører muskelkraft til knoglen', 'Ledbånd stabiliserer leddet og sætter grænser for bevægelsen', 'Elasticitet og styrke tåler belastning, men tåler dårligt pludselige ekstreme påvirkninger']],
      ['Heling', ['Inflammation, proliferation og remodellering', 'Langsom heling på grund af ringe blodforsyning', 'Belastning i passende grad fremmer organisering af kollagenet']],
      ['Klinik', ['Seneskedebetændelse og tendinopati', 'Seneruptur, fx akillessene', 'Ledbåndsforstuvning og ruptur']]
    ],
    spm: ['Hvorfor heler sener og ledbånd langsommere end muskelvæv?', 'Hvad adskiller sener fra ledbånd?', 'Hvordan påvirker belastning helingen?'] }
];

const ALLE = [...REGIONER.map(r => ({ ...r, type: 'region' })), ...GENERELLE.map(r => ({ ...r, type: 'generel' }))];
const TIDER = [5, 10, 15, 20];
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function mundtlig(ctx, arg) {
  const { app, S, save, toast, OB } = ctx;
  S.mund ||= { min: 10, hist: {} };
  const M = S.mund;
  M.hist ||= {};
  let tick = 0, rest = 0;
  const stop = () => { clearInterval(tick); tick = 0; };

  function oversigt() {
    stop();
    const chip = x => { const h = M.hist[x.id]; return `<button type="button" class="synb" data-id="${x.id}">${esc(x.t)}${h ? ` · ${h.pct}%` : ''}</button>`; };
    app.innerHTML = `<div class="syn">
    <a class="eback" href="#hjem">← Hjem</a>
    <div class="kick">Eksamen · mundtlig anatomi</div>
    <h1>Mundtlig anatomi</h1>
    <p class="lead">Træk en region eller et generelt spørgsmål, tal højt på tid, og tjek bagefter dig selv mod stikord. Øv dig i at svare i sammenhæng: knogler, led, muskler, nerver og klinik.</p>
    <section class="card synsel">
      <h2>Træk et spørgsmål</h2>
      <div class="synbs"><button type="button" class="btn acc" id="mTr">Træk tilfældigt</button><button type="button" class="btn line" id="mTrR">Kun region</button><button type="button" class="btn line" id="mTrG">Kun generelt spørgsmål</button></div>
      <div class="synrow" style="margin-top:18px"><b>Svartid</b><div class="synbs">${TIDER.map(t => `<button type="button" class="synb" data-min="${t}" aria-pressed="${t === M.min}">${t} min</button>`).join('')}</div><span class="mut small">Din egen eksamens tid kan være en anden. Vælg den, der passer til dig.</span></div>
    </section>
    <section class="card" style="margin-top:18px"><h2>Regioner</h2><div class="synbs">${REGIONER.map(chip).join('')}</div></section>
    <section class="card" style="margin-top:18px"><h2>Generelle spørgsmål</h2><div class="synbs">${GENERELLE.map(chip).join('')}</div></section>
    <p class="mut small" style="margin-top:14px">Procenttallet er din seneste selvvurdering, når du har afkrydset stikordene.</p>
    <p class="note" style="margin-top:20px">Indholdet er skrevet af Origo som øvehjælp og er ikke pensum. Regionerne er Origos egen inddeling. Tjek altid mod jeres undervisning og de krav, jeres eksamen stiller. Er du i tvivl om noget, så spørg din underviser.</p>
    </div>`;
    app.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { location.hash = '#mundtlig/' + b.dataset.id; });
    app.querySelectorAll('[data-min]').forEach(b => b.onclick = () => { M.min = +b.dataset.min; save(); oversigt(); });
    const traek = L => { const x = L[Math.floor(Math.random() * L.length)]; location.hash = '#mundtlig/' + x.id; };
    app.querySelector('#mTr').onclick = () => traek(ALLE);
    app.querySelector('#mTrR').onclick = () => traek(REGIONER);
    app.querySelector('#mTrG').onclick = () => traek(GENERELLE);
  }

  function spoerg(x) {
    stop();
    rest = M.min * 60;
    const imgs = (x.plan || []).filter(id => OB.PLANCHER?.[id]?.src);
    app.innerHTML = `<div class="syn">
    <a class="eback" href="#mundtlig">← Mundtlig anatomi</a>
    <div class="kick">${x.type === 'region' ? 'Region' : 'Generelt spørgsmål'}</div>
    <h1>${esc(x.t)}</h1>
    <section class="card" style="margin-top:14px"><p style="font-size:19px;line-height:1.5;margin:0 0 14px">${esc(x.opg)}</p>
      <p class="mut small" style="margin:0 0 14px">Tal højt. Start med et overblik, og byg svaret op trin for trin. Når du er færdig, kan du se stikordene og krydse af.</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center"><span id="mT" style="font:600 34px var(--serif);min-width:90px" aria-live="off">${mmss(rest)}</span><button type="button" class="btn acc" id="mGo">Start tiden</button><button type="button" class="btn line" id="mDone">Jeg er færdig. Vis stikord</button></div></section>
    <section id="mSvar"></section>
    </div>`;
    const t = app.querySelector('#mT'), go = app.querySelector('#mGo');
    go.onclick = () => {
      if (tick) { stop(); go.textContent = 'Fortsæt'; return; }
      go.textContent = 'Pause';
      tick = setInterval(() => {
        if (!location.hash.startsWith('#mundtlig')) return stop();
        rest = Math.max(0, rest - 1); t.textContent = mmss(rest);
        if (!rest) { stop(); go.textContent = 'Start igen'; rest = M.min * 60; toast('Tiden er gået. Afslut dit svar, og tjek stikordene.'); }
      }, 1000);
    };
    app.querySelector('#mDone').onclick = () => { stop(); svar(x, imgs); app.querySelector('#mSvar').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  }

  function svar(x, imgs) {
    let n = 0;
    const tot = x.g.reduce((a, [, p]) => a + p.length, 0);
    const box = app.querySelector('#mSvar');
    box.innerHTML = `<section class="card" style="margin-top:18px"><h2>Stikord</h2>
      <p class="mut small" style="margin-top:0">Kryds af det, du nævnte eller kunne have nævnt i en sammenhæng. Det er stikord, ikke en facitliste.</p>
      ${x.g.map(([h, p], gi) => `<h3 style="margin:16px 0 6px">${esc(h)}</h3><ul class="plain" style="list-style:none;padding:0;margin:0">${p.map((s, i) => `<li><label style="display:flex;gap:10px;align-items:flex-start;padding:7px 0;min-height:44px;cursor:pointer"><input type="checkbox" data-k style="width:22px;height:22px;margin-top:2px;flex:none"><span>${esc(s)}</span></label></li>`).join('')}</ul>`).join('')}
      <p id="mScore" style="font:600 20px var(--serif);margin:18px 0 6px"></p>
      <div style="display:flex;flex-wrap:wrap;gap:10px"><button type="button" class="btn acc" id="mSave">Gem min vurdering</button><button type="button" class="btn line" id="mNy">Træk et nyt spørgsmål</button></div>
    </section>
    <section class="card" style="margin-top:18px"><h2>Spørgsmål, du kan få som opfølgning</h2><ol class="syl">${x.spm.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>
    ${imgs.length ? `<section class="card" style="margin-top:18px"><h2>Se tegningen</h2>${imgs.map(id => `<figure style="margin:0 0 14px"><img src="${esc(OB.PLANCHER[id].src)}" alt="${esc(OB.PLANCHER[id].t?.da || OB.PLANCHER[id].t || x.t)}" style="width:100%;max-width:560px;height:auto;display:block;border-radius:12px"><figcaption class="mut small">${esc(OB.PLANCHER[id].t?.da || OB.PLANCHER[id].t || '')}</figcaption></figure>`).join('')}</section>` : ''}
    <section class="card" style="margin-top:18px"><h2>Læs mere</h2><div class="echips" style="display:flex;flex-wrap:wrap;gap:8px">${(x.kap || []).filter(k => (OB.KAPITLER || []).some(c => c.id === k && !c.skjult)).map(k => `<a class="chip" href="#${esc(k)}">${esc(OB.KAPITLER.find(c => c.id === k).titel)}</a>`).join('')}</div></section>`;
    const upd = () => { n = box.querySelectorAll('[data-k]:checked').length; box.querySelector('#mScore').textContent = `${n} af ${tot} stikord (${Math.round(n / tot * 100)}%)`; };
    box.querySelectorAll('[data-k]').forEach(c => c.onchange = upd);
    upd();
    box.querySelector('#mSave').onclick = () => { M.hist[x.id] = { pct: Math.round(n / tot * 100), t: new Date().toISOString().slice(0, 10) }; save(); toast('Gemt'); };
    box.querySelector('#mNy').onclick = () => { const L = ALLE.filter(y => y.id !== x.id); location.hash = '#mundtlig/' + L[Math.floor(Math.random() * L.length)].id; };
  }

  const x = arg && ALLE.find(y => y.id === arg);
  if (x) spoerg(x); else oversigt();
}
