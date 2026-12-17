// Origo · Plancher fra Werner Spalteholz, Hand Atlas of Human Anatomy (engelsk udgave, Lippincott, 1930).
// Offentligt domæne: Spalteholz døde 1940, oversætteren Barker 1943, udgivet 1930 (USA: frit fra 1. jan. 2026).
// Scannet af Wellcome Collection med Public Domain Mark. Beskåret og gemt som webp af Origo. Se RETTIGHEDER.md.
(function () {
  const S = (fig, t, d) => ({ t, d, src: `img/sp-${fig[1]}.webp`, sp: fig[0] });
  Object.assign(OB.PLANCHER, {
    'sp-skulderled': S([281, 'skulderled'], 'Skulderleddet set bagfra', 'Kapsel og lig. coracohumerale. Akromion er savet af.'),
    'sp-albueled': S([287, 'albueled'], 'Albueleddet i snit', 'Snit gennem leddet: ledflader, kapsel og gruberne for olecranon og proc. coronoideus.'),
    'sp-hofteled': S([300, 'hofteled'], 'Hofteleddet set bagfra', 'Kapslen med lig. iliofemorale og lig. ischiocapsulare.'),
    'sp-knae-for': S([306, 'knae-for'], 'Knæleddet set forfra (bøjet)', 'Korsbånd, menisker og sideledbånd. Patella og forreste kapsel er fjernet.'),
    'sp-knae-bag': S([309, 'knae-bag'], 'Knæleddet set bagfra', 'Bagsidens ledbånd, sideledbånd og m. popliteus.'),
    'sp-knae-snit': S([311, 'knae-snit'], 'Knæleddet i sagittalsnit', 'Ledbrusk, menisk, patella, lig. patellae og slimsækkene.'),
    'sp-fodled': S([315, 'fodled'], 'Fodens led og ledbånd set fra siden', 'Ankelens og fodrodens ledbånd på ydersiden.'),
    'sp-rotatorcuff-for': S([397, 'rotatorcuff-for'], 'Skulderen set forfra', 'Skulderblad, biceps, m. coracobrachialis og bursa subscapularis.'),
    'sp-rotatorcuff-bag': S([400, 'rotatorcuff-bag'], 'Skulder og overarm set bagfra', 'Supraspinatus, infraspinatus, teres minor og major, deltoideus og triceps.'),
    'sp-baekkenmuskler': S([424, 'baekkenmuskler'], 'Bækkenets muskler set indefra', 'M. obturator internus, m. piriformis og m. coccygeus på højre side.'),
    'sp-baekkenorganer': S([718, 'baekkenorganer'], 'Bækkenorganer hos kvinden', 'Midtsnit: blære, uterus, vagina, rectum og bughinden.'),
    'sp-baekkenbund': S([725, 'baekkenbund'], 'Bækkenbunden set oppefra (mand)', 'M. levator ani og trigonum urogenitale.'),
    'sp-gluteal-nerver': S([879, 'gluteal-nerver'], 'Hudnerver på sæde og lår bagtil', 'Nn. clunium og n. cutaneus femoris posterior.')
  });
})();
