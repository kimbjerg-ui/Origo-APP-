// Origo · Kapitel XXIV: Psykologi og kommunikation. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): almindeligt kendte modeller i sundhedsfaglig kommunikation (afsender-modtager, aktiv lytning, åbne spørgsmål, stress som ubalance mellem krav og ressourcer, forandringens trin). Ingen tekst eller figurer fra OpenStax (CC BY-NC-SA).
// Kapitlet er undervisning, ikke behandling. Ved akut krise følges stedets instrukser, og man søger hjælp hos en leder, læge eller psykolog.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-kommunikation': { t: 'Kommunikation: sender, budskab, modtager', d: 'Budskab, støj og feedback.', src: 'img/d-kommunikation.svg' },
    'd-samtale': { t: 'Den gode samtale', d: 'Åbne spørgsmål, aktiv lytning, spejling og anerkendelse.', src: 'img/d-samtale.svg' },
    'd-stress': { t: 'Stress: belastning og ressourcer', d: 'Balance mellem krav og ressourcer og tegn på stress.', src: 'img/d-stress.svg' },
    'd-forandring': { t: 'Forandringens trin', d: 'Fra ikke overvejet til fastholdt.', src: 'img/d-forandring.svg' }
  });
  const LES = [
    { nr: 'I', min: 8, plancher: ['d-kommunikation'],
      titel: t('Kommunikation', 'Communication'),
      intro: t('God pleje og god behandling hviler på, at vi forstår hinanden. Kommunikation er mere end ord.', 'Good care and treatment rest on understanding each other. Communication is more than words.'),
      afsnit: [
        { h: t('Afsender, budskab og modtager', 'Sender, message and receiver'),
          p: t('<p>Kommunikation har en <b>afsender</b>, et <b>budskab</b> og en <b>modtager</b>. Det, afsenderen mener, er ikke altid det, modtageren forstår. Imellem dem er der <b>støj</b>: travlhed, smerte, frygt, sprogforskelle eller afbrydelser. Derfor er <b>feedback</b> vigtig: at tjekke, om budskabet er forstået, som det var ment.</p>',
               '<p>Communication has a <b>sender</b>, a <b>message</b> and a <b>receiver</b>. What the sender means is not always what the receiver understands. Between them there is <b>noise</b>: busyness, pain, fear, language differences or interruptions. So <b>feedback</b> matters: checking whether the message was understood as intended.</p>') },
        { h: t('Verbalt og nonverbalt', 'Verbal and non-verbal'),
          p: t('<p>Ud over ordene kommunikerer vi med tonefald, mimik, kropsholdning, blik og afstand. Når ord og kropssprog siger noget forskelligt, lægger folk ofte mest mærke til kropssproget. Et roligt tonefald og en åben kropsholdning kan berolige, mens travlhed og afvendt blik kan virke afvisende.</p>',
               '<p>Besides words we communicate with tone of voice, facial expression, posture, eye contact and distance. When words and body language say different things, people often notice the body language most. A calm tone and open posture can reassure, while rush and a turned-away gaze can seem dismissive.</p>') },
        { h: t('Sprog, der kan forstås', 'Language that can be understood'),
          p: t('<p>Brug almindeligt sprog og forklar fagord. Giv information i små bidder, og bed gerne personen fortælle med egne ord, hvad vedkommende har forstået. Brug tolk, når sproget er en barriere, og lad ikke pårørende tolke i alvorlige samtaler, medmindre det er aftalt.</p>',
               '<p>Use everyday language and explain technical terms. Give information in small pieces, and ask the person to say in their own words what they have understood. Use an interpreter when language is a barrier, and do not let relatives interpret in serious conversations unless agreed.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Mange fejl i sundhedsvæsenet skyldes misforståelser. Når en patient nikker, betyder det ikke altid, at vedkommende har forstået. Tjek forståelsen venligt.</p>', '<p>Many errors in healthcare come from misunderstandings. When a patient nods, it does not always mean they understood. Check understanding kindly.</p>'),
      quiz: [
        { q: t('Hvad kaldes det, når man tjekker, om budskabet er forstået?', 'What is it called when you check that the message was understood?'), a: [t('Feedback', 'Feedback'), t('Støj', 'Noise'), t('Afsender', 'Sender'), t('Budskab', 'Message')], r: 0, x: t('Det lukker kredsen mellem afsender og modtager.', 'It closes the loop between sender and receiver.') },
        { q: t('Hvad er støj i kommunikation?', 'What is noise in communication?'), a: [t('Alt, der forstyrrer budskabet, fx smerte og travlhed', 'Anything that disturbs the message, e.g. pain and rush'), t('Kun høje lyde', 'Only loud sounds'), t('Kun fagord', 'Only technical terms'), t('Et tegn på enighed', 'A sign of agreement')], r: 0, x: t('Støj kan også være frygt eller sprogforskelle.', 'Noise can also be fear or language differences.') },
        { q: t('Hvad lægger folk ofte mest mærke til, når ord og kropssprog er uenige?', 'What do people often notice most when words and body language disagree?'), a: [t('Kropssproget', 'The body language'), t('Ordene', 'The words'), t('Intet af delene', 'Neither'), t('Skriften', 'The writing')], r: 0, x: t('Derfor skal de to passe sammen.', 'So the two should match.') },
        { q: t('Hvordan tjekker du bedst forståelsen?', 'What is the best way to check understanding?'), a: [t('Bed personen sige det med egne ord', 'Ask the person to say it in their own words'), t('Spørg "Forstod du det?" og tag et nik som svar', 'Ask "Did you understand?" and accept a nod'), t('Gentag det samme hurtigere', 'Repeat the same thing faster'), t('Lad være, hvis de ser rolige ud', 'Skip it if they look calm')], r: 0, x: t('Et nik er ikke altid forståelse.', 'A nod is not always understanding.') }
      ] },
    { nr: 'II', min: 9, plancher: ['d-samtale'],
      titel: t('Den gode samtale og den svære samtale', 'The good conversation and the difficult one'),
      intro: t('Få redskaber gør en stor forskel, når samtalen er svær: den bange patient, den vrede pårørende, det dårlige budskab.', 'A few tools make a big difference when the conversation is hard: the frightened patient, the angry relative, the bad news.'),
      afsnit: [
        { h: t('Fire redskaber', 'Four tools'),
          p: t('<ul><li><b>Åbne spørgsmål</b> ("Fortæl, hvordan det har været") giver mere end ja/nej-spørgsmål.</li><li><b>Aktiv lytning:</b> kig på personen, nik, vent og afbryd ikke.</li><li><b>Spejling og opsummering:</b> sig kort, hvad du har hørt.</li><li><b>Anerkendelse:</b> vis, at du har forstået følelsen, uden at du behøver være enig i alt.</li></ul>',
               '<ul><li><b>Open questions</b> ("Tell me how it has been") give more than yes/no questions.</li><li><b>Active listening:</b> look at the person, nod, wait and do not interrupt.</li><li><b>Mirroring and summarising:</b> say briefly what you have heard.</li><li><b>Acknowledgement:</b> show that you understand the feeling, without having to agree with everything.</li></ul>') },
        { h: t('Når nogen er vred eller bange', 'When someone is angry or afraid'),
          p: t('<p>Vrede skjuler ofte frygt, smerte eller afmagt. Bevar roen, tal lavt og langsomt, lyt færdigt, og anerkend frustrationen, før du forklarer. Hold afstand og sørg for en udvej, hvis du føler dig utryg. Ved trusler eller vold følger du stedets instrukser og tilkalder hjælp.</p>',
               '<p>Anger often hides fear, pain or helplessness. Stay calm, speak low and slowly, listen to the end, and acknowledge the frustration before you explain. Keep a distance and make sure you have a way out if you feel unsafe. With threats or violence, follow the local instructions and call for help.</p>') },
        { h: t('Dårlige nyheder og tavshedspligt', 'Bad news and confidentiality'),
          p: t('<p>Vigtige og alvorlige beskeder gives normalt af den, der har ansvaret, i ro og med tid. Som studerende eller nyuddannet beder du kollegaen om hjælp, hvis en patient spørger om noget, du ikke må eller kan besvare. Du har <b>tavshedspligt</b> om patienters oplysninger.</p>',
               '<p>Important and serious messages are normally given by the person responsible, in peace and with time. As a student or newly qualified, you ask a colleague for help if a patient asks something you may not or cannot answer. You have a <b>duty of confidentiality</b> about patients\' information.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Når du er i tvivl, så sig det ærligt: "Det kan jeg ikke svare på, men jeg finder en, der kan." Det skaber tillid.</p>', '<p>When in doubt, say so honestly: "I cannot answer that, but I will find someone who can." It builds trust.</p>'),
      quiz: [
        { q: t('Hvilket spørgsmål er et åbent spørgsmål?', 'Which is an open question?'), a: [t('Hvordan har du det haft?', 'How have you been?'), t('Har du ondt?', 'Do you have pain?'), t('Sov du godt?', 'Did you sleep well?'), t('Er du træt?', 'Are you tired?')], r: 0, x: t('De andre kan besvares med ja eller nej.', 'The others can be answered with yes or no.') },
        { q: t('Hvad er spejling?', 'What is mirroring?'), a: [t('At sige kort, hvad du har hørt', 'Saying briefly what you have heard'), t('At kopiere kropssproget helt', 'Copying the body language exactly'), t('At undgå øjenkontakt', 'Avoiding eye contact'), t('At skifte emne', 'Changing the subject')], r: 0, x: t('Det viser, at du lytter, og giver personen mulighed for at rette.', 'It shows you are listening and lets the person correct you.') },
        { q: t('Hvad skjuler vrede ofte?', 'What does anger often hide?'), a: [t('Frygt, smerte eller afmagt', 'Fear, pain or helplessness'), t('Glæde', 'Joy'), t('Ligegyldighed', 'Indifference'), t('Enighed', 'Agreement')], r: 0, x: t('Anerkend følelsen, før du forklarer.', 'Acknowledge the feeling before you explain.') },
        { q: t('Hvad gør du, hvis en patient spørger om noget, du ikke må svare på?', 'What do you do if a patient asks something you may not answer?'), a: [t('Siger ærligt, at du finder en, der kan', 'Say honestly that you will find someone who can'), t('Gætter', 'Guess'), t('Afviser spørgsmålet', 'Brush the question off'), t('Lover noget, du ikke ved', 'Promise something you do not know')], r: 0, x: t('Ærlighed skaber tillid.', 'Honesty builds trust.') }
      ] },
    { nr: 'III', min: 9, plancher: ['d-stress'],
      titel: t('Stress, krise og egen trivsel', 'Stress, crisis and your own wellbeing'),
      intro: t('Både patienter og fagpersoner rammes af stress og kriser. Det er normalt at reagere, og vigtigt at kende tegnene.', 'Both patients and professionals are hit by stress and crises. Reacting is normal, and knowing the signs is important.'),
      afsnit: [
        { h: t('Stress som ubalance', 'Stress as imbalance'),
          p: t('<p>Stress opstår, når kravene i længere tid overstiger de ressourcer, man har. Kroppen sætter et alarmberedskab i gang med bl.a. adrenalin og kortisol (se kapitlet om hormoner). Det er nyttigt i korte perioder, men belaster, hvis det varer ved. Tegn kan ses i kroppen (hjertebanken, spændinger, dårlig søvn), tankerne (koncentration, glemsomhed) og adfærden (irritabilitet, tilbagetrækning).</p>',
               '<p>Stress occurs when demands exceed the resources one has over a longer time. The body starts an alarm response with, among others, adrenaline and cortisol (see the chapter on hormones). It is useful in short periods but wearing if it persists. Signs show in the body (palpitations, tension, poor sleep), thoughts (concentration, forgetfulness) and behaviour (irritability, withdrawal).</p>') },
        { h: t('Krise og sorg', 'Crisis and grief'),
          p: t('<p>En <b>krise</b> opstår, når en hændelse (sygdom, tab, ulykke) overstiger det, man kan håndtere med sine vante måder. Reaktioner kan være chok, benægtelse, vrede, sorg og senere tilpasning, men forløbet er forskelligt fra person til person og følger ikke en fast rækkefølge. Vær til stede, lyt, og undgå floskler som "det er sikkert til det bedste".</p>',
               '<p>A <b>crisis</b> occurs when an event (illness, loss, accident) exceeds what one can handle with one\'s usual ways. Reactions can be shock, denial, anger, grief and later adaptation, but the course differs from person to person and does not follow a fixed order. Be present, listen, and avoid platitudes like "it is probably for the best".</p>') },
        { h: t('Dig selv', 'Yourself'),
          p: t('<p>Arbejde med syge og sårbare mennesker kan belaste. Søvn, pauser, motion, samtaler med kolleger og supervision er ressourcer. Tal med din leder eller læge, hvis du over tid har symptomer på stress. Ved tanker om at gøre skade på dig selv søger du hjælp med det samme: ring til 112 eller kontakt din læge eller en lægevagt.</p>',
               '<p>Working with ill and vulnerable people can be taxing. Sleep, breaks, exercise, talking with colleagues and supervision are resources. Talk to your manager or doctor if you have had symptoms of stress over time. If you have thoughts of harming yourself, seek help immediately: call 112 or contact your doctor or an out-of-hours doctor.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Meld bekymring videre, hvis en patient virker meget nedtrykt, ikke vil leve eller truer med at gøre skade på sig selv. Det er aldrig noget, du skal bære alene.</p>', '<p>Report concern if a patient seems very low, does not want to live or threatens to harm themselves. It is never something you should carry alone.</p>'),
      quiz: [
        { q: t('Hvornår opstår stress?', 'When does stress occur?'), a: [t('Når krav i længere tid overstiger ressourcerne', 'When demands exceed resources over time'), t('Når man har travlt én dag', 'When one is busy for one day'), t('Når man sover for meget', 'When one sleeps too much'), t('Kun ved sygdom', 'Only with illness')], r: 0, x: t('Det handler om balancen mellem krav og ressourcer.', 'It is about the balance between demands and resources.') },
        { q: t('Hvilket er et tegn på stress i adfærden?', 'Which is a sign of stress in behaviour?'), a: [t('Irritabilitet og tilbagetrækning', 'Irritability and withdrawal'), t('Hjertebanken', 'Palpitations'), t('Glemsomhed', 'Forgetfulness'), t('Muskelspændinger', 'Muscle tension')], r: 0, x: t('De andre hører til krop og tanker.', 'The others belong to body and thoughts.') },
        { q: t('Følger sorg en fast rækkefølge?', 'Does grief follow a fixed order?'), a: [t('Nej, det er forskelligt fra person til person', 'No, it differs from person to person'), t('Ja, altid samme trin', 'Yes, always the same stages'), t('Ja, men kun hos ældre', 'Yes, but only in older people'), t('Nej, den findes ikke', 'No, it does not exist')], r: 0, x: t('Vær til stede og lyt.', 'Be present and listen.') },
        { q: t('Hvad gør du, hvis du har tanker om at skade dig selv?', 'What do you do if you have thoughts of harming yourself?'), a: [t('Søger hjælp med det samme: 112, læge eller lægevagt', 'Seek help immediately: 112, doctor or out-of-hours doctor'), t('Venter og ser tiden an', 'Wait and see'), t('Holder det for dig selv', 'Keep it to yourself'), t('Håber, det går over', 'Hope it passes')], r: 0, x: t('Du skal ikke bære det alene.', 'You should not carry it alone.') }
      ] },
    { nr: 'IV', min: 8, plancher: ['d-forandring'],
      titel: t('Motivation og vaneændring', 'Motivation and changing habits'),
      intro: t('Mange behandlinger kræver, at et menneske ændrer vaner. Det lykkes sjældent ved at belære.', 'Many treatments require a person to change habits. It rarely works by lecturing.'),
      afsnit: [
        { h: t('Forandringens trin', 'The stages of change'),
          p: t('<p>En udbredt model beskriver fem trin: <b>ikke overvejet</b>, <b>overvejer</b>, <b>forbereder</b>, <b>handler</b> og <b>fastholder</b>. Mennesker rykker frem og tilbage, og tilbagefald hører med. Pointen er at møde personen, hvor vedkommende er, og ikke forvente handling hos én, der ikke engang har overvejet det.</p>',
               '<p>A widely used model describes five stages: <b>not considered</b>, <b>considering</b>, <b>preparing</b>, <b>acting</b> and <b>maintaining</b>. People move forward and back, and relapse is part of it. The point is to meet the person where they are and not expect action from someone who has not even considered it.</p>') },
        { h: t('Motiverende samtale', 'Motivational interviewing'),
          p: t('<p>I stedet for at overbevise stiller man åbne spørgsmål og lader personen selv formulere sine grunde: "Hvad er vigtigt for dig?" "Hvad kunne være et lille første skridt?" "Hvor sikker er du på en skala fra 0 til 10?" Det er mere effektivt end formaninger, fordi vi tror mest på det, vi selv siger.</p>',
               '<p>Instead of persuading, one asks open questions and lets the person put their own reasons into words: "What is important to you?" "What could be a small first step?" "How confident are you on a scale from 0 to 10?" This is more effective than admonition, because we believe most in what we say ourselves.</p>') },
        { h: t('Små mål og støtte', 'Small goals and support'),
          p: t('<p>Sæt små, konkrete mål, aftal opfølgning, og fejr fremskridt. Støtte fra pårørende og fagpersoner øger chancen for succes. Respekter, at personen har ret til at træffe sine egne valg, også dem vi ikke selv ville træffe.</p>',
               '<p>Set small, concrete goals, agree on follow-up, and celebrate progress. Support from relatives and professionals increases the chance of success. Respect that the person has the right to make their own choices, even ones we would not make ourselves.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Hvis en patient siger "jeg gider ikke", så spørg nysgerrigt til, hvad der er svært, før du kommer med løsninger.</p>', '<p>If a patient says "I cannot be bothered", ask with curiosity what is hard before you offer solutions.</p>'),
      quiz: [
        { q: t('Hvilket trin kommer efter "forbereder"?', 'Which stage comes after "preparing"?'), a: [t('Handler', 'Acting'), t('Ikke overvejet', 'Not considered'), t('Overvejer', 'Considering'), t('Tilbagefald', 'Relapse')], r: 0, x: t('Derefter kommer fastholder.', 'Then comes maintaining.') },
        { q: t('Hvad er pointen med forandringens trin?', 'What is the point of the stages of change?'), a: [t('At møde personen, hvor vedkommende er', 'To meet the person where they are'), t('At alle skal igennem alle trin hurtigt', 'That everyone must go through all stages quickly'), t('At tilbagefald er nederlag', 'That relapse is failure'), t('At undgå samtaler', 'To avoid conversations')], r: 0, x: t('Tilbagefald hører med.', 'Relapse is part of it.') },
        { q: t('Hvilket spørgsmål hører til motiverende samtale?', 'Which question belongs to motivational interviewing?'), a: [t('Hvad kunne være et lille første skridt?', 'What could be a small first step?'), t('Hvorfor har du ikke gjort det?', 'Why have you not done it?'), t('Du bør holde op, ikke?', 'You should stop, right?'), t('Vil du ikke bare gøre, hvad jeg siger?', 'Will you not just do what I say?')], r: 0, x: t('Personen formulerer selv sine grunde.', 'The person puts their own reasons into words.') },
        { q: t('Hvad gælder for personens ret til at vælge?', 'What applies to the person\'s right to choose?'), a: [t('Den skal respekteres, også når vi ville vælge anderledes', 'It must be respected even when we would choose differently'), t('Den gælder kun, hvis vi er enige', 'It only applies if we agree'), t('Den findes ikke i sundhedsvæsenet', 'It does not exist in healthcare'), t('Den gælder kun for yngre', 'It only applies to younger people')], r: 0, x: t('Vi rådgiver og støtter, men personen bestemmer.', 'We advise and support, but the person decides.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.psykologi = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.psykologi = pick(LES, 1);
  OB.KAPITLER.push({ id: 'psykologi', nr: 'XXIV', titel: 'Psykologi og kommunikation', klar: true, intro: 'Kommunikation, den gode og den svære samtale, stress og krise, motivation og vaneændring. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { psykologi: { titel: 'Psychology and communication', intro: 'Communication, the good and the difficult conversation, stress and crisis, motivation and changing habits. Own texts and drawings.' } });
})();
