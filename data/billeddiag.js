// Origo · Kapitel XXXVI: Billeddiagnostiske metoder. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): Lex (CT-scanning, MR-scanning, ultralydsscanning), Sundhed.dk (CT og kontraststoffer, MR-skanninger, ultralyd), Ugeskrift for Læger (UL i pædiatri). Ingen tekst fra OpenStax.
// Kapitlet er undervisning. Patientsikkerhed (MR-kontrolskema, kontraststof, graviditet) følger altid stedets procedurer og lægens beslutning.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-ct': { t: 'CT: tværsnit og Hounsfield-skalaen', d: 'Rotation, HU-skala, jodkontrast og forholdsregler.', src: 'img/d-ct.svg' },
    'd-mr': { t: 'MR: magnet og radiobølger', d: 'Princip, styrker, sikkerhed og kontrast.', src: 'img/d-mr.svg' },
    'd-metode': { t: 'Ultralyd og valg af metode', d: 'Ultralyd, sammenligning af røntgen, CT, MR og ultralyd.', src: 'img/d-metode.svg' }
  });
  const LES = [
    { nr: 'I', min: 10, plancher: ['d-ct'],
      titel: t('CT-scanning og kontraststof', 'CT scanning and contrast agents'),
      intro: t('CT giver tværsnitsbilleder af kroppen med røntgenstråler. Her lærer du princippet, skalaen og sikkerheden ved kontraststof.', 'CT gives cross-sectional images of the body with X-rays. Here you learn the principle, the scale and the safety of contrast agents.'),
      afsnit: [
        { h: t('Princippet', 'The principle'),
          p: t('<p>I en CT-maskine roterer et <b>røntgenrør</b> og tilsvarende <b>detektorer</b> omkring patienten. Computeren regner <b>tværsnitsbilleder</b>, som kan stables til 3D. CT bruger samme type røntgenstråler som almindelig røntgen, men dosis er højere, så berettigelsen vurderes omhyggeligt. Patienten skal ligge stille og ofte holde vejret for at undgå uskarphed.</p>',
               '<p>In a CT machine an <b>X-ray tube</b> and matching <b>detectors</b> rotate around the patient. The computer calculates <b>cross-sectional images</b>, which can be stacked into 3D. CT uses the same type of X-rays as ordinary radiography but the dose is higher, so justification is assessed carefully. The patient must lie still and often hold their breath to avoid blur.</p>') },
        { h: t('Hounsfield-enheder', 'Hounsfield units'),
          p: t('<p>Vævets tæthed angives i <b>Hounsfield-enheder (HU)</b>. Vand er 0, luft er −1000, bløddele ligger fra cirka −100 til +70, og meget hård knogle ligger over +1000. Radiologen kan vælge et "vindue", så netop det vævsområde, man vil se, fremhæves.</p>',
               '<p>Tissue density is given in <b>Hounsfield units (HU)</b>. Water is 0, air is −1000, soft tissues range from about −100 to +70, and very hard bone is above +1000. The radiologist can choose a "window" so that exactly the tissue range of interest is emphasised.</p>') },
        { h: t('Jodholdigt kontraststof', 'Iodinated contrast'),
          p: t('<p>Jodholdigt kontraststof sprøjtes i en blodåre og gør kar og væv lettere at adskille. Det udskilles med urinen, normalt næsten helt inden for 24 timer ved raske nyrer. Der spørges til <b>allergi</b>, tidligere kontrastreaktion og <b>nyrefunktion</b>. Ved eGFR under 30 skal man overveje en anden undersøgelse uden jodkontrast. Ved akut sygdom bestemmes nyrefunktionen inden for de seneste 7 dage. Der skal gå mindst 7 dage mellem to kontrastundersøgelser. Ved metformin følges lokal procedure. Følg altid stedets instruks.</p>',
               '<p>Iodinated contrast is injected into a vein and makes vessels and tissues easier to distinguish. It is excreted in the urine, normally almost completely within 24 hours with healthy kidneys. Patients are asked about <b>allergy</b>, previous contrast reaction and <b>kidney function</b>. With an eGFR below 30 another examination without iodinated contrast should be considered. In acute illness kidney function is determined within the last 7 days. There must be at least 7 days between two contrast examinations. With metformin local procedure is followed. Always follow the local instruction.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Forklar patienten, at kontraststoffet kan give en varm følelse, og at han eller hun skal sige til ved kløe, åndenød eller utilpashed.</p>', '<p>Explain to the patient that the contrast can give a feeling of warmth and that they must say so at once if they get itching, breathlessness or malaise.</p>'),
      quiz: [
        { q: t('Hvad er HU for vand?', 'What is HU for water?'), a: [t('0', '0'), t('−1000', '−1000'), t('+1000', '+1000'), t('+70', '+70')], r: 0, x: t('Luft er −1000, hård knogle over +1000.', 'Air is −1000, hard bone above +1000.') },
        { q: t('Hvilken stråling bruger CT?', 'What radiation does CT use?'), a: [t('Røntgenstråler', 'X-rays'), t('Lydbølger', 'Sound waves'), t('Radiobølger og magnet', 'Radio waves and magnet'), t('Ingen', 'None')], r: 0, x: t('Derfor er dosis højere end ved en almindelig optagelse.', 'So the dose is higher than for an ordinary exposure.') },
        { q: t('Hvad skal man tjekke inden jodholdigt kontraststof?', 'What must be checked before iodinated contrast?'), a: [t('Allergi, tidligere reaktion og nyrefunktion', 'Allergy, previous reaction and kidney function'), t('Kun patientens højde', 'Only the patient\'s height'), t('Kun skostørrelse', 'Only shoe size'), t('Intet', 'Nothing')], r: 0, x: t('Kontraststoffet udskilles gennem nyrerne.', 'The contrast is excreted through the kidneys.') },
        { q: t('Hvorfor skal patienten ofte holde vejret under en CT?', 'Why must the patient often hold their breath during CT?'), a: [t('For at undgå uskarpe billeder', 'To avoid blurred images'), t('For at spare strøm', 'To save power'), t('For at køle scanneren', 'To cool the scanner'), t('Det er ikke nødvendigt', 'It is not necessary')], r: 0, x: t('Bevægelse giver uskarphed.', 'Movement causes blur.') }
      ] },
    { nr: 'II', min: 10, plancher: ['d-mr'],
      titel: t('MR-scanning', 'MRI'),
      intro: t('MR giver detaljerede billeder af bløde væv uden ioniserende stråling, men kræver strenge sikkerhedsregler.', 'MRI gives detailed images of soft tissues without ionising radiation but requires strict safety rules.'),
      afsnit: [
        { h: t('Hvordan fungerer MR?', 'How does MRI work?'),
          p: t('<p>En MR-scanner består af en kraftig <b>magnet</b>, en <b>radiosender</b>, en <b>antenne</b> og en computer. Magnetfeltet retter brintatomerne i vand og fedt ind. Radiobølger slår dem ud af balance, og når bølgerne slås fra, falder atomerne tilbage og sender et signal, som antennen opfanger. Computeren danner billeder i mange planer. Forskellige teknikker (sekvenser) fremhæver forskellige væv.</p>',
               '<p>An MRI scanner consists of a strong <b>magnet</b>, a <b>radio transmitter</b>, an <b>antenna</b> and a computer. The magnetic field aligns the hydrogen atoms in water and fat. Radio waves knock them out of balance, and when the waves are switched off the atoms fall back and emit a signal picked up by the antenna. The computer builds images in many planes. Different techniques (sequences) emphasise different tissues.</p>') },
        { h: t('Styrker', 'Strengths'),
          p: t('<p>MR bruger <b>ingen ioniserende stråling</b>, og der er ikke påvist skadelige effekter af magnetfeltet og radiobølgerne. Derfor foretrækkes MR ofte til børn. MR er særligt god til bløde væv som hjerne, rygmarv, muskler, sener og ledbånd. Den skelner bedre mellem bløde væv end CT og ultralyd. Ulemperne er lang undersøgelsestid, støj og strenge regler for metal.</p>',
               '<p>MRI uses <b>no ionising radiation</b>, and no harmful effects of the magnetic field and radio waves have been shown. That is why MRI is often preferred for children. MRI is especially good for soft tissues such as brain, spinal cord, muscles, tendons and ligaments. It distinguishes soft tissue better than CT and ultrasound. The disadvantages are long examination time, noise and strict rules for metal.</p>') },
        { h: t('Sikkerhed og kontrast', 'Safety and contrast'),
          p: t('<p>Magnetfeltet er altid tændt og tiltrækker jernholdige genstande. Der må <b>ingen magnetiske genstande</b> komme ind i scannerrummet (nøgler, sakse, iltflasker, ståltøj, mobiltelefon). For hver patient udfyldes et <b>MR-kontrolskema</b>, og man spørger til implantater: pacemaker (visse typer er godkendt), insulinpumpe, clips i hjernen, høreimplantater og metalsplinter. Patienten får høreværn pga. støjen. Kontraststoffet er oftest <b>gadolinium</b>, og der udvises forsigtighed ved nyresygdom.</p>',
               '<p>The magnetic field is always on and attracts iron-containing objects. <b>No magnetic objects</b> may enter the scanner room (keys, scissors, oxygen cylinders, steel clothing, mobile phone). For each patient an <b>MRI safety questionnaire</b> is completed and implants are asked about: pacemaker (certain types are approved), insulin pump, clips in the brain, hearing implants and metal fragments. The patient gets ear protection because of the noise. The contrast is usually <b>gadolinium</b>, and caution is taken in kidney disease.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>MR-sikkerhed er ikke til forhandling. Er du i tvivl om en genstand eller et implantat, så kom ikke ind i rummet, og spørg den ansvarlige.</p>', '<p>MRI safety is non-negotiable. If you are in doubt about an object or an implant, do not enter the room and ask the person in charge.</p>'),
      quiz: [
        { q: t('Hvad giver signalet i MR?', 'What gives the signal in MRI?'), a: [t('Brintatomer i vand og fedt', 'Hydrogen atoms in water and fat'), t('Røntgenstråler', 'X-rays'), t('Lydbølger', 'Sound waves'), t('Jod', 'Iodine')], r: 0, x: t('Radiobølger og magnetfelt får dem til at sende et signal.', 'Radio waves and the magnetic field make them emit a signal.') },
        { q: t('Hvad bruger MR ikke?', 'What does MRI not use?'), a: [t('Ioniserende stråling', 'Ionising radiation'), t('Magnetfelt', 'A magnetic field'), t('Radiobølger', 'Radio waves'), t('En computer', 'A computer')], r: 0, x: t('Derfor foretrækkes den ofte til børn.', 'That is why it is often preferred for children.') },
        { q: t('Hvad skal udfyldes for hver patient før MR?', 'What must be completed for each patient before MRI?'), a: [t('Et MR-kontrolskema', 'An MRI safety questionnaire'), t('Et kørekort', 'A driving licence'), t('Et gavekort', 'A gift card'), t('Intet', 'Nothing')], r: 0, x: t('Det sikrer, at patienten ikke har farlige implantater.', 'It ensures the patient has no dangerous implants.') },
        { q: t('Hvilken genstand må ikke komme ind i scannerrummet?', 'Which object must not enter the scanner room?'), a: [t('Iltflaske af stål', 'A steel oxygen cylinder'), t('Papir', 'Paper'), t('Et plastikkrus', 'A plastic mug'), t('Et stykke tøj uden metal', 'A garment without metal')], r: 0, x: t('Magnetfeltet kan trække den ind med stor kraft.', 'The magnetic field can pull it in with great force.') }
      ] },
    { nr: 'III', min: 10, plancher: ['d-metode'],
      titel: t('Ultralyd og valg af metode', 'Ultrasound and choice of method'),
      intro: t('Ultralyd er skånsom og bruges overalt. Her lærer du princippet og sammenligner de fire metoder.', 'Ultrasound is gentle and used everywhere. Here you learn the principle and compare the four methods.'),
      afsnit: [
        { h: t('Ultralyd', 'Ultrasound'),
          p: t('<p>Et <b>lydhoved</b> (probe) med en piezoelektrisk krystal sender uhørlig lyd (cirka 3-20 MHz) ind i kroppen og opfanger <b>ekkoer</b> fra grænser mellem væv. Lydens hastighed i væv er cirka 1540 m/s, så ekkoets tid giver dybden, og styrken giver lysstyrken i billedet. Snitplanet afsøges mindst 16 gange i sekundet, så billedet er levende. Ultralyd har ingen ioniserende stråling og ingen kendte skadevirkninger, er relativt billig og kræver sjældent forberedelse. <b>Doppler</b> viser blodets strømning.</p>',
               '<p>A <b>transducer</b> (probe) with a piezoelectric crystal sends inaudible sound (about 3-20 MHz) into the body and picks up <b>echoes</b> from boundaries between tissues. The speed of sound in tissue is about 1540 m/s, so the echo time gives depth, and the strength gives brightness in the image. The section plane is scanned at least 16 times per second, so the image is live. Ultrasound has no ionising radiation and no known harmful effects, is relatively cheap and rarely requires preparation. <b>Doppler</b> shows blood flow.</p>') },
        { h: t('Begrænsninger', 'Limitations'),
          p: t('<p>Luft og knogle blokerer lyden, så ultralyd egner sig dårligt til lunger og indersiden af knogler og tarme fyldt med luft. Kvaliteten afhænger af den, der scanner, og af patientens bygning. Ultralyd bruges meget til mave, graviditet, hjerte, blodkar, led og børn.</p>',
               '<p>Air and bone block the sound, so ultrasound is poorly suited to lungs and the inside of bone and air-filled bowel. Quality depends on the operator and the patient\'s build. Ultrasound is widely used for the abdomen, pregnancy, heart, vessels, joints and children.</p>') },
        { h: t('Hvilken metode vælger man?', 'Which method is chosen?'),
          p: t('<p>Spørg først, hvad der skal besvares, og hvad der er mest skånsomt. <b>Røntgen</b>: knogler og lunger, hurtigt. <b>CT</b>: hurtig og god til akutte tilstande, knogler og lunger, men højere dosis. <b>MR</b>: bløde væv uden stråling, men tid og metalregler. <b>Ultralyd</b>: bløde organer og graviditet uden stråling. Hos børn vælges ofte ultralyd frem for CT ved mavelidelser for at undgå ioniserende stråling. Radiologen vurderer og beskriver billederne, og radiografen tager dem.</p>',
               '<p>First ask what must be answered and what is the gentlest way. <b>Radiography</b>: bones and lungs, quickly. <b>CT</b>: fast and good for acute conditions, bone and lungs, but a higher dose. <b>MRI</b>: soft tissue without radiation, but time and metal rules. <b>Ultrasound</b>: soft organs and pregnancy without radiation. In children ultrasound is often chosen over CT for abdominal disorders to avoid ionising radiation. The radiologist assesses and reports the images, and the radiographer takes them.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Bed om den mest skånsomme metode, der kan besvare spørgsmålet. En undersøgelse uden stråling er ikke altid den bedste, men den skal altid overvejes først.</p>', '<p>Ask for the gentlest method that can answer the question. An examination without radiation is not always the best, but it must always be considered first.</p>'),
      quiz: [
        { q: t('Hvad måler ultralydsapparatet for at bestemme dybden?', 'What does the ultrasound machine measure to determine depth?'), a: [t('Ekkoets tid', 'The echo time'), t('Patientens vægt', 'The patient\'s weight'), t('Rummets temperatur', 'The room temperature'), t('Hudfarven', 'The skin colour')], r: 0, x: t('Lydens hastighed i væv kendes.', 'The speed of sound in tissue is known.') },
        { q: t('Hvad blokerer ultralyd?', 'What blocks ultrasound?'), a: [t('Luft og knogle', 'Air and bone'), t('Vand', 'Water'), t('Blødt væv', 'Soft tissue'), t('Blod', 'Blood')], r: 0, x: t('Derfor er lunger vanskelige at undersøge med ultralyd.', 'That is why lungs are difficult to examine with ultrasound.') },
        { q: t('Hvilke to metoder bruger ikke ioniserende stråling?', 'Which two methods do not use ionising radiation?'), a: [t('MR og ultralyd', 'MRI and ultrasound'), t('CT og røntgen', 'CT and radiography'), t('CT og MR', 'CT and MRI'), t('Røntgen og ultralyd', 'Radiography and ultrasound')], r: 0, x: t('Røntgen og CT bruger røntgenstråler.', 'Radiography and CT use X-rays.') },
        { q: t('Hvilken metode vælges ofte til børn med mavelidelse?', 'Which method is often chosen for children with abdominal disorders?'), a: [t('Ultralyd', 'Ultrasound'), t('CT', 'CT'), t('Ingen undersøgelse', 'No examination'), t('Gennemlysning hver gang', 'Fluoroscopy every time')], r: 0, x: t('For at undgå ioniserende stråling.', 'To avoid ionising radiation.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.billeddiag = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.billeddiag = pick(LES, 1);
  OB.KAPITLER.push({ id: 'billeddiag', nr: 'XXXVI', titel: 'Billeddiagnostiske metoder', klar: true, intro: 'CT og kontraststof, MR og sikkerhed, ultralyd og valg af metode. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { billeddiag: { titel: 'Diagnostic imaging methods', intro: 'CT and contrast agents, MRI and safety, ultrasound and choice of method. Own texts and drawings.' } });
})();
