// Origo · Kapitel XXII: Vitale tegn og observation. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): almindelig klinisk praksis og lærebøger i sygepleje som baggrund, samt de lokale retningslinjer, man selv skal følge.
// Kapitlet er undervisning. Grænseværdier, målemetoder og meldekriterier aftales på den enkelte arbejdsplads og kan afvige. Følg altid stedets instruks.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-puls-tryk': { t: 'Pulsen og blodtrykket', d: 'Hvad de måler, og hvordan du observerer og melder.', src: 'img/d-puls-tryk.svg' },
    'd-tre-tegn': { t: 'Temperatur, vejrtrækning og bevidsthed', d: 'Tre hurtige tegn og hvorfor udviklingen over tid tæller.', src: 'img/d-tre-tegn.svg' },
    'd-sbar': { t: 'At melde videre: SBAR', d: 'Situation, baggrund, aktuelt og anbefaling.', src: 'img/d-sbar.svg' }
  });
  const LES = [
    { nr: 'I', min: 8, plancher: ['d-puls-tryk'],
      titel: t('Puls og blodtryk', 'Pulse and blood pressure'),
      intro: t('Puls og blodtryk fortæller, hvordan hjertet og kredsløbet klarer sig lige nu.', 'Pulse and blood pressure tell you how the heart and circulation are coping right now.'),
      afsnit: [
        { h: t('Puls', 'Pulse'),
          p: t('<p>Pulsen er antallet af hjerteslag pr. minut. Du mærker den, hvor en arterie ligger tæt på huden, fx ved håndleddet. Vurder <b>frekvens</b>, <b>regelmæssighed</b> og <b>styrke</b>. Er pulsen uregelmæssig, tælles den i et helt minut. Både meget hurtig og meget langsom puls skal tages alvorligt, især hvis patienten samtidig har symptomer som svimmelhed, brystsmerter eller åndenød.</p>',
               '<p>The pulse is the number of heartbeats per minute. You feel it where an artery lies close to the skin, for example at the wrist. Assess <b>rate</b>, <b>regularity</b> and <b>strength</b>. If the pulse is irregular, count for a full minute. Both a very fast and a very slow pulse must be taken seriously, especially if the patient also has symptoms such as dizziness, chest pain or shortness of breath.</p>') },
        { h: t('Blodtryk', 'Blood pressure'),
          p: t('<p>Blodtrykket er trykket i arterierne. Det angives med to tal: det <b>øvre</b> (når hjertet trækker sig sammen) og det <b>nedre</b> (når hjertet hviler). Det måles med manchet på overarmen. Patienten skal sidde eller ligge roligt, før du måler, og manchetten skal have den rette størrelse, ellers bliver målingen forkert. Lavt blodtryk kan give svimmelhed og besvimelse, og højt blodtryk giver ofte ingen symptomer, men belaster hjertet og karrene over tid.</p>',
               '<p>Blood pressure is the pressure in the arteries. It is given as two numbers: the <b>upper</b> (when the heart contracts) and the <b>lower</b> (when the heart rests). It is measured with a cuff on the upper arm. The patient should sit or lie quietly before you measure, and the cuff must be the right size, otherwise the reading will be wrong. Low blood pressure can cause dizziness and fainting, and high blood pressure often gives no symptoms but strains the heart and vessels over time.</p>') },
        { h: t('Hvad påvirker målingerne?', 'What affects the measurements?'),
          p: t('<p>Aktivitet, smerte, angst, kulde, kaffe, medicin og sygdom kan ændre puls og blodtryk. Børn og ældre har andre udgangspunkter end unge voksne. Derfor sammenlignes målingen med patientens egne tidligere værdier og med stedets aftalte grænser. Noter altid værdi, tidspunkt og hvordan patienten havde det.</p>',
               '<p>Activity, pain, anxiety, cold, coffee, medication and illness can change pulse and blood pressure. Children and older people have different starting points than young adults. So the reading is compared with the patient\'s own earlier values and with the limits agreed locally. Always record the value, the time and how the patient was feeling.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Et enkelt tal fortæller sjældent hele historien. En patient, hvis puls stiger og blodtryk falder over nogle timer, kan være i gang med at blive dårligere, selv om hver enkelt måling ser acceptabel ud. Følg udviklingen.</p>',
               '<p>A single number rarely tells the whole story. A patient whose pulse rises and blood pressure falls over a few hours may be getting worse, even though each single reading looks acceptable. Follow the trend.</p>'),
      quiz: [
        { q: t('Hvordan tælles en uregelmæssig puls?', 'How is an irregular pulse counted?'), a: [t('I et helt minut', 'For a full minute'), t('I 5 sekunder', 'For 5 seconds'), t('Kun ved aflæsning på apparat', 'Only by reading a device'), t('Slet ikke', 'Not at all')], r: 0, x: t('Uregelmæssig puls kræver længere tælletid.', 'An irregular pulse needs a longer counting time.') },
        { q: t('Hvad er det øvre tal i et blodtryk?', 'What is the upper number in a blood pressure?'), a: [t('Trykket, når hjertet trækker sig sammen', 'The pressure when the heart contracts'), t('Trykket, når hjertet hviler', 'The pressure when the heart rests'), t('Pulsens frekvens', 'The pulse rate'), t('Vejrtrækningens frekvens', 'The breathing rate')], r: 0, x: t('Det nedre tal er trykket, når hjertet hviler.', 'The lower number is the pressure when the heart rests.') },
        { q: t('Hvad kan give en forkert blodtryksmåling?', 'What can give a wrong blood pressure reading?'), a: [t('En manchet i forkert størrelse', 'A cuff of the wrong size'), t('At patienten sidder roligt', 'The patient sitting quietly'), t('At måle på overarmen', 'Measuring on the upper arm'), t('At notere tidspunktet', 'Noting the time')], r: 0, x: t('Størrelsen og patientens ro betyder noget.', 'Size and the patient\'s calm both matter.') },
        { q: t('Hvad er ofte vigtigere end et enkelt tal?', 'What is often more important than a single number?'), a: [t('Udviklingen over tid', 'The development over time'), t('Pulsens farve', 'The colour of the pulse'), t('Målingens tidspunkt alene', 'The time of the reading alone'), t('Apparatets mærke', 'The make of the device')], r: 0, x: t('En ændring kan vise, at patienten bliver dårligere.', 'A change can show that the patient is getting worse.') }
      ] },

    { nr: 'II', min: 8, plancher: ['d-tre-tegn'],
      titel: t('Temperatur, vejrtrækning og bevidsthed', 'Temperature, breathing and consciousness'),
      intro: t('Tre tegn, du kan vurdere hurtigt, og som ofte ændrer sig først, når en patient bliver dårligere.', 'Three signs you can assess quickly, and which often change first when a patient gets worse.'),
      afsnit: [
        { h: t('Temperatur', 'Temperature'),
          p: t('<p>Kroppens temperatur holdes inden for et snævert område. <b>Feber</b> ses ofte ved infektion, men kan også skyldes andre ting. <b>For lav temperatur</b> kan også være alvorligt, især hos ældre, nyfødte og ved alvorlig infektion. Målemetode og sted aftales lokalt, fordi værdierne afhænger af, hvor der måles. Spørg også til kulderystelser og hvordan patienten har det.</p>',
               '<p>Body temperature is kept within a narrow range. <b>Fever</b> is often seen with infection but can have other causes. <b>Too low a temperature</b> can also be serious, especially in older people, newborns and in severe infection. Method and site are agreed locally, because values depend on where they are measured. Also ask about chills and how the patient feels.</p>') },
        { h: t('Vejrtrækning', 'Breathing'),
          p: t('<p>Tæl <b>frekvensen</b> i et helt minut uden at patienten ved det, ellers ændres den. Se også på <b>dybde</b>, <b>anstrengelse</b> (bruger patienten hjælpemuskler eller kan ikke tale i hele sætninger?), <b>lyd</b> og farve. En ændret vejrtrækning er ofte et af de tidligste tegn på, at en patient bliver dårligere, og den bliver tit glemt.</p>',
               '<p>Count the <b>rate</b> for a full minute without the patient knowing, otherwise it changes. Also look at <b>depth</b>, <b>effort</b> (is the patient using accessory muscles or unable to speak in full sentences?), <b>sound</b> and colour. A changed breathing pattern is often one of the earliest signs that a patient is getting worse, and it is often forgotten.</p>') },
        { h: t('Bevidsthed', 'Consciousness'),
          p: t('<p>Vurder, om patienten er <b>vågen, klar og orienteret</b>: ved patienten, hvem han eller hun er, hvor og hvornår? Ny forvirring, usædvanlig søvnighed eller uro er alvorlige tegn, især hos ældre, hvor det kan være det første tegn på infektion, lavt blodsukker eller anden alvorlig sygdom. Sig det med det samme.</p>',
               '<p>Assess whether the patient is <b>awake, alert and orientated</b>: does the patient know who they are, where and when? New confusion, unusual drowsiness or restlessness are serious signs, especially in older people, where it can be the first sign of infection, low blood sugar or other serious illness. Tell someone immediately.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Mange steder bruger man en samlet <b>tidlig varslingsscore</b>, hvor puls, blodtryk, vejrtrækning, temperatur, iltmætning og bevidsthed får point, og den samlede score afgør, hvem der skal tilkaldes og hvor hurtigt. Du skal kende stedets skema og vide, hvad du gør ved en høj score.</p>',
               '<p>Many places use a combined <b>early warning score</b>, where pulse, blood pressure, breathing, temperature, oxygen saturation and consciousness are given points, and the total decides who should be called and how quickly. You must know the local chart and what to do with a high score.</p>'),
      quiz: [
        { q: t('Hvor længe tælles vejrtrækningsfrekvensen?', 'For how long is the breathing rate counted?'), a: [t('I et helt minut', 'For a full minute'), t('I 5 sekunder', 'For 5 seconds'), t('Det behøver man ikke', 'It is not necessary'), t('Kun om natten', 'Only at night')], r: 0, x: t('Helst uden at patienten ved, at du tæller.', 'Preferably without the patient knowing you are counting.') },
        { q: t('Hvad kan ny forvirring hos en ældre patient være tegn på?', 'What can new confusion in an older patient be a sign of?'), a: [t('Fx infektion eller lavt blodsukker', 'For example infection or low blood sugar'), t('Almindelig alderdom, som man ikke gør noget ved', 'Normal ageing that needs no action'), t('At patienten har sovet for meget', 'That the patient has slept too much'), t('At værelset er for lyst', 'That the room is too bright')], r: 0, x: t('Det skal meldes straks.', 'It must be reported immediately.') },
        { q: t('Er for lav temperatur noget, man kan ignorere?', 'Can too low a temperature be ignored?'), a: [t('Nej, den kan også være alvorlig', 'No, it can also be serious'), t('Ja, kun feber tæller', 'Yes, only fever counts'), t('Ja, hvis patienten ser rask ud', 'Yes, if the patient looks well'), t('Kun hos børn', 'Only in children')], r: 0, x: t('Det gælder især ældre, nyfødte og ved alvorlig infektion.', 'This applies especially to older people, newborns and severe infection.') },
        { q: t('Hvad er en tidlig varslingsscore?', 'What is an early warning score?'), a: [t('Point for flere tegn, der samlet viser, hvem der skal tilkaldes', 'Points for several signs that together show who should be called'), t('En score for patientens tilfredshed', 'A score for patient satisfaction'), t('En test af hukommelsen', 'A memory test'), t('En blodprøve', 'A blood test')], r: 0, x: t('Skemaet er forskelligt fra sted til sted.', 'The chart differs from place to place.') }
      ] },

    { nr: 'III', min: 8, plancher: ['d-sbar'],
      titel: t('Observér, notér og meld videre', 'Observe, record and report'),
      intro: t('At måle er kun halvdelen. Den anden halvdel er at se, notere og få beskeden frem til den rette.', 'Measuring is only half of it. The other half is seeing, recording and getting the message to the right person.'),
      afsnit: [
        { h: t('Se, lyt og spørg', 'Look, listen and ask'),
          p: t('<p>Før du tager en måling, har du allerede observeret meget: hudfarve, ansigtsudtryk, hvordan patienten trækker vejret, bevæger sig og taler. Spørg, hvordan patienten har det. Mange ændringer opdages af dem, der er tæt på patienten og kender, hvordan vedkommende plejer at være. Din fornemmelse af, at noget er galt, skal tages alvorligt og meldes, også når tallene ser fine ud.</p>',
               '<p>Before you take a measurement you have already observed a lot: skin colour, facial expression, how the patient breathes, moves and speaks. Ask how the patient feels. Many changes are noticed by those who are close to the patient and know how they normally are. Your sense that something is wrong must be taken seriously and reported, even when the numbers look fine.</p>') },
        { h: t('Notér', 'Record'),
          p: t('<p>Det, der ikke er skrevet ned, kan ikke følges. Notér <b>værdi, tidspunkt, metode</b> og det, du observerede. Skriv, hvad du <b>så</b> eller <b>målte</b>, ikke dit gæt. Hold dig til stedets system og skema, og notér også, hvad du gjorde og hvem du sagde det til.</p>',
               '<p>What is not written down cannot be followed. Record the <b>value, time, method</b> and what you observed. Write what you <b>saw</b> or <b>measured</b>, not your guess. Stick to the local system and chart, and also record what you did and who you told.</p>') },
        { h: t('Meld videre med SBAR', 'Report with SBAR'),
          p: t('<p>SBAR er en fast struktur, så beskeden bliver kort og klar: <b>Situation</b> (hvem du er, hvem patienten er, hvad problemet er nu), <b>Baggrund</b> (relevant sygehistorie og medicin), <b>Aktuelt</b> (målinger og udvikling) og <b>Anbefaling</b> (hvad du foreslår eller ønsker, og hvor hurtigt). Brug stedets egen model og eskaleringsvej. Er patienten akut dårlig, tilkaldes hjælp straks efter stedets instruks.</p>',
               '<p>SBAR is a fixed structure so the message is short and clear: <b>Situation</b> (who you are, who the patient is, what the problem is now), <b>Background</b> (relevant history and medication), <b>Assessment</b> (measurements and development) and <b>Recommendation</b> (what you suggest or want, and how quickly). Use the local model and escalation route. If the patient is acutely unwell, call for help immediately according to the local instruction.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Det kan føles grænseoverskridende at ringe efter hjælp, når man er usikker. Det er netop det, man skal gøre. Det er bedre at melde en gang for meget end en gang for lidt, og en god melding gør det lettere for den, der modtager den.</p>',
               '<p>It can feel daunting to call for help when you are unsure. That is exactly what you should do. It is better to report once too often than once too little, and a good report makes things easier for the person who receives it.</p>'),
      quiz: [
        { q: t('Hvad står SBAR for?', 'What does SBAR stand for?'), a: [t('Situation, baggrund, aktuelt, anbefaling', 'Situation, background, assessment, recommendation'), t('Smerte, blodtryk, alder, respiration', 'Pain, blood pressure, age, respiration'), t('Sygdom, behandling, aftale, resultat', 'Illness, treatment, agreement, result'), t('Samtale, besked, analyse, rapport', 'Conversation, message, analysis, report')], r: 0, x: t('En fast struktur gør meldingen kort og klar.', 'A fixed structure makes the report short and clear.') },
        { q: t('Hvad bør du notere ved en måling?', 'What should you record with a measurement?'), a: [t('Værdi, tidspunkt, metode og observation', 'Value, time, method and observation'), t('Kun værdien', 'Only the value'), t('Kun hvis den er unormal', 'Only if it is abnormal'), t('Kun hvis nogen spørger', 'Only if someone asks')], r: 0, x: t('Det, der ikke er skrevet ned, kan ikke følges.', 'What is not written down cannot be followed.') },
        { q: t('Du har en fornemmelse af, at noget er galt, men tallene ser fine ud. Hvad gør du?', 'You have a feeling something is wrong, but the numbers look fine. What do you do?'), a: [t('Melder det videre', 'You report it'), t('Venter og ser', 'You wait and see'), t('Ignorerer det, fordi tallene er fine', 'You ignore it because the numbers are fine'), t('Måler igen i morgen', 'You measure again tomorrow')], r: 0, x: t('Din fornemmelse er en vigtig observation.', 'Your sense is an important observation.') },
        { q: t('Hvad gør du, hvis patienten er akut dårlig?', 'What do you do if the patient is acutely unwell?'), a: [t('Tilkalder hjælp straks efter stedets instruks', 'Call for help immediately according to the local instruction'), t('Skriver det i journalen først', 'Write it in the record first'), t('Venter på vagtskiftet', 'Wait for the shift change'), t('Måler en gang til om en time', 'Measure again in an hour')], r: 0, x: t('Hurtig hjælp går forud for alt andet.', 'Quick help comes before everything else.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.vitale = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.vitale = pick(LES, 1);
  OB.KAPITLER.push({ id: 'vitale', nr: 'XXII', titel: 'Vitale tegn og observation', klar: true, intro: 'Puls, blodtryk, temperatur, vejrtrækning og bevidsthed, at notere og at melde videre med SBAR. Egne tekster og tegninger. Følg altid stedets grænser og instrukser.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { vitale: { titel: 'Vital signs and observation', intro: 'Pulse, blood pressure, temperature, breathing and consciousness, recording and reporting with SBAR. Own texts and drawings. Always follow local limits and instructions.' } });
})();
