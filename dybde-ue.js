// Origo · Regionsmapper (dybde): underekstremitet. Egne tekster, skrevet af Origo fra almindelig anatomisk viden.
export const D = {
hofte: {
  ov: 'Hofteregionen bærer kroppens vægt og forbinder bækkenet med benet. Hofteleddet er et dybt kugleled, hvor lårbenshovedet sidder i bækkenets skål (acetabulum). Leddet er derfor mere stabilt, men lidt mindre bevægeligt end skulderen. Store, kraftige muskler omkring leddet driver gang, løb og rejsning.',
  bev: [
    ['Fleksion', 'Iliopsoas, rectus femoris, sartorius, tensor fasciae latae, pectineus', 'Koncentrisk ved løft af benet. Sagittalplan, tværgående akse'],
    ['Ekstension', 'Gluteus maximus, hamstrings (biceps femoris langt hoved, semitendinosus, semimembranosus), adductor magnus (bagerste del)', 'Koncentrisk ved rejsning og trappegang, excentrisk ved at sætte sig'],
    ['Abduktion', 'Gluteus medius og minimus, tensor fasciae latae', 'Koncentrisk. Står man på ét ben, arbejder de isometrisk for at holde bækkenet vandret'],
    ['Adduktion', 'Adductor longus, brevis, magnus, gracilis, pectineus', 'Koncentrisk'],
    ['Udadrotation', 'Piriformis, obturatorius internus og externus, gemelli, quadratus femoris, gluteus maximus', 'Koncentrisk. De små "sex dybe udadrotatorer"'],
    ['Indadrotation', 'Gluteus medius og minimus (forreste dele), tensor fasciae latae', 'Koncentrisk'],
    ['Gangen', 'Gluteus medius og minimus holder bækkenet. Gluteus maximus og hamstrings strækker. Iliopsoas og rectus femoris bøjer', 'Vekslen mellem koncentrisk, excentrisk og isometrisk arbejde']
  ],
  led: [
    { n: 'Hofteleddet (art. coxae)', type: 'Ægte led, kugleled (articulatio spheroidea, "enarthrosis")', fl: 'Caput femoris mod acetabulum (halvmåneformet ledflade, facies lunata). Fossa acetabuli er uden brusk', fr: 'Tre frihedsgrader: fleksion/ekstension, abduktion/adduktion, rotation', ka: 'Kraftig kapsel fra acetabulum til collum femoris (foran helt til linea intertrochanterica, bagtil kun delvist). Lig. capitis femoris (rundt ligament) bærer en lille arterie', lig: 'Lig. iliofemorale (Y-ligamentet, kroppens stærkeste, hæmmer ekstension), lig. pubofemorale (hæmmer abduktion), lig. ischiofemorale (hæmmer indadrotation)', fi: 'Labrum acetabulare (fiberbrusk) uddyber skålen. Ledbrusk (hyalin). Zona orbicularis omslutter collum' }
  ],
  musk: [
    ['Iliopsoas (psoas major + iliacus)', 'Lændehvirvlernes sider og fossa iliaca', 'Trochanter minor', 'Fleksion og udadrotation, stabiliserer lænden', 'Plexus lumbalis og n. femoralis (L1–L3)'],
    ['Rectus femoris', 'Spina iliaca anterior inferior', 'Via patellar-senen til tuberositas tibiae', 'Hoftefleksion og knæekstension', 'N. femoralis (L2–L4)'],
    ['Sartorius', 'Spina iliaca anterior superior', 'Pes anserinus (medialt på tibia)', 'Fleksion, abduktion og udadrotation i hoften, bøjer knæet', 'N. femoralis'],
    ['Tensor fasciae latae', 'Spina iliaca anterior superior', 'Tractus iliotibialis', 'Abduktion og indadrotation, spænder tractus', 'N. gluteus superior (L4–S1)'],
    ['Gluteus maximus', 'Os ilium bagtil, sacrum og coccyx', 'Tuberositas glutea og tractus iliotibialis', 'Ekstension og udadrotation', 'N. gluteus inferior (L5–S2)'],
    ['Gluteus medius og minimus', 'Os ilium (ydre flade)', 'Trochanter major', 'Abduktion og indadrotation. Holder bækkenet vandret', 'N. gluteus superior (L4–S1)'],
    ['Piriformis og de andre dybe udadrotatorer', 'Sacrum og bækkenets inderside', 'Trochanter major og fossa trochanterica', 'Udadrotation og stabilisering', 'Nerver fra plexus sacralis (L5–S2)'],
    ['Hamstrings: biceps femoris, semitendinosus, semimembranosus', 'Tuber ischiadicum', 'Fibula (biceps) og tibia medialt (de to andre)', 'Hofteekstension og knæfleksion', 'N. ischiadicus (tibial del, caput breve: fibular del) (L5–S2)'],
    ['Adduktorerne (longus, brevis, magnus), gracilis, pectineus', 'Ramus inferior ossis pubis og ischium', 'Linea aspera (femur) og tibia (gracilis)', 'Adduktion, hjælper fleksion og ekstension', 'N. obturatorius (L2–L4), magnus delvist n. ischiadicus']
  ],
  bv: [
    ['Lig. iliofemorale (Y-ligamentet)', 'Stærkeste ledbånd, forhindrer, at man falder bagover i stående stilling.'],
    ['Lig. pubofemorale og lig. ischiofemorale', 'Forstærker kapslen forneden og bagtil.'],
    ['Labrum acetabulare', 'Fiberbrusk, uddyber skålen og sikrer sugeeffekt.'],
    ['Lig. capitis femoris', 'Rundt ligament, bærer en gren af a. obturatoria.'],
    ['Tractus iliotibialis', 'Kraftig fascieforstærkning fra crista iliaca til tibia, hvor gluteus maximus og tensor fasciae latae fæstner. Stabiliserer hofte og knæ.'],
    ['Fascia lata', 'Lårets omsluttende bindevævshinde. Danner septa mellem muskelloger.'],
    ['Bursae', 'Bursa trochanterica ved trochanter major og bursa iliopectinea foran leddet.']
  ],
  ner: [
    ['N. femoralis (L2–L4)', 'Fra plexus lumbalis, under lig. inguinale, lateralt for a. femoralis', 'Fleksorerne foran på låret (iliopsoas, sartorius, quadriceps) og huden foran på låret og medialt på benet (n. saphenus)'],
    ['N. obturatorius (L2–L4)', 'Gennem canalis obturatorius', 'Adduktorerne og huden medialt på låret'],
    ['N. ischiadicus (L4–S3)', 'Fra plexus sacralis. Forlader bækkenet gennem foramen infrapiriforme og løber ned bag adduktor magnus', 'Hamstrings, og deler sig i n. tibialis og n. fibularis communis'],
    ['N. gluteus superior (L4–S1)', 'Gennem foramen suprapiriforme', 'Gluteus medius, minimus og tensor fasciae latae'],
    ['N. gluteus inferior (L5–S2)', 'Gennem foramen infrapiriforme', 'Gluteus maximus'],
    ['N. cutaneus femoris lateralis (L2–L3)', 'Under lig. inguinale nær spina iliaca anterior superior', 'Huden på lårets yderside (kan give meralgia paraesthetica)']
  ],
  trin: [
    'Knoglerne: os coxae (ilium, ischium, pubis), femur (caput, collum, trochanter major og minor, linea aspera). Acetabulum er mødestedet for de tre bækkenknogler.',
    'Leddet: kugleled med dyb skål, stærke ligamenter og labrum. Tre frihedsgrader.',
    'Musklerne: tænk i grupper efter retning: fleksorer foran, ekstensorer bagtil, abduktorer på siden, adduktorer indadtil, dybe rotatorer.',
    'Nerverne: femoralis foran, obturatorius indadtil, ischiadicus bagtil, glutealnerver til sædet.'
  ],
  klin: 'Hoftebrud (collum femoris) er hyppigt hos ældre og kræver hurtig behandling. Slidgigt (artrose) giver smerter og stivhed i lysken. Trendelenburg-tegn (bækkenet falder til den raske side) ses ved svækket gluteus medius. Udstråling af smerter fra ryggen kan lignes med hofteproblemer. Pludselig smerte og manglende evne til at støtte på benet kræver akut lægevurdering.'
},
knae: {
  ov: 'Knæet er kroppens største led og i hovedsagen et hængselled med lidt rotation. Det består af to led: tibiofemoralleddet (mellem lårben og skinneben) og patellofemoralleddet (mellem knæskal og lårben). Stabiliteten kommer fra ledbånd og menisker, ikke fra knoglerne.',
  bev: [
    ['Ekstension', 'Quadriceps femoris (rectus femoris, vastus lateralis, medialis og intermedius)', 'Koncentrisk ved at strække benet. Excentrisk, når man sætter sig ned eller går ned ad trappe'],
    ['Fleksion', 'Hamstrings (biceps femoris, semitendinosus, semimembranosus), gastrocnemius, sartorius, gracilis, popliteus', 'Koncentrisk. Sagittalplan, tværgående akse'],
    ['Indadrotation (ved bøjet knæ)', 'Semimembranosus, semitendinosus, popliteus, sartorius, gracilis', 'Koncentrisk. Rotationen er lille og kun mulig, når knæet er bøjet'],
    ['Udadrotation (ved bøjet knæ)', 'Biceps femoris', 'Koncentrisk'],
    ['Låsning ("screw-home")', 'Popliteus låser op', 'Ved sidste del af ekstension drejer tibia udad og låser knæet. Popliteus roterer indad for at åbne det']
  ],
  led: [
    { n: 'Tibiofemoralleddet', type: 'Ægte led, hængselled med rotation (modificeret hængsel, "bicondylar")', fl: 'To kondyler på femur mod to kondyler på tibia (plateauer)', fr: 'Primært fleksion/ekstension. Lidt rotation ved bøjet knæ. Altså to frihedsgrader', ka: 'Stor, kompliceret kapsel med mange recesser (bursae)', lig: 'Lig. cruciatum anterius (ACL, forhindrer, at tibia glider fremad), lig. cruciatum posterius (PCL), lig. collaterale mediale (MCL) og laterale (LCL)', fi: 'Meniscus medialis (C-formet) og lateralis (O-formet, mere bevægelig) af fiberbrusk fordeler tryk og dæmper stød' },
    { n: 'Patellofemoralleddet', type: 'Ægte led, glideled', fl: 'Patella mod facies patellaris på femur', fr: 'Glidning op og ned, øger quadricepsens arm og beskytter leddet', ka: 'Del af den fælles kapsel', lig: 'Lig. patellae (patellarsenen) og retinaculum patellae mediale og laterale', fi: 'Tyk ledbrusk på patellas bagside' }
  ],
  musk: [
    ['Rectus femoris', 'Spina iliaca anterior inferior', 'Tuberositas tibiae via lig. patellae', 'Knæekstension og hoftefleksion', 'N. femoralis (L2–L4)'],
    ['Vastus lateralis', 'Linea aspera (lateral lip) og trochanter major', 'Tuberositas tibiae via lig. patellae', 'Knæekstension', 'N. femoralis'],
    ['Vastus medialis (inkl. VMO)', 'Linea aspera (medial lip)', 'Samme sene. VMO trækker patella medialt', 'Knæekstension og stabiliserer patella', 'N. femoralis'],
    ['Vastus intermedius', 'Femurs forside', 'Samme sene', 'Knæekstension', 'N. femoralis'],
    ['Biceps femoris', 'Tuber ischiadicum (langt) og linea aspera (kort)', 'Caput fibulae', 'Knæfleksion, udadrotation', 'N. ischiadicus (tibial og fibular del)'],
    ['Semitendinosus og semimembranosus', 'Tuber ischiadicum', 'Tibia medialt (pes anserinus) / condylus medialis tibiae', 'Knæfleksion, indadrotation, hofteekstension', 'N. ischiadicus (tibial del)'],
    ['Gastrocnemius', 'Femurs kondyler (bagtil)', 'Calcaneus via akillessenen', 'Hjælper knæfleksion og plantarfleksion', 'N. tibialis (S1–S2)'],
    ['Popliteus', 'Condylus lateralis femoris', 'Tibia bagtil', 'Låser knæet op, indadrotation', 'N. tibialis'],
    ['Sartorius og gracilis', 'Spina iliaca anterior superior (sartorius), ramus inferior pubis (gracilis)', 'Pes anserinus', 'Bøjer og roterer indad', 'N. femoralis (sartorius), n. obturatorius (gracilis)']
  ],
  bv: [
    ['Forreste korsbånd (ACL)', 'Fra tibias forreste plateau til femurs laterale kondyl. Forhindrer, at tibia glider fremad og drejer for meget indad. Skades ofte ved vrid eller landing.'],
    ['Bageste korsbånd (PCL)', 'Fra tibias bagside til femurs mediale kondyl. Forhindrer, at tibia glider bagud.'],
    ['Mediale sideled (MCL)', 'Bredt bånd på indersiden, vokser sammen med meniscus medialis. Beskytter mod valgus (X-ben).'],
    ['Laterale sideled (LCL)', 'Rundt bånd på ydersiden, ikke sammenvokset med menisken. Beskytter mod varus.'],
    ['Menisker', 'Medial og lateral. Fordeler vægten, dæmper stød og stabiliserer. Skades ved vrid under belastning.'],
    ['Lig. patellae og retinacula', 'Patellarsenen overfører quadricepskraft. Retinakler holder knæskallen.'],
    ['Tractus iliotibialis', 'Går ned over knæets yderside og stabiliserer.'],
    ['Bursae', 'Bursa prepatellaris, infrapatellaris, suprapatellaris og pes anserina. Mindsker friktion.'],
    ['Hoffas fedtlegeme', 'Fedtvæv bag patellarsenen, kan blive irriteret.']
  ],
  ner: [
    ['N. femoralis (L2–L4)', 'Fra plexus lumbalis', 'Quadriceps (knæekstension) og huden foran på låret, n. saphenus til benets inderside'],
    ['N. ischiadicus (L4–S3)', 'Deler sig i fossa poplitea', 'Hamstrings og knæfleksion'],
    ['N. tibialis (L4–S3)', 'Gennem fossa poplitea, bag knæet', 'Gastrocnemius, popliteus, underbenets bagside'],
    ['N. fibularis communis (L4–S2)', 'Rundt om caput fibulae (udsat for tryk)', 'Underbenets for- og yderside. Skade giver faldfod'],
    ['N. obturatorius (L2–L4)', 'Fra plexus lumbalis', 'Gracilis og adduktorer, lidt hud ved knæets inderside']
  ],
  trin: [
    'Knoglerne: femurs kondyler, tibias plateauer, patella og fibulas caput.',
    'To led: tibiofemoral (hængsel, to frihedsgrader) og patellofemoral (glideled).',
    'Stabilisatorer i fire grupper: korsbånd (for og bag), sideled (inde og ude), menisker og musklerne.',
    'Musklerne: quadriceps strækker, hamstrings bøjer, popliteus låser op, gastrocnemius hjælper.',
    'Nerverne: femoralis foran, ischiadicus (tibialis og fibularis) bagtil.'
  ],
  klin: 'Forreste korsbåndsbrud ses ved vrid og hop. Meniskskader opstår ved vrid under belastning. "Løberknæ" og patellofemoralt smertesyndrom giver smerter foran. Slidgigt er almindeligt. Hævelse, låsning eller manglende evne til at støtte på benet efter en skade bør vurderes af en læge.'
},
ankel: {
  ov: 'Ankelregionen forbinder underbenet med foden og består af to led: det øvre ankelled (talocrurale led) og det nedre ankelled (subtalare led). Det øvre ankelled bøjer og strækker foden. Det nedre led vender sålen ind og ud. Mange sener og ledbånd samarbejder om balance og gang.',
  bev: [
    ['Dorsalfleksion', 'Tibialis anterior, extensor digitorum longus, extensor hallucis longus, fibularis tertius', 'Koncentrisk. Excentrisk, når foden sænkes kontrolleret ved hælisætning'],
    ['Plantarfleksion', 'Gastrocnemius, soleus, tibialis posterior, fibularis longus og brevis, flexor hallucis longus, flexor digitorum longus', 'Koncentrisk ved afsæt og tåhævning'],
    ['Inversion (sålen indad)', 'Tibialis anterior og posterior', 'Koncentrisk. Sker i subtalarleddet'],
    ['Eversion (sålen udad)', 'Fibularis longus og brevis, fibularis tertius', 'Koncentrisk. Sker i subtalarleddet'],
    ['Stabilisering', 'Alle sener omkring leddet', 'Isometrisk ved stående og balance']
  ],
  led: [
    { n: 'Øvre ankelled (art. talocruralis)', type: 'Ægte led, hængselled (ginglymus)', fl: 'Tibias og fibulas malleoler (ankelgaflen) mod trochlea tali', fr: 'Én frihedsgrad: dorsalfleksion og plantarfleksion', ka: 'Tynd for og bag, forstærket på siderne', lig: 'Mediale (deltoid) ligament: lig. deltoideum. Laterale ligamenter: lig. talofibulare anterius (oftest skadet), lig. calcaneofibulare og lig. talofibulare posterius', fi: 'Syndesmosen mellem tibia og fibula (lig. tibiofibulare) holder ankelgaflen sammen' },
    { n: 'Nedre ankelled (art. subtalaris)', type: 'Ægte led, drejeled/glideled (komplekst)', fl: 'Talus mod calcaneus (og talocalcaneonaviculare)', fr: 'Inversion og eversion med lidt pro- og supination', ka: 'Egen kapsel', lig: 'Lig. talocalcaneum interosseum og lig. cervicale', fi: '' }
  ],
  musk: [
    ['Tibialis anterior', 'Tibia (lateralt) og membrana interossea', 'Os cuneiforme mediale og metatarsale I', 'Dorsalfleksion og inversion', 'N. fibularis profundus (L4–L5)'],
    ['Extensor digitorum longus', 'Tibia og fibula (øvre)', 'Dorsalaponeurosen på tå 2–5', 'Tåstrækning og dorsalfleksion', 'N. fibularis profundus'],
    ['Extensor hallucis longus', 'Fibula og membrana interossea', 'Storetåens distale falanx', 'Storetåstrækning og dorsalfleksion', 'N. fibularis profundus'],
    ['Fibularis longus og brevis', 'Fibula (lateralt)', 'Metatarsale I og os cuneiforme mediale (longus), metatarsale V (brevis)', 'Eversion og plantarfleksion. Longus støtter tværhvælvingen', 'N. fibularis superficialis (L5–S1)'],
    ['Gastrocnemius og soleus (triceps surae)', 'Femurs kondyler (gastrocnemius), tibia og fibula (soleus)', 'Calcaneus via akillessenen', 'Plantarfleksion. Soleus især ved stående', 'N. tibialis (S1–S2)'],
    ['Tibialis posterior', 'Membrana interossea, tibia og fibula (bagtil)', 'Os naviculare og de fleste tarsalknogler', 'Plantarfleksion og inversion, støtter længdehvælvingen', 'N. tibialis (L4–L5)'],
    ['Flexor hallucis longus og flexor digitorum longus', 'Fibula (hallucis), tibia (digitorum)', 'Distale falanx af tå 1 (hallucis) og 2–5', 'Tåfleksion og plantarfleksion', 'N. tibialis']
  ],
  bv: [
    ['Lig. deltoideum (mediale ligament)', 'Bredt, kraftigt, fire dele. Sjældent skadet, fordi det er meget stærkt.'],
    ['Laterale ligamenter (ATFL, CFL, PTFL)', 'Lig. talofibulare anterius er det svageste og skades ved "forvridning" (inversion).'],
    ['Syndesmosen', 'Ledbånd mellem tibia og fibula, holder ankelgaflen sammen. Skades ved høje ankelforvridninger.'],
    ['Retinacula', 'Retinaculum extensorum superius og inferius foran, retinaculum flexorum (medialt) og retinacula peronealia (lateralt) holder senerne på plads.'],
    ['Tarsaltunnelen', 'Under retinaculum flexorum. Her løber n. tibialis, a. tibialis posterior og senerne fra tibialis posterior, flexor digitorum longus og flexor hallucis longus.'],
    ['Akillessenen', 'Kroppens kraftigste sene. Gastrocnemius og soleus fæstner på calcaneus. Bursa retrocalcanea og bursa subcutanea calcanea sidder omkring.'],
    ['Seneskeder', 'Omkring senerne ved og under malleolerne.']
  ],
  ner: [
    ['N. tibialis (L4–S3)', 'Bag medial malleol gennem tarsaltunnelen', 'Alle muskler i underbenets bagside og fodens sål (via nn. plantares)'],
    ['N. fibularis profundus (L4–S1)', 'Foran på underbenet, med a. tibialis anterior', 'Dorsalfleksorerne og huden mellem storetå og 2. tå'],
    ['N. fibularis superficialis (L5–S1)', 'Lateralt på underbenet', 'Fibularis longus og brevis og huden på fodryggen'],
    ['N. suralis', 'Fra n. tibialis og n. fibularis communis', 'Huden på fodens yderside og hæl'],
    ['N. saphenus (L3–L4)', 'Fra n. femoralis, følger v. saphena magna', 'Huden på underbenets og fodens inderside']
  ],
  trin: [
    'Knoglerne: tibia og fibula (malleoler) som en gaffel, talus som "kuglen" i gaflen, calcaneus under.',
    'To led: øvre (hængsel, dorsal- og plantarfleksion) og nedre (inversion og eversion).',
    'Ledbånd: indersiden er stærk (deltoid), ydersiden har tre bånd, hvor ATFL oftest skades.',
    'Senerne: de passerer under retinakler. Forsiden dorsalfleksion, bagsiden plantarfleksion, ydersiden eversion.',
    'Nerverne: tibialis (bag), fibularis profundus (for), fibularis superficialis (lateralt).'
  ],
  klin: 'Forvridning af ankel (inversionstraume) skader oftest lig. talofibulare anterius. Akillessenerupturer sker ved pludseligt afsæt. Syndesmoseskader ses ved høje forvridninger. Hævelse, kraftige smerter og manglende evne til at støtte på foden efter en skade bør vurderes af en læge.'
},
fod: {
  ov: 'Foden bærer kroppen og fjedrer ved gang og løb. Den har 26 knogler, tre hvælvinger og mange led. Fodens form, de små muskler og aponeurosis plantaris samarbejder om at gøre foden både stiv nok til afsæt og blød nok til at dæmpe stød.',
  bev: [
    ['Tåfleksion', 'Flexor digitorum longus og brevis, flexor hallucis longus og brevis, lumbricales, interossei', 'Koncentrisk. Giver afsæt'],
    ['Tåekstension', 'Extensor digitorum longus og brevis, extensor hallucis longus og brevis', 'Koncentrisk. Løfter tæerne i svingfasen'],
    ['Tåspred og -samling', 'Abductor hallucis og digiti minimi, interossei', 'Koncentrisk'],
    ['Fodhvælvingerne', 'Tibialis posterior, fibularis longus, korte fodmuskler og aponeurosis plantaris', 'Delvist statisk (isometrisk), delvist passivt via ledbånd. Hvælvingerne dæmper stød ved hælisætning'],
    ['Gangens faser', 'Tibialis anterior (hælisætning), gastrocnemius/soleus (afsæt), korte fodmuskler', 'Excentrisk ved sænkning, koncentrisk ved afsæt']
  ],
  led: [
    { n: 'Tarsale led (Chopart og Lisfranc)', type: 'Ægte led, planled og sadelled', fl: 'Mellem tarsalknoglerne (talus, calcaneus, os naviculare, os cuboideum, tre cuneiforme). Chopart-linjen: talonaviculare og calcaneocuboideum. Lisfranc: tarsometatarsalleddene', fr: 'Små glidebevægelser, tilpasser foden til underlaget', ka: 'Stram kapsel med mange korte ledbånd', lig: 'Lig. calcaneonaviculare plantare (springligamentet) bærer taluskuglen. Lig. plantare longum, lig. bifurcatum', fi: '' },
    { n: 'Metatarsofalangealled (MTP)', type: 'Ægte led, ægled', fl: 'Caput metatarsale mod basis af proximal falanx', fr: 'Fleksion/ekstension og lidt abduktion/adduktion', ka: 'Slap kapsel, forstærket med sideledbånd og plantarplade', lig: 'Lig. collateralia, lig. plantare og lig. metatarsale transversum profundum', fi: 'Sesamknogler under MTP I' },
    { n: 'Interfalangealled (IP)', type: 'Ægte led, hængselled', fl: 'Mellem falangerne', fr: 'Fleksion og ekstension', ka: 'Stram kapsel', lig: 'Sideledbånd og plantarplade', fi: '' }
  ],
  musk: [
    ['Extensor digitorum brevis', 'Calcaneus (dorsalt)', 'Tåens dorsalaponeurose (tå 1–4)', 'Strækker tæerne', 'N. fibularis profundus'],
    ['Abductor hallucis', 'Calcaneus, retinaculum flexorum', 'Storetåens proximale falanx', 'Abduktion og fleksion af storetå, støtter længdehvælvingen', 'N. plantaris medialis'],
    ['Flexor digitorum brevis', 'Calcaneus', 'Midtfalanger af tå 2–5', 'Tåfleksion', 'N. plantaris medialis'],
    ['Abductor digiti minimi', 'Calcaneus', 'Lilletåens proximale falanx', 'Abduktion af lilletå', 'N. plantaris lateralis'],
    ['Quadratus plantae og lumbricales', 'Calcaneus og flexor digitorum longus senen', 'Senerne til tæerne', 'Retter og forstærker tåfleksion', 'N. plantaris lateralis og medialis'],
    ['Interossei', 'Metatarsalerne', 'Proximal falanx', 'Samler og spreder tæerne', 'N. plantaris lateralis'],
    ['Fibularis longus', 'Fibula', 'Metatarsale I', 'Støtter tværhvælvingen', 'N. fibularis superficialis'],
    ['Tibialis posterior', 'Underbenet bagtil', 'Os naviculare og andre', 'Støtter længdehvælvingen', 'N. tibialis']
  ],
  bv: [
    ['Aponeurosis plantaris (plantarfascien)', 'Kraftig sene-plade fra calcaneus til tæerne. Spænder under tåafsæt og støtter længdehvælvingen ("windlass"-effekten).'],
    ['Lig. calcaneonaviculare plantare (springligamentet)', 'Bærer taluskuglen og er afgørende for den mediale længdehvælving.'],
    ['Lig. plantare longum', 'Fra calcaneus til os cuboideum og metatarsalerne, støtter den laterale hvælving.'],
    ['Hvælvingerne', 'Medial og lateral længdehvælving og tværhvælving. Holdes af knogleform, ledbånd og muskler.'],
    ['Retinakler og seneskeder', 'Holder senerne ved ankel og fod. Bursae ved storetåens led og hælen.'],
    ['Fodens fedtpude', 'Hælpuden og fodsålen har fedtvæv i septerede rum, der dæmper stød.']
  ],
  ner: [
    ['N. plantaris medialis', 'Fra n. tibialis, bag medial malleol', 'Abductor hallucis, flexor digitorum brevis, huden på sålens indre side'],
    ['N. plantaris lateralis', 'Fra n. tibialis', 'De fleste små fodmuskler og huden på sålens ydre side'],
    ['N. fibularis profundus', 'Over fodryggen', 'Extensor digitorum brevis og huden mellem storetå og 2. tå'],
    ['N. fibularis superficialis', 'Over fodryggen', 'Huden på fodryggen'],
    ['N. suralis og n. saphenus', 'Overfladiske hudnerver', 'Huden på fodens yderside og inderside']
  ],
  trin: [
    'Knoglerne: 7 tarsalknogler, 5 metatarsaler, 14 falanger. Tænk i tre dele: bagfod (talus, calcaneus), midtfod (naviculare, cuboideum, cuneiforme) og forfod.',
    'Hvælvingerne: medial længdehvælving, lateral længdehvælving og tværhvælving. Forstå, hvad der holder dem oppe.',
    'Leddene: nedre ankelled, Chopart, Lisfranc, MTP og IP.',
    'Musklerne: de lange sener fra underbenet og de små muskler i sålen i fire lag.',
    'Nerverne: de to plantarnerver til sålen, fibularis til fodryggen.'
  ],
  klin: 'Plantar fasciitis giver smerte under hælen. Platfod og hulfod er afvigelser i hvælvingerne. Hallux valgus er skæv storetå. Stressfrakturer ses i metatarsalerne ved overbelastning. Nedsat følelse i foden, især ved diabetes, kræver ekstra omhu. Vedvarende smerter, hævelse eller sår, der ikke heler, bør vurderes af en læge.'
}
};
