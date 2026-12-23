// Origo · Regionsmapper (dybde): hoved, hals og stamme. Egne tekster, skrevet af Origo fra almindelig anatomisk viden.
export const D = {
'ansigt-kaebe': {
  ov: 'Region omkring ansigt og kæbe handler om kæbeleddet (TMJ), tyggemusklerne og ansigtets nerver. Kæbeleddet er et usædvanligt led, fordi det har en discus og både drejer og glider. Tyggemusklerne får deres nerve fra trigeminus (V), mens ansigtets mimiske muskler får den fra facialis (VII).',
  bev: [
    ['Kæben åbner (depression)', 'Lateral pterygoideus (primært), suprahyoide muskler (digastricus venter anterior, mylohyoideus, geniohyoideus), tyngdekraften', 'Koncentrisk. Kondylen glider fremad under åbning'],
    ['Kæben lukker (elevation)', 'Masseter, temporalis, medial pterygoideus', 'Koncentrisk. Giver bidkraft'],
    ['Protrusion (kæben frem)', 'Lateral pterygoideus (begge sider), medial pterygoideus', 'Koncentrisk'],
    ['Retrusion (kæben tilbage)', 'Temporalis (bageste fibre), digastricus', 'Koncentrisk'],
    ['Sidebevægelse (tygning)', 'Lateral pterygoideus på den ene side og masseter/temporalis på den anden', 'Skiftevis koncentrisk. Kæben bevæger sig mod den side, hvor den modsatte pterygoideus trækker']
  ],
  led: [
    { n: 'Kæbeleddet (art. temporomandibularis, TMJ)', type: 'Ægte led, kompleks, kombineret hængsel og glide (ginglymoarthrodial)', fl: 'Caput mandibulae (kondylen) mod fossa mandibularis og tuberculum articulare på os temporale', fr: 'Åbne/lukke (rotation og glidning), frem/tilbage og side til side', ka: 'Slap kapsel, giver stor bevægelighed', lig: 'Lig. laterale (temporomandibulare), lig. sphenomandibulare og lig. stylomandibulare', fi: 'Discus articularis (fiberbrusk) deler leddet i et øvre (glide) og et nedre (hængsel) rum' }
  ],
  musk: [
    ['Masseter', 'Arcus zygomaticus', 'Angulus og ramus mandibulae (lateralt)', 'Lukker kæben, kraftig', 'N. mandibularis (V3)'],
    ['Temporalis', 'Fossa temporalis', 'Processus coronoideus mandibulae', 'Lukker og trækker kæben tilbage', 'N. mandibularis (V3)'],
    ['Medial pterygoideus', 'Fossa pterygoidea', 'Ramus mandibulae (indersiden)', 'Lukker, hjælper sidebevægelse', 'N. mandibularis (V3)'],
    ['Lateral pterygoideus', 'Os sphenoidale (ala major og lamina lateralis)', 'Collum mandibulae og discus articularis', 'Åbner kæben og fører den frem', 'N. mandibularis (V3)'],
    ['Digastricus', 'Mastoidfortsats (bagerste bug) og mandibel (forreste bug)', 'Os hyoideum (via senesløjfe)', 'Åbner kæben, løfter hyoid', 'Venter anterior: V3. Venter posterior: facialis'],
    ['Mimiske muskler (fx orbicularis oculi og oris, buccinator, zygomaticus)', 'Ansigtets knogler og fascie', 'Huden', 'Ansigtsudtryk. Buccinator holder maden mellem tænderne', 'N. facialis (VII)']
  ],
  bv: [
    ['Discus articularis', 'Fiberbrusk, deler leddet i to rum og dæmper stød. Kan forskydes og give klik i kæben.'],
    ['Kæbeledskapsel og ligamenter', 'Slap kapsel, ligamenter begrænser bevægelsen og beskytter mod luksation.'],
    ['Fascia parotideomasseterica', 'Dækker masseter og ørespytkirtlen.'],
    ['Ørespytkirtlen (glandula parotis)', 'Ligger foran øret over masseter. N. facialis løber igennem den.'],
    ['Pterygomandibulære rum og tyggemusklernes loger', 'Sluttede fascierum, hvor infektioner kan brede sig.']
  ],
  ner: [
    ['N. trigeminus (V)', 'Tre grene: V1 (n. ophthalmicus), V2 (n. maxillaris), V3 (n. mandibularis)', 'Følelse i ansigtet. V3 bærer også motorik til tyggemusklerne'],
    ['N. mandibularis (V3)', 'Gennem foramen ovale', 'Tyggemusklerne og følelse fra underkæben (n. alveolaris inferior, n. lingualis, n. auriculotemporalis)'],
    ['N. facialis (VII)', 'Gennem foramen stylomastoideum, deler sig i parotis', 'Alle mimiske muskler og smag på de forreste to tredjedele af tungen (chorda tympani)'],
    ['N. alveolaris inferior', 'Går ind i canalis mandibulae', 'Tænder i underkæben og huden på hagen (n. mentalis)']
  ],
  trin: [
    'Knoglerne: mandibula (caput, collum, ramus, angulus, processus coronoideus), os temporale (fossa mandibularis, tuberculum articulare) og os zygomaticum.',
    'Leddet: kondylen glider fremad ved åbning, og discussen følger med.',
    'Musklerne: tre lukkere (masseter, temporalis, medial pterygoideus) og én åbner (lateral pterygoideus) plus suprahyoide muskler.',
    'Nerverne: V3 til tyggemusklerne, VII til mimikken. Træk tråden fra kraniet ud til hver muskel.'
  ],
  klin: 'Kæbeledssmerter og klik kan skyldes discusforskydning, tænderskæren eller overbelastning. Kæben kan gå af led ved gaben. Facialisparese giver slap ansigtshalvdel. Trigeminusneuralgi giver pludselige, kraftige smerter i ansigtet. Vedvarende kæbesmerter, låsning eller pludselig lammelse i ansigtet bør vurderes af en læge.'
},
'nakke-hals': {
  ov: 'Nakke og hals rummer øvre del af rygsøjlen (cervikalcolumna), mange små stabiliserende muskler og vigtige kar og nerver. De to øverste halshvirvler (atlas og axis) har en særlig opbygning, som giver hovedet mulighed for at nikke og dreje.',
  bev: [
    ['Fleksion (nakken frem)', 'Longus colli og capitis, scalenerne, sternocleidomastoideus (begge sider), suprahyoide og infrahyoide muskler', 'Koncentrisk. Excentrisk, når hovedet sænkes bagover'],
    ['Ekstension (nakken tilbage)', 'Erector spinae i nakken (semispinalis capitis, splenius capitis og cervicis), trapezius (øvre), suboccipitale muskler', 'Koncentrisk. Statisk, når man sidder og kigger frem'],
    ['Sidebøjning', 'Sternocleidomastoideus, scalenerne, levator scapulae, splenius, erector spinae', 'Koncentrisk på samme side'],
    ['Rotation', 'Sternocleidomastoideus (modsat side), splenius cervicis og capitis (samme side), obliquus capitis inferior (atlas drejer om axis)', 'Koncentrisk. Cirka halvdelen af rotationen sker mellem atlas og axis (C1–C2)'],
    ['Nik (ja)', 'Rectus capitis posterior minor og major, obliquus capitis superior', 'Sker mellem os occipitale og atlas (C0–C1)']
  ],
  led: [
    { n: 'Atlantooccipitalleddet (C0–C1)', type: 'Ægte led, ægled (ellipsoid)', fl: 'Condylus occipitalis mod fovea articularis superior på atlas', fr: 'To frihedsgrader: nik (fleksion/ekstension) og lidt sidebøjning', ka: 'Tynd, slap kapsel', lig: 'Membrana atlantooccipitalis anterior og posterior, lig. alaria og apicis dentis', fi: '' },
    { n: 'Atlantoaxialleddene (C1–C2)', type: 'Ægte led, drejeled (trochoideum, medialt) og to planled (lateralt)', fl: 'Dens axis mod fovea dentis på atlas. Lateralt: facetter mellem atlas og axis', fr: 'Rotation (nej)', ka: 'Slap kapsel', lig: 'Lig. transversum atlantis holder dens, lig. alaria, lig. apicis dentis, membrana tectoria', fi: 'Lig. transversum atlantis er afgørende for stabilitet' },
    { n: 'Facetled (zygapofysealled) C2–C7', type: 'Ægte led, planled (artt. zygapophysiales)', fl: 'Processus articulares superior og inferior', fr: 'Glidning, giver fleksion, ekstension, sidebøjning og rotation', ka: 'Slap kapsel i nakken', lig: 'Lig. flava og interspinale ligamenter', fi: '' },
    { n: 'Intervertebrale (diskus) forbindelser', type: 'Ikke ægte led. Symfyse (fiberbrusk, synkondrose)', fl: 'Mellem hvirvellegemerne', fr: 'Små bevægelser, tilsammen stor bevægelighed', ka: 'Annulus fibrosus og nucleus pulposus', lig: 'Lig. longitudinale anterius og posterius', fi: 'Discus intervertebralis (fiberbrusk). Uncovertebrale led (Luschkas led) i C3–C7' }
  ],
  musk: [
    ['Sternocleidomastoideus (SCM)', 'Manubrium sterni og clavicula (medialt)', 'Processus mastoideus og linea nuchalis superior', 'Roterer hovedet til modsat side, bøjer nakken. Begge sider: fleksion af hals, ekstension af hoved', 'N. accessorius (XI) og C2–C3'],
    ['Trapezius (øvre del)', 'Os occipitale, lig. nuchae', 'Clavicula og acromion', 'Løfter skulderen, strækker nakken', 'N. accessorius (XI)'],
    ['Scalenerne (anterior, medius, posterior)', 'Proc. transversi C2–C7', 'Ribben 1 og 2', 'Løfter ribben (indånding), bøjer nakken til siden', 'Rami ventrales C3–C8'],
    ['Splenius capitis og cervicis', 'Proc. spinosi C7–Th6 (og lig. nuchae)', 'Os occipitale, mastoid og C1–C3', 'Strækker og roterer hovedet', 'Rami dorsales (C2–C6)'],
    ['Semispinalis capitis', 'Proc. transversi Th1–Th6 og C4–C7', 'Os occipitale', 'Ekstension og rotation, kraftig nakkestrækker', 'Rami dorsales'],
    ['Suboccipitale muskler (rectus capitis posterior major og minor, obliquus capitis inferior og superior)', 'Atlas og axis', 'Os occipitale og atlas', 'Finmotorik, nik og rotation, sanseorgan for hovedets stilling', 'N. suboccipitalis (C1)'],
    ['Longus colli og longus capitis', 'Hvirvellegemer foran', 'Atlas og os occipitale', 'Fleksion af nakken, dybe stabilisatorer', 'Rami ventrales (C2–C6)'],
    ['Suprahyoide og infrahyoide muskler', 'Hyoid, mandibel, sternum og skulderblad', 'Hyoid og thyroid', 'Synkning og bevægelse af hyoid', 'N. mylohyoideus, n. hypoglossus og ansa cervicalis']
  ],
  bv: [
    ['Lig. nuchae', 'Kraftig bindevævsplade fra proc. spinosi C7 til os occipitale, danner et skillerum mellem nakkens højre og venstre side og giver muskelfæste.'],
    ['Lig. longitudinale anterius og posterius', 'Løber langs hvirvellegemernes for- og bagside. Posterius ligger i spinalkanalen.'],
    ['Lig. flava', 'Elastiske bånd mellem hvirvelbuerne.'],
    ['Lig. transversum atlantis', 'Holder dens axis mod atlas. Brud kan give livsfarlig ustabilitet.'],
    ['Membrana tectoria og lig. alaria', 'Beskytter rygmarven og begrænser rotation.'],
    ['Fascia cervicalis (superficialis, pretrachealis, prævertebralis, carotisskeden)', 'Lag af fascie, der opdeler halsen i rum. Carotisskeden omslutter a. carotis, v. jugularis interna og n. vagus.'],
    ['Trigonum colli', 'Trekanter (fx trigonum caroticum og trigonum cervicale posterius), der bruges til at beskrive halsens indhold.']
  ],
  ner: [
    ['N. accessorius (XI)', 'Gennem foramen jugulare, bag SCM til trapezius', 'SCM og trapezius'],
    ['N. suboccipitalis (C1)', 'Fra ramus dorsalis, under atlas', 'Suboccipitale muskler'],
    ['N. occipitalis major (C2)', 'Gennem semispinalis til nakkehuden', 'Hud i bagerste del af issen'],
    ['Plexus cervicalis (C1–C4)', 'Bag SCM', 'Halsens hud (n. occipitalis minor, n. auricularis magnus, n. transversus colli, nn. supraclaviculares), ansa cervicalis og n. phrenicus'],
    ['N. phrenicus (C3–C5)', 'Foran scalenus anterior og ned i thorax', 'Diaphragma (motorik) og hinder omkring hjerte og lunger'],
    ['N. vagus (X) og n. hypoglossus (XII)', 'Gennem carotisskeden (X) og under mandiblen (XII)', 'Svælg, strubehoved og tunge'],
    ['Plexus brachialis (C5–Th1)', 'Mellem scalenus anterior og medius, ned bag claviculaen', 'Hele overekstremiteten']
  ],
  trin: [
    'Knoglerne: atlas (ingen hvirvellegeme), axis (dens), C3–C7 (C7 har en lang processus spinosus og kaldes vertebra prominens).',
    'Leddene: C0–C1 (nik), C1–C2 (nej), derefter facetled og diskus. Atlas og axis er de to øverste hvirvler.',
    'Musklerne: dybe stabilisatorer (longus colli, suboccipitale), overfladiske (SCM, trapezius), scalener og hyoide muskler.',
    'Nerverne: plexus cervicalis, n. accessorius, n. phrenicus og plexus brachialis starter her.'
  ],
  klin: 'Piskesmæld (whiplash) skader nakkens bløddele. Diskusprolaps i nakken kan klemme en nerverod og give udstråling til armen. Atlas-axis-ustabilitet er farlig og ses ved traumer og reumatoid artritis. Spændingshovedpine hænger ofte sammen med nakkemusklerne. Udstrålende smerter med føleforstyrrelser, tab af kraft eller svimmelhed bør vurderes af en læge.'
},
'columna-thorax': {
  ov: 'Region med rygsøjlen og brystkassen handler om columna vertebralis (især thorakaldelen), ribbenene, brystbenet og de led, der gør, at brystkassen kan bevæge sig ved vejrtrækning. Thorakalcolumna er den mindst bevægelige del af rygsøjlen, fordi ribbenene afstiver den.',
  bev: [
    ['Fleksion og ekstension af columna', 'Fleksion: rectus abdominis, obliqui (fra maven). Ekstension: erector spinae, multifidus, semispinalis', 'Koncentrisk. Thorakalt er bevægeligheden lille'],
    ['Sidebøjning', 'Erector spinae, quadratus lumborum, obliqui, intercostalmusklerne på samme side', 'Koncentrisk'],
    ['Rotation', 'Multifidus og rotatores (modsat side), obliquus externus (modsat side), obliquus internus (samme side)', 'Koncentrisk. Thorakalt er rotationen stor'],
    ['Indånding (inspiration)', 'Diaphragma, mm. intercostales externi, scalenerne, serratus posterior superior. Ved dyb indånding også SCM og pectoralis minor', 'Koncentrisk. Diaphragma trækker sig sammen og flader ud, ribbenene løftes (pumpehåndtag og spandehåndtag)'],
    ['Udånding (ekspiration)', 'Stille: passivt (elastisk tilbagetræk). Forceret: mm. intercostales interni, abdominale muskler', 'Passivt ved rolig udånding, ellers koncentrisk']
  ],
  led: [
    { n: 'Facetled (zygapofysealled)', type: 'Ægte led, planled', fl: 'Processus articulares mellem to hvirvler. Thorakalt står de næsten vertikalt', fr: 'Glidning. Thorakalt giver de især rotation og sidebøjning, men næsten ingen fleksion', ka: 'Stram kapsel', lig: 'Lig. flava, lig. interspinale og supraspinale', fi: '' },
    { n: 'Diskusforbindelsen (intervertebrale)', type: 'Ikke ægte led. Fiberbruskforbindelse (symfyse)', fl: 'Mellem hvirvellegemerne. Nucleus pulposus omgivet af annulus fibrosus', fr: 'Små bevægelser, der lægges sammen', ka: '', lig: 'Lig. longitudinale anterius og posterius', fi: 'Discus intervertebralis' },
    { n: 'Costovertebralled (caput costae og tuberculum costae)', type: 'Ægte led, planled', fl: 'Ribbenshovedet mod to hvirvellegemer (costovertebral) og ribbenets tuberculum mod processus transversus (costotransversal)', fr: 'Ribbenet roterer og løftes, som et håndtag', ka: 'Stram kapsel', lig: 'Lig. radiatum, lig. costotransversarium', fi: '' },
    { n: 'Sternokostale led', type: '1. ribben: synkondrose. 2.–7. ribben: ægte led, planled', fl: 'Ribbensbrusk mod sternum', fr: 'Små glidebevægelser', ka: 'Tynd', lig: 'Ligg. sternocostalia radiata', fi: 'Hyalin brusk' },
    { n: 'Interkondrale led og kostokondrale led', type: 'Små planled mellem bruskene. De kostokondrale led er bruskforbindelser', fl: 'Mellem brusk og knogle samt mellem bruskene', fr: 'Små bevægelser, giver brystkassens fjedring', ka: '', lig: '', fi: '' }
  ],
  musk: [
    ['Diaphragma', 'Lænderne (crura), nedre ribben, processus xiphoideus', 'Centrum tendineum', 'Vigtigste inspirationsmuskel', 'N. phrenicus (C3–C5)'],
    ['Mm. intercostales externi', 'Nedre kant af ribben ovenover', 'Øvre kant af ribbenet nedenunder', 'Løfter ribbenene (inspiration)', 'Nn. intercostales (Th1–Th11)'],
    ['Mm. intercostales interni og intimi', 'Øvre kant af ribbenet nedenunder', 'Nedre kant af ribbenet ovenover', 'Sænker ribbenene (forceret ekspiration)', 'Nn. intercostales'],
    ['Erector spinae (iliocostalis, longissimus, spinalis)', 'Sacrum, crista iliaca og proc. spinosi', 'Ribben, proc. transversi, os occipitale', 'Ekstension og sidebøjning af rygsøjlen', 'Rami dorsales'],
    ['Multifidus og rotatores', 'Sacrum og proc. transversi', 'Proc. spinosi 2–4 hvirvler højere oppe', 'Stabilisering og rotation', 'Rami dorsales'],
    ['Serratus posterior superior og inferior', 'Proc. spinosi', 'Ribben', 'Hjælper ved indånding (superior) og udånding (inferior)', 'Nn. intercostales'],
    ['Latissimus dorsi og trapezius (nedre)', 'Proc. spinosi', 'Humerus og scapula', 'Primært skulderbevægelser, dækker thorax bagtil', 'N. thoracodorsalis og n. accessorius']
  ],
  bv: [
    ['Lig. longitudinale anterius og posterius', 'Går langs hvirvellegemernes for- og bagside og holder discussen på plads.'],
    ['Lig. flava, lig. supraspinale og lig. interspinale', 'Forbinder hvirvelbuer og processus spinosi. Lig. flava er elastisk.'],
    ['Fascia thoracolumbalis', 'Stor bindevævsplade i ryggen, hvorfra latissimus dorsi og dybe rygmuskler udspringer. Forbinder ryg, bækken og mavemuskler.'],
    ['Discus intervertebralis', 'Annulus fibrosus (ydre ring, fiberbrusk) og nucleus pulposus (gelé-lignende kerne). Dæmper tryk og tillader bevægelse.'],
    ['Pleura og endothoracal fascie', 'Lungehinden er forbundet til brystvæggen via et tyndt lag fascie.'],
    ['Membrana intercostalis', 'Bindevævsplade mellem ribbenene.'],
    ['Lig. costotransversarium og lig. radiatum', 'Støtter ribbenenes led med hvirvlerne.']
  ],
  ner: [
    ['Rami dorsales (spinalnerver)', 'Går bagud fra hver spinalnerve', 'Dybe rygmuskler og huden på ryggen'],
    ['Nn. intercostales (Th1–Th11)', 'Løber i ribbenenes underkant mellem muskellag', 'Intercostalmuskler, hud på brystkassen (dermatomer) og bugvæggen'],
    ['N. subcostalis (Th12)', 'Under 12. ribben', 'Nedre bugvæg'],
    ['Truncus sympathicus', 'Langs hvirvellegemernes sider (ganglier)', 'Sympatisk forsyning til thorax og abdomen'],
    ['N. phrenicus', 'Fra C3–C5, gennem mediastinum', 'Diaphragma'],
    ['N. thoracicus longus', 'Fra C5–C7 ned på serratus anterior', 'Serratus anterior']
  ],
  trin: [
    'Knoglerne: 12 thorakalhvirvler (med costalfacetter), 12 par ribben (7 sande, 3 falske, 2 flydende), sternum (manubrium, corpus, processus xiphoideus).',
    'Leddene: facetled og diskus mellem hvirvlerne, costovertebrale led mellem ribben og hvirvel og sternokostale led foran.',
    'Vejrtrækningen: forstå "pumpehåndtag" (ribben løftes frem og op) og "spandehåndtag" (ribben løftes ud til siden).',
    'Musklerne: dybe rygmuskler, intercostalmuskler, diaphragma.',
    'Nerverne: rami dorsales til ryggen, nn. intercostales til væggen.'
  ],
  klin: 'Diskusprolaps ses oftest i lænderyggen, sjældnere i thorax. Skoliose er en sidekrumning af rygsøjlen. Ribbensbrud er smertefulde ved vejrtrækning. Osteoporose giver sammenfald i hvirvler. Brystsmerter, åndenød eller udstråling til arm eller kæbe kan være tegn på alvorlig sygdom og skal vurderes akut.'
},
'columna-bugvaeg': {
  ov: 'Region med lænderyg og bugvæg handler om lændehvirvlerne, de dybe rygmuskler, bugvæggens fire lag og fascierne, der binder det hele sammen (kernen). Lænderyggen er stærkt belastet og har meget bevægelighed, mens bugmusklerne både bøjer og drejer kroppen og stabiliserer.',
  bev: [
    ['Fleksion (foroverbøjning)', 'Rectus abdominis, obliquus externus og internus, iliopsoas', 'Koncentrisk ved opsiddning. Excentrisk ved sænkning. Erector spinae arbejder excentrisk, når man bøjer sig fremad'],
    ['Ekstension (bagoverbøjning)', 'Erector spinae, multifidus, quadratus lumborum', 'Koncentrisk. Statisk i oprejst stilling'],
    ['Sidebøjning', 'Quadratus lumborum, obliqui, erector spinae (samme side)', 'Koncentrisk'],
    ['Rotation', 'Obliquus externus (modsat side), obliquus internus (samme side), multifidus og rotatores', 'Koncentrisk. Rotationen er lille i lænden'],
    ['Stabilisering (kernen)', 'Transversus abdominis, multifidus, diaphragma og bækkenbund', 'Isometrisk. Spænder før bevægelser og skaber tryk i bughulen'],
    ['Trykøgning (bugpres)', 'Alle bugmuskler, diaphragma, bækkenbund', 'Isometrisk, bruges ved fx løft, hoste, afføring']
  ],
  led: [
    { n: 'Lumbale facetled', type: 'Ægte led, planled (modificeret, ligner et drejeled)', fl: 'Processus articulares. Facetterne står sagittalt og tillader fleksion og ekstension, men begrænser rotation', fr: 'Fleksion/ekstension og sidebøjning. Rotation er næsten spærret', ka: 'Stram kapsel', lig: 'Lig. flava, lig. interspinale, lig. supraspinale, lig. iliolumbale', fi: '' },
    { n: 'Lumbale intervertebrale diskus', type: 'Ikke ægte led. Fiberbruskforbindelse (symfyse)', fl: 'Mellem hvirvellegemerne', fr: 'Små bevægelser', ka: '', lig: 'Lig. longitudinale anterius og posterius', fi: 'Discus intervertebralis (størst i lænden). Nucleus pulposus presses bagud ved fleksion' },
    { n: 'Lumbosakralleddet (L5–S1)', type: 'Overgang mellem columna og sacrum', fl: 'L5 mod basis ossis sacri', fr: 'Fleksion og ekstension, her er rygsøjlen vinkelret', ka: '', lig: 'Lig. iliolumbale og lig. lumbosacrale', fi: 'Meget belastet, hyppigt sted for diskusprolaps' },
    { n: 'Sakroiliakalleddet (SI-led)', type: 'Ægte led, planled (amfiartrose, næsten stift)', fl: 'Sacrum og os ilium (auricular overflader)', fr: 'Meget små bevægelser (nutation og kontranutation)', ka: 'Stram', lig: 'Lig. sacroiliaca anterior, posterior og interossea (meget stærkt), lig. sacrotuberale, lig. sacrospinale', fi: '' }
  ],
  musk: [
    ['Rectus abdominis', 'Os pubis (crista og symfyse)', 'Ribbensbrusk 5–7 og processus xiphoideus', 'Fleksion af columna, løfter bækkenet', 'Nn. intercostales (Th7–Th12)'],
    ['Obliquus externus abdominis', 'Ribben 5–12', 'Linea alba, crista iliaca og pubis', 'Rotation til modsat side, fleksion og sidebøjning', 'Nn. intercostales og n. subcostalis'],
    ['Obliquus internus abdominis', 'Fascia thoracolumbalis, crista iliaca og lig. inguinale', 'Nedre ribben og linea alba', 'Rotation til samme side, fleksion og sidebøjning', 'Nn. intercostales, n. iliohypogastricus, n. ilioinguinalis (Th7–L1)'],
    ['Transversus abdominis', 'Nedre ribben, fascia thoracolumbalis, crista iliaca', 'Linea alba', 'Spænder bugvæggen, stabiliserer lænden (korsetmuskel)', 'Nn. intercostales, n. iliohypogastricus, n. ilioinguinalis'],
    ['Erector spinae (iliocostalis lumborum, longissimus, spinalis)', 'Sacrum, crista iliaca, proc. spinosi', 'Ribben og proc. transversi', 'Ekstension og sidebøjning', 'Rami dorsales'],
    ['Multifidus', 'Sacrum og proc. transversi', 'Proc. spinosi 2–4 hvirvler højere', 'Segmentel stabilisering (lokale stabilisatorer)', 'Rami dorsales'],
    ['Quadratus lumborum', 'Crista iliaca', '12. ribben og proc. transversi L1–L4', 'Sidebøjning, holder 12. ribben nede', 'Th12–L3'],
    ['Psoas major', 'Proc. transversi og hvirvellegemer Th12–L5', 'Trochanter minor', 'Hoftefleksion, stabiliserer lænden', 'Plexus lumbalis (L1–L3)']
  ],
  bv: [
    ['Fascia thoracolumbalis', 'Tre lag (forreste, midterste, bageste). Forbinder dybe rygmuskler, bugmuskler, latissimus og gluteus maximus. Bærer kræfter mellem ryg og bækken.'],
    ['Linea alba', 'Bindevævsstribe i midten af bugvæggen mellem de to rectus-muskler, fra processus xiphoideus til symfysen. Flækker ved diastase.'],
    ['Rectusskeden', 'Aponeuroserne fra de tre flade bugmuskler omslutter rectus abdominis. Opbygningen ændrer sig ved linea arcuata.'],
    ['Lig. inguinale og canalis inguinalis', 'Ligamentet strækker sig fra spina iliaca anterior superior til tuberculum pubicum. Lyskekanalen er en svaghed, hvor lyskebrok opstår.'],
    ['Lig. iliolumbale og lig. sacrotuberale/sacrospinale', 'Stabiliserer lænden og bækkenet.'],
    ['Lig. longitudinale anterius og posterius samt lig. flava', 'Holder discussen og forbinder hvirvlerne.'],
    ['Discus intervertebralis', 'Annulus fibrosus og nucleus pulposus. Kan buler ud eller briste (diskusprolaps).']
  ],
  ner: [
    ['Nn. intercostales Th7–Th11 og n. subcostalis (Th12)', 'Løber mellem de flade bugmuskler (mellem obliquus internus og transversus)', 'Bugvæggens muskler og hud'],
    ['N. iliohypogastricus og n. ilioinguinalis (L1)', 'Fra plexus lumbalis, bag og gennem bugvæggen', 'Nedre bugvæg, hud over lysken og skridtet'],
    ['N. genitofemoralis (L1–L2)', 'Gennem psoas', 'Cremaster og hud i lysken'],
    ['Rami dorsales (L1–L5)', 'Bagud', 'Dybe rygmuskler og hud på ryggen'],
    ['Plexus lumbalis (L1–L4)', 'Inde i psoas major', 'N. femoralis, n. obturatorius, n. genitofemoralis og andre'],
    ['Rygmarven og cauda equina', 'Rygmarven slutter ved L1–L2 (conus medullaris). Nedenfor løber nerverødderne som en hestehale', 'Underekstremitet, blære, tarm']
  ],
  trin: [
    'Knoglerne: 5 lændehvirvler, sacrum, coccyx og bækkenets hoftekam (crista iliaca).',
    'Leddene: facetled, diskus, lumbosakralleddet og SI-leddet.',
    'Musklerne i lag: dybe lokale stabilisatorer (multifidus, transversus), store bevægere (erector, rectus, obliqui) og quadratus lumborum.',
    'Fascierne: fascia thoracolumbalis og linea alba binder kernen sammen.',
    'Nerverne: Th7–L1 til bugvæggen, plexus lumbalis i lænden.'
  ],
  klin: 'Lumbago (lændesmerter) er meget almindeligt og skyldes ofte overbelastning af led, muskler eller diskus. Diskusprolaps i L4–L5 eller L5–S1 kan give iskias (smerter ned i benet). Cauda equina-syndrom (føleforstyrrelser i skridtet, vandladnings- eller afføringsproblemer, svaghed i benene) er en nødsituation, der kræver akut lægehjælp. Lyskebrok og navlebrok opstår, hvor bugvæggen er svag. Diastase er adskillelse af rectusmusklerne efter graviditet.'
},
baekken: {
  ov: 'Bækkenregionen består af bækkenringen (to hoftebensknogler og sacrum), led, ligamenter og bækkenbunden. Bækkenet bærer overkroppens vægt over til benene, beskytter organerne og fungerer som fæste for mange muskler. Bækkenbunden lukker bækkenet forneden og støtter organerne.',
  bev: [
    ['Bækkenets tilt (fremad og bagud)', 'Fremadtilt: iliopsoas, rectus femoris, erector spinae. Bagudtilt: rectus abdominis, gluteus maximus, hamstrings', 'Koncentrisk. Foregår i hofteleddene og lænden'],
    ['Nutation og kontranutation (SI-leddet)', 'Nutation: sacrum tipper fremad (multifidus). Kontranutation: sacrum tipper bagud', 'Meget lille bevægelse, passivt og via muskel- og ligamentspænding'],
    ['Bækkenbundens funktion', 'Levator ani (puborectalis, pubococcygeus, iliococcygeus), coccygeus, sphincter ani externus og urethrae', 'Tonisk (isometrisk) kontraktion holder organerne på plads. Koncentrisk ved løft og lukning, afslapning ved tømning'],
    ['Stabilisering ved gang', 'Gluteus medius og minimus, bækkenbund, transversus abdominis', 'Isometrisk. Holder bækkenet, når man står på ét ben'],
    ['Trykøgning', 'Diaphragma, bugmuskler og bækkenbund samarbejder', 'Isometrisk. Bækkenbunden giver modspil mod trykket']
  ],
  led: [
    { n: 'Sakroiliakalleddet (SI-led)', type: 'Ægte led, planled (amfiartrose, næsten stift)', fl: 'Facies auricularis på sacrum og os ilium', fr: 'Meget små bevægelser (få millimeter)', ka: 'Stram', lig: 'Lig. sacroiliaca interossea, posterior og anterior, lig. sacrotuberale og sacrospinale (forhindrer sacrum i at tippe fremad)', fi: 'Brusk på sacrumsiden er hyalin, på ilium-siden fiberbrusk' },
    { n: 'Symfysen (symphysis pubica)', type: 'Ikke ægte led. Fiberbruskforbindelse (symfyse)', fl: 'Mellem de to pubis-knogler, med en fibrobrusk skive', fr: 'Næsten ingen. Løsnes ved graviditet', ka: '', lig: 'Lig. pubicum superius og lig. arcuatum pubis', fi: 'Discus interpubicus' },
    { n: 'Lumbosakralleddet (L5–S1) og sacrococcygeale led', type: 'Diskusled og symfyse', fl: 'L5 mod sacrum. Sacrum mod coccyx', fr: 'Små bevægelser', ka: '', lig: 'Lig. iliolumbale og lig. sacrococcygeum', fi: 'Discus intervertebralis' },
    { n: 'Hofteleddet', type: 'Ægte led, kugleled', fl: 'Se regionen hofte', fr: 'Tre frihedsgrader', ka: '', lig: '', fi: 'Bækkenet bevæger sig i hofteleddene' }
  ],
  musk: [
    ['Levator ani (puborectalis, pubococcygeus, iliococcygeus)', 'Os pubis og arcus tendineus', 'Coccyx og lig. anococcygeum, omkring rectum', 'Understøtter bækkenorganerne, lukker ved afføring og vandladning', 'N. levator ani (S3–S4) og n. pudendus'],
    ['Coccygeus', 'Spina ischiadica', 'Coccyx og sacrum', 'Understøtter bækkenbunden', 'S4–S5'],
    ['Sphincter ani externus', 'Omkring anus', 'Perineum og coccyx', 'Lukker anus (viljestyret)', 'N. pudendus (S2–S4)'],
    ['Det urogenitale diafragma og perineale muskler (bulbospongiosus, ischiocavernosus, transversus perinei)', 'Ramus ischiopubicus', 'Perineal legeme og penis/klitoris', 'Understøtter, seksualfunktion og vandladning', 'N. pudendus'],
    ['Piriformis og obturatorius internus', 'Sacrum og os coxae', 'Trochanter major', 'Udadrotation af hoften, danner bækkenets sidevæg', 'Plexus sacralis'],
    ['Gluteus maximus, medius og minimus', 'Os ilium', 'Femur', 'Hofteekstension og abduktion, stabiliserer bækkenet', 'N. gluteus superior og inferior'],
    ['Iliopsoas', 'Lænde og fossa iliaca', 'Trochanter minor', 'Fleksion og bækkentilt', 'Plexus lumbalis (L1–L3)']
  ],
  bv: [
    ['Lig. sacrotuberale', 'Fra sacrum og ilium til tuber ischiadicum. Begrænser nutation.'],
    ['Lig. sacrospinale', 'Fra sacrum til spina ischiadica. Sammen med det foregående danner de foramen ischiadicum majus og minus.'],
    ['Lig. sacroiliaca interossea', 'Kroppens stærkeste ledbånd. Holder sacrum fast mellem hoftebenene.'],
    ['Lig. iliolumbale', 'Forbinder L5 med crista iliaca og stabiliserer lumbosakralovergangen.'],
    ['Fascia pelvis (parietalis og visceralis) og arcus tendineus', 'Dækker bækkenvæggen og organerne. Arcus tendineus er fæste for levator ani.'],
    ['Perineal legeme (centrum tendineum perinei)', 'Bindevævsknude mellem anus og urogenitalåbningen. Vigtigt for bækkenbundens styrke og kan beskadiges ved fødsel.'],
    ['Foramen obturatum og membrana obturatoria', 'Lukker åbningen i hoftebenet. Canalis obturatorius lader nerven passere.']
  ],
  ner: [
    ['N. pudendus (S2–S4)', 'Gennem foramen ischiadicum majus og minus, i Alcocks kanal', 'Bækkenbundsmuskler, ydre sphincter, hud og slimhinder i perineum og ydre kønsorganer'],
    ['N. ischiadicus (L4–S3)', 'Gennem foramen infrapiriforme', 'Baglåret og underbenet'],
    ['N. gluteus superior og inferior', 'Gennem foramen suprapiriforme og infrapiriforme', 'Glutealmuskler'],
    ['N. obturatorius (L2–L4)', 'Gennem canalis obturatorius', 'Adduktorer'],
    ['Plexus sacralis (L4–S4)', 'Foran piriformis', 'Bagside af låret, underben, fod og bækkenbund'],
    ['Plexus hypogastricus (autonom)', 'Foran sacrum', 'Bækkenorganerne (blære, rectum, kønsorganer)']
  ],
  trin: [
    'Knoglerne: os coxae (ilium, ischium, pubis), sacrum, coccyx. Lær pelvis major (det store) og pelvis minor (det lille bækken) samt aperturen.',
    'Leddene: SI-led (stærkt, næsten stift), symfyse (fiberbrusk), lumbosakralled.',
    'Ligamenterne: de to sakro-ligamenter, lig. iliolumbale og interossea gør bækkenet stabilt.',
    'Bækkenbunden: levator ani (tre dele) og coccygeus danner et hængekøje-lignende gulv. Åbninger: anus, urethra og vagina (hos kvinder).',
    'Nerverne: plexus sacralis og n. pudendus.'
  ],
  klin: 'Bækkenløsning og SI-ledssmerter ses ofte under og efter graviditet. Svag bækkenbund kan give inkontinens og nedsynkning (prolaps). Bækkenbrud kan være livstruende på grund af blødning. Skade på n. pudendus påvirker kontinens og følelse. Smerter, blødning eller vandladnings- og afføringsproblemer bør vurderes af en læge eller en bækkenbundsfysioterapeut.'
}
};
