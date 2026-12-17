// Origo · Plancher fra Werner Spalteholz, Hand Atlas of Human Anatomy (engelsk udgave, Lippincott, 1930).
// Offentligt domæne: Spalteholz døde 1940, oversætteren Barker 1943, udgivet 1930 (USA: frit fra 1. jan. 2026).
// Scannet af Wellcome Collection med Public Domain Mark. Beskåret og gemt som webp af Origo. Se RETTIGHEDER.md.
(function () {
  // S([figurnummer, filnavn, område], titel, beskrivelse)
  const S = (a, t, d) => ({ t, d, src: `img/sp-${a[1]}.webp`, sp: a[0], omr: a[2] });
  const SA = 'Skulder og arm', HB = 'Hofte og bækken', KN = 'Knæ', FO = 'Fod og ankel', HH = 'Hoved og hals', RB = 'Ryg og brystkasse', HJ = 'Hjerte og kar', LU = 'Lunger og luftveje', MT = 'Mave og tarm', NE = 'Nerver', HA = 'Hånd og håndled';
  Object.assign(OB.PLANCHER, {
    'sp-skulderled': S([281, 'skulderled', SA], 'Skulderleddet set bagfra', 'Kapsel og lig. coracohumerale. Akromion er savet af.'),
    'sp-albueled': S([287, 'albueled', SA], 'Albueleddet i snit', 'Snit gennem leddet: ledflader, kapsel og gruberne for olecranon og proc. coronoideus.'),
    'sp-hofteled': S([300, 'hofteled', HB], 'Hofteleddet set bagfra', 'Kapslen med lig. iliofemorale og lig. ischiocapsulare.'),
    'sp-knae-for': S([306, 'knae-for', KN], 'Knæleddet set forfra (bøjet)', 'Korsbånd, menisker og sideledbånd. Patella og forreste kapsel er fjernet.'),
    'sp-knae-bag': S([309, 'knae-bag', KN], 'Knæleddet set bagfra', 'Bagsidens ledbånd, sideledbånd og m. popliteus.'),
    'sp-knae-snit': S([311, 'knae-snit', KN], 'Knæleddet i sagittalsnit', 'Ledbrusk, menisk, patella, lig. patellae og slimsækkene.'),
    'sp-fodled': S([315, 'fodled', FO], 'Fodens led og ledbånd set fra siden', 'Ankelens og fodrodens ledbånd på ydersiden.'),
    'sp-rotatorcuff-for': S([397, 'rotatorcuff-for', SA], 'Skulderen set forfra', 'Skulderblad, biceps, m. coracobrachialis og bursa subscapularis.'),
    'sp-rotatorcuff-bag': S([400, 'rotatorcuff-bag', SA], 'Skulder og overarm set bagfra', 'Supraspinatus, infraspinatus, teres minor og major, deltoideus og triceps.'),
    'sp-baekkenmuskler': S([424, 'baekkenmuskler', HB], 'Bækkenets muskler set indefra', 'M. obturator internus, m. piriformis og m. coccygeus på højre side.'),
    'sp-baekkenorganer': S([718, 'baekkenorganer', HB], 'Bækkenorganer hos kvinden', 'Midtsnit: blære, uterus, vagina, rectum og bughinden.'),
    'sp-baekkenbund': S([725, 'baekkenbund', HB], 'Bækkenbunden set oppefra (mand)', 'M. levator ani og trigonum urogenitale.'),
    'sp-gluteal-nerver': S([879, 'gluteal-nerver', NE], 'Hudnerver på sæde og lår bagtil', 'Nn. clunium og n. cutaneus femoris posterior.'),
    // Anden runde
    'sp-halsmuskler': S([350, 'halsmuskler', HH], 'Halsens muskler set fra siden', 'Andet lag: sternocleidomastoideus, scaleni, digastricus og hyoidmusklerne.'),
    'sp-brystmuskler': S([359, 'brystmuskler', RB], 'Brystets muskler, højre side forfra', 'M. pectoralis major, deltoideus, serratus anterior og biceps.'),
    'sp-bugmuskler': S([370, 'bugmuskler', MT], 'Bugmusklerne, andet lag', 'M. rectus abdominis, de skrå bugmuskler, linea alba og lyskebåndet.'),
    'sp-hoftemuskler': S([433, 'hoftemuskler', HB], 'Hoftens ydre muskler set fra siden', 'Gluteus maximus og medius, tensor fasciae latae og tractus iliotibialis.'),
    'sp-hjerte-nedefra': S([463, 'hjerte-nedefra', HJ], 'Hjertet set nedefra', 'Diafragmaside: forkamre, ventrikler, sulcus coronarius og vena cava inferior.'),
    'sp-hjerte-muskler': S([466, 'hjerte-muskler', HJ], 'Hjertets muskulatur i ventriklerne', 'Ventriklernes muskellag trukket fra hinanden og set nedefra.'),
    'sp-hjerte-snit': S([471, 'hjerte-snit', HJ], 'Hjertet i tværsnit gennem ventriklerne', 'Septum, papillarmuskler, trabeculae carneae og klapperne.'),
    'sp-aortaklapper': S([477, 'aortaklapper', HJ], 'Aortaklapperne åbnet', 'De tre halvmåneklapper (valvulae semilunares aortae) set indefra.'),
    'sp-kranspulsaarer': S([480, 'kranspulsaarer', HJ], 'Hjertets kranspulsårer', 'A. coronaria dextra og sinistra og deres grene.'),
    'sp-haand-arterier': S([510, 'haand-arterier', HA], 'Pulsårerne i håndfladen', 'Overfladisk lag: arcus volaris superficialis og fingrenes arterier.'),
    'sp-vena-porta': S([548, 'vena-porta', MT], 'Portåren og dens bifloder', 'Vena portae og vener fra mave, tarm og milt.'),
    'sp-vena-cava': S([550, 'vena-cava', HJ], 'Vena cava inferior hos manden', 'Underlivets store vener og aorta abdominalis med grene.'),
    'sp-thorax-indefra': S([364, 'thorax-indefra', RB], 'Brystvæggen set indefra', 'Intercostalmuskler, sternum, diafragma og a. thoracica interna.'),
    'sp-lyskekanal': S([379, 'lyskekanal', MT], 'Lyskekanalens bagvæg hos manden', 'Bagvæggen med m. transversus abdominis, lig. interfoveolare og lyskebåndet.'),
    'sp-lyskering': S([376, 'lyskering', MT], 'Ydre lyskering og fossa ovalis', 'Annulus inguinalis superficialis, funiculus spermaticus og vena saphena magna.'),
    'sp-kaebeled': S([254, 'kaebeled', HH], 'Kæbeleddet set udefra', 'Articulatio temporomandibularis med discus og kapsel.'),
    'sp-lumbal-snit': S([260, 'lumbal-snit', RB], 'Lændehvirvelsøjlen i midtsnit', 'Diskus (nucleus pulposus), lig. longitudinale og lig. flavum.'),
    'sp-lumbal-ledbaand': S([263, 'lumbal-ledbaand', RB], 'Lændehvirvler med ledbånd set bagfra', 'Lig. longitudinale posterius og fibrocartilago intervertebralis.'),
    'sp-atlas-ledbaand': S([266, 'atlas-ledbaand', RB], 'Nakkeknogle og de tre øverste halshvirvler', 'Atlas, epistropheus og ledbåndene set forfra.'),
    'sp-haandled': S([290, 'haandled', HA], 'Håndens led set bagfra', 'Håndrodens ledbånd og leddene mellem hånd- og mellemhåndsknogler.'),
    'sp-plexus-brachialis': S([847, 'plexus-brachialis', NE], 'Plexus brachialis med de korte grene', 'Armpunsen set forfra med nerver fra hals og skulder.'),
    'sp-fodnerver': S([883, 'fodnerver', NE], 'Dybe nerver i fodsålen', 'N. plantaris medialis og lateralis og deres grene.'),
    'sp-mavesaek': S([611, 'mavesaek', MT], 'Mavesækkens slimhinde', 'Slimhindens folder (plicae), pylorus og overgangen fra spiserøret.'),
    'sp-lever': S([631, 'lever', MT], 'Leveren set oppefra', 'Leverens lapper og bughindens omslag (ligamenter).'),
    'sp-tyndtarm': S([640, 'tyndtarm', MT], 'Tyndtarmen set forfra', 'Bugvæggen åbnet: tyndtarmens slynger, omentum og tyktarmen.'),
    'sp-hojre-lunge': S([671, 'hojre-lunge', LU], 'Højre lunge set fra midtsiden', 'Hilus med bronkie, arterie og vener samt lapper og fissurer.'),
    'sp-bronkietrae': S([675, 'bronkietrae', LU], 'Afstøbning af luftrør og bronkier', 'Bronkietræet gennem lungernes grene.'),
    'sp-thoraxhule': S([680, 'thoraxhule', LU], 'Højre brysthule og mediastinum', 'Hjerte, store kar og nerver set fra højre efter fjernelse af lunge.')
  });
})();
