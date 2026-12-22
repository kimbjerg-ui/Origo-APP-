// Origo · Plancher fra Richard C. Cabot, Physical Diagnosis (5. udg., William Wood and Company, New York 1912).
// Cabot døde 1939; udgivet 1912 (USA: frit). Scannet af Wellcome Collection (Public Domain Mark, b21175883), fra Countway Library, Medical Heritage Library.
// Kun tegninger, diagrammer og instrumenter er brugt; fotografier af patienter er ikke taget med. Enkeltfigurer skåret ud af siderne af Origo. Titler og beskrivelser er Origos egne og tjekket mod bogens billedtekster 22. dec. 2026. Se RETTIGHEDER.md.
(function () {
  const P = (fig, omr, t, d, id) => ({ t, d, src: `img/${id}.webp`, cb: true, f: fig, omr });
  Object.assign(OB.PLANCHER, {
    'cb-086': P('60', 'Undersøgelse: brystkasse og lunger', 'Hjerte, lunger, lever og mave på brystkassen', 'Organernes plads bag ribbenene, set forfra. Stiplet: lungerne. Tyk streg: hjertet.', 'cb-086'),
    'cb-087': P('61 og 62', 'Undersøgelse: brystkasse og lunger', 'Lungelapperne set fra siden', 'Venstre side med milten og højre side med leveren.', 'cb-087'),
    'cb-120': P('86', 'Undersøgelse: brystkasse og lunger', 'Stemmens vibration (fremitus) på brystkassen', 'Jo tættere prikker, jo tydeligere mærker hånden vibrationen, når patienten taler.', 'cb-120'),
    'cb-173': P('115 og 116', 'Undersøgelse: brystkasse og lunger', 'Luftrøret og dets forgrening', 'Luftrør og hovedbronkier set forfra og bagfra.', 'cb-173'),
    'cb-151': P('102', 'Undersøgelse: brystkasse og lunger', 'Perkussion med stetoskop', 'Stetoskopet ligger stille, mens man banker langs en bue med samme afstand til det.', 'cb-151'),
    'cb-152': P('103', 'Undersøgelse: brystkasse og lunger', 'Normale perkussionsfund', 'Dæmpning over hjerte og lever og tympani over maven hos en rask person.', 'cb-152'),
    'cb-123': P('89', 'Undersøgelse: brystkasse og lunger', 'Interkostalnervernes udgangspunkter', 'Punkter, hvor nerverne mellem ribbenene kommer frem.', 'cb-123'),
    'cb-304': P('183', 'Undersøgelse: brystkasse og lunger', 'Fund ved lungebetændelse, set bagfra', 'Den prikkede lunge er fortættet. Bronkial åndedrætslyd kan ledes over til den raske side.', 'cb-304'),
    'cb-336': P('192', 'Undersøgelse: brystkasse og lunger', 'Både luft og væske i venstre brysthule', 'Tympani over luften, dæmpning over væsken og hjertet skubbet mod højre.', 'cb-336'),
    'cb-341': P('196', 'Undersøgelse: brystkasse og lunger', 'Væske i venstre brysthule, set bagfra', 'Dæmpning over væsken. Lige over den er lungen presset sammen.', 'cb-341'),
    'cb-349': P('199', 'Undersøgelse: brystkasse og lunger', 'Pus mellem to lungelapper, set bagfra', 'Dæmpning over pusset (interlobært empyem) og sammenpresset lunge over og under.', 'cb-349'),
    'cb-191': P('130', 'Undersøgelse: hjerte og kar', 'Hjerteklappernes lyttepunkter', 'Aorta-, pulmonal-, trikuspidal- og mitralområdet på brystkassen.', 'cb-191'),
    'cb-252': P('162', 'Undersøgelse: hjerte og kar', 'Aortastenose: hvor mislyden høres', 'Den sorte prik er stedet, hvor den systoliske mislyd er kraftigst.', 'cb-252'),
    'cb-265': P('167', 'Undersøgelse: hjerte og kar', 'Utæt aortaklap og utæt mitralklap', 'De skraverede områder viser, hvor mislydene er kraftigst.', 'cb-265'),
    'cb-278': P('169', 'Undersøgelse: hjerte og kar', 'Gnidningslyd fra hjertesækken', 'Stedet, hvor gnidningslyden oftest høres.', 'cb-278'),
    'cb-281': P('171', 'Undersøgelse: hjerte og kar', 'Væske i hjertesækken', 'Dæmpningen over hjertet er større end normalt og når ud til venstre for hjertestødet.', 'cb-281'),
    'cb-291': P('176', 'Undersøgelse: hjerte og kar', 'Dæmpning ved udposning på hovedpulsåren', 'Et ekstra dæmpet område over hjertet ved aortaaneurisme.', 'cb-291'),
    'cb-216': P('139', 'Undersøgelse: hjerte og kar', 'Hjerteklapperne set oppefra', 'Alle fire klapper med latinske navne, mens hjertet trækker sig sammen.', 'cb-216'),
    'cb-225': P('142', 'Undersøgelse: hjerte og kar', 'Venstre side af hjertet i systolen', 'Mitralklappen er lukket, og blodet løber ud gennem den åbne aortaklap.', 'cb-225'),
    'cb-229': P('146', 'Undersøgelse: hjerte og kar', 'Sen systolisk mislyd', 'De sorte streger er første og anden hjertelyd. Mislyden begynder først et stykke efter første lyd.', 'cb-229'),
    'cb-148': P('99', 'Undersøgelse: teknik og instrumenter', 'Perkussion på ryggen', 'Den ene finger ligger an, den anden er bøjet i en ret vinkel og slår på den.', 'cb-148'),
    'cb-149': P('100', 'Undersøgelse: teknik og instrumenter', 'Perkussion: fingerslaget', 'Nærbillede af den slående finger mod den liggende. Udsnit.', 'cb-149'),
    'cb-162a': P('105', 'Undersøgelse: teknik og instrumenter', 'Stetoskop med stålfjeder', 'En fjeder holder ørestykkerne på plads. Slangerne er bløde.', 'cb-162a'),
    'cb-162b': P('106', 'Undersøgelse: teknik og instrumenter', 'Stetoskop med gummistrop', 'Cammans stetoskop: en gummistrop holder ørestykkerne på plads. Slangerne er stive.', 'cb-162b'),
    'cb-163': P('107', 'Undersøgelse: teknik og instrumenter', 'Stetoskop med membran', 'Bowles’ stetoskop med fladt bryststykke.', 'cb-163'),
    'cb-164': P('109', 'Undersøgelse: teknik og instrumenter', 'Bryststykket skilt ad', 'Til højre den flade kop, til venstre membranen og ringen, der holder den.', 'cb-164'),
    'cb-166': P('111', 'Undersøgelse: teknik og instrumenter', 'Stetoskop til tolv studerende', 'Ét bryststykke og tolv sæt ørestykker, så alle hører det samme.', 'cb-166'),
    'cb-132': P('92', 'Undersøgelse: teknik og instrumenter', 'Blodtryksmåler med kviksølvsøjle', 'Manchet, manometer og pumpe. En finger mærker pulsen imens.', 'cb-132'),
    'cb-416': P('216', 'Undersøgelse: teknik og instrumenter', 'Sådan mærker man efter milten', 'Hænderne ligger ved venstre ribbensbue, og patienten trækker vejret dybt ind.', 'cb-416'),
  });
})();
