// Origo · Regionsmapper (dybde): overekstremitet. Egne tekster, skrevet af Origo fra almindelig anatomisk viden.
// Format: ov (overblik), bev [[bevægelse, muskler, muskelarbejde]], led [{n,type,fl,fr,ka,lig,fi}], musk [[navn,udspring,hæfte,funktion,nerve]], bv [[navn,tekst]], ner [[nerve,forløb,forsyner]], trin [..], klin.
export const D = {
skulder: {
  ov: 'Skulderen er kroppens mest bevægelige region. Den består af fire led i samarbejde: det egentlige skulderled (glenohumeralleddet), akromioklavikulærleddet, sternoklavikulærleddet og skulderbladets glidning på brystkassen. Overarmsknoglens kugle er stor, og skålen er lille og flad, derfor er bevægeligheden stor, men stabiliteten lav. Stabiliteten kommer fra rotatorcuffens muskler, ledlæben og kapslen.',
  bev: [
    ['Fleksion (armen frem og op)', 'Deltoideus (forreste del), coracobrachialis, pectoralis major (øvre del), biceps brachii', 'Koncentrisk ved løft, excentrisk ved sænkning. Bevægelsen sker i sagittalplanet om en tværgående akse'],
    ['Ekstension (armen bagud)', 'Latissimus dorsi, teres major, deltoideus (bageste del), triceps (langt hoved)', 'Koncentrisk. Sagittalplan, tværgående akse'],
    ['Abduktion (armen ud til siden)', 'Deltoideus (midterste del), supraspinatus. Efter 90 grader hjælper skulderbladets opadrotation (trapezius, serratus anterior)', 'Koncentrisk ved løft, excentrisk ved sænkning. Frontalplan, akse fra for til bag'],
    ['Adduktion (armen ind mod kroppen)', 'Pectoralis major, latissimus dorsi, teres major', 'Koncentrisk mod modstand, ellers tyngdekraften'],
    ['Udadrotation', 'Infraspinatus, teres minor, deltoideus (bageste del)', 'Koncentrisk. Længdeakse gennem overarmen'],
    ['Indadrotation', 'Subscapularis, pectoralis major, latissimus dorsi, teres major', 'Koncentrisk. Længdeakse'],
    ['Skulderbladets bevægelser', 'Elevation: øvre trapezius, levator scapulae. Depression: nedre trapezius, pectoralis minor. Protraktion: serratus anterior, pectoralis minor. Retraktion: rhomboideus, midterste trapezius. Opadrotation: trapezius og serratus anterior. Nedadrotation: rhomboideus, levator scapulae, pectoralis minor', 'Alle koncentriske, men musklerne holder også skulderbladet statisk (isometrisk), når armen arbejder'],
    ['Skulderrytmen', 'Alle ovenstående sammen', 'Ved løft af armen bevæger både skulderled og skulderblad sig, ca. 2 grader i leddet for hver 1 grad af skulderbladet']
  ],
  led: [
    { n: 'Glenohumeralleddet (skulderleddet)', type: 'Ægte led, kugleled (articulatio spheroidea)', fl: 'Caput humeri mod cavitas glenoidalis på scapula. Skålen er kun ca. en tredjedel af kuglens størrelse og forstørres af ledlæben (labrum glenoidale)', fr: 'Tre frihedsgrader: fleksion/ekstension, abduktion/adduktion og rotation', ka: 'Stor, slap kapsel (giver bevægelighed, men også luksationer). Fastgøres på collum scapulae og collum anatomicum humeri', lig: 'Ligg. glenohumeralia (øvre, mellemste, nedre) i kapslen. Lig. coracohumerale. Lig. transversum humeri holder bicepssenen. Lig. coracoacromiale spænder over leddet', fi: 'Labrum glenoidale (fiberbrusk) uddyber skålen. Ledbrusk (hyalin). Bursa subacromialis ligger over leddet' },
    { n: 'Akromioklavikulærleddet (AC-leddet)', type: 'Ægte led, planled', fl: 'Acromion mod lateral ende af clavicula', fr: 'Små glidebevægelser, følger skulderbladets rotation', ka: 'Tynd kapsel', lig: 'Lig. acromioclaviculare (stabiliserer lidt). Ligg. coracoclaviculare (lig. trapezoideum og conoideum) er de vigtigste og holder clavicula nede', fi: 'Ofte en lille discus' },
    { n: 'Sternoklavikulærleddet (SC-leddet)', type: 'Ægte led, sadelled (funktionelt kugleled)', fl: 'Medial ende af clavicula mod incisura clavicularis på manubrium sterni og 1. ribbens brusk', fr: 'Elevation/depression, protraktion/retraktion og rotation af clavicula', ka: 'Stærk kapsel', lig: 'Ligg. sternoclavicularia anterius og posterius, lig. interclaviculare og lig. costoclaviculare', fi: 'Discus articularis deler leddet i to rum og dæmper stød fra armen' },
    { n: 'Skulderbladets glidning (scapulothorakalt)', type: 'Ikke et ægte led, men et funktionelt glidende samarbejde', fl: 'Scapula mod thorax. Mellem dem ligger serratus anterior og subscapularis med fedtvæv og slimsække', fr: 'Elevation, depression, protraktion, retraktion, opad- og nedadrotation', ka: 'Ingen', lig: 'Holdes af musklerne', fi: 'Bursae mellem muskler og bagvæg' }
  ],
  musk: [
    ['Deltoideus', 'Clavicula (lateral tredjedel), acromion, spina scapulae', 'Tuberositas deltoidea på humerus', 'Midterste del abduktion, forreste fleksion og indadrotation, bageste ekstension og udadrotation', 'N. axillaris (C5–C6)'],
    ['Supraspinatus', 'Fossa supraspinata', 'Tuberculum majus (øverste facet)', 'Starter abduktion, presser kuglen ind i skålen', 'N. suprascapularis (C5–C6)'],
    ['Infraspinatus', 'Fossa infraspinata', 'Tuberculum majus (midterste facet)', 'Udadrotation', 'N. suprascapularis (C5–C6)'],
    ['Teres minor', 'Margo lateralis scapulae (øvre del)', 'Tuberculum majus (nederste facet)', 'Udadrotation', 'N. axillaris (C5–C6)'],
    ['Subscapularis', 'Fossa subscapularis', 'Tuberculum minus', 'Indadrotation, stabiliserer forfra', 'Nn. subscapulares (C5–C6)'],
    ['Teres major', 'Nedre vinkel af scapula', 'Crista tuberculi minoris', 'Ekstension, adduktion, indadrotation', 'N. subscapularis (nedre) (C5–C7)'],
    ['Pectoralis major', 'Clavicula (medial), sternum, ribbensbrusk 1–6', 'Crista tuberculi majoris', 'Adduktion, indadrotation, fleksion (øvre del)', 'Nn. pectorales medialis og lateralis (C5–Th1)'],
    ['Pectoralis minor', 'Ribben 3–5', 'Processus coracoideus', 'Fører scapula fremad og nedad', 'N. pectoralis medialis (C8–Th1)'],
    ['Latissimus dorsi', 'Processus spinosi Th7–L5, crista iliaca, nederste ribben (via fascia thoracolumbalis)', 'Crista tuberculi minoris', 'Ekstension, adduktion, indadrotation', 'N. thoracodorsalis (C6–C8)'],
    ['Trapezius', 'Os occipitale, lig. nuchae, proc. spinosi C7–Th12', 'Lateral clavicula, acromion, spina scapulae', 'Elevation (øvre), retraktion (midterste), depression (nedre) og opadrotation af scapula', 'N. accessorius (XI) og C3–C4'],
    ['Serratus anterior', 'Ribben 1–8(9) på siden af thorax', 'Facies costalis af margo medialis scapulae', 'Protraktion, opadrotation, holder scapula mod thorax', 'N. thoracicus longus (C5–C7)'],
    ['Rhomboideus major og minor', 'Proc. spinosi C6–Th4', 'Margo medialis scapulae', 'Retraktion og nedadrotation', 'N. dorsalis scapulae (C4–C5)'],
    ['Levator scapulae', 'Proc. transversi C1–C4', 'Angulus superior scapulae', 'Elevation og nedadrotation', 'N. dorsalis scapulae og C3–C4'],
    ['Coracobrachialis', 'Processus coracoideus', 'Medialt på humerus', 'Fleksion og adduktion', 'N. musculocutaneus (C5–C7)'],
    ['Biceps brachii (caput longum og breve)', 'Tuberculum supraglenoidale (langt) og processus coracoideus (kort)', 'Tuberositas radii', 'Fleksion i skulder og albue, supination', 'N. musculocutaneus (C5–C6)']
  ],
  bv: [
    ['Labrum glenoidale', 'Ring af fiberbrusk omkring skålen, uddyber den og giver stabilitet.'],
    ['Kapsel og ligg. glenohumeralia', 'Slap kapsel, forstærket foran af tre ligamenter. Svageste sted er forneden, hvor skulderen oftest går af led.'],
    ['Lig. coracoacromiale og fornix', 'Sammen med acromion og processus coracoideus danner de et tag over leddet. Her løber supraspinatussenen og bursa subacromialis.'],
    ['Bursa subacromialis (subdeltoidea)', 'Stor slimsæk mellem deltoideus/acromion og rotatorcuffen. Mindsker friktion, kan blive irriteret ved gentagne løft.'],
    ['Bicepssenens lange hoved', 'Løber gennem sulcus intertubercularis i en seneskede og er holdt af lig. transversum humeri.'],
    ['Rotatorcuffens sener', 'Supraspinatus, infraspinatus, teres minor og subscapularis smelter sammen med kapslen og danner en manchet.'],
    ['Fascia deltoidea og fascia clavipectoralis', 'Dækker deltoideus og fylder området under og mellem brystmusklerne (axillen).']
  ],
  ner: [
    ['N. suprascapularis (C5–C6)', 'Fra øvre trunk. Løber gennem incisura scapulae under lig. transversum scapulae', 'Supraspinatus og infraspinatus'],
    ['N. axillaris (C5–C6)', 'Fra posterior fasciklen. Går gennem den firkantede åbning (spatium quadrangulare) sammen med a. circumflexa humeri posterior', 'Deltoideus, teres minor og huden over skulderen'],
    ['N. musculocutaneus (C5–C7)', 'Fra lateral fasciklen. Gennem coracobrachialis', 'Coracobrachialis, biceps, brachialis'],
    ['N. thoracicus longus (C5–C7)', 'Fra rødderne, løber på serratus anterior', 'Serratus anterior (skade giver "vinget" skulderblad)'],
    ['N. dorsalis scapulae (C4–C5)', 'Fra rødder', 'Rhomboideus og levator scapulae'],
    ['Nn. pectorales (C5–Th1)', 'Fra lateral og medial fasciklen', 'Pectoralis major og minor'],
    ['N. thoracodorsalis og nn. subscapulares', 'Fra posterior fasciklen', 'Latissimus dorsi, subscapularis, teres major'],
    ['N. accessorius (XI)', 'Kranienerve, løber bag SCM', 'Trapezius (og SCM)']
  ],
  trin: [
    'Start med knoglerne: clavicula, scapula (acromion, proc. coracoideus, cavitas glenoidalis) og humerus (caput, tuberculum majus og minus).',
    'Tag de fire led én ad gangen. Husk at kun skulderleddet er et kugleled, AC er planled, SC er sadelled, og scapulothorakal er et glidende samarbejde.',
    'Tag musklerne i grupper: rotatorcuff (SITS), de store ydre (deltoideus, pectoralis, latissimus, teres major) og skulderbladets muskler (trapezius, serratus, rhomboideus, levator).',
    'Slut med nerverne: plexus brachialis. Brug trin-for-trin-kapitlet "De tunge emner".'
  ],
  klin: 'Skulderluksation sker typisk forover og nedad og kan skade n. axillaris. Impingement og rotatorcuff-skader giver smerter ved løft over hovedhøjde. AC-ledsskader ses efter fald på skulderen. Ved fald, nattesmerter eller manglende evne til at løfte armen bør lægen se skulderen.'
},
albue: {
  ov: 'Albueregionen binder overarm og underarm sammen. Den består af tre led i én fælles kapsel: humeroulnarleddet, humeroradialleddet og det proksimale radioulnarled. Albuen bøjer og strækker, og samtidig drejer underarmen, så håndfladen kan vende op og ned.',
  bev: [
    ['Fleksion', 'Brachialis, biceps brachii, brachioradialis', 'Koncentrisk ved løft, excentrisk ved sænkning. Sagittalplan, tværgående akse'],
    ['Ekstension', 'Triceps brachii, anconeus', 'Koncentrisk. Triceps arbejder excentrisk, når man sænker sig langsomt ned i en armbøjning'],
    ['Supination', 'Supinator, biceps brachii', 'Koncentrisk. Rotation om underarmens længdeakse, radius drejer rundt om ulna'],
    ['Pronation', 'Pronator teres, pronator quadratus', 'Koncentrisk. Samme akse']
  ],
  led: [
    { n: 'Humeroulnarleddet', type: 'Ægte led, hængselled (ginglymus)', fl: 'Trochlea humeri mod incisura trochlearis på ulna', fr: 'Én frihedsgrad: fleksion og ekstension', ka: 'Fælles kapsel med de andre albueled, slap for og bag, stram på siderne', lig: 'Lig. collaterale ulnare (mediale sideled) og lig. collaterale radiale (laterale sideled)', fi: 'Fedtpuder i fossa olecrani og coronoidea' },
    { n: 'Humeroradialleddet', type: 'Ægte led, kugleled, men fungerer som hængsel og drejeled', fl: 'Capitulum humeri mod caput radii', fr: 'Fleksion og ekstension samt rotation af radius', ka: 'Fælles kapsel', lig: 'Lig. collaterale radiale og lig. anulare radii', fi: '' },
    { n: 'Proksimale radioulnarled', type: 'Ægte led, drejeled (trochoideum)', fl: 'Caput radii mod incisura radialis ulnae', fr: 'Én frihedsgrad: rotation (pronation og supination)', ka: 'Fælles kapsel, recessus sacciformis', lig: 'Lig. anulare radii holder radiushovedet mod ulna', fi: 'Membrana interossea forbinder de to knogler i hele længden' }
  ],
  musk: [
    ['Biceps brachii', 'Tuberculum supraglenoidale og proc. coracoideus', 'Tuberositas radii (og aponeurosis bicipitalis)', 'Fleksion og supination', 'N. musculocutaneus (C5–C6)'],
    ['Brachialis', 'Humerus forside, nedre halvdel', 'Tuberositas ulnae', 'Fleksion (arbejdshesten)', 'N. musculocutaneus (og lidt n. radialis)'],
    ['Brachioradialis', 'Margo lateralis humeri (nedre)', 'Processus styloideus radii', 'Fleksion, især i halv pronation', 'N. radialis (C5–C6)'],
    ['Triceps brachii (tre hoveder)', 'Tuberculum infraglenoidale (langt), humerus bag (lateralt og medialt)', 'Olecranon', 'Ekstension. Langt hoved hjælper også skulderekstension', 'N. radialis (C6–C8)'],
    ['Anconeus', 'Epicondylus lateralis humeri', 'Olecranon', 'Hjælper ekstension og stabiliserer', 'N. radialis'],
    ['Pronator teres', 'Epicondylus medialis og proc. coronoideus', 'Midt på radius', 'Pronation, hjælper fleksion', 'N. medianus (C6–C7)'],
    ['Supinator', 'Epicondylus lateralis, lig. collaterale radiale, crista supinatoris', 'Radius (øvre tredjedel)', 'Supination', 'N. interosseus posterior (fra n. radialis)']
  ],
  bv: [
    ['Lig. collaterale ulnare og radiale', 'Sideledbånd, de to vigtigste stabilisatorer af hængselleddet.'],
    ['Lig. anulare radii', 'Ringbånd omkring caput radii, holder det mod ulna. Hos små børn kan det give "pulled elbow".'],
    ['Membrana interossea antebrachii', 'Bindevævsplade mellem radius og ulna. Overfører kraft og giver muskelursprung.'],
    ['Bursa olecrani', 'Slimsæk over olecranon.'],
    ['Epikondyler', 'Fælles sene-fæster for underarmens bøjere (medial) og strækkere (lateral).']
  ],
  ner: [
    ['N. radialis (C5–Th1)', 'Fra posterior fasciklen. Spiralvindt bag på humerus i sulcus nervi radialis, så foran epicondylus lateralis', 'Alle strækkere (triceps, extensorer) og huden på bagsiden af arm og hånd'],
    ['N. medianus (C6–Th1)', 'Fra lateral og medial fasciklen. Foran albuen sammen med a. brachialis, gennem pronator teres', 'Underarmens bøjere og pronatorer'],
    ['N. ulnaris (C8–Th1)', 'Fra medial fasciklen. Bag epicondylus medialis ("musenerven")', 'Flexor carpi ulnaris og dele af flexor digitorum profundus'],
    ['N. musculocutaneus (C5–C7)', 'Fra lateral fasciklen', 'Biceps, brachialis og huden på underarmens yderside']
  ],
  trin: [
    'Knoglerne: humerus (trochlea, capitulum, epikondyler, fossae), ulna (olecranon, incisura trochlearis) og radius (caput).',
    'De tre led deler én kapsel. Husk: hængsel (humeroulnar), kugle som hængsel og drejeled (humeroradial) og drejeled (radioulnar).',
    'Bevægelserne: bøj og stræk sker mellem overarm og underarm. Pronation og supination sker mellem radius og ulna.',
    'Nerverne: radialis strækker, medianus og ulnaris bøjer, musculocutaneus bøjer albuen.'
  ],
  klin: 'Tennisalbue er overbelastning af strækkernes fæste på laterale epikondyl, golfalbue af bøjernes fæste på mediale. Tryk på n. ulnaris ved "musenerven" giver snurren i lillefingeren. Pulled elbow ses hos små børn. Efter brud eller fald bør albuen vurderes af en læge.'
},
haandled: {
  ov: 'Håndledsregionen forbinder underarmen med hånden. Håndleddet består af to hovedled: det radiokarpale led og det mediokarpale led, og i underarmens ende det distale radioulnarled. Mange sener passerer her i seneskeder under retinakler, og kanalerne (kulisserne) beskytter kar og nerver.',
  bev: [
    ['Fleksion (håndfladesiden)', 'Flexor carpi radialis, flexor carpi ulnaris, palmaris longus, fingerbøjerne', 'Koncentrisk. Sagittalplan, tværgående akse'],
    ['Ekstension (håndryggen)', 'Extensor carpi radialis longus og brevis, extensor carpi ulnaris, fingerstrækkerne', 'Koncentrisk. Statisk ved greb'],
    ['Radialdeviation', 'Flexor carpi radialis, extensor carpi radialis longus, abductor pollicis longus', 'Koncentrisk. Frontalplan'],
    ['Ulnardeviation', 'Flexor carpi ulnaris, extensor carpi ulnaris', 'Koncentrisk. Frontalplan'],
    ['Pronation og supination', 'Pronator quadratus og teres, supinator og biceps (se albue)', 'Sker i radioulnarleddene, hånden følger med']
  ],
  led: [
    { n: 'Radiokarpale led (art. radiocarpalis)', type: 'Ægte led, ægled (ellipsoid)', fl: 'Radius og discus articularis mod scaphoideum, lunatum og triquetrum', fr: 'To frihedsgrader: fleksion/ekstension og radial-/ulnardeviation', ka: 'Fælles kapsel, forstærket af ligamenter', lig: 'Ligg. collateralia carpi radiale og ulnare, ligg. radiocarpalia dorsale og palmare', fi: 'Discus articularis (TFCC) forbinder ulna med håndroden og dæmper stød' },
    { n: 'Mediokarpale led', type: 'Ægte led, kompleks (planled/delvis ægled)', fl: 'Mellem de to rækker af håndrodsknogler', fr: 'Bidrager til fleksion og ekstension samt deviation', ka: 'Egen kapsel', lig: 'Ligg. intercarpalia', fi: '' },
    { n: 'Distale radioulnarled', type: 'Ægte led, drejeled', fl: 'Caput ulnae mod incisura ulnaris radii', fr: 'Rotation (pronation og supination)', ka: 'Slap kapsel', lig: 'Discus articularis (TFCC) og ligg. radioulnaria', fi: '' },
    { n: 'Håndens små led', type: 'Carpometacarpale (CMC) led: sadelled i tommelen (articulatio carpometacarpalis pollicis) og planled i de andre', fl: 'Trapezium mod metacarpale I (tommel)', fr: 'Tommelens bevægelser: fleksion, ekstension, abduktion, adduktion og opposition', ka: 'Stram kapsel', lig: 'Kapselbånd', fi: '' }
  ],
  musk: [
    ['Flexor carpi radialis', 'Epicondylus medialis', 'Basis af metacarpale II', 'Fleksion og radialdeviation', 'N. medianus'],
    ['Palmaris longus', 'Epicondylus medialis', 'Aponeurosis palmaris', 'Svag fleksion, spænder håndfladens fascie', 'N. medianus'],
    ['Flexor carpi ulnaris', 'Epicondylus medialis, olecranon', 'Os pisiforme, hamatum, metacarpale V', 'Fleksion og ulnardeviation', 'N. ulnaris'],
    ['Extensor carpi radialis longus og brevis', 'Epicondylus lateralis og margo lateralis humeri', 'Basis af metacarpale II og III', 'Ekstension og radialdeviation', 'N. radialis'],
    ['Extensor carpi ulnaris', 'Epicondylus lateralis og ulna', 'Basis af metacarpale V', 'Ekstension og ulnardeviation', 'N. interosseus posterior (n. radialis)'],
    ['Flexor digitorum superficialis og profundus', 'Epicondylus medialis og ulna/radius/membrana interossea', 'Midtfalanger (superficialis) og distale falanger (profundus)', 'Fingerbøjning, hjælper håndledsfleksion', 'N. medianus og n. ulnaris'],
    ['Extensor digitorum', 'Epicondylus lateralis', 'Dorsalaponeurosen på fingrene', 'Fingerstrækning', 'N. interosseus posterior']
  ],
  bv: [
    ['Retinaculum flexorum', 'Kraftigt bånd over håndroden på håndfladesiden. Danner tag over karpaltunnelen.'],
    ['Karpaltunnelen', 'Rummet mellem håndrodsknoglerne og retinaculum flexorum. Her løber n. medianus og ni sener (flexor digitorum superficialis og profundus, flexor pollicis longus) i fælles seneskede.'],
    ['Guyons kanal', 'Lille kanal ved os pisiforme og hamatum, hvor n. ulnaris og a. ulnaris passerer.'],
    ['Retinaculum extensorum', 'Bånd på håndryggen. Deler sig i seks kulisser (sene-rum) for strækkernes sener, hver med egen seneskede.'],
    ['Seneskeder', 'Væskefyldte rør omkring sener, mindsker friktion. Kan blive betændt (tenosynovitis), fx de Quervains i abductor pollicis longus og extensor pollicis brevis.'],
    ['Fascia palmaris og aponeurosis palmaris', 'Beskytter håndfladens strukturer og giver greb.']
  ],
  ner: [
    ['N. medianus (C6–Th1)', 'Gennem karpaltunnelen', 'Fleste bøjere, tommelmuskler (thenar) og huden på tommel og de første tre fingre'],
    ['N. ulnaris (C8–Th1)', 'Gennem Guyons kanal', 'Fleste små håndmuskler (hypothenar og interossei) og huden på lillefinger og halv ringfinger'],
    ['N. radialis (C5–Th1)', 'Overfladisk gren på håndryggen', 'Huden på håndryggen over tommel og de to første fingre'],
    ['N. interosseus posterior', 'Gren af n. radialis', 'Strækkerne på underarmen']
  ],
  trin: [
    'Knoglerne: radius og ulna, to rækker håndrodsknogler (scaphoideum, lunatum, triquetrum, pisiforme og trapezium, trapezoideum, capitatum, hamatum).',
    'De to hovedled og discus: radiokarpalleddet (ægled) og det mediokarpale led.',
    'Tunnelerne på håndfladesiden: karpaltunnel (medianus) og Guyons kanal (ulnaris). På håndryggen: seks kulisser.',
    'Nerverne: medianus (tommel-side), ulnaris (lillefinger-side), radialis (håndryg).'
  ],
  klin: 'Karpaltunnelsyndrom giver snurren i tommel og de første fingre. Scaphoideumbrud ses ved fald på hånden og kan være svære at opdage. De Quervains er seneskedebetændelse i tommelsiden. Vedvarende følelsesløshed eller svækket greb bør vurderes af en læge.'
},
haand: {
  ov: 'Hånden er kroppens vigtigste værktøj. Den består af fem mellemhåndsknogler (metakarpalerne) og fjorten fingerknogler (falanger). Små muskler og et fint samarbejde mellem sener giver både styrke og præcision. Tommelen kan modstille sig de andre fingre, og det er det, der gør grebet særligt.',
  bev: [
    ['Fingrenes fleksion og ekstension', 'Lange bøjere og strækkere fra underarmen samt lumbricales og interossei', 'Koncentrisk. Fingerstrækkerne arbejder i samspil med bøjerne'],
    ['Fingerspred (abduktion) og samling (adduktion)', 'Dorsale interossei (spred), palmare interossei (saml)', 'Koncentrisk. Den midterste finger er referencelinjen'],
    ['Tommelens bevægelser', 'Abduktion: abductor pollicis longus og brevis. Adduktion: adductor pollicis. Fleksion: flexor pollicis longus og brevis. Ekstension: extensor pollicis longus og brevis. Opposition: opponens pollicis', 'Koncentrisk'],
    ['Lillefingerens bevægelser', 'Abductor digiti minimi, flexor digiti minimi, opponens digiti minimi', 'Koncentrisk'],
    ['Grebstyper', 'Kraftgreb (hele hånden), præcisionsgreb (tommel mod pegefinger), nøglegreb', 'Både isometrisk og koncentrisk arbejde']
  ],
  led: [
    { n: 'Metakarpofalangealled (MCP, grundled)', type: 'Ægte led, ægled (kugle-lignende)', fl: 'Caput metacarpale mod basis af proximal falanx', fr: 'To frihedsgrader: fleksion/ekstension og abduktion/adduktion', ka: 'Slap kapsel, forstærket af sideledbånd og volar plade', lig: 'Ligg. collateralia og lig. palmare (volar plade), lig. metacarpale transversum profundum', fi: 'Volar plade (fiberbrusk) på håndfladesiden' },
    { n: 'Proksimale interfalangealled (PIP) og distale (DIP)', type: 'Ægte led, hængselled', fl: 'Mellem falangerne', fr: 'Én frihedsgrad: fleksion og ekstension', ka: 'Stram kapsel', lig: 'Sideledbånd og volar plade', fi: 'Volar plade' },
    { n: 'Carpometacarpale led (CMC)', type: 'CMC I: sadelled. CMC II–V: planled', fl: 'Trapezium mod metacarpale I. Hamatum og capitatum mod de øvrige', fr: 'CMC I: to frihedsgrader (plus opposition). Øvrige: næsten stive', ka: 'Stram kapsel', lig: 'Kapselbånd', fi: '' }
  ],
  musk: [
    ['Thenar: abductor pollicis brevis, flexor pollicis brevis, opponens pollicis', 'Retinaculum flexorum, trapezium, scaphoideum', 'Tommelens proksimale falanx og metacarpale I', 'Abduktion, fleksion og opposition af tommel', 'N. medianus (opponens og abductor), n. ulnaris (flexor pollicis brevis dybt hoved)'],
    ['Adductor pollicis', 'Metacarpale III og capitatum', 'Tommelens proksimale falanx', 'Adduktion', 'N. ulnaris'],
    ['Hypothenar: abductor, flexor og opponens digiti minimi', 'Os pisiforme og hamulus ossis hamati', 'Lillefingerens falanx og metacarpale V', 'Lillefingerens bevægelser', 'N. ulnaris'],
    ['Lumbricales (4)', 'Sener af flexor digitorum profundus', 'Dorsalaponeurosen', 'Fleksion i MCP og ekstension i IP', 'N. medianus (1–2) og n. ulnaris (3–4)'],
    ['Interossei dorsales (4) og palmares (3)', 'Metacarpalerne', 'Proksimale falanx og dorsalaponeurosen', 'Dorsale spreder, palmare samler. Hjælper MCP-fleksion', 'N. ulnaris'],
    ['Lange fingerbøjere og -strækkere', 'Fra underarmen (se håndled)', 'Falanger', 'Fingerbevægelse', 'N. medianus, n. ulnaris, n. radialis']
  ],
  bv: [
    ['Dorsalaponeurosen (strækkeaponeurosen)', 'Trekantet sene på fingerens ryg, hvor extensor digitorum, lumbricales og interossei mødes. Styrer samspillet mellem MCP og IP.'],
    ['Fingrenes seneskeder og ringbånd (A1–A5, cruciforme)', 'Holder bøjesenerne tæt ind mod fingerknoglerne, så der kan overføres kraft. Skades de, bueformer senerne.'],
    ['Volar plade', 'Fiberbrusk på håndfladesiden af MCP og IP. Hæmmer overstrækning.'],
    ['Fascia palmaris', 'Aponeurosis palmaris. Ved Dupuytrens kontraktur skrumper den, og fingre bøjes permanent.'],
    ['Retinaculum flexorum', 'Tag over karpaltunnelen. Holder sener og nerve samlet.']
  ],
  ner: [
    ['N. medianus', 'Gennem karpaltunnelen', 'Thenarmusklerne (undtagen adductor), lumbricales 1–2, hud på tommel til radial halvdel af ringfinger (volart)'],
    ['N. ulnaris', 'Gennem Guyons kanal', 'Hypothenar, interossei, adductor pollicis, lumbricales 3–4, hud på lillefinger og ulnar halvdel af ringfinger'],
    ['N. radialis (overfladisk gren)', 'På håndryggen', 'Hud på håndryggens radiale side og fingrenes ryg til midterste led'],
    ['Huskeregel', 'M-U-R som i Median, Ulnar, Radial', 'Thenar er medianus, hypothenar og interossei er ulnaris']
  ],
  trin: [
    'Knoglerne: 5 metakarpaler, 14 falanger (tommelen har to, de øvrige tre).',
    'Ledene: CMC (stort set stive undtagen tommelen), MCP (ægled), PIP og DIP (hængsel).',
    'Musklerne: thenar, hypothenar, lumbricales og interossei, plus de lange sener fra underarmen.',
    'Nerverne: medianus, ulnaris og radialis hver sit område. Prøv at tegne dem på din egen hånd.'
  ],
  klin: 'Dupuytrens kontraktur er skrumpning af håndfladens fascie. Triggerfinger er en sene, der hænger i et ringbånd. Ulnarisskade giver kloformet hånd, medianusskade giver nedsat tommelgreb. Skader på fingerbøjesenerne kræver hurtig vurdering.'
}
};
