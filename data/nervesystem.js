// Origo · Kapitel XXI: Nervesystem og sanser. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): standardlærebøger i human fysiologi og neurologi som baggrund. Der er ikke hentet tekst eller figurer fra OpenStax (CC BY-NC-SA).
// Kapitlet er undervisning, ikke behandlingsvejledning.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-nervecelle': { t: 'Nervecellen og signalets vej', d: 'Dendritter, cellelegeme, akson og synapse, og tre slags nerveceller.', src: 'img/d-nervecelle.svg' },
    'd-nervesystem': { t: 'Nervesystemets inddeling', d: 'Centralt og perifert, somatisk og autonomt.', src: 'img/d-nervesystem.svg' },
    'd-refleksbue': { t: 'Refleksbuen', d: 'Receptor, sensorisk nerve, rygmarv, motorisk nerve og muskel.', src: 'img/d-refleksbue.svg' }
  });
  const LES = [
    { nr: 'I', min: 8, plancher: ['d-nervecelle'],
      titel: t('Nervecellen og signalet', 'The nerve cell and the signal'),
      intro: t('Nervesystemet er kroppens hurtige kommunikation. Det hele bygger på nerveceller, der sender signaler til hinanden.', 'The nervous system is the body\'s fast communication. It is all built on nerve cells that send signals to each other.'),
      afsnit: [
        { h: t('Nervecellens opbygning', 'The structure of a nerve cell'),
          p: t('<p>En nervecelle (<b>neuron</b>) har <b>dendritter</b>, der modtager signaler, et <b>cellelegeme</b> med cellekernen og et <b>akson</b>, der leder signalet videre. Mange aksoner er omgivet af <b>myelin</b>, et fedtrigt lag, der gør ledningen hurtigere. I enden sidder <b>synapser</b>, hvor signalet overføres til næste celle.</p>',
               '<p>A nerve cell (<b>neuron</b>) has <b>dendrites</b> that receive signals, a <b>cell body</b> containing the nucleus and an <b>axon</b> that carries the signal on. Many axons are wrapped in <b>myelin</b>, a fatty layer that makes conduction faster. At the end are <b>synapses</b>, where the signal is passed to the next cell.</p>') },
        { h: t('Impulsen', 'The impulse'),
          p: t('<p>Signalet i en nerve er en kort elektrisk ændring i cellens membran, en <b>impuls</b> (aktionspotentiale). Den opstår, når cellen bliver påvirket nok, og den løber langs aksonet. Er påvirkningen for lille, sker der ingenting. Er den stor nok, bliver impulsen altid lige stor. Styrken afgøres i stedet af, hvor mange impulser der kommer, og hvor tæt de ligger.</p>',
               '<p>The signal in a nerve is a brief electrical change in the cell membrane, an <b>impulse</b> (action potential). It arises when the cell is stimulated enough and travels along the axon. If the stimulus is too small, nothing happens. If it is large enough, the impulse is always the same size. Strength is instead decided by how many impulses arrive and how close together they are.</p>') },
        { h: t('Synapsen og signalstoffer', 'The synapse and neurotransmitters'),
          p: t('<p>I synapsen frigiver den første celle et <b>signalstof</b> (transmitterstof). Det binder sig til den næste celle og kan <b>aktivere</b> eller <b>hæmme</b> den. Mange lægemidler virker netop her, fx ved at ændre mængden af et signalstof. Derfor kan de påvirke humør, søvn og smerte.</p>',
               '<p>In the synapse the first cell releases a <b>neurotransmitter</b>. It binds to the next cell and can <b>activate</b> or <b>inhibit</b> it. Many drugs act exactly here, for example by changing the amount of a neurotransmitter. That is why they can affect mood, sleep and pain.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Hvis myelinet beskadiges, som ved sygdommen multipel sklerose, bliver ledningen langsommere, og signalerne kan blive forstyrret. Det kan give følelsesforstyrrelser, svaghed eller synsproblemer.</p>',
               '<p>If myelin is damaged, as in multiple sclerosis, conduction slows and signals can be disrupted. This can cause altered sensation, weakness or visual problems.</p>'),
      quiz: [
        { q: t('Hvilken del af nervecellen leder signalet videre til næste celle?', 'Which part of the nerve cell carries the signal on to the next cell?'), a: [t('Aksonet', 'The axon'), t('Dendritterne', 'The dendrites'), t('Cellekernen', 'The nucleus'), t('Myelinet alene', 'Myelin alone')], r: 0, x: t('Dendritterne modtager, aksonet sender.', 'Dendrites receive, the axon sends.') },
        { q: t('Hvad gør myelin?', 'What does myelin do?'), a: [t('Gør ledningen af impulser hurtigere', 'Makes conduction of impulses faster'), t('Danner signalstoffer', 'Makes neurotransmitters'), t('Opbevarer arvemateriale', 'Stores genetic material'), t('Beskytter mod smitte', 'Protects against infection')], r: 0, x: t('Det er et fedtrigt lag omkring aksonet.', 'It is a fatty layer around the axon.') },
        { q: t('Hvordan overføres signalet i en synapse?', 'How is the signal passed across a synapse?'), a: [t('Med et signalstof', 'With a neurotransmitter'), t('Med blod', 'With blood'), t('Med muskeltræk', 'With muscle contraction'), t('Med lys', 'With light')], r: 0, x: t('Signalstoffet kan aktivere eller hæmme næste celle.', 'The neurotransmitter can activate or inhibit the next cell.') },
        { q: t('Hvordan afgøres signalets styrke i en nerve?', 'How is signal strength decided in a nerve?'), a: [t('Af antallet og tætheden af impulser', 'By the number and density of impulses'), t('Af impulsens størrelse', 'By the size of the impulse'), t('Af nervens farve', 'By the colour of the nerve'), t('Af hvor lang nerven er', 'By how long the nerve is')], r: 0, x: t('Hver impuls er lige stor, når den først opstår.', 'Each impulse is the same size once it arises.') }
      ] },

    { nr: 'II', min: 9, plancher: ['d-nervesystem'],
      titel: t('Nervesystemets inddeling', 'Divisions of the nervous system'),
      intro: t('Nervesystemet deles op efter, hvor det sidder, og hvad det styrer.', 'The nervous system is divided by where it is and what it controls.'),
      afsnit: [
        { h: t('Centralt og perifert', 'Central and peripheral'),
          p: t('<p>Det <b>centrale nervesystem</b> er hjernen og rygmarven. Her samles og behandles information. Det <b>perifere nervesystem</b> er alle nerver uden for dem: de sensoriske nerver bringer information ind, og de motoriske nerver sender kommandoer ud til muskler og kirtler.</p>',
               '<p>The <b>central nervous system</b> is the brain and spinal cord. Information is gathered and processed here. The <b>peripheral nervous system</b> is all the nerves outside them: sensory nerves bring information in, and motor nerves send commands out to muscles and glands.</p>') },
        { h: t('Hjernens hoveddele', 'The main parts of the brain'),
          p: t('<ul><li><b>Storhjernen</b> styrer bevidst bevægelse, sansning, sprog, tanker og hukommelse.</li><li><b>Lillehjernen</b> finjusterer bevægelse, balance og koordination.</li><li><b>Hjernestammen</b> styrer livsvigtige funktioner som vejrtrækning og hjerteaktivitet og er vejen mellem hjerne og rygmarv.</li></ul>',
               '<ul><li>The <b>cerebrum</b> controls voluntary movement, sensation, language, thought and memory.</li><li>The <b>cerebellum</b> fine-tunes movement, balance and coordination.</li><li>The <b>brainstem</b> controls vital functions such as breathing and heart activity and is the route between brain and spinal cord.</li></ul>') },
        { h: t('Viljestyret og autonomt', 'Voluntary and autonomic'),
          p: t('<p>Det <b>somatiske</b> nervesystem styrer de muskler, du bevidst bestemmer over, og leder sanseindtryk. Det <b>autonome</b> nervesystem styrer hjerte, blodkar, tarm og kirtler uden vilje. Det er delt i to: <b>sympatikus</b> gør kroppen klar til handling (hurtigere puls, åbnede luftveje), og <b>parasympatikus</b> styrer hvile og fordøjelse. De to virker som modsvar og er altid i balance.</p>',
               '<p>The <b>somatic</b> nervous system controls the muscles you decide over and carries sensory input. The <b>autonomic</b> nervous system controls the heart, blood vessels, gut and glands without will. It has two parts: the <b>sympathetic</b> prepares the body for action (faster pulse, open airways), and the <b>parasympathetic</b> governs rest and digestion. The two work as counterweights and are always in balance.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Skader i rygmarven kan afbryde forbindelsen mellem hjerne og krop. Hvor højt skaden sidder, afgør, hvilke funktioner der påvirkes. Det forklarer, hvorfor nogle mister bevægelse og følelse, og hvorfor blodtryk og blære også kan blive påvirket.</p>',
               '<p>Spinal cord injuries can interrupt the link between brain and body. How high the injury is decides which functions are affected. This explains why some lose movement and sensation, and why blood pressure and bladder can also be affected.</p>'),
      quiz: [
        { q: t('Hvad består det centrale nervesystem af?', 'What does the central nervous system consist of?'), a: [t('Hjerne og rygmarv', 'Brain and spinal cord'), t('Alle nerver i armene', 'All nerves in the arms'), t('Kun hjernen', 'The brain only'), t('Kun rygmarven', 'The spinal cord only')], r: 0, x: t('Resten hører til det perifere nervesystem.', 'The rest belongs to the peripheral nervous system.') },
        { q: t('Hvilken hjernedel finjusterer bevægelse og balance?', 'Which part of the brain fine-tunes movement and balance?'), a: [t('Lillehjernen', 'The cerebellum'), t('Storhjernen', 'The cerebrum'), t('Hjernestammen', 'The brainstem'), t('Rygmarven', 'The spinal cord')], r: 0, x: t('Lillehjernen koordinerer bevægelser.', 'The cerebellum coordinates movements.') },
        { q: t('Hvad gør sympatikus?', 'What does the sympathetic nervous system do?'), a: [t('Gør kroppen klar til handling', 'Prepares the body for action'), t('Styrer hvile og fordøjelse', 'Governs rest and digestion'), t('Styrer kun de viljestyrede muskler', 'Controls only voluntary muscles'), t('Danner myelin', 'Forms myelin')], r: 0, x: t('Parasympatikus styrer hvile og fordøjelse.', 'The parasympathetic governs rest and digestion.') },
        { q: t('Hvilket nervesystem styrer hjerte og tarm uden vilje?', 'Which nervous system controls the heart and gut without will?'), a: [t('Det autonome', 'The autonomic'), t('Det somatiske', 'The somatic'), t('Det sensoriske alene', 'The sensory alone'), t('Det motoriske alene', 'The motor alone')], r: 0, x: t('Det autonome nervesystem arbejder uden bevidst styring.', 'The autonomic nervous system works without conscious control.') }
      ] },

    { nr: 'III', min: 9, plancher: ['d-refleksbue'],
      titel: t('Reflekser, sanser og smerte', 'Reflexes, senses and pain'),
      intro: t('Kroppen sanser hele tiden og reagerer, ofte før vi selv når at tænke. Smerte er en af de vigtigste sanser at forstå i sundhedsfagene.', 'The body senses all the time and reacts, often before we have time to think. Pain is one of the most important senses to understand in health professions.'),
      afsnit: [
        { h: t('Reflekser', 'Reflexes'),
          p: t('<p>En <b>refleks</b> er en hurtig, automatisk reaktion. Signalet går fra en receptor via en sensorisk nerve til rygmarven, skifter over til en motorisk nerve og ender i en muskel. Det kaldes en <b>refleksbue</b>. Fordi hjernen ikke skal nå at tænke, går det hurtigt. Samtidig sendes signalet op til hjernen, så du opdager, hvad der skete. Læger tester reflekser, fx knæreflekser, for at se, om forbindelserne virker.</p>',
               '<p>A <b>reflex</b> is a fast, automatic reaction. The signal goes from a receptor via a sensory nerve to the spinal cord, switches to a motor nerve and ends in a muscle. This is called a <b>reflex arc</b>. Because the brain does not have to think, it is fast. At the same time the signal is sent up to the brain, so you notice what happened. Doctors test reflexes, for example the knee jerk, to see whether the connections work.</p>') },
        { h: t('Sanser og receptorer', 'Senses and receptors'),
          p: t('<p>Sanseceller kaldes <b>receptorer</b>. Der findes receptorer for tryk og berøring, temperatur, kemiske stoffer (smag og lugt), lys og lyd samt kroppens egen stilling og bevægelse. Hjernen modtager signalerne og tolker dem. Det er derfor, vi først mærker en berøring, når signalet er nået frem og er blevet fortolket.</p>',
               '<p>Sensory cells are called <b>receptors</b>. There are receptors for pressure and touch, temperature, chemical substances (taste and smell), light and sound, and the body\'s own position and movement. The brain receives the signals and interprets them. That is why we only feel a touch once the signal has arrived and been interpreted.</p>') },
        { h: t('Smerte', 'Pain'),
          p: t('<p>Smerte begynder med <b>nociceptorer</b>, receptorer der reagerer på skade eller trussel om skade. Men hjernen tolker, og smertens styrke påvirkes af søvn, stress, frygt, tidligere erfaringer og forventninger. Derfor kan to personer med samme skade føle forskellig smerte. Smerte er altid <b>subjektiv</b>: det er det, patienten siger. Man spørger ofte med en skala fra 0 til 10 og følger ændringen. Smerte kan være <b>akut</b> (et varsel om skade) eller <b>vedvarende</b>, hvor den ikke længere hjælper kroppen og selv er blevet et problem.</p>',
               '<p>Pain starts with <b>nociceptors</b>, receptors that react to damage or the threat of damage. But the brain interprets, and the strength of pain is affected by sleep, stress, fear, earlier experience and expectation. That is why two people with the same injury can feel different pain. Pain is always <b>subjective</b>: it is what the patient says. It is often asked about on a scale from 0 to 10 and followed over time. Pain can be <b>acute</b> (a warning of damage) or <b>persistent</b>, where it no longer helps the body and has become a problem in itself.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Tag patientens smerte alvorligt, også når der ikke er en synlig årsag. Spørg, hvor det gør ondt, hvordan det føles, og hvad der gør det værre eller bedre. Lindring kan være medicin, men også ro, leje, varme eller kulde, afledning og tryghed. Ny eller kraftig smerte meldes videre.</p>',
               '<p>Take the patient\'s pain seriously, even when there is no visible cause. Ask where it hurts, what it feels like, and what makes it worse or better. Relief can be medication, but also rest, positioning, heat or cold, distraction and reassurance. New or severe pain is reported on.</p>'),
      quiz: [
        { q: t('Hvad kaldes vejen fra receptor til muskel i en refleks?', 'What is the path from receptor to muscle in a reflex called?'), a: [t('Refleksbuen', 'The reflex arc'), t('Synapsen', 'The synapse'), t('Myelinskeden', 'The myelin sheath'), t('Sympatikus', 'The sympathetic system')], r: 0, x: t('Signalet skifter over i rygmarven.', 'The signal switches over in the spinal cord.') },
        { q: t('Hvad kaldes receptorer, der reagerer på skade eller trussel om skade?', 'What are receptors called that react to damage or threat of damage?'), a: [t('Nociceptorer', 'Nociceptors'), t('Dendritter', 'Dendrites'), t('Synapser', 'Synapses'), t('Aksoner', 'Axons')], r: 0, x: t('De er begyndelsen på smertesignalet.', 'They are the start of the pain signal.') },
        { q: t('Hvad gælder for smerte?', 'What is true of pain?'), a: [t('Den er subjektiv: den er det, patienten siger', 'It is subjective: it is what the patient says'), t('Den kan altid måles objektivt', 'It can always be measured objectively'), t('Den skal altid have en synlig årsag', 'It must always have a visible cause'), t('Den er ens hos alle med samme skade', 'It is the same in everyone with the same injury')], r: 0, x: t('Søvn, stress og forventning påvirker smerten.', 'Sleep, stress and expectation affect pain.') },
        { q: t('Hvad bør meldes videre om smerte?', 'What should be reported about pain?'), a: [t('Ny eller kraftig smerte', 'New or severe pain'), t('Kun smerte, der kan ses', 'Only pain that can be seen'), t('Kun smerte hos børn', 'Only pain in children'), t('Intet, medmindre patienten klager flere dage', 'Nothing, unless the patient complains for several days')], r: 0, x: t('Smerte kan være tegn på noget alvorligt.', 'Pain can be a sign of something serious.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.nervesystem = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.nervesystem = pick(LES, 1);
  OB.KAPITLER.push({ id: 'nervesystem', nr: 'XXI', titel: 'Nervesystem og sanser', klar: true, intro: 'Nervecellen og signalet, nervesystemets inddeling, reflekser, sanser og smerte. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { nervesystem: { titel: 'Nervous system and senses', intro: 'The nerve cell and the signal, divisions of the nervous system, reflexes, senses and pain. Own texts and drawings.' } });
})();
