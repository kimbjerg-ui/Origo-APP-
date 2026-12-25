// Origo · Kapitel XXXVII: Snitanatomi. Egne tekster og tegninger. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): standardiseret anatomisk terminologi om snitplaner, Lex og Sundhed.dk om CT, MR og ultralyd. Ingen tekst fra OpenStax.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-planer': { t: 'Aksial, koronal og sagittal', d: 'De tre snitplaner og hvad de viser.', src: 'img/d-planer.svg' },
    'd-snit': { t: 'Aksiale snit: bryst og mave', d: 'Orientering og placering af organer.', src: 'img/d-snit.svg' },
    'd-graatoner': { t: 'Gråtoner i de forskellige billeder', d: 'Luft, fedt, væske, muskel og knogle i røntgen, CT, MR og ultralyd.', src: 'img/d-graatoner.svg' }
  });
  const LES = [
    { nr: 'I', min: 8, plancher: ['d-planer'],
      titel: t('De tre snitplaner', 'The three section planes'),
      intro: t('Et snit er en tynd skive gennem kroppen. Her lærer du de tre retninger, så du kan orientere dig i ethvert billede.', 'A section is a thin slice through the body. Here you learn the three directions so you can orient yourself in any image.'),
      afsnit: [
        { h: t('Tre retninger', 'Three directions'),
          p: t('<p>Et <b>aksialt</b> (transvers) snit er vandret og deler kroppen i en øvre og en nedre del. Et <b>sagittalt</b> snit er lodret fra for til bag og deler i højre og venstre. Et <b>koronalt</b> (frontalt) snit er lodret fra side til side og deler i forside og bagside. Midtsagittalt går lige gennem midten.</p>',
               '<p>An <b>axial</b> (transverse) section is horizontal and divides the body into an upper and a lower part. A <b>sagittal</b> section is vertical from front to back and divides right from left. A <b>coronal</b> (frontal) section is vertical from side to side and divides front from back. Midsagittal runs exactly through the middle.</p>') },
        { h: t('Hvorfor aksialt?', 'Why axial?'),
          p: t('<p>CT og MR vises oftest som aksiale snit. Billedet ses <b>nedefra</b>, som om du står ved patientens fødder. Derfor er patientens <b>højre side til venstre i billedet</b>. Det er den vigtigste regel at huske.</p>',
               '<p>CT and MRI are most often shown as axial sections. The image is viewed <b>from below</b>, as if you stand at the patient\'s feet. So the patient\'s <b>right side is on the left of the image</b>. That is the most important rule to remember.</p>') },
        { h: t('Snit i alle planer', 'Sections in every plane'),
          p: t('<p>Moderne scannere optager data i tre dimensioner. Computeren kan derfor genskabe snit i alle planer, også skråt. Sagittale snit viser ryg og hjerne i profil, og koronale snit viser lunger og nyrer i fuld højde.</p>',
               '<p>Modern scanners acquire data in three dimensions, so the computer can reconstruct sections in every plane, even oblique. Sagittal sections show the spine and brain in profile, and coronal sections show lungs and kidneys in full height.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Når du får et billede, så find først planen og orienteringen. En fejlorientering kan give en forkert side.</p>', '<p>When you receive an image, first find the plane and the orientation. A wrong orientation can mean the wrong side.</p>'),
      quiz: [
        { q: t('Hvilket plan deler kroppen i en øvre og en nedre del?', 'Which plane divides the body into an upper and a lower part?'), a: [t('Aksialt', 'Axial'), t('Sagittalt', 'Sagittal'), t('Koronalt', 'Coronal'), t('Ingen af dem', 'None of them')], r: 0, x: t('Det er et vandret snit.', 'It is a horizontal section.') },
        { q: t('Hvor er patientens højre side i et aksialt billede?', 'Where is the patient\'s right side in an axial image?'), a: [t('Til venstre i billedet', 'On the left of the image'), t('Til højre i billedet', 'On the right of the image'), t('Øverst', 'At the top'), t('Nederst', 'At the bottom')], r: 0, x: t('Man ser nedefra, som fra fodenden.', 'You view from below, like from the foot end.') },
        { q: t('Hvilket plan deler kroppen i forside og bagside?', 'Which plane divides the body into front and back?'), a: [t('Koronalt', 'Coronal'), t('Aksialt', 'Axial'), t('Sagittalt', 'Sagittal'), t('Transvers', 'Transverse')], r: 0, x: t('Koronalt er også kaldet frontalt.', 'Coronal is also called frontal.') },
        { q: t('Hvad kaldes snittet lige gennem midten fra for til bag?', 'What is the section exactly through the middle from front to back called?'), a: [t('Midtsagittalt', 'Midsagittal'), t('Parakoronalt', 'Paracoronal'), t('Aksialt', 'Axial'), t('Skråt', 'Oblique')], r: 0, x: t('Et sagittalt snit ved siden af midten kaldes parasagittalt.', 'A sagittal section beside the midline is called parasagittal.') },
        { t: 'sf', q: t('Et aksialt snit er vandret og deler kroppen i en øvre og en nedre del.', 'An axial section is horizontal and divides the body into an upper and a lower part.'), r: true, x: t('CT og MR vises oftest som aksiale snit.', 'CT and MR are most often shown as axial slices.') },
        { t: 'sf', q: t('I et aksialt billede ligger patientens højre side til højre i billedet.', 'In an axial image the right side of the patient lies on the right of the image.'), r: false, x: t('Billedet ses nedefra, så patientens højre side er til venstre i billedet.', 'The image is seen from below, so the right side of the patient is on the left of the image.') },
        { t: 'par', q: t('Match snitplan og beskrivelse.', 'Match the plane with its description.'), p: [[t('Aksialt', 'Axial'), t('Vandret, øvre og nedre del', 'Horizontal, upper and lower part')], [t('Sagittalt', 'Sagittal'), t('Lodret fra for til bag, højre og venstre', 'Vertical front to back, right and left')], [t('Koronalt', 'Coronal'), t('Lodret fra side til side, forside og bagside', 'Vertical side to side, front and back')], [t('Midtsagittalt', 'Midsagittal'), t('Lige gennem midten', 'Straight through the middle')]], x: t('Moderne scannere kan genskabe snit i alle planer.', 'Modern scanners can recreate slices in all planes.') },
        { q: t('Hvilket snit viser ryg og hjerne i profil?', 'Which slice shows the spine and brain in profile?'), a: [t('Sagittalt', 'Sagittal'), t('Aksialt', 'Axial'), t('Koronalt', 'Coronal'), t('Intet af dem', 'None of them')], r: 0, x: t('Koronale snit viser lunger og nyrer i fuld højde.', 'Coronal slices show lungs and kidneys in full height.') }
      ] },
    { nr: 'II', min: 10, plancher: ['d-snit'],
      titel: t('Bryst og overmave i snit', 'Chest and upper abdomen in section'),
      intro: t('Du lærer, hvor de store organer ligger i et aksialt billede, og får en fast metode til at læse snittene.', 'You learn where the major organs lie in an axial image and get a fixed method for reading the sections.'),
      afsnit: [
        { h: t('Brystkassen', 'The chest'),
          p: t('<p>Brystbenet ligger forrest og rygsøjlen bagest. Lungerne fylder størstedelen af hver side og er sorte på CT, fordi de er fyldt med luft. <b>Hjertet</b> ligger midt i brystet og peger mod venstre, så det ligger mest til højre i billedet. <b>Aorta</b> ses foran rygsøjlen, ofte lidt til patientens venstre side.</p>',
               '<p>The sternum lies at the front and the spine at the back. The lungs fill most of each side and are black on CT because they are full of air. The <b>heart</b> lies in the middle of the chest and points to the left, so it lies mostly on the right of the image. The <b>aorta</b> is seen in front of the spine, often slightly to the patient\'s left.</p>') },
        { h: t('Overmaven', 'The upper abdomen'),
          p: t('<p><b>Leveren</b> ligger til patientens højre (til venstre i billedet), og <b>milten</b> og <b>mavesækken</b> til venstre. <b>Nyrerne</b> ligger på hver side af rygsøjlen bag bughulen. Foran rygsøjlen ses aorta og nedre hulvene, hvor hulvenen ligger til patientens højre side af aorta.</p>',
               '<p>The <b>liver</b> lies on the patient\'s right (left of the image), and the <b>spleen</b> and <b>stomach</b> on the left. The <b>kidneys</b> lie on each side of the spine behind the abdominal cavity. In front of the spine are the aorta and the inferior vena cava, with the vena cava on the patient\'s right of the aorta.</p>') },
        { h: t('En fast metode', 'A fixed method'),
          p: t('<p>Find først orientering og plan. Find derefter faste punkter: rygsøjle, aorta og brystben. Gå fra yderst til inderst: hud og fedt, muskler, knogler, organer. Sammenlign højre og venstre. Rul op og ned gennem snittene, så du ser, hvordan strukturerne hænger sammen.</p>',
               '<p>First find orientation and plane. Then find fixed landmarks: spine, aorta and sternum. Go from outermost to innermost: skin and fat, muscles, bones, organs. Compare right and left. Scroll up and down through the sections to see how the structures connect.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Tal om "højre side af billedet" og "patientens højre side" med omhu. De er modsatte i et aksialt billede.</p>', '<p>Be careful with "right side of the image" and "patient\'s right side". They are opposite in an axial image.</p>'),
      quiz: [
        { q: t('Hvilken side af billedet ligger leveren på i et aksialt snit?', 'Which side of the image is the liver on in an axial section?'), a: [t('Til venstre i billedet', 'The left of the image'), t('Til højre i billedet', 'The right of the image'), t('I midten', 'In the middle'), t('Den ses ikke', 'It is not seen')], r: 0, x: t('Leveren ligger til patientens højre.', 'The liver lies on the patient\'s right.') },
        { q: t('Hvorfor er lungerne sorte på CT?', 'Why are the lungs black on CT?'), a: [t('De er fyldt med luft', 'They are full of air'), t('De er meget tætte', 'They are very dense'), t('De er fyldt med blod', 'They are full of blood'), t('De er knogle', 'They are bone')], r: 0, x: t('Luft absorberer næsten ingen røntgenstråler.', 'Air absorbs almost no X-rays.') },
        { q: t('Hvor ligger nyrerne i forhold til rygsøjlen?', 'Where are the kidneys relative to the spine?'), a: [t('På hver side af den', 'On each side of it'), t('Foran brystbenet', 'In front of the sternum'), t('Inde i hjertet', 'Inside the heart'), t('Over lungerne', 'Above the lungs')], r: 0, x: t('De ligger bag bughulen.', 'They lie behind the abdominal cavity.') },
        { q: t('Hvad gør man først, når man læser et snit?', 'What do you do first when reading a section?'), a: [t('Finder orientering og plan', 'Find the orientation and plane'), t('Gætter diagnosen', 'Guess the diagnosis'), t('Kigger kun på ét organ', 'Look at one organ only'), t('Springer til konklusionen', 'Skip to the conclusion')], r: 0, x: t('Så undgår man at forveksle højre og venstre.', 'That avoids confusing right and left.') },
        { t: 'sf', q: t('Lungerne er sorte på CT, fordi de er fyldt med luft.', 'The lungs are black on CT because they are filled with air.'), r: true, x: t('Luft er sort.', 'Air is black.') },
        { t: 'sf', q: t('Leveren ligger til venstre i patienten og dermed til højre i billedet.', 'The liver lies on the left of the patient and so on the right of the image.'), r: false, x: t('Leveren ligger til patientens højre, altså til venstre i billedet.', 'The liver lies on the right of the patient, so on the left of the image.') },
        { t: 'raek', q: t('Sæt trinnene ved læsning af et snit i rækkefølge.', 'Put the steps for reading a slice in order.'), a: [t('Find orientering og plan', 'Find orientation and plane'), t('Find faste punkter: rygsøjle, aorta og brystben', 'Find landmarks: spine, aorta and sternum'), t('Gå fra yderst til inderst', 'Go from outermost to innermost'), t('Sammenlign højre og venstre og rul op og ned', 'Compare right and left and scroll up and down')], x: t('Så ser du, hvordan strukturerne hænger sammen.', 'So you see how the structures fit together.') },
        { t: 'par', q: t('Match organ og placering.', 'Match the organ with its location.'), p: [[t('Leveren', 'Liver'), t('Til patientens højre', 'On the right of the patient')], [t('Milten og mavesækken', 'Spleen and stomach'), t('Til patientens venstre', 'On the left of the patient')], [t('Nyrerne', 'Kidneys'), t('På hver side af rygsøjlen bag bughulen', 'On each side of the spine behind the abdominal cavity')], [t('Aorta', 'Aorta'), t('Foran rygsøjlen, ofte lidt til venstre', 'In front of the spine, often slightly to the left')]], x: t('Nedre hulvene ligger til højre for aorta.', 'The inferior vena cava lies to the right of the aorta.') }
      ] },
    { nr: 'III', min: 8, plancher: ['d-graatoner'],
      titel: t('Gråtoner i de forskellige billeder', 'Grey tones in the different images'),
      intro: t('Samme væv ser forskelligt ud i røntgen, CT, MR og ultralyd. Her får du en huskeregel for hver metode.', 'The same tissue looks different in radiography, CT, MRI and ultrasound. Here you get a rule of thumb for each method.'),
      afsnit: [
        { h: t('Røntgen og CT', 'Radiography and CT'),
          p: t('<p>Billedet viser, hvor meget stråling vævet absorberer. Tæt væv, som knogle, er lyst eller hvidt. Luft er sort. Fedt er mørkegråt, og blødt væv og væske ligger derimellem. Kontraststof gør kar og nogle væv lysere.</p>',
               '<p>The image shows how much radiation the tissue absorbs. Dense tissue such as bone is bright or white. Air is black. Fat is dark grey, and soft tissue and fluid lie in between. Contrast makes vessels and some tissues brighter.</p>') },
        { h: t('MR', 'MRI'),
          p: t('<p>MR viser vævets indhold af vand og fedt, og udseendet afhænger af sekvensen. På <b>T1</b> er fedt lyst. På <b>T2</b> er væske meget lys. Luft og tæt knogle giver intet signal og er sorte eller mørke. Det er en god huskeregel til at gætte, hvilken sekvens man ser.</p>',
               '<p>MRI shows the tissue\'s content of water and fat, and the appearance depends on the sequence. On <b>T1</b> fat is bright. On <b>T2</b> fluid is very bright. Air and dense bone give no signal and are black or dark. This is a good rule of thumb for guessing which sequence you are looking at.</p>') },
        { h: t('Ultralyd', 'Ultrasound'),
          p: t('<p>Billedet viser grænser mellem væv. <b>Væske</b>, som i en cyste eller en fyldt blære, er sort, fordi den ikke giver ekko. <b>Knogle</b> giver en hvid kant med en <b>skygge</b> bagved. <b>Luft</b> blokerer lyden.</p>',
               '<p>The image shows boundaries between tissues. <b>Fluid</b>, as in a cyst or a full bladder, is black because it gives no echo. <b>Bone</b> gives a white edge with a <b>shadow</b> behind it. <b>Air</b> blocks the sound.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Gråtonerne er hjælp til at orientere sig, ikke til at stille en diagnose. En radiolog vurderer billederne.</p>', '<p>The grey tones are an aid to orientation, not a way to make a diagnosis. A radiologist assesses the images.</p>'),
      quiz: [
        { q: t('Hvordan ser luft ud på CT?', 'How does air look on CT?'), a: [t('Sort', 'Black'), t('Hvid', 'White'), t('Lysegrå', 'Light grey'), t('Rød', 'Red')], r: 0, x: t('Luft har meget lav tæthed.', 'Air has very low density.') },
        { q: t('Hvad er lyst på en T1-sekvens i MR?', 'What is bright on a T1 sequence in MRI?'), a: [t('Fedt', 'Fat'), t('Luft', 'Air'), t('Hård knogle', 'Dense bone'), t('Ingenting', 'Nothing')], r: 0, x: t('På T2 er det væske, der er meget lys.', 'On T2 it is fluid that is very bright.') },
        { q: t('Hvordan ser væske ud på ultralyd?', 'How does fluid look on ultrasound?'), a: [t('Sort', 'Black'), t('Hvid', 'White'), t('Lysegrå med skygge', 'Light grey with shadow'), t('Usynlig', 'Invisible')], r: 0, x: t('Væske giver ikke ekko.', 'Fluid gives no echo.') },
        { q: t('Hvad ses bagved en knogle på ultralyd?', 'What is seen behind a bone on ultrasound?'), a: [t('En skygge', 'A shadow'), t('En lys stribe', 'A bright stripe'), t('Et nyt organ', 'A new organ'), t('Ingenting særligt', 'Nothing special')], r: 0, x: t('Knoglen blokerer lyden.', 'The bone blocks the sound.') },
        { t: 'sf', q: t('Luft er sort på CT, og tæt knogle er hvid.', 'Air is black on CT and dense bone is white.'), r: true, x: t('Fedt er mørkegråt, og blødt væv og væske ligger derimellem.', 'Fat is dark grey, and soft tissue and fluid lie in between.') },
        { t: 'sf', q: t('På T1 i MR er fedt lyst.', 'On T1 in MR fat is bright.'), r: true, x: t('På T2 er væske meget lys.', 'On T2 fluid is very bright.') },
        { t: 'par', q: t('Match billede og det, der er lyst eller sort.', 'Match the image with what is bright or dark.'), p: [[t('CT', 'CT'), t('Knogle er hvid, luft er sort', 'Bone is white, air is black')], [t('MR T1', 'MR T1'), t('Fedt er lyst', 'Fat is bright')], [t('MR T2', 'MR T2'), t('Væske er meget lys', 'Fluid is very bright')], [t('Ultralyd', 'Ultrasound'), t('Væske er sort, fordi den ikke giver ekko', 'Fluid is black because it gives no echo')]], x: t('Luft og tæt knogle giver intet MR-signal og er mørke.', 'Air and dense bone give no MR signal and are dark.') },
        { q: t("Hvorfor bruger man gel ved ultralyd?", "Why is gel used for ultrasound?"), a: [t("Den fjerner luften mellem lydhoved og hud", "It removes the air between probe and skin"), t("Den køler huden, så den ikke bliver brændt", "It cools the skin so it is not burned"), t("Den gør knoglerne gennemsigtige", "It makes the bones transparent"), t("Den beskytter mod stråling", "It protects against radiation")], r: 0, x: t("Luft stopper lyden. Ultralyd bruger ikke ioniserende stråling.", "Air stops the sound. Ultrasound does not use ionising radiation.") }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.snitanatomi = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.snitanatomi = pick(LES, 1);
  OB.KAPITLER.push({ id: 'snitanatomi', nr: 'XXXVII', titel: 'Snitanatomi', klar: true, intro: 'Aksial, koronal og sagittal, bryst og overmave i snit og gråtoner i røntgen, CT, MR og ultralyd. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { snitanatomi: { titel: 'Sectional anatomy', intro: 'Axial, coronal and sagittal, chest and upper abdomen in section, and grey tones in radiography, CT, MRI and ultrasound. Own texts and drawings.' } });
})();
