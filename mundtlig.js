// Origo · Mundtlig anatomi: træk en region eller et generelt spørgsmål, svar højt på tid, og tjek dig selv mod stikord.
// Indholdet er skrevet af Origo fra almindelig anatomisk viden. Regioner og spørgsmål følger en almindelig anatomi-eksamens opbygning, men stikord og formuleringer er Origos egne og er ikke pensum.
// Tjek altid mod jeres undervisning og de krav, jeres eksamen stiller.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ownPl = id => { const p = OB.PLANCHER?.[id]; return p && p.src && !(p.sp || p.cu || p.sb || p.sv || p.os || p.py || p.wo || p.cb || p.nci) ? 1 : 0; };
const VINKLER = ['1. Funktionel anatomi', '2. Led', '3. Muskler', '4. Bindevæv', '5. Nerver'];
const VOPG = [
  'Beskriv bevægelserne over regionens led: frihedsgrader, akser, hvilke muskler der arbejder, og hvilken type muskelarbejde det er.',
  'Beskriv og vis regionens led: ledtype, ledflader, frihedsgrader, kapsel, ledbånd og brusk- eller diskusdannelser.',
  'Nævn og vis regionens muskler: udspring, hæfte, funktion, nerve, form og beliggenhed.',
  'Beskriv og vis regionens bindevæv: ledbånd, fascier, senehinder, slimsække og lignende.',
  'Beskriv og vis regionens nerver: dannelse, forløb og hvad de forsyner.'
];
// r(id, titel, tegninger, kapitler, [5 lister med stikord])
const r = (id, t, plan, kap, L) => ({ id, t, type: 'region', plan, kap, g: L.map((p, i) => [VINKLER[i], p]), opg: 'Du har trukket regionen ' + t.toLowerCase() + '. Svar på alle fem spørgsmål, som du ville gøre til en eksamen.', spm: [] });
const REGIONER = [
  r('columna-thorax', 'Columna og thorax', ['d-rygsoejle2', 'd-thorax', 'sp-thorax-indefra', 'sp-brystmuskler', 'd-skelet', 'cu-brystvaeg', 'cu-diafragma', 'sb-148', 'sb-156', 'sb-158'], ['stamme', 'skelet', 'led', 'muskler'], [
    ['Fleksion og ekstension i sagittalplanet om en tværgående akse', 'Lateralfleksion i frontalplanet og rotation om længdeaksen. Rotationen er størst i hals og thorax', 'Ribbenenes bevægelse ved vejrtrækning: "pumpehåndtag" foroven og "spandehank" forneden', 'Fleksion: mavemusklerne arbejder koncentrisk. Erector spinae arbejder excentrisk, når man bøjer forover, og koncentrisk ved oprejsning', 'Respiration: diaphragma og intercostalmuskler'],
    ['Intervertebrale led med discus: fibrocartilaginøs symfyse', 'Facetled (zygapofysealled): planled, retning afgør bevægelsen', 'Costovertebrale og costotransversale led', 'Sternocostale led, 1. ribben er en synkondrose', 'Kapsel og ligamenter, jf. bindevæv'],
    ['M. erector spinae: iliocostalis, longissimus og spinalis. Udspring sacrum, crista iliaca og processus spinosi, hæfte ribben, processus transversi og kranium', 'Transversospinale: multifidus, semispinalis og rotatores', 'Mm. intercostales externi og interni, diaphragma, serratus posterior', 'Alle rygmuskler innerveres af rami posteriores, intercostalmusklerne af nn. intercostales, diaphragma af n. phrenicus'],
    ['Lig. longitudinale anterius og posterius, lig. flavum, lig. interspinale og supraspinale', 'Discus: anulus fibrosus og nucleus pulposus', 'Fascia thoracolumbalis', 'Membrana intercostalis og costale brusk (hyalin)'],
    ['31 par spinalnerver, ramus anterior og posterior', 'Rami posteriores til de dybe rygmuskler og huden på ryggen', 'Nn. intercostales (Th1–Th11) og n. subcostalis (Th12)', 'N. phrenicus (C3–C5) til diaphragma', 'Truncus sympathicus langs columna']]),
  r('columna-bugvaeg', 'Columna og bugvæg', ['d-rygsoejle2', 'sp-lumbal-snit', 'sp-lumbal-ledbaand', 'd-bugvaeg', 'sp-bugmuskler', 'sp-lyskekanal', 'cu-ryg-dyb', 'cu-bugvaeg-dyb', 'cu-skraa-ext', 'cu-skraa-int', 'cu-bagvaeg2', 'cu-lyske-overfl', 'cu-lyskekanal2', 'sb-152', 'sb-155', 'sb-159'], ['stamme', 'skelet', 'muskler'], [
    ['Truncusfleksion: rectus abdominis arbejder koncentrisk. Rotation: obliquus externus på den ene side sammen med obliquus internus på den anden', 'Lateralfleksion og stabilisering af lænd og bækken', 'Transversus abdominis øger det intraabdominale tryk og stabiliserer', 'Isometrisk arbejde i mavemusklerne ved løft og stabilitet'],
    ['Lumbale facetled: stillet så fleksion og ekstension er frie, rotation er begrænset', 'Lumbosakralleddet (L5–S1)', 'Sacroiliacaleddet: lille bevægelse, stærke ledbånd', 'Discus mellem lændehvirvlerne'],
    ['M. rectus abdominis: crista pubica og symfysen op til costalbrusk og proc. xiphoideus, nn. intercostales (Th5–Th12)', 'M. obliquus externus og internus: ribben, crista iliaca, linea alba', 'M. transversus abdominis: dybeste lag, horisontale fibre', 'M. quadratus lumborum (n. subcostalis og L1–L3) og m. psoas major (plexus lumbalis)'],
    ['Linea alba og rectusskeden', 'Lig. inguinale og canalis inguinalis (svagt punkt for lyskebrok)', 'Aponeuroser fra de brede mavemuskler', 'Fascia thoracolumbalis'],
    ['Nn. intercostales (Th7–Th12) til bugvæggen', 'N. iliohypogastricus og n. ilioinguinalis (L1)', 'N. genitofemoralis (L1–L2)', 'Plexus lumbalis (L1–L4): n. femoralis og n. obturatorius']]),
  r('nakke-hals', 'Nakke og hals', ['d-hovedhals', 'sp-halsmuskler', 'sp-atlas-ledbaand', 'd-rygsoejle2', 'cu-hals-side', 'cu-hals-dyb', 'cu-suboccipital', 'sb-147'], ['stamme', 'skelet', 'led', 'muskler'], [
    ['C0–C1: nik (fleksion og ekstension). C1–C2: omkring halvdelen af halsens rotation', 'C2–C7: fleksion, ekstension, lateralfleksion og rotation', 'Muskler: SCM og scaleni bøjer og drejer, nakkemusklerne strækker. Koncentrisk og excentrisk arbejde, når hovedet holdes og bevæges', 'Isometrisk arbejde, når hovedet holdes oprejst'],
    ['Atlantooccipitalleddet (ellipsoid) mellem condyli occipitales og atlas', 'Atlantoaksialleddet: median led (dens) som drejeled og laterale planled', 'Uncovertebrale led (Luschka) og facetled C3–C7', 'Discus og kapsler'],
    ['M. sternocleidomastoideus: manubrium og clavicula til proc. mastoideus, n. accessorius (XI) og C2–C3', 'Mm. scaleni: halshvirvler til 1. og 2. ribben', 'Dybe nakkefleksorer: m. longus colli og capitis', 'Nakkeekstensorer: splenius, semispinalis capitis og de suboccipitale muskler (n. suboccipitalis, C1)', 'Øvre trapezius'],
    ['Lig. nuchae', 'Membrana tectoria, lig. cruciforme og lig. alare omkring dens', 'Fascia colli (lag omkring muskler, organer og kar)', 'Platysma'],
    ['Plexus cervicalis (C1–C4): n. occipitalis minor, n. auricularis magnus, nn. supraclaviculares, ansa cervicalis, n. phrenicus', 'N. occipitalis major (C2)', 'Rødderne til plexus brachialis (C5–Th1) mellem scalenus anterior og medius', 'N. accessorius, n. vagus og truncus sympathicus']]),
  r('ansigt-kaebe', 'Ansigt, kæbe og nakke', ['d-hovedhals', 'sp-kaebeled', 'd-skelet', 'cu-ansigt', 'cu-tyggemuskler1', 'cu-tyggemuskler2', 'cu-pterygoid', 'sb-71', 'sb-72', 'sb-73'], ['stamme', 'skelet', 'led', 'muskler'], [
    ['Kæben: åbning (depression), lukning (elevation), protrusion, retrusion og sidebevægelse', 'Åbning er rotation og glidning i kæbeleddet. Frihedsgrader: rotation og translation', 'Tyggemusklerne lukker kæben (koncentrisk). Excentrisk arbejde bremser åbningen. Lateral pterygoid og suprahyoide muskler åbner', 'Mimik, synkning og tale'],
    ['Kæbeleddet (TMJ): caput mandibulae og fossa mandibularis med tuberculum articulare', 'Discus articularis (fibrocartilago) deler leddet i to rum', 'Kapsel og laterale ligament', 'Synoviale led. Dobbeltled: rotation underst, translation øverst'],
    ['M. masseter: arcus zygomaticus til angulus mandibulae, n. massetericus (V3)', 'M. temporalis: fossa temporalis til proc. coronoideus', 'M. pterygoideus medialis og lateralis (åbning, protrusion)', 'Mimiske muskler (fx orbicularis oculi og oris, zygomaticus), n. facialis (VII)', 'M. digastricus (to bug: V3 og VII), suprahyoide og infrahyoide muskler'],
    ['Discus articularis og kapsel', 'Lig. laterale og lig. stylomandibulare', 'Galea aponeurotica, fascia temporalis og parotisfascien', 'Suturer i kraniet (fibrøse led)'],
    ['N. trigeminus (V): V1 øjet, V2 overkæben, V3 underkæben (motorisk til tyggemusklerne og sensorisk)', 'N. facialis (VII): mimiske muskler, forløber gennem parotis og deler sig i grene (temporal, zygomatisk, buccal, mandibulær og cervikal)', 'N. hypoglossus (XII) til tungen og n. glossopharyngeus (IX)', 'N. alveolaris inferior (gren af V3) til underkæbens tænder']]),
  r('baekken', 'Bækken og bækkenbund', ['d-bugvaeg', 'sp-baekkenbund', 'sp-baekkenmuskler', 'sp-baekkenorganer', 'd-skelet', 'cu-perineum-m', 'cu-perineum-k', 'cu-baekken-k', 'sb-111', 'sb-119'], ['stamme', 'skelet', 'led', 'muskler', 'tunge'], [
    ['Bækkenets bevægelser: foroverbøjning og bagudbøjning (tilt), lille bevægelse i SI-leddene', 'Bækkenbunden: støtter organerne, lukker for urin og afføring og samarbejder med diaphragma og transversus abdominis', 'Bækkenbunden arbejder isometrisk (støtte) og koncentrisk (lukning), og slappes af ved afføring og vandladning'],
    ['Sacroiliacaleddet: synovialt planled foran og syndesmose bagtil. Næsten uden bevægelse', 'Symfysen: fibrocartilaginøs forbindelse mellem skambenene', 'Lumbosakralleddet og sacrococcygealleddet'],
    ['M. levator ani: puborectalis, pubococcygeus og iliococcygeus', 'M. coccygeus', 'M. piriformis og m. obturator internus (hofterotatorer i bækkenet)', 'Ydre analsphincter og perineale muskler', 'Innervation: n. levator ani (S3–S4) og n. pudendus'],
    ['Lig. sacroiliaca, lig. sacrotuberale og lig. sacrospinale (danner foramen ischiadicum majus og minus)', 'Lig. iliolumbale', 'Fascia pelvis og diaphragma pelvis', 'Membrana obturatoria'],
    ['Plexus sacralis (L4–S4)', 'N. pudendus (S2–S4), passerer ud og ind igen via foramen ischiadicum minus', 'N. ischiadicus gennem foramen infrapiriforme', 'N. obturatorius', 'Autonome plexus til bækkenorganerne']]),
  r('hofte', 'Hofte', ['d-hofte', 'sp-hofteled', 'sp-hoftemuskler', 'd-muskler-for', 'd-muskler-bag', 'cu-hofteben-muskler', 'cu-balde', 'cu-laar-for', 'sb-127', 'sb-128', 'sb-131'], ['skelet', 'led', 'muskler', 'regioner', 'tunge'], [
    ['Kugleled: tre frihedsgrader', 'Fleksion og ekstension om en tværgående akse, abduktion og adduktion om en sagittal akse, rotation om længdeaksen', 'Hoftebøjerne (iliopsoas, rectus femoris) arbejder koncentrisk i svingfasen. Glutealmusklerne arbejder isometrisk i standfasen og excentrisk ved nedgang'],
    ['Caput femoris og acetabulum med labrum', 'Kapsel, zona orbicularis', 'Lig. iliofemorale, pubofemorale og ischiofemorale', 'Lig. capitis femoris', 'Collum og blodforsyning (a. circumflexa femoris medialis)'],
    ['Iliopsoas (n. femoralis og lumbale grene): fleksion', 'Gluteus maximus (n. gluteus inferior): ekstension', 'Gluteus medius og minimus (n. gluteus superior): abduktion og bækkenstabilitet', 'Adduktorerne (n. obturatorius), pectineus, gracilis', 'Hamstrings og piriformis/dybe udadrotatorer'],
    ['Tractus iliotibialis (fascia lata)', 'Labrum acetabuli', 'Bursa trochanterica og bursa iliopectinea', 'Lig. inguinale'],
    ['N. femoralis (L2–L4)', 'N. obturatorius (L2–L4)', 'N. gluteus superior og inferior', 'N. ischiadicus (L4–S3)', 'N. cutaneus femoris lateralis']]),
  r('knae', 'Knæ', ['d-knae-ledbaand', 'sp-knae-for', 'sp-knae-bag', 'sp-knae-snit', 'd-knae', 'd-led', 'd-muskler-for', 'cu-laar-bag2', 'cu-laar-snit', 'cu-underben-bag', 'sb-135', 'sb-136'], ['skelet', 'led', 'muskler', 'regioner', 'tunge'], [
    ['Fleksion og ekstension om en tværgående akse (hængsel med rullen og glidning)', 'Rotation i flekteret knæ om længdeaksen', 'Sidste del af ekstensionen: tibia roterer lidt udad og låser knæet', 'Quadriceps arbejder koncentrisk ved at rejse sig og excentrisk ved at sætte sig. Hamstrings bøjer og bremser ekstensionen'],
    ['Tibiofemoralleddet (kondylært, modificeret hængsel) og patellofemoralleddet', 'Kapsel og ledhule med bursae', 'Forreste og bageste korsbånd (ACL og PCL)', 'Mediale og laterale sideledbånd (MCL og LCL)', 'Mediale og laterale menisk (fibrocartilago)'],
    ['Quadriceps (rectus femoris og tre vasti), n. femoralis', 'Hamstrings: semitendinosus, semimembranosus og biceps femoris, n. ischiadicus', 'Pes anserinus: sartorius, gracilis og semitendinosus', 'Popliteus låser knæet op', 'Gastrocnemius krydser også knæet'],
    ['Menisker og kapsel', 'Lig. patellae (quadricepssenen) og retinakler', 'Tractus iliotibialis', 'Bursa prepatellaris og infrapatellaris, Hoffas fedtlegeme'],
    ['N. femoralis (quadriceps) og dens gren n. saphenus', 'N. ischiadicus deler sig i n. tibialis og n. peroneus communis', 'N. peroneus communis ligger udsat ved fibulahovedet', 'N. obturatorius (inderside af knæet, sensorisk)']]),
  r('ankel', 'Ankel', ['sp-fodled', 'd-led', 'd-muskler-bag', 'cu-underben-bag', 'cu-fod-ben', 'sb-139'], ['skelet', 'led', 'muskler', 'regioner', 'tunge'], [
    ['Talocruralleddet: dorsalfleksion og plantarfleksion om en tværgående akse', 'Subtalarleddet: inversion og eversion om en skrå akse', 'Plantarfleksorer: gastrocnemius og soleus arbejder koncentrisk ved afsæt og excentrisk ved landing', 'Dorsalfleksorer løfter foden og bremser sænkningen af forfoden i gang'],
    ['Talocruralleddet (hængsel i en "gaffel" af tibia og fibula omkring talus)', 'Syndesmosen mellem tibia og fibula', 'Subtalarleddet og talocalcaneonavicularleddet', 'Stabilitet: mest stabilt i dorsalfleksion'],
    ['M. tibialis anterior (n. peroneus profundus)', 'M. gastrocnemius og soleus (n. tibialis) via akillessenen', 'M. tibialis posterior (n. tibialis)', 'Mm. peronei (n. peroneus superficialis)', 'Lange tåstrækkere og tåbøjere'],
    ['Laterale ligamenter: lig. talofibulare anterius, calcaneofibulare og talofibulare posterius', 'Deltoidligamentet medialt', 'Retinacula extensorum og flexorum', 'Akillessenen og bursa retrocalcanea', 'Membrana interossea cruris'],
    ['N. tibialis (tarsaltunnel bag mediale malleol)', 'N. peroneus profundus og superficialis', 'N. suralis og n. saphenus (hud)']]),
  r('fod', 'Fod', ['sp-fodled', 'sp-fodnerver', 'd-led', 'd-muskler-bag', 'cu-fod-ben', 'cu-fodsaal-fascie', 'sb-140', 'sb-143'], ['skelet', 'led', 'muskler', 'regioner'], [
    ['Gang: hælisætning, fodflad, midtstand, afsæt', 'Pronation og supination, fodens buer som støddæmper og stiv løftestang', 'Tåafsæt: spændt plantar aponeurose hæver buen ("vindespilmekanisme")', 'Tibialis posterior og peronei styrer fodens stilling'],
    ['Transverse tarsalled (Chopart): talonaviculare og calcaneocuboidale', 'Tarsometatarsalled (Lisfranc)', 'Metatarsophalangeal- og interfalangealled', 'Subtalarleddet'],
    ['Indre fodmuskler: abductor hallucis, flexor digitorum brevis, interossei, lumbricaler, quadratus plantae', 'Ydre muskler: tibialis posterior, flexor hallucis longus og digitorum longus, peronei', 'Extensor digitorum brevis (n. peroneus profundus)', 'Plantarmusklerne innerveres af n. plantaris medialis og lateralis'],
    ['Plantar aponeurose', 'Lig. plantare longum og calcaneonaviculare (spring ligament)', 'Fodens buer: mediale og laterale længdebue og tværbuen', 'Fedtpude under hælen og seneskeder'],
    ['N. plantaris medialis og lateralis (fra n. tibialis)', 'N. peroneus profundus og superficialis (fodryg)', 'N. suralis og n. saphenus']]),
  r('skulder', 'Skulder og skulderbælte', ['d-skulder', 'sp-skulderled', 'sp-rotatorcuff-bag', 'sp-plexus-brachialis', 'd-skelet', 'd-led', 'sb-55', 'sb-56'], ['skelet', 'led', 'muskler', 'regioner'], [
    ['Glenohumeralleddet: tre frihedsgrader, fleksion, ekstension, abduktion, adduktion og rotation', 'Skulderbladets bevægelser: elevation, depression, protraktion, retraktion og opadrotation', 'Skulderrytmen ved abduktion: omkring 2:1 mellem glenohumeral og scapulothorakal bevægelse', 'Abduktion: supraspinatus og deltoideus arbejder koncentrisk, excentrisk ved sænkning'],
    ['Glenohumeralleddet (kugleled), AC-led, SC-led (med discus) og den scapulothorakale glidning', 'Labrum glenoidale og slap kapsel', 'Lig. glenohumeralia, coracohumerale, coracoacromiale og coracoclaviculare (conoid og trapezoid)', 'Subacromialrummet er ikke et led'],
    ['Rotatorcuff (SITS): supraspinatus, infraspinatus, teres minor, subscapularis', 'Deltoideus (n. axillaris), pectoralis major, latissimus dorsi, teres major', 'Skulderbladets muskler: trapezius, rhomboideus, levator scapulae, serratus anterior, pectoralis minor', 'Biceps og triceps på overarmen'],
    ['Kapsel og labrum', 'Bursa subacromialis', 'Bicepssenens lange hoved i sulcus intertubercularis med seneskede', 'Lig. transversum humeri og fascier'],
    ['Plexus brachialis (C5–Th1): rødder, trunci, divisioner, fasciklerne og terminale grene', 'N. axillaris, n. suprascapularis, n. thoracicus longus, n. dorsalis scapulae, n. accessorius', 'N. musculocutaneus, n. radialis, n. medianus og n. ulnaris']]),
  r('albue', 'Albue', ['d-albue', 'sp-albueled', 'd-led', 'cu-underarm-for', 'cu-underarm-bag', 'sb-59', 'sb-60', 'sb-63'], ['skelet', 'led', 'muskler', 'regioner'], [
    ['Fleksion og ekstension i humeroulnarleddet (tværgående akse)', 'Pronation og supination i de radioulnare led (længdeakse)', 'To frihedsgrader', 'Biceps og brachialis bøjer koncentrisk. Triceps strækker. Pronator og supinator drejer underarmen'],
    ['Humeroulnarleddet (hængsel, trochlea og incisura trochlearis)', 'Humeroradialleddet (capitulum og caput radii)', 'Proximale radioulnare led (drejeled) med lig. anulare', 'Kapsel, mediale og laterale kollateralligament'],
    ['Biceps brachii, brachialis og coracobrachialis (n. musculocutaneus)', 'Triceps og anconeus (n. radialis)', 'Brachioradialis (n. radialis)', 'Pronator teres og quadratus (n. medianus)', 'Supinator (n. radialis profundus)'],
    ['Lig. anulare radii', 'Collateralligamenterne', 'Lacertus fibrosus (bicepsaponeurosen)', 'Membrana interossea antebrachii', 'Bursa olecrani, fælles senerprung på epikondylerne'],
    ['N. radialis i spiralrillen, deler sig i superficial og profund gren', 'N. medianus i fossa cubiti og under pronator teres', 'N. ulnaris bag mediale epikondyl', 'N. musculocutaneus og n. cutaneus antebrachii lateralis']]),
  r('haandled', 'Håndledsregion', ['d-albue', 'sp-haandled', 'cu-haandflade', 'cu-haand-ben-for'], ['skelet', 'led', 'muskler', 'regioner'], [
    ['Fleksion og ekstension om en tværgående akse, radial- og ulnarabduktion om en sagittal akse', 'To frihedsgrader', 'Fleksorerne og ekstensorerne arbejder isometrisk og stabiliserer håndleddet ved greb', 'Håndled i let ekstension giver stærkest greb'],
    ['Radiocarpalleddet (ellipsoid): radius og discus mod scaphoid, lunatum og triquetrum', 'Midcarpalleddet', 'Distale radioulnare led', 'TFCC (triangulær fibrocartilaginøs kompleks)'],
    ['M. flexor carpi radialis (n. medianus), flexor carpi ulnaris (n. ulnaris), palmaris longus (n. medianus)', 'M. extensor carpi radialis longus og brevis, extensor carpi ulnaris (n. radialis)', 'Udspring på medial og lateral epikondyl, hæfte på mellemhåndsknoglerne'],
    ['Retinaculum flexorum og carpaltunnelen', 'Retinaculum extensorum: seks senerum på bagsiden', 'Seneskeder', 'Ligamenter mellem carpalia og volar plade'],
    ['N. medianus gennem carpaltunnelen', 'N. ulnaris gennem Guyons kanal', 'N. radialis (superficial gren på håndryggen) og n. interosseus posterior', 'Dermatomer C6–C8']]),
  r('haand', 'Mellemhånd og fingre', ['d-albue', 'sp-haandled', 'sp-haand-arterier', 'cu-haandflade', 'cu-haand-ben-for', 'cu-interossei-for'], ['skelet', 'led', 'muskler', 'regioner'], [
    ['Kraftgreb, præcisionsgreb og krogtag', 'MCP-led: fleksion, ekstension, abduktion og adduktion. IP-led: fleksion og ekstension', 'Tommelens rodled: sadelled med opposition', 'Lumbricaler og interossei bøjer i MCP og strækker i IP-leddene'],
    ['CMC-led (sadelled for tommelen)', 'MCP-led (ellipsoid/kondylært)', 'PIP- og DIP-led (hængsel)', 'Volar plade og kollateralligamenter'],
    ['Lange fleksorer: FDS og FDP (n. medianus og ulnaris), FPL', 'Ekstensorer: extensor digitorum, indicis, digiti minimi, pollicis longus og brevis, abductor pollicis longus (n. radialis)', 'Thenar: abductor pollicis brevis, flexor pollicis brevis og opponens (n. medianus)', 'Hypothenar og adductor pollicis og interossei (n. ulnaris)', 'Lumbricaler (n. medianus og n. ulnaris)'],
    ['Palmar aponeurose', 'Ringbånd (pulleys) over fleksorsenerne', 'Seneskeder', 'Ekstensorapparatet (dorsal aponeurose) på fingrene', 'Retinakler'],
    ['N. medianus til thenar og de tre første fingre (palmar side)', 'N. ulnaris til hypothenar, interossei og lillefinger og halvdelen af ringfingeren', 'N. radialis (superficial gren) til håndryggen']])
];
const g = (id, t, plan, kap, opg, G, spm) => ({ id, t, type: 'generel', plan, kap, opg, g: G, spm });
const GENERELLE = [
  g('organer', 'Bug- og bækkenorganer', ['d-organer', 'd-bugvaeg'], ['organer', 'muskler'], 'Beskriv form, funktion og beliggenhed for bug- og bækkenorganerne.', [
    ['Bughulen og peritoneum', ['Peritoneum parietale og viscerale', 'Intraperitoneale og retroperitoneale organer', 'Fire kvadranter og ni regioner']],
    ['Organer i bughulen', ['Mave, tyndtarm (duodenum, jejunum, ileum) og tyktarm', 'Lever (højre øvre del) og galdeblære', 'Pancreas (retroperitonealt) og milt', 'Nyrer (retroperitoneale, omkring Th12–L3) og urinledere']],
    ['Bækkenorganer', ['Urinblære og urinrør', 'Rektum og analkanal', 'Kvinder: uterus, tuber, ovarier og vagina. Mænd: prostata og sædblærer', 'Bækkenbunden som støtte']]],
    ['Hvilke organer ligger retroperitonealt?', 'Hvad ligger i højre øvre kvadrant?']),
  g('lunger', 'Lunger, luftveje og respiration', ['d-lunger', 'd-thorax'], ['hjertelunge', 'stamme'], 'Beskriv lungerne, luftvejene og vejrtrækningen.', [
    ['Luftvejene', ['Næse, svælg og strubehoved', 'Trachea med C-formede bruskringe', 'Hovedbronkier (højre er kortere, bredere og mere lodret), bronkier og bronkioler', 'Alveoler: type I-celler (gasudveksling) og type II (surfaktant)']],
    ['Lungerne', ['Højre lunge tre lapper, venstre to', 'Hilum og pleura (parietalt og viscerale blad)', 'Pleurahulen med lidt væske']],
    ['Respiration', ['Indånding: diaphragma og intercostales externi udvider brystkassen, trykket falder', 'Udånding i hvile er passiv', 'Gasudveksling ved diffusion over alveolevæggen', 'Regulering fra medulla efter CO2 og pH']]],
    ['Hvorfor ender fremmedlegemer oftere i højre lunge?', 'Hvad gør surfaktant?']),
  g('hjerte', 'Hjerte og blodkar', ['d-hjerte', 'd-blodets-vej', 'd-kar-lemmer'], ['tunge', 'hjertelunge', 'nerverkar'], 'Beskriv hjertets og blodkarrenes opbygning og funktion.', [
    ['Hjertet', ['Fire kamre: to atrier og to ventrikler', 'AV-klapper (tricuspidalis og mitralis) og semilunarklapper (pulmonal og aorta)', 'Kranspulsårer: LAD, Cx og RCA', 'Ledningssystemet: sinusknude, AV-knude, His-bundt og Purkinje-fibre', 'Pericardium']],
    ['Kredsløbene', ['Lungekredsløb: højre side, lavt tryk', 'Systemkredsløb: venstre side, højt tryk', 'Hjertecyklus: systole og diastole']],
    ['Karrene', ['Arterier (elastiske og muskulære), arterioler, kapillærer, venoler og vener', 'Karvæggen: intima, media og adventitia', 'Veneklapper og musklernes pumpe', 'Blodtryk og perifer modstand']]],
    ['Hvorfor er venstre ventrikels væg tykkere end højre?', 'Hvad styrer hjertets rytme?']),
  g('lymfe', 'Lymfesystemet', ['d-kar-lemmer'], ['hjertelunge', 'nerverkar'], 'Beskriv lymfesystemets opbygning og funktion. Hvor er der mange lymfeknuder, som modtager lymfe fra arm og ben?', [
    ['Opbygning', ['Lymfekapillærer, lymfekar og lymfeknuder', 'Lymfoide organer: thymus, milt, mandler og lymfeknuder', 'Ductus thoracicus (venstre side og underkroppen) og ductus lymphaticus dexter (højre øvre del)', 'Munder i venevinklen mellem v. jugularis interna og v. subclavia']],
    ['Funktion', ['Tager overskydende vævsvæske med tilbage til blodet', 'Immunforsvar: lymfocytter og filtrering i knuderne', 'Optager fedt fra tarmen']],
    ['Knudegrupper', ['Arm: aksillære, cubitale og supraclaviculære knuder', 'Ben: inguinale (overfladiske og dybe) og popliteale knuder', 'Bækken og bug: iliacale og paraaortale knuder', 'Hoved og hals: cervikale knuder']]],
    ['Hvad sker der med lymfen fra venstre arm?', 'Hvorfor kan lymfeknuder hæve ved infektion?']),
  g('spinalnerve', 'Spinalnerven fra medulla til forgrening', ['d-spinalnerve', 'd-rygsoejle'], ['spinalnerver', 'nervesystem'], 'Beskriv, hvordan en spinalnerve dannes fra medulla spinalis og forgrener sig uden for rygsøjlen.', [
    ['Dannelsen', ['Dorsal rod: sensorisk med spinalganglion', 'Ventral rod: motorisk fra forhornet', 'Rødderne forenes og danner spinalnerven i foramen intervertebrale', '31 par spinalnerver. Cauda equina under conus medullaris']],
    ['Forgreningen', ['Ramus anterior til lemmer og bugvæg, ofte via plexus', 'Ramus posterior til de dybe rygmuskler og huden på ryggen', 'Ramus meningeus og rami communicantes (sympatisk)']]],
    ['Hvorfor er der flere spinalnerver end hvirvler i halsen?', 'Hvad ligger i dorsalroden?']),
  g('plexus', 'Nerveplexus', ['d-plexus-brachialis', 'd-nerver-arm', 'd-nerver-ben'], ['tunge', 'spinalnerver', 'nerverkar'], 'Hvad er en nerveplexus?', [
    ['Definition', ['Netværk af ventrale rami fra flere spinalnerver', 'Fibre blandes og fordeles, så en perifer nerve får fibre fra flere segmenter']],
    ['De fire plexus', ['Plexus cervicalis (C1–C4)', 'Plexus brachialis (C5–Th1): rødder, trunci, divisioner, fasciklerne, terminale grene', 'Plexus lumbalis (L1–L4)', 'Plexus sacralis (L4–S4)']],
    ['Betydning', ['Skade på en rod giver delvise udfald i flere nerver', 'Skade på en perifer nerve giver et mere afgrænset udfald']]],
    ['Hvilke nerver udgår fra plexus brachialis?', 'Hvad adskiller et dermatom fra en nerves sensoriske område?']),
  g('ledtyper', 'Ledtyper', ['d-led'], ['baevsener', 'led'], 'Gør rede for de forskellige ledtyper.', [
    ['Fibrøse led', ['Suturer i kraniet', 'Syndesmoser (fx mellem tibia og fibula)', 'Gomphosis (tænder)']],
    ['Brusklevende led', ['Synkondroser (fx epifysefuger)', 'Symfyser (fx symfysen og discus)']],
    ['Synoviale led', ['Kugleled, hængselled, drejeled, sadelled, ellipsoidled og planled', 'Opbygning: kapsel, synovialmembran, synovialvæske, ledbrusk', 'Frihedsgrader og forholdet mellem bevægelighed og stabilitet']]],
    ['Giv et eksempel på hver synovial ledtype.', 'Hvad betyder frihedsgrader?']),
  g('brusk', 'Bruskvæv', ['d-knogle'], ['baevsener', 'skelet', 'led'], 'Hvad kendetegner de forskellige brusktyper? Giv et eksempel på, hvor hver type findes.', [
    ['Hyalin brusk', ['Findes i ledflader, costalbrusk, trachea, næse og epifysefuger', 'Glat og stødabsorberende, kollagen type II']],
    ['Fibrøs brusk', ['Findes i discus, menisker, labrum og symfyser', 'Tæt kollagen type I, tåler træk og tryk']],
    ['Elastisk brusk', ['Findes i øremuslingen og epiglottis', 'Elastiske fibre gør den bøjelig']],
    ['Fælles', ['Få celler (kondrocytter) og ingen blodkar. Næring ved diffusion', 'Perichondrium omgiver de fleste typer, men ikke ledbrusken']]],
    ['Hvorfor heler brusk dårligt?', 'Hvad adskiller en menisk fra ledbrusk?']),
  g('bursae', 'Bursae og seneskeder', ['d-led'], ['baevsener', 'led'], 'Beskriv opbygning og funktion af bursae og seneskeder, og nævn eksempler.', [
    ['Bursa (slimsæk)', ['Lukket sæk med synovialmembran og lidt væske', 'Mindsker friktion mellem sene, muskel, hud og knogle', 'Eksempler: bursa subacromialis, olecrani, prepatellaris, trochanterica, retrocalcanea']],
    ['Seneskede', ['Dobbeltvægget synovialt rør omkring en sene', 'Beskytter og lader senen glide, især hvor den løber under retinakler og ringbånd', 'Eksempler: bicepssenens lange hoved, fleksor- og ekstensorsener i hånd og fod']],
    ['Klinik', ['Bursitis og seneskedebetændelse giver smerte, hævelse og varme']]],
    ['Hvad adskiller en bursa fra en seneskede?', 'Hvor finder du en bursa ved knæet?']),
  g('roerknogle', 'Rørknogler', ['d-knogle'], ['baevsener', 'skelet'], 'Beskriv opbygningen af en rørknogle.', [
    ['Dele', ['Diafyse (skaft) med kompakt knogle og marvhule', 'Metafyse og epifyse med spongiøs knogle', 'Epifysefuge hos børn (længdevækst)', 'Ledbrusk på ledenderne']],
    ['Hinder og marv', ['Periost udvendigt og endost indvendigt', 'Rød marv (blodcelledannelse) og gul marv (fedt)', 'Foramen nutricium for blodkar']],
    ['Mikrostruktur', ['Osteoner (Haversiske systemer) i kompakt knogle', 'Trabekler i spongiøs knogle følger belastningslinjerne']]],
    ['Hvorfor er epifysefugen et svagt sted hos børn?', 'Hvor ligger den røde marv hos voksne?']),
  g('retinakler', 'Retinakler og kulisser', ['d-albue'], ['baevsener', 'led', 'regioner'], 'Beskriv funktionen af retinakler og kulisser.', [
    ['Retinakler', ['Fortykkelser af fascien, som holder senerne tæt på leddet', 'Forhindrer "bueskydning" af senerne', 'Eksempler: retinaculum flexorum og extensorum ved håndled og ankel']],
    ['Kulisser', ['Knogle- eller bindevævsrender og ringe, som guider senen og ændrer dens træklinje', 'Eksempler: ringbånd (pulleys) over fingrenes fleksorsener, rille bag mediale og laterale malleol']],
    ['Betydning', ['Forbedrer momentarmen og effektiviteten', 'Kan give klem og irritation, fx carpaltunnelsyndrom']]],
    ['Hvad sker der med en fingers bøjning, hvis et ringbånd brister?', 'Hvad er forskellen på retinakel og kulisse?']),
  g('skeletmuskel', 'Skeletmuskel: makroskopisk opbygning', ['d-sarkomer'], ['baevsener', 'led', 'muskler'], 'Beskriv den generelle opbygning af en skeletmuskel.', [
    ['Lagene', ['Muskelfiber, fascikel og hel muskel', 'Endomysium omkring fibre, perimysium omkring fascikler, epimysium omkring musklen', 'Fascie udenom']],
    ['Fæste og form', ['Muskelbug og sene eller aponeurose', 'Origo (udspring) og insertion (hæfte)', 'Former: fusiform, fjerformet, bred og flad']],
    ['Forsyning', ['Motorisk nerve med endeplader', 'Blodforsyning gennem kar i bindevævet', 'Motorisk enhed: én nervecelle og dens fibre']]],
    ['Hvorfor giver fjerform mere kraft?', 'Hvad er en motorisk enhed?'])
];

