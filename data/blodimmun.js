// Origo · Kapitel XXXI: Blod og immunsystem. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): Sundhed.dk (hæmoglobin, immunsystemet, blodtyper/AB0, rhesus), Lex (blodtyper, immunitet). Danske Hb-referenceintervaller siden 2013 (kvinder 117-153 g/L, mænd 134-170 g/L). Ingen tekst fra OpenStax.
// Referenceintervaller kan afvige mellem laboratorier. Brug altid laboratoriets eget svar. Kapitlet er undervisning, ikke diagnostik.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-blodceller': { t: 'Blodets bestanddele', d: 'Plasma, røde og hvide blodlegemer og blodplader.', src: 'img/d-blodceller.svg' },
    'd-immun': { t: 'Immunsystemet: medfødt og erhvervet', d: 'Hurtigt og bredt mod langsomt, målrettet og med hukommelse.', src: 'img/d-immun.svg' },
    'd-blodtype': { t: 'Blodtyper og transfusion', d: 'ABO, RhD, antigener og antistoffer.', src: 'img/d-blodtype.svg' }
  });
  const LES = [
    { nr: 'I', min: 9, plancher: ['d-blodceller'],
      titel: t('Blodets celler og hæmoglobin', 'Blood cells and haemoglobin'),
      intro: t('Blod er et flydende væv. Her lærer du dets dele, hvad de gør, og hvad en blodprøve kan fortælle.', 'Blood is a fluid tissue. Here you learn its parts, what they do, and what a blood test can tell you.'),
      afsnit: [
        { h: t('Plasma og celler', 'Plasma and cells'),
          p: t('<p>Blod består af <b>plasma</b> (væske med vand, proteiner som albumin og antistoffer, salte, hormoner og næringsstoffer) og <b>celler</b>: røde blodlegemer, hvide blodlegemer og blodplader. Cellerne udgør cirka 45 % af blodets volumen. Den andel hedder <b>hæmatokrit</b>. Alle blodceller dannes i knoglemarven.</p>',
               '<p>Blood consists of <b>plasma</b> (fluid with water, proteins such as albumin and antibodies, salts, hormones and nutrients) and <b>cells</b>: red cells, white cells and platelets. The cells make up about 45% of blood volume. That share is the <b>haematocrit</b>. All blood cells are made in the bone marrow.</p>') },
        { h: t('Røde blodlegemer og hæmoglobin', 'Red cells and haemoglobin'),
          p: t('<p><b>Erytrocytter</b> har ingen kerne og er fyldt med <b>hæmoglobin</b>, et jernholdigt protein, der binder ilt i lungerne og afgiver det i vævene. Hæmoglobin hjælper også med at transportere kuldioxid. De lever cirka 120 dage. I Danmark er normalområdet for voksne siden 2013 cirka 117-153 g/L for kvinder og 134-170 g/L for mænd (laboratorierne angiver ofte mmol/L). Lav værdi er <b>anæmi</b> (blodmangel). Symptomer er træthed, hjertebanken, svimmelhed og åndenød.</p>',
               '<p><b>Erythrocytes</b> have no nucleus and are filled with <b>haemoglobin</b>, an iron-containing protein that binds oxygen in the lungs and releases it in the tissues. Haemoglobin also helps carry carbon dioxide. They live about 120 days. In Denmark, since 2013 the normal range for adults is about 117-153 g/L for women and 134-170 g/L for men (laboratories often report mmol/L). A low value is <b>anaemia</b>. Symptoms are tiredness, palpitations, dizziness and breathlessness.</p>') },
        { h: t('Hvide blodlegemer og blodplader', 'White cells and platelets'),
          p: t('<p><b>Leukocytterne</b> er immunsystemets celler: granulocytter (især neutrofile, der æder bakterier), lymfocytter (T- og B-celler) og monocytter (bliver til makrofager og dendritceller). Højt antal ses ofte ved infektion, lavt ved fx visse behandlinger. <b>Trombocytter</b> er små cellefragmenter, der hjælper blodet med at størkne.</p>',
               '<p><b>Leukocytes</b> are the cells of the immune system: granulocytes (especially neutrophils, which eat bacteria), lymphocytes (T and B cells) and monocytes (become macrophages and dendritic cells). A high count is often seen in infection, a low one with certain treatments. <b>Thrombocytes</b> are small cell fragments that help blood clot.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>En enkelt værdi er sjældent nok. Læs hæmoglobin sammen med de øvrige blodprøver og patientens tilstand. Efter en stor akut blødning kan Hb først falde efter nogle timer.</p>', '<p>A single value is rarely enough. Read haemoglobin together with the other blood tests and the patient\'s condition. After a large acute bleed, Hb may only fall after some hours.</p>'),
      quiz: [
        { q: t('Hvad binder hæmoglobin?', 'What does haemoglobin bind?'), a: [t('Ilt', 'Oxygen'), t('Calcium', 'Calcium'), t('Insulin', 'Insulin'), t('Albumin', 'Albumin')], r: 0, x: t('Det sidder i de røde blodlegemer.', 'It sits in the red cells.') },
        { q: t('Hvor dannes blodcellerne?', 'Where are blood cells made?'), a: [t('I knoglemarven', 'In the bone marrow'), t('I leveren hos voksne', 'In the liver in adults'), t('I nyrerne', 'In the kidneys'), t('I milten alene', 'In the spleen alone')], r: 0, x: t('T-cellerne modnes dog i thymus.', 'T cells mature in the thymus though.') },
        { q: t('Hvad er anæmi?', 'What is anaemia?'), a: [t('For lavt hæmoglobin (blodmangel)', 'Too low haemoglobin'), t('For højt blodtryk', 'Too high blood pressure'), t('For mange blodplader', 'Too many platelets'), t('En infektion', 'An infection')], r: 0, x: t('Giver fx træthed og åndenød.', 'Gives for example tiredness and breathlessness.') },
        { q: t('Hvilke celler hjælper blodet med at størkne?', 'Which cells help blood to clot?'), a: [t('Trombocytter (blodplader)', 'Thrombocytes (platelets)'), t('Erytrocytter', 'Erythrocytes'), t('NK-celler', 'NK cells'), t('Makrofager', 'Macrophages')], r: 0, x: t('De klumper sig sammen ved et sår.', 'They clump together at a wound.') }
      ] },
    { nr: 'II', min: 9, plancher: ['d-immun'],
      titel: t('Immunsystemet', 'The immune system'),
      intro: t('Immunsystemet beskytter mod mikrober og overvåger kroppens egne celler. Det er delt i et medfødt og et erhvervet forsvar.', 'The immune system protects against microbes and monitors the body\'s own cells. It is divided into an innate and an acquired defence.'),
      afsnit: [
        { h: t('Medfødt immunforsvar', 'Innate immunity'),
          p: t('<p>Det <b>medfødte</b> system reagerer hurtigt og ens mod mange slags mikrober. Det omfatter barrierer (hud, slimhinder), <b>fagocytter</b> (neutrofile granulocytter og makrofager, der æder mikrober), <b>NK-celler</b> (dræber inficerede eller forandrede celler), komplementsystemet og betændelsesreaktionen med feber. Det har ingen specifik hukommelse.</p>',
               '<p>The <b>innate</b> system reacts quickly and in the same way to many kinds of microbes. It includes barriers (skin, mucous membranes), <b>phagocytes</b> (neutrophils and macrophages, which eat microbes), <b>NK cells</b> (kill infected or altered cells), the complement system and the inflammatory reaction with fever. It has no specific memory.</p>') },
        { h: t('Erhvervet immunforsvar', 'Acquired immunity'),
          p: t('<p>Det <b>erhvervede</b> system består af lymfocytter og virker målrettet mod et bestemt antigen, men er langsommere første gang. <b>Antigenpræsenterende celler</b> viser et stykke af mikroben for <b>T-cellerne</b>. T-hjælperceller styrer forsvaret, T-dræberceller dræber inficerede celler. <b>B-cellerne</b> bliver til plasmaceller og producerer <b>antistoffer</b>. Efter infektionen bliver der <b>hukommelsesceller</b>, så svaret næste gang er hurtigere og kraftigere. Kun dette system har immunologisk hukommelse.</p>',
               '<p>The <b>acquired</b> system consists of lymphocytes and works specifically against one antigen, but is slower the first time. <b>Antigen-presenting cells</b> show a piece of the microbe to the <b>T cells</b>. Helper T cells coordinate the defence, cytotoxic T cells kill infected cells. <b>B cells</b> become plasma cells and produce <b>antibodies</b>. After the infection <b>memory cells</b> remain, so the response next time is faster and stronger. Only this system has immunological memory.</p>') },
        { h: t('Vaccine, allergi og autoimmunitet', 'Vaccine, allergy and autoimmunity'),
          p: t('<p>En <b>vaccine</b> træner det erhvervede system, så man får hukommelsesceller uden at blive syg. Ved <b>allergi</b> reagerer systemet kraftigt på et ufarligt stof. Ved <b>autoimmun sygdom</b> angriber det kroppens egne celler. Ved nedsat immunforsvar (fx medicin, kræftbehandling) er infektionsrisikoen større, så hygiejne og smittebeskyttelse er vigtigt (se kapitlerne om hygiejne og mikrobiologi).</p>',
               '<p>A <b>vaccine</b> trains the acquired system so you get memory cells without becoming ill. In <b>allergy</b> the system reacts strongly to a harmless substance. In <b>autoimmune disease</b> it attacks the body\'s own cells. With a weakened immune system (for example medication, cancer treatment) the risk of infection is higher, so hygiene and infection protection are important (see the chapters on hygiene and microbiology).</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Ved feber hos en patient med nedsat immunforsvar kan en infektion udvikle sig hurtigt. Meld videre tidligt. Se også kapitlet om akut sygdom.</p>', '<p>With fever in a patient with weakened immunity an infection can progress quickly. Report early. See also the chapter on acute illness.</p>'),
      quiz: [
        { q: t('Hvilket system har immunologisk hukommelse?', 'Which system has immunological memory?'), a: [t('Det erhvervede', 'The acquired'), t('Det medfødte', 'The innate'), t('Begge lige meget', 'Both equally'), t('Ingen', 'Neither')], r: 0, x: t('Det består af B- og T-celler.', 'It consists of B and T cells.') },
        { q: t('Hvilke celler producerer antistoffer?', 'Which cells produce antibodies?'), a: [t('Plasmaceller (fra B-celler)', 'Plasma cells (from B cells)'), t('Blodplader', 'Platelets'), t('Røde blodlegemer', 'Red cells'), t('NK-celler', 'NK cells')], r: 0, x: t('T-hjælperceller hjælper B-cellerne.', 'Helper T cells help the B cells.') },
        { q: t('Hvad gør en NK-celle?', 'What does an NK cell do?'), a: [t('Dræber inficerede eller forandrede celler', 'Kills infected or altered cells'), t('Danner antistoffer', 'Makes antibodies'), t('Transporterer ilt', 'Transports oxygen'), t('Størkner blodet', 'Clots blood')], r: 0, x: t('Den hører til det medfødte system.', 'It belongs to the innate system.') },
        { q: t('Hvordan virker en vaccine?', 'How does a vaccine work?'), a: [t('Den træner det erhvervede system uden sygdom', 'It trains the acquired system without illness'), t('Den dræber alle bakterier', 'It kills all bacteria'), t('Den erstatter antistoffer permanent', 'It permanently replaces antibodies'), t('Den slukker for immunsystemet', 'It switches off the immune system')], r: 0, x: t('Der dannes hukommelsesceller.', 'Memory cells are formed.') }
      ] },
    { nr: 'III', min: 9, plancher: ['d-blodtype'],
      titel: t('Blodtyper og transfusion', 'Blood groups and transfusion'),
      intro: t('Blodtypen afgør, hvilket blod en patient kan få. Fejl i transfusion kan være livstruende.', 'The blood group decides which blood a patient can receive. Transfusion errors can be life-threatening.'),
      afsnit: [
        { h: t('ABO og RhD', 'ABO and RhD'),
          p: t('<p>Blodtyper er arvelige strukturer (<b>antigener</b>) på de røde blodlegemers overflade. De vigtigste systemer er <b>AB0</b> (A, B, AB og 0) og <b>Rhesus</b> (RhD-positiv eller -negativ). I Danmark er cirka 44 % type A, 42 % type 0, 10 % type B og 4 % type AB, og cirka 85 % er RhD-positive. Man har i plasmaet antistoffer mod de AB0-antigener, man selv mangler.</p>',
               '<p>Blood groups are inherited structures (<b>antigens</b>) on the surface of red cells. The most important systems are <b>ABO</b> (A, B, AB and O) and <b>Rhesus</b> (RhD positive or negative). In Denmark about 44% are type A, 42% type O, 10% type B and 4% type AB, and about 85% are RhD positive. In the plasma you have antibodies against the ABO antigens you lack yourself.</p>') },
        { h: t('Transfusion', 'Transfusion'),
          p: t('<p>Ved transfusion skal donorens røde blodlegemer være forligelige med modtagerens blodtype. Uforligeligt blod kan give en alvorlig <b>transfusionsreaktion</b>. Derfor kontrolleres patientens identitet, blodtype og posens mærkning altid efter lokale procedurer, ofte af to personer ved sengen. Hvis patienten får feber, kulderystelser, rygsmerter, åndenød, udslæt eller lavt blodtryk under transfusionen, stoppes den straks, og læge tilkaldes. Blodtype 0 RhD-negativ kan bruges i akut nød, hvis der ikke er tid til at bestemme blodtype.</p>',
               '<p>In a transfusion the donor\'s red cells must be compatible with the recipient\'s blood group. Incompatible blood can cause a serious <b>transfusion reaction</b>. That is why the patient\'s identity, blood group and the bag labelling are always checked according to local procedures, often by two people at the bedside. If the patient develops fever, chills, back pain, breathlessness, rash or low blood pressure during transfusion, it is stopped immediately and a doctor is called. Group O RhD-negative can be used in an emergency if there is no time to determine the blood group.</p>') },
        { h: t('Graviditet og rhesus', 'Pregnancy and rhesus'),
          p: t('<p>Kvinder kan danne blodtypeantistoffer under fødsler eller aborter, fordi fosterblod kan komme over til moderen. Især Rhesus-systemet giver problemer, hvis en RhD-negativ mor bærer et RhD-positivt barn. Det forebygges med <b>anti-D</b>-behandling efter dansk praksis. Det styres af jordemødre og læger.</p>',
               '<p>Women can form blood group antibodies during births or miscarriages because fetal blood can pass to the mother. The Rhesus system especially causes problems if an RhD-negative mother carries an RhD-positive baby. It is prevented with <b>anti-D</b> treatment according to Danish practice. Midwives and doctors manage this.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Bloddonor og transfusion kræver nøjagtighed. Brug aldrig hukommelsen til at kontrollere en blodpose. Følg lokale procedurer, hver gang.</p>', '<p>Blood donation and transfusion require accuracy. Never use memory to check a blood bag. Follow local procedures every time.</p>'),
      quiz: [
        { q: t('Hvilke to blodtypesystemer er klinisk vigtigst?', 'Which two blood group systems are clinically most important?'), a: [t('AB0 og Rhesus (RhD)', 'ABO and Rhesus (RhD)'), t('Kun AB0', 'ABO only'), t('Kun Rhesus', 'Rhesus only'), t('Hæmoglobin og albumin', 'Haemoglobin and albumin')], r: 0, x: t('Der findes mange flere, men de to er vigtigst.', 'There are many more, but these two matter most.') },
        { q: t('Hvilken blodtype er mest almindelig i Danmark (sammen med 0)?', 'Which blood group is most common in Denmark (along with O)?'), a: [t('A', 'A'), t('AB', 'AB'), t('B', 'B'), t('Ingen af dem', 'None of them')], r: 0, x: t('Cirka 44 % har A og 42 % har 0.', 'About 44% have A and 42% have O.') },
        { q: t('Hvad gør du, hvis en patient får feber og kulderystelser under en transfusion?', 'What do you do if a patient gets fever and chills during a transfusion?'), a: [t('Stopper transfusionen og tilkalder læge', 'Stop the transfusion and call a doctor'), t('Fortsætter og giver mere væske', 'Continue and give more fluid'), t('Venter en time', 'Wait an hour'), t('Skruer op for hastigheden', 'Increase the speed')], r: 0, x: t('Det kan være en transfusionsreaktion.', 'It can be a transfusion reaction.') },
        { q: t('Hvorfor kontrolleres blodposen ved sengen?', 'Why is the blood bag checked at the bedside?'), a: [t('For at undgå forveksling og uforligeligt blod', 'To avoid mix-ups and incompatible blood'), t('Fordi posen skal være varm', 'Because the bag must be warm'), t('Det er kun en formalitet', 'It is only a formality'), t('For at spare tid', 'To save time')], r: 0, x: t('Identitet og blodtype kontrolleres altid.', 'Identity and blood group are always checked.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.blodimmun = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.blodimmun = pick(LES, 1);
  OB.KAPITLER.push({ id: 'blodimmun', nr: 'XXXI', titel: 'Blod og immunsystem', klar: true, intro: 'Blodets celler og hæmoglobin, immunsystemet og blodtyper med transfusion. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { blodimmun: { titel: 'Blood and the immune system', intro: 'Blood cells and haemoglobin, the immune system, and blood groups with transfusion. Own texts and drawings.' } });
})();
