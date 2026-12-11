// Origo · Kapitel XXXVIII: Nuklearmedicin og strålebehandling. Egne tekster og tegninger. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): Lex (nuklearmedicin, scintigrafi, SPECT-scanning, radioaktive lægemidler, strålebehandling), Sundhed.dk (strålebehandling og bivirkninger). Ingen tekst fra OpenStax.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-nuklear': { t: 'Nuklearmedicin', d: 'Sporstof, fordeling og måling med gammakamera, SPECT og PET.', src: 'img/d-nuklear.svg' },
    'd-straaleterapi': { t: 'Strålebehandling af kræft', d: 'Felter, fraktionering, brachyterapi og bivirkninger.', src: 'img/d-straaleterapi.svg' },
    'd-straaletyper': { t: 'Hvor kommer strålingen fra?', d: 'Røntgen og CT, nuklearmedicin og strålebehandling.', src: 'img/d-straaletyper.svg' }
  });
  const LES = [
    { nr: 'I', min: 9, plancher: ['d-nuklear'],
      titel: t('Nuklearmedicin: sporstof og scannere', 'Nuclear medicine: tracers and scanners'),
      intro: t('I nuklearmedicin kommer strålingen fra patienten. Her lærer du, hvordan sporstoffer og kameraer viser, hvordan organerne arbejder.', 'In nuclear medicine the radiation comes from the patient. Here you learn how tracers and cameras show how the organs work.'),
      afsnit: [
        { h: t('Princippet', 'The principle'),
          p: t('<p>Patienten får et <b>radioaktivt lægemiddel</b> (et sporstof), oftest sprøjtet ind i en blodåre. Sporstoffet optages i det væv, det er lavet til, og sender stråling ud. Et kamera måler strålingen <b>udefra</b>. Mens røntgen stråler gennem patienten, kommer strålingen i nuklearmedicin fra sporstoffet inde i patienten. Billedet viser derfor <b>funktion</b>, ikke kun udseende.</p>',
               '<p>The patient receives a <b>radioactive drug</b> (a tracer), most often injected into a vein. The tracer is taken up by the tissue it is made for and emits radiation. A camera measures the radiation <b>from outside</b>. Whereas X-rays pass through the patient, in nuclear medicine the radiation comes from the tracer inside the patient. The image therefore shows <b>function</b>, not just appearance.</p>') },
        { h: t('Scintigrafi, SPECT og PET', 'Scintigraphy, SPECT and PET'),
          p: t('<p>Et <b>gammakamera</b> giver et fladt billede, en <b>scintigrafi</b>. Roterer kameraet rundt om patienten, får man tværsnit, kaldet <b>SPECT</b>. Mange undersøgelser bruger technetium-99m. Hvis sporstoffet udsender <b>positroner</b>, bruger man en <b>PET</b>-scanner. Et kendt eksempel er FDG, et sukkerlignende sporstof, som viser, hvor sukker optages. Mange moderne scannere er kombineret med CT, så man ser funktion og anatomi samtidig.</p>',
               '<p>A <b>gamma camera</b> gives a flat image, a <b>scintigraphy</b>. If the camera rotates around the patient, you get cross-sections, called <b>SPECT</b>. Many examinations use technetium-99m. If the tracer emits <b>positrons</b>, a <b>PET</b> scanner is used. A well-known example is FDG, a sugar-like tracer that shows where sugar is taken up. Many modern scanners are combined with CT so that function and anatomy are seen together.</p>') },
        { h: t('Kort halveringstid', 'Short half-life'),
          p: t('<p>Til scintigrafi bruger man radioaktive stoffer med <b>kort halveringstid</b>. Radioaktiviteten falder derfor hurtigt, og stråledosis til patienten bliver lav. Nogle radioaktive stoffer bruges også til behandling, fx radioaktivt jod ved visse sygdomme i skjoldbruskkirtlen.</p>',
               '<p>Scintigraphy uses radioactive substances with a <b>short half-life</b>. The radioactivity therefore falls quickly and the dose to the patient is low. Some radioactive substances are also used for treatment, for instance radioactive iodine in certain thyroid diseases.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Patienten er selv en strålekilde i et stykke tid efter indsprøjtningen. Personalet følger stedets regler om afstand, tid og håndtering af affald og urin.</p>', '<p>The patient is a radiation source for a while after the injection. Staff follow the local rules on distance, time and handling of waste and urine.</p>'),
      quiz: [
        { q: t('Hvor kommer strålingen fra i nuklearmedicin?', 'Where does the radiation come from in nuclear medicine?'), a: [t('Fra sporstoffet inde i patienten', 'From the tracer inside the patient'), t('Fra et røntgenrør', 'From an X-ray tube'), t('Fra en magnet', 'From a magnet'), t('Fra en lydsender', 'From a sound transmitter')], r: 0, x: t('Kameraet måler udefra.', 'The camera measures from outside.') },
        { q: t('Hvad kaldes et fladt billede med gammakamera?', 'What is a flat image with a gamma camera called?'), a: [t('Scintigrafi', 'Scintigraphy'), t('PET', 'PET'), t('MR', 'MRI'), t('Ultralyd', 'Ultrasound')], r: 0, x: t('SPECT er tværsnit.', 'SPECT is cross-sections.') },
        { q: t('Hvad viser FDG-PET typisk?', 'What does FDG-PET typically show?'), a: [t('Hvor sukker optages', 'Where sugar is taken up'), t('Knoglens tæthed', 'Bone density'), t('Lungernes luft', 'Air in the lungs'), t('Blodtrykket', 'Blood pressure')], r: 0, x: t('FDG er et sukkerlignende sporstof.', 'FDG is a sugar-like tracer.') },
        { q: t('Hvorfor vælger man stoffer med kort halveringstid?', 'Why are substances with short half-life chosen?'), a: [t('Dosis til patienten bliver lav', 'The dose to the patient becomes low'), t('Billedet bliver sort', 'The image turns black'), t('Scanneren bliver billigere', 'The scanner gets cheaper'), t('Patienten skal blive længere', 'The patient must stay longer')], r: 0, x: t('Radioaktiviteten falder hurtigt.', 'The radioactivity falls quickly.') }
      ] },
    { nr: 'II', min: 9, plancher: ['d-straaleterapi'],
      titel: t('Strålebehandling af kræft', 'Radiotherapy for cancer'),
      intro: t('Strålebehandling bruger ioniserende stråling til at ødelægge kræftceller. Her lærer du, hvordan det virker, og hvorfor det gives i flere omgange.', 'Radiotherapy uses ionising radiation to destroy cancer cells. Here you learn how it works and why it is given in several sessions.'),
      afsnit: [
        { h: t('Hvad og hvordan', 'What and how'),
          p: t('<p>Strålebehandling er en <b>lokalbehandling</b>. Kun celler i det område, strålerne rettes mod, påvirkes. Omkring halvdelen af alle kræftpatienter får strålebehandling på et tidspunkt. Den mest anvendte teknik bruger en <b>lineær accelerator</b>, der laver røntgenstråler (fotoner) eller elektroner. Strålerne kommer fra flere retninger og mødes i svulsten, så dosis er størst dér og mindre i det omgivende væv.</p>',
               '<p>Radiotherapy is a <b>local treatment</b>. Only cells in the area the beams are aimed at are affected. About half of all cancer patients receive radiotherapy at some point. The most widely used technique uses a <b>linear accelerator</b>, which produces X-rays (photons) or electrons. The beams come from several directions and meet in the tumour, so the dose is greatest there and lower in the surrounding tissue.</p>') },
        { h: t('Hvorfor flere omgange?', 'Why several sessions?'),
          p: t('<p>Kræftceller er mere følsomme for stråling end normale celler, og normale celler kan bedre <b>reparere</b> sig selv. Behandlingen gives derfor som flere mindre doser over dage eller uger, kaldet <b>fraktioner</b>. Selve bestrålingen er smertefri og tager kun få minutter, men opstilling af patienten tager tid.</p>',
               '<p>Cancer cells are more sensitive to radiation than normal cells, and normal cells are better at <b>repairing</b> themselves. The treatment is therefore given as several smaller doses over days or weeks, called <b>fractions</b>. The irradiation itself is painless and takes only a few minutes, but positioning the patient takes time.</p>') },
        { h: t('Brachyterapi og bivirkninger', 'Brachytherapy and side effects'),
          p: t('<p>Ved <b>brachyterapi</b> placeres strålekilden tæt ved eller inde i svulsten, fx ved livmoderhalskræft eller prostatakræft. Bivirkninger kommer fra det væv, der er ramt. Ved behandling af hoved og hals er det især slimhinder, spytkirtler og hud. Træthed og kvalme er almindeligt. Bivirkninger under behandlingen er som regel forbigående, men der kan komme senfølger. Onkologen informerer om det enkelte forløb.</p>',
               '<p>In <b>brachytherapy</b> the radiation source is placed close to or inside the tumour, for example in cervical or prostate cancer. Side effects come from the tissue that is hit. In head and neck treatment it is mainly the mucous membranes, salivary glands and skin. Tiredness and nausea are common. Side effects during treatment are usually temporary, but late effects can occur. The oncologist informs about the individual course.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Hudpleje og mundpleje er vigtige under behandling i de berørte områder. Patienten følger altid de råd, afdelingen giver.</p>', '<p>Skin care and mouth care are important during treatment in the affected areas. The patient always follows the advice from the department.</p>'),
      quiz: [
        { q: t('Hvad er strålebehandling?', 'What is radiotherapy?'), a: [t('Lokalbehandling med ioniserende stråling', 'Local treatment with ionising radiation'), t('Behandling med lyd', 'Treatment with sound'), t('Behandling med magnet', 'Treatment with a magnet'), t('Behandling med lys alene', 'Treatment with light alone')], r: 0, x: t('Kun det bestrålede område påvirkes.', 'Only the irradiated area is affected.') },
        { q: t('Hvilken maskine bruges oftest?', 'Which machine is used most often?'), a: [t('Lineær accelerator', 'Linear accelerator'), t('Gammakamera', 'Gamma camera'), t('Ultralydsprobe', 'Ultrasound probe'), t('MR-scanner', 'MRI scanner')], r: 0, x: t('Den laver fotoner eller elektroner.', 'It produces photons or electrons.') },
        { q: t('Hvorfor gives strålingen i flere små doser?', 'Why is the radiation given in several small doses?'), a: [t('Normale celler kan reparere sig selv bedre end kræftceller', 'Normal cells repair themselves better than cancer cells'), t('Det er billigere', 'It is cheaper'), t('Strålerne bliver svagere', 'The beams get weaker'), t('Patienten kan lide det', 'The patient likes it')], r: 0, x: t('Det kaldes fraktionering.', 'This is called fractionation.') },
        { q: t('Hvad er brachyterapi?', 'What is brachytherapy?'), a: [t('Strålekilde tæt ved eller i svulsten', 'A radiation source close to or in the tumour'), t('Stråling udefra fra fem meters afstand', 'Radiation from outside at five metres'), t('En MR-scanning', 'An MRI scan'), t('En blodprøve', 'A blood test')], r: 0, x: t('Fx ved livmoderhals- og prostatakræft.', 'For instance in cervical and prostate cancer.') }
      ] },
    { nr: 'III', min: 8, plancher: ['d-straaletyper'],
      titel: t('Tre måder at bruge stråling på', 'Three ways of using radiation'),
      intro: t('Røntgen, nuklearmedicin og strålebehandling bruger alle stråling, men på tre forskellige måder. Her sammenligner du dem.', 'Radiography, nuclear medicine and radiotherapy all use radiation, but in three different ways. Here you compare them.'),
      afsnit: [
        { h: t('Hvor er kilden?', 'Where is the source?'),
          p: t('<p>Ved <b>røntgen og CT</b> er kilden uden for patienten, og strålen går gennem kroppen. Ved <b>nuklearmedicin</b> er kilden inde i patienten, og et kamera måler udefra. Ved <b>strålebehandling</b> er kilden en maskine eller en kilde tæt ved svulsten, og målet er at give en høj dosis til et lille område.</p>',
               '<p>In <b>radiography and CT</b> the source is outside the patient and the beam passes through the body. In <b>nuclear medicine</b> the source is inside the patient and a camera measures from outside. In <b>radiotherapy</b> the source is a machine or a source close to the tumour, and the aim is to give a high dose to a small area.</p>') },
        { h: t('Formål', 'Purpose'),
          p: t('<p>Røntgen og CT viser <b>anatomi</b>. Nuklearmedicin viser <b>funktion</b>. Strålebehandling <b>behandler</b>. Mange undersøgelser kombinerer metoderne, fx PET/CT, hvor funktion og anatomi ses i samme billede.</p>',
               '<p>Radiography and CT show <b>anatomy</b>. Nuclear medicine shows <b>function</b>. Radiotherapy <b>treats</b>. Many examinations combine the methods, for example PET/CT, where function and anatomy are seen in the same image.</p>') },
        { h: t('Fælles principper', 'Shared principles'),
          p: t('<p>Man bruger kun stråling, når gevinsten opvejer risikoen (<b>berettigelse</b>). Dosis holdes så lav som muligt uden at miste billedets eller behandlingens værdi (<b>optimering</b>). Personalet beskytter sig med <b>tid, afstand og afskærmning</b>. Patientens samtykke og rettigheder gælder altid.</p>',
               '<p>Radiation is used only when the benefit outweighs the risk (<b>justification</b>). The dose is kept as low as possible without losing the value of the image or treatment (<b>optimisation</b>). Staff protect themselves with <b>time, distance and shielding</b>. The patient\'s consent and rights always apply.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Radiografen kan arbejde i alle tre områder. Det samme grundprincip om berettigelse og optimering gælder overalt.</p>', '<p>The radiographer can work in all three areas. The same basic principle of justification and optimisation applies everywhere.</p>'),
      quiz: [
        { q: t('Hvor er strålekilden ved nuklearmedicin?', 'Where is the radiation source in nuclear medicine?'), a: [t('Inde i patienten', 'Inside the patient'), t('Uden for patienten', 'Outside the patient'), t('I rummets væg', 'In the wall of the room'), t('I kameraet', 'In the camera')], r: 0, x: t('Sporstoffet sender strålingen.', 'The tracer emits the radiation.') },
        { q: t('Hvad viser nuklearmedicin især?', 'What does nuclear medicine mainly show?'), a: [t('Funktion', 'Function'), t('Kun anatomi', 'Only anatomy'), t('Kun knogler', 'Only bones'), t('Hudens farve', 'The colour of the skin')], r: 0, x: t('Røntgen og CT viser især anatomi.', 'Radiography and CT mainly show anatomy.') },
        { q: t('Hvad er formålet med optimering?', 'What is the purpose of optimisation?'), a: [t('Lav dosis uden at miste værdien', 'Low dose without losing the value'), t('Højest mulig dosis', 'The highest possible dose'), t('At undgå samtykke', 'To avoid consent'), t('At gøre billedet større', 'To make the image larger')], r: 0, x: t('Det kaldes også ALARA-tankegangen.', 'It is also called the ALARA thinking.') },
        { q: t('Hvad menes med PET/CT?', 'What is meant by PET/CT?'), a: [t('Funktion og anatomi i samme billede', 'Function and anatomy in the same image'), t('To røntgenbilleder', 'Two X-ray images'), t('En blodprøve', 'A blood test'), t('En ultralydsundersøgelse', 'An ultrasound examination')], r: 0, x: t('Kombinationen giver mere information.', 'The combination gives more information.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.nuklear = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.nuklear = pick(LES, 1);
  OB.KAPITLER.push({ id: 'nuklear', nr: 'XXXVIII', titel: 'Nuklearmedicin og strålebehandling', klar: true, intro: 'Sporstoffer, gammakamera, SPECT og PET, strålebehandling af kræft og tre måder at bruge stråling på. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { nuklear: { titel: 'Nuclear medicine and radiotherapy', intro: 'Tracers, gamma camera, SPECT and PET, radiotherapy for cancer and three ways of using radiation. Own texts and drawings.' } });
})();