const ALLE = [...REGIONER, ...GENERELLE];
// Inddeling: overekstremitet (OE), underekstremitet (UE), hoved, hals og stamme
const GRP = [
  ['oe', 'Overekstremitet (OE)', ['skulder', 'albue', 'haandled', 'haand']],
  ['ue', 'Underekstremitet (UE)', ['hofte', 'knae', 'ankel', 'fod']],
  ['st', 'Hoved, hals og stamme', ['ansigt-kaebe', 'nakke-hals', 'columna-thorax', 'columna-bugvaeg', 'baekken']]
];
const grpAf = id => (GRP.find(g => g[2].includes(id)) || [])[1] || '';
const TIDER = [10, 15, 20];
const FORB = 40;
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function mundtlig(ctx, arg) {
  const { app, S, save, toast, OB } = ctx;
  S.mund ||= { min: 10, hist: {}, forb: true };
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
    <p class="lead">Træk en region og svar på fem spørgsmål (funktion, led, muskler, bindevæv og nerver), eller træk et generelt spørgsmål. Tal højt på tid, og tjek dig selv mod stikord.</p>
    <section class="card synsel">
      <h2>Træk et spørgsmål</h2>
      <div class="synbs"><button type="button" class="btn acc" id="mTr">Træk tilfældigt</button><button type="button" class="btn line" id="mTrR">Kun region</button><button type="button" class="btn line" id="mTrG">Kun generelt spørgsmål</button></div>
      <div class="synrow" style="margin-top:18px"><b>Svartid</b><div class="synbs">${TIDER.map(t => `<button type="button" class="synb" data-min="${t}" aria-pressed="${t === M.min}">${t} min</button>`).join('')}</div><span class="mut small">Standard er 10 minutters eksamination.</span></div>
      <div class="synrow"><b>Forberedelse</b><div class="synbs"><button type="button" class="synb" id="mForb" aria-pressed="${M.forb !== false}">${FORB} min forberedelse først</button></div><span class="mut small">Slå fra, hvis du kun vil øve selve svaret.</span></div>
    </section>
    ${GRP.map(([, navn, ids]) => `<section class="card" style="margin-top:18px"><h2>${esc(navn)}</h2><p class="mut small" style="margin:0 0 10px">Åbn mappen for at læse regionens fem eksamensspørgsmål, eller øv med tid.</p>${ids.map(id => REGIONER.find(r => r.id === id)).filter(Boolean).map(r => { const h = M.hist[r.id]; return `<div class="synrow" style="flex-direction:row;flex-wrap:nowrap;gap:10px;align-items:center;justify-content:space-between;padding:6px 0;border-top:1px solid var(--line)"><b>${esc(r.t)}${h ? ` <span class="mut small">· ${h.pct}%</span>` : ''}</b><span class="synbs"><button type="button" class="synb" data-laes="${r.id}">Mappe</button><button type="button" class="synb" data-id="${r.id}">Øv</button></span></div>`; }).join('')}</section>`).join('')}
    <section class="card" style="margin-top:18px"><h2>Generelle spørgsmål</h2>${GENERELLE.map(r => { const h = M.hist[r.id]; return `<div class="synrow" style="flex-direction:row;flex-wrap:nowrap;gap:10px;align-items:center;justify-content:space-between;padding:6px 0;border-top:1px solid var(--line)"><b>${esc(r.t)}${h ? ` <span class="mut small">· ${h.pct}%</span>` : ''}</b><span class="synbs"><button type="button" class="synb" data-laes="${r.id}">Mappe</button><button type="button" class="synb" data-id="${r.id}">Øv</button></span></div>`; }).join('')}</section>
    <p class="mut small" style="margin-top:14px">Procenttallet er din seneste selvvurdering, når du har afkrydset stikordene.</p>
    <p class="note" style="margin-top:20px">Indholdet er skrevet af Origo som øvehjælp og er ikke pensum. Regionerne er Origos egen inddeling. Tjek altid mod jeres undervisning og de krav, jeres eksamen stiller. Er du i tvivl om noget, så spørg din underviser.</p>
    </div>`;
    app.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { location.hash = '#mundtlig/' + b.dataset.id; });
    app.querySelectorAll('[data-laes]').forEach(b => b.onclick = () => { location.hash = '#mundtlig/laes-' + b.dataset.laes; });
    app.querySelectorAll('[data-min]').forEach(b => b.onclick = () => { M.min = +b.dataset.min; save(); oversigt(); });
    const traek = L => { const x = L[Math.floor(Math.random() * L.length)]; location.hash = '#mundtlig/' + x.id; };
    app.querySelector('#mForb').onclick = () => { M.forb = M.forb === false; save(); oversigt(); };
    app.querySelector('#mTr').onclick = () => traek(ALLE);
    app.querySelector('#mTrR').onclick = () => traek(REGIONER);
    app.querySelector('#mTrG').onclick = () => traek(GENERELLE);
  }

  function mappe(x) {
    stop();
    const imgs = (x.plan || []).filter(id => OB.PLANCHER?.[id]?.src).sort((a, b) => ownPl(a) - ownPl(b));
    const reg = x.type === 'region';
    const kap = (x.kap || []).filter(k => (OB.KAPITLER || []).some(c => c.id === k && !c.skjult));
    app.innerHTML = `<div class="syn">
    <a class="eback" href="#mundtlig">← Mundtlig anatomi</a>
    <div class="kick">${reg ? 'Region · ' + esc(grpAf(x.id)) : 'Generelt spørgsmål'} · mappe</div>
    <h1>${esc(x.t)}</h1>
    <p class="lead">${reg ? 'Mappen følger de fem spørgsmål, du får til eksamen. Læs hver del, og brug stikordene som din tjekliste.' : esc(x.opg)}</p>
    <div class="synbs" style="margin:0 0 14px"><button type="button" class="btn acc" id="mOev">Øv denne med tid</button></div>
    <div id="mDyb"></div>
    ${x.g.map(([h, p], i) => `<section class="card" style="margin-top:14px"><h2>${esc(h)}</h2>${reg ? `<p class="mut" style="margin:0 0 10px">Eksamensspørgsmål: ${esc(VOPG[i])}</p>` : ''}<ul class="syl">${p.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>`).join('')}
    ${x.spm.length ? `<section class="card" style="margin-top:14px"><h2>Opfølgende spørgsmål</h2><ol class="syl">${x.spm.map(q => `<li>${esc(q)}</li>`).join('')}</ol></section>` : ''}
    ${imgs.length ? `<section class="card" style="margin-top:14px"><h2>Tegninger</h2>${imgs.map(id => `<figure style="margin:0 0 14px"><img src="${esc(OB.PLANCHER[id].src)}" alt="${esc(OB.PLANCHER[id].t?.da || OB.PLANCHER[id].t || x.t)}" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto" loading="lazy"><figcaption class="mut small" style="text-align:center">${esc(OB.PLANCHER[id].t?.da || OB.PLANCHER[id].t || '')}</figcaption></figure>`).join('')}</section>` : ''}
    ${kap.length ? `<section class="card" style="margin-top:14px"><h2>Læs mere</h2><div style="display:flex;flex-wrap:wrap;gap:8px">${kap.map(k => `<a class="chip" href="#${esc(k)}">${esc((OB.KAPITLER.find(c => c.id === k) || {}).titel || k)}</a>`).join('')}</div></section>` : ''}
    </div>`;
    app.querySelector('#mOev').onclick = () => { location.hash = '#mundtlig/' + x.id; };
    if (reg) dybde(x);
  }

  // Dybdeindhold pr. region (hentes først, når mappen åbnes)
  async function dybde(x) {
    const grp = ['skulder', 'albue', 'haandled', 'haand'].includes(x.id) ? 'oe' : ['hofte', 'knae', 'ankel', 'fod'].includes(x.id) ? 'ue' : 'st';
    let d;
    try { d = (await import('./dybde-' + grp + '.js?v=1')).D[x.id]; } catch (e) { return; }
    const box = app.querySelector('#mDyb');
    if (!d || !box || !location.hash.startsWith('#mundtlig/laes-')) return;
    const tbl = (head, rows, hid = []) => `<div style="overflow-x:auto"><table class="tbl" style="width:100%;border-collapse:collapse;font-size:15px"><thead><tr>${head.map(h => `<th style="text-align:left;padding:6px 8px;border-bottom:2px solid var(--line,#ccc)">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${hid.includes(i) ? ' data-h="1"' : ''} style="padding:6px 8px;vertical-align:top;border-bottom:1px solid var(--line,#ddd)${i ? '' : ';font-weight:600'}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const det = (n, h, body, open) => `<details class="card" style="margin-top:14px"${open ? ' open' : ''}><summary style="cursor:pointer;font:600 20px var(--serif)">${n} · ${esc(h)}</summary><div style="margin-top:12px">${body}</div></details>`;
    const led = d.led.map(l => `<div style="margin:0 0 14px;padding:12px;border:1px solid var(--line,#ddd);border-radius:10px"><h3 style="margin:0 0 6px">${esc(l.n)}</h3><p style="margin:0 0 6px"><b>Type:</b> ${esc(l.type)}</p>${[['Ledflader', l.fl], ['Frihedsgrader', l.fr], ['Kapsel', l.ka], ['Ligamenter', l.lig], ['Fibrøst væv/brusk', l.fi]].filter(a => a[1]).map(([a, b]) => `<p style="margin:0 0 6px"><b>${a}:</b> ${esc(b)}</p>`).join('')}</div>`).join('');
    box.innerHTML = `<style>#mDyb.skjul td[data-h]:not(.vist){color:transparent;background:var(--line,#ddd);cursor:pointer;user-select:none}#mDyb.skjul td[data-h]:not(.vist) *{color:transparent}</style><div class="synbs" style="margin:0 0 4px"><button type="button" class="btn line" id="mSkjul" aria-pressed="false">Skjul svar (træn dig selv)</button></div><p class="mut small" id="mSkjulT" style="margin:4px 0 0" hidden>Tryk på en grå celle for at se svaret. Tryk på knappen igen for at vise alt.</p>
    <section class="card" style="margin-top:14px"><h2>Overblik</h2><p style="margin:0">${esc(d.ov)}</p></section>
    ${det('1', 'Funktionel anatomi', tbl(['Bevægelse', 'Muskler', 'Muskelarbejde'], d.bev, [1, 2]), true)}
    ${det('2', 'Led', led)}
    ${det('3', 'Muskler', tbl(['Muskel', 'Udspring', 'Hæfte', 'Funktion', 'Nerve'], d.musk, [1, 2, 3, 4]))}
    ${det('4', 'Bindevæv', tbl(['Struktur', 'Beskrivelse'], d.bv, [1]))}
    ${det('5', 'Nerver', tbl(['Nerve', 'Forløb', 'Forsyner'], d.ner, [1, 2]) + `<h3 style="margin:16px 0 6px">Sådan lærer du det trin for trin</h3><ol class="syl">${d.trin.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`)}
    <section class="card" style="margin-top:14px"><h2>Klinisk</h2><p style="margin:0">${esc(d.klin)}</p><p class="mut small" style="margin:10px 0 0">Undervisningsmateriale. Ikke medicinsk rådgivning.</p></section>
    <h2 style="margin:22px 0 0">Stikord til eksamen</h2>`;
    const sk = box.querySelector('#mSkjul'), skt = box.querySelector('#mSkjulT');
    sk.onclick = () => { const on = !box.classList.contains('skjul'); box.classList.toggle('skjul', on); sk.setAttribute('aria-pressed', on); sk.textContent = on ? 'Vis alle svar' : 'Skjul svar (træn dig selv)'; skt.hidden = !on; box.querySelectorAll('td.vist').forEach(c => c.classList.remove('vist')); if (on) box.querySelectorAll('details').forEach(x => { x.open = true; }); };
    box.addEventListener('click', e => { const c = e.target.closest('td[data-h]'); if (c && box.classList.contains('skjul')) c.classList.toggle('vist'); });
  }

  function spoerg(x) {
    stop();
    let fase = M.forb !== false ? 'forb' : 'svar';
    rest = (fase === 'forb' ? FORB : M.min) * 60;
    const imgs = (x.plan || []).filter(id => OB.PLANCHER?.[id]?.src).sort((a, b) => ownPl(a) - ownPl(b));
    app.innerHTML = `<div class="syn">
    <a class="eback" href="#mundtlig">← Mundtlig anatomi</a>
    <div class="kick">${x.type === 'region' ? 'Region' : 'Generelt spørgsmål'}</div>
    <h1>${esc(x.t)}</h1>
    <section class="card" style="margin-top:14px"><p style="font-size:19px;line-height:1.5;margin:0 0 14px">${esc(x.opg)}</p>${x.type === 'region' ? `<ol class="syl" style="margin:0 0 14px">${VOPG.map((q, i) => `<li><b>${esc(VINKLER[i].slice(3))}:</b> ${esc(q)}</li>`).join('')}</ol>` : ''}
      <p class="mut small" style="margin:0 0 14px">Tal højt. Start med et overblik, og byg svaret op trin for trin. Når du er færdig, kan du se stikordene og krydse af.</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center"><span id="mF" class="mut small" style="width:100%"></span><span id="mT" style="font:600 34px var(--serif);min-width:90px" aria-live="off">${mmss(rest)}</span><button type="button" class="btn acc" id="mGo">Start tiden</button><button type="button" class="btn line" id="mDone">Jeg er færdig. Vis stikord</button></div></section>
    <section id="mSvar"></section>
    </div>`;
    const t = app.querySelector('#mT'), go = app.querySelector('#mGo'), fl = app.querySelector('#mF');
    const txt = () => { fl.textContent = fase === 'forb' ? `Forberedelse (${FORB} min). Brug den til at skrive stikord og planlægge dit svar.` : `Eksamination (${M.min} min). Tal højt.`; };
    txt();
    go.onclick = () => {
      if (tick) { stop(); go.textContent = 'Fortsæt'; return; }
      go.textContent = 'Pause';
      tick = setInterval(() => {
        if (!location.hash.startsWith('#mundtlig')) return stop();
        rest = Math.max(0, rest - 1); t.textContent = mmss(rest);
        if (!rest) {
          if (fase === 'forb') { fase = 'svar'; rest = M.min * 60; t.textContent = mmss(rest); txt(); toast('Forberedelsen er slut. Nu starter eksaminationen.'); return; }
          stop(); go.textContent = 'Start igen'; rest = M.min * 60; t.textContent = mmss(rest); toast('Tiden er gået. Afslut dit svar, og tjek stikordene.');
        }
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
    ${x.spm.length ? `<section class="card" style="margin-top:18px"><h2>Spørgsmål, du kan få som opfølgning</h2><ol class="syl">${x.spm.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>` : ''}
    ${imgs.length ? `<section class="card" style="margin-top:18px"><h2>Se tegningen</h2>${imgs.map(id => `<figure style="margin:0 0 14px"><img src="${esc(OB.PLANCHER[id].src)}" alt="${esc(OB.PLANCHER[id].t?.da || OB.PLANCHER[id].t || x.t)}" style="width:100%;max-width:560px;height:auto;display:block;border-radius:12px"><figcaption class="mut small">${esc(OB.PLANCHER[id].t?.da || OB.PLANCHER[id].t || '')}</figcaption></figure>`).join('')}</section>` : ''}
    <section class="card" style="margin-top:18px"><h2>Læs mere</h2><div class="echips" style="display:flex;flex-wrap:wrap;gap:8px">${(x.kap || []).filter(k => (OB.KAPITLER || []).some(c => c.id === k && !c.skjult)).map(k => `<a class="chip" href="#${esc(k)}">${esc(OB.KAPITLER.find(c => c.id === k).titel)}</a>`).join('')}</div></section>`;
    const upd = () => { n = box.querySelectorAll('[data-k]:checked').length; box.querySelector('#mScore').textContent = `${n} af ${tot} stikord (${Math.round(n / tot * 100)}%)`; };
    box.querySelectorAll('[data-k]').forEach(c => c.onchange = upd);
    upd();
    box.querySelector('#mSave').onclick = () => { M.hist[x.id] = { pct: Math.round(n / tot * 100), t: new Date().toISOString().slice(0, 10) }; save(); toast('Gemt'); };
    box.querySelector('#mNy').onclick = () => { const L = ALLE.filter(y => y.id !== x.id); location.hash = '#mundtlig/' + L[Math.floor(Math.random() * L.length)].id; };
  }

  const lm = arg && arg.startsWith('laes-') ? ALLE.find(y => y.id === arg.slice(5)) : null;
  const x = arg && ALLE.find(y => y.id === arg);
  if (lm) mappe(lm); else if (x) spoerg(x); else oversigt();
}
