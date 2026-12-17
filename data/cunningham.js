// Origo · Plancher fra D. J. Cunningham, Text-book of Anatomy (W. Wood, New York 1909).
// Offentligt domæne: Cunningham døde 1909, bogen udkom 1909. Scannet af Wellcome Collection (Public Domain Mark, b21225059).
// Beskåret og gemt som webp af Origo. Se RETTIGHEDER.md.
(function () {
  const C = (fig, id, omr, t, d) => ({ t, d, src: `img/${id}.webp`, cu: fig, omr });
  Object.assign(OB.PLANCHER, {
    'cu-balde': C(288, 'cu-balde', 'Hofte og bækken', 'Sædets muskler og nerver, højre side', 'Gluteus medius og maximus, piriformis, obturatorerne og n. ischiadicus.'),
    'cu-fod-ben': C(295, 'cu-fod-ben', 'Fod og ankel', 'Fodens knogler med muskeludspring og -hæfter (fodsål)', 'Rød = udspring, blå = hæfter for fodens og underbenets muskler.'),
    'cu-fodsaal-fascie': C(294, 'cu-fodsaal-fascie', 'Fod og ankel', 'Fodsålens fascie (aponeurosis plantaris)', 'Den kraftige sene-plade under foden, der holder fodbuen.'),
    'cu-haandflade': C(266, 'cu-haandflade', 'Hånd og håndled', 'Håndfladens muskler, højre hånd', 'Thenar, hypothenar, lumbricales, interossei og seneskederne.'),
    'cu-haand-ben-for': C(267, 'cu-haand-ben-for', 'Hånd og håndled', 'Håndrod og mellemhåndsknogler med muskeludspring (håndflade)', 'Rød = udspring, blå = hæfter for håndens korte muskler.'),
    'cu-interossei-for': C(268, 'cu-interossei-for', 'Hånd og håndled', 'Håndens palmare interossei', 'De tre palmare mellemknoglemuskler (P1–P3) set fra håndfladen.'),
    'cu-hofteben-muskler': C(285, 'cu-hofteben-muskler', 'Hofte og bækken', 'Hoftebenets ydre flade med muskeludspring', 'Udspring for gluteus medius, minimus og maximus, tensor fasciae latae og lårets bagside.'),
    'cu-laar-bag2': C(291, 'cu-laar-bag2', 'Knæ', 'Lårets bagside: hamstrings', 'Biceps femoris, semitendinosus og semimembranosus samt gastrocnemius.'),
    'cu-laar-for': C(276, 'cu-laar-for', 'Knæ', 'Lårets forside', 'Quadriceps, sartorius, adductorerne og iliopsoas.'),
    'cu-laar-snit': C(278, 'cu-laar-snit', 'Knæ', 'Tværsnit gennem låret (Hunters kanal)', 'Musklernes og karrenes placering i tværsnit.'),
    'cu-underarm-for': C(265, 'cu-underarm-for', 'Skulder og arm', 'Underarmens dybe muskler på forsiden', 'Fleksorerne, pronatorerne og supinator set forfra.'),
    'cu-underarm-bag': C(272, 'cu-underarm-bag', 'Skulder og arm', 'Underarmens muskler på bagsiden', 'Overfladiske og dybe ekstensorer set bagfra.'),
    'cu-underben-bag': C(299, 'cu-underben-bag', 'Fod og ankel', 'Underbenets dybe muskler på bagsiden', 'Popliteus, soleus, tibialis posterior og fleksorerne set bagfra.'),
    'cu-ryg-dyb': C(309, 'cu-ryg-dyb', 'Ryg og brystkasse', 'Rygmuskler, dybe lag', 'Erector spinae, splenius, levatores costarum og quadratus lumborum.'),
    'cu-ansigt': C('314', 'cu-ansigt', 'Hoved og hals', 'Ansigtets og issens muskler, set fra siden', 'Mimiske muskler: frontalis, orbicularis oculi og oris, zygomaticus og buccinator.'),
    'cu-hals-dyb': C('324', 'cu-hals-dyb', 'Hoved og hals', 'Tungens og tungebenets muskler, højre side', 'Hyoidmuskler, svælgets konstriktorer og tungens muskler.'),
    'cu-hals-side': C('325', 'cu-hals-side', 'Hoved og hals', 'Halsens muskler set fra siden', 'Sternocleidomastoideus, scaleni, trapezius og hyoidmusklerne i halstrekanterne.'),
    'cu-pterygoid': C('322', 'cu-pterygoid', 'Hoved og hals', 'Pterygoidmusklerne, højre side', 'M. pterygoideus externus og internus samt ligamentum pterygomandibulare.'),
    'cu-suboccipital': C('310', 'cu-suboccipital', 'Ryg og brystkasse', 'Den suboccipitale trekant', 'Nakkens dybe muskler under kraniet med n. suboccipitalis og a. vertebralis.'),
    'cu-tyggemuskler1': C('320', 'cu-tyggemuskler1', 'Hoved og hals', 'Tyggemusklerne, overfladisk lag', 'Masseter, temporalisfascie og parotis.'),
    'cu-tyggemuskler2': C('321', 'cu-tyggemuskler2', 'Hoved og hals', 'Tyggemusklerne: m. temporalis', 'Temporalis og masseter set fra siden efter fjernelse af fascien.'),
    'cu-brystvaeg': C('334', 'cu-brystvaeg', 'Ryg og brystkasse', 'Brystvæggens muskler, højre side', 'Mm. intercostales externi og interni mellem ribbenene.'),
    'cu-diafragma': C('335', 'cu-diafragma', 'Ryg og brystkasse', 'Mellemgulvet set nedefra', 'Centrum tendineum, crura og åbningerne for oesophagus, aorta og vena cava.'),
    'cu-bugvaeg-dyb': C('342', 'cu-bugvaeg-dyb', 'Mave og tarm', 'Bugvæggen, dyb dissektion af m. rectus abdominis', 'Rectusskeden, linea alba og de skrå bugmuskler.'),
    'cu-lyske-overfl': C('337a', 'cu-lyske-overfl', 'Mave og tarm', 'Lysken, overfladisk anatomi', 'Lyskeringen, funiculus spermaticus, kar og lymfeknuder.'),
    'cu-lyskekanal2': C('337b', 'cu-lyskekanal2', 'Mave og tarm', 'Lyskekanalen, dissektion', 'Aponeurosen af m. obliquus externus, lyskeringen og ledbåndene.'),
    'cu-skraa-ext': C('339', 'cu-skraa-ext', 'Mave og tarm', 'M. obliquus externus abdominis', 'Den ydre skrå bugmuskel med skeden om rectus og lyskebåndet.'),
    'cu-skraa-int': C('340', 'cu-skraa-int', 'Mave og tarm', 'M. obliquus internus abdominis', 'Den indre skrå bugmuskel med ydre skrå muskel klappet tilbage.'),
    'cu-bagvaeg2': C('344', 'cu-bagvaeg2', 'Ryg og brystkasse', 'Bagvæggen i bughulen: mellemgulv, quadratus og psoas', 'Muskler og nerver (lumbalplexus) på bughulens bagvæg.'),
    'cu-perineum-m': C('345', 'cu-perineum-m', 'Hofte og bækken', 'Mandens perineum: muskler og nerver', 'Levator ani, sphincter ani externus, bulbocavernosus og ischiocavernosus.'),
    'cu-perineum-k': C('346', 'cu-perineum-k', 'Hofte og bækken', 'Kvindens perineum: muskler', 'Bulbocavernosus, ischiocavernosus, transversus perinei og levator ani.'),
    'cu-baekken-k': C('350', 'cu-baekken-k', 'Hofte og bækken', 'Bækkenets fascier hos kvinden (midtsnit)', 'Fascier omkring rectum, urethra og vagina set i midtsnit.')
  });
})();
