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
    'cu-ryg-dyb': C(309, 'cu-ryg-dyb', 'Ryg og brystkasse', 'Rygmuskler, dybe lag', 'Erector spinae, splenius, levatores costarum og quadratus lumborum.')
  });
})();
