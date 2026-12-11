// Origo · Kapitel XXV: Etik, jura og patientrettigheder. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): sundhedsloven (retsinformation.dk) om informeret samtykke, sundhed.dk og borger.dk om patientrettigheder, tavshedspligt og klage. Ingen tekst fra OpenStax.
// Kapitlet er almen undervisning, ikke juridisk rådgivning. Regler ændrer sig, så tjek altid den gældende lovtekst og stedets instrukser.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-etik': { t: 'Fire etiske principper', d: 'Autonomi, gør godt, gør ikke skade og retfærdighed.', src: 'img/d-etik.svg' },
    'd-samtykke': { t: 'Informeret samtykke', d: 'Information, samtale, samtykke og journal. Tavshedspligt.', src: 'img/d-samtykke.svg' },
    'd-uheld': { t: 'Når noget går galt', d: 'Patienten først, fortæl, indberet og lær.', src: 'img/d-uheld.svg' }
  });
  const LES = [
    { nr: 'I', min: 8, plancher: ['d-etik'],
      titel: t('Etik i sundhedsfagligt arbejde', 'Ethics in health work'),
      intro: t('Etik handler om, hvad der er rigtigt at gøre, når flere hensyn trækker i hver sin retning.', 'Ethics is about what is right to do when several considerations pull in different directions.'),
      afsnit: [
        { h: t('Fire principper', 'Four principles'),
          p: t('<p>En almindelig ramme er fire principper: <b>autonomi</b> (patienten bestemmer over sig selv), <b>gør godt</b> (handl til patientens bedste), <b>gør ikke skade</b> (undgå skade og unødig risiko) og <b>retfærdighed</b> (behandl ens lige og fordel ressourcer rimeligt). De er ikke regler, men hjælp til at tænke.</p>',
               '<p>A common framework is four principles: <b>autonomy</b> (the patient decides about themselves), <b>beneficence</b> (act for the patient\'s good), <b>non-maleficence</b> (avoid harm and unnecessary risk) and <b>justice</b> (treat equals equally and distribute resources fairly). They are not rules but aids to thinking.</p>') },
        { h: t('Dilemmaer', 'Dilemmas'),
          p: t('<p>Et dilemma opstår, når to principper støder sammen, fx en patient, der afviser behandling, som du mener vil hjælpe. Autonomi og "gør godt" trækker så hver sin vej. Gode skridt er: hvad er de faktiske forhold, hvad ønsker patienten, hvad siger reglerne, og hvem kan jeg tale med? Drøft det med kolleger og din leder, og vær ærlig over for patienten.</p>',
               '<p>A dilemma arises when two principles collide, for example a patient who refuses treatment you think would help. Autonomy and beneficence then pull in different directions. Good steps are: what are the facts, what does the patient want, what do the rules say, and who can I talk to? Discuss it with colleagues and your manager, and be honest with the patient.</p>') },
        { h: t('Værdighed og respekt', 'Dignity and respect'),
          p: t('<p>Etik er også de små ting: at banke på, at dække til, at tale til personen og ikke over hovedet på vedkommende, og at give tid. Respekt for forskellige kulturer, sprog og livsværdier hører med.</p>',
               '<p>Ethics is also the small things: knocking, covering up, speaking to the person and not over their head, and giving time. Respect for different cultures, languages and values is part of it.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Når du er i tvivl om, hvad der er rigtigt, så spørg. Det er professionelt at sige "det er jeg i tvivl om".</p>', '<p>When in doubt about what is right, ask. It is professional to say "I am unsure about this".</p>'),
      quiz: [
        { q: t('Hvilket princip handler om, at patienten bestemmer over sig selv?', 'Which principle says the patient decides about themselves?'), a: [t('Autonomi', 'Autonomy'), t('Retfærdighed', 'Justice'), t('Gør ikke skade', 'Non-maleficence'), t('Gør godt', 'Beneficence')], r: 0, x: t('Det kaldes også selvbestemmelse.', 'It is also called self-determination.') },
        { q: t('Hvad er et dilemma?', 'What is a dilemma?'), a: [t('To principper eller hensyn, der støder sammen', 'Two principles or concerns that collide'), t('En fejl i journalen', 'An error in the record'), t('En ordre fra en leder', 'An order from a manager'), t('Et brud på tavshedspligt', 'A breach of confidentiality')], r: 0, x: t('Så drøfter man dem.', 'Then they are discussed.') },
        { q: t('Hvad er et godt første skridt ved et dilemma?', 'What is a good first step in a dilemma?'), a: [t('Finde ud af de faktiske forhold og patientens ønsker', 'Find out the facts and the patient\'s wishes'), t('Beslutte alene hurtigt', 'Decide alone quickly'), t('Ignorere det', 'Ignore it'), t('Vente på, at det går væk', 'Wait for it to pass')], r: 0, x: t('Tal derefter med kolleger og leder.', 'Then talk to colleagues and manager.') },
        { q: t('Hvilket eksempel hører til værdighed?', 'Which example belongs to dignity?'), a: [t('At banke på og dække til', 'Knocking and covering up'), t('At tale over hovedet på patienten', 'Talking over the patient\'s head'), t('At skynde sig forbi', 'Rushing past'), t('At undgå øjenkontakt', 'Avoiding eye contact')], r: 0, x: t('Små handlinger viser respekt.', 'Small actions show respect.') }
      ] },
    { nr: 'II', min: 9, plancher: ['d-samtykke'],
      titel: t('Samtykke, tavshedspligt og journal', 'Consent, confidentiality and records'),
      intro: t('Disse regler er grundlaget for tillid mellem patient og sundhedsperson. Her er hovedlinjerne i Danmark.', 'These rules are the basis of trust between patient and professional. Here are the main lines in Denmark.'),
      afsnit: [
        { h: t('Informeret samtykke', 'Informed consent'),
          p: t('<p>Efter sundhedsloven må ingen behandling indledes eller fortsættes uden patientens <b>informerede samtykke</b>, medmindre loven siger andet. Samtykket skal bygge på fyldestgørende information, fx om tilstanden, behandlingsmuligheder, fordele og risici. Det kan gives mundtligt, skriftligt eller i nogle tilfælde stiltiende, og patienten kan til enhver tid tilbagekalde det. Patienten har også ret til at frabede sig information.</p>',
               '<p>Under the Danish Health Act, no treatment may be started or continued without the patient\'s <b>informed consent</b>, unless the law says otherwise. Consent must be based on adequate information, for example about the condition, treatment options, benefits and risks. It can be given verbally, in writing or in some cases tacitly, and the patient can withdraw it at any time. The patient also has the right to decline information.</p>') },
        { h: t('Når patienten ikke kan samtykke', 'When the patient cannot consent'),
          p: t('<p>Der er særlige regler for børn, for patienter, der midlertidigt eller varigt mangler evnen til at samtykke, og for akutte situationer. Hvem der kan samtykke, afhænger af situationen og alder. Som studerende eller nyuddannet spørger du altid din leder eller en erfaren kollega, og du handler efter stedets instrukser.</p>',
               '<p>There are special rules for children, for patients who temporarily or permanently lack the ability to consent, and for emergencies. Who can consent depends on the situation and age. As a student or newly qualified, you always ask your manager or an experienced colleague, and act according to local instructions.</p>') },
        { h: t('Tavshedspligt og journal', 'Confidentiality and records'),
          p: t('<p>Sundhedspersonale har <b>tavshedspligt</b> om patienters sygdom og behandling. Oplysninger gives kun videre med patientens samtykke eller efter lovens regler, fx til andre, der behandler patienten. Pårørende kan få information, hvis patienten har givet samtykke. Dokumentation af pleje, behandling og samtykke føres i <b>journalen</b>. Slå ikke patienter op uden grund, og tal ikke om dem, hvor andre kan høre det eller på sociale medier.</p>',
               '<p>Health professionals have <b>confidentiality</b> about patients\' illness and treatment. Information is passed on only with the patient\'s consent or under the rules of law, for example to others treating the patient. Relatives can get information if the patient has consented. Documentation of care, treatment and consent is kept in the <b>record</b>. Do not look patients up without reason, and do not talk about them where others can hear or on social media.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Et "ja" fra en patient, der ikke har fået information eller ikke har forstået den, er ikke et informeret samtykke. Brug kapitlet om kommunikation til at sikre forståelse.</p>', '<p>A "yes" from a patient who has not had or has not understood the information is not informed consent. Use the chapter on communication to make sure of understanding.</p>'),
      quiz: [
        { q: t('Hvad kræver hovedreglen, før behandling indledes?', 'What does the main rule require before treatment starts?'), a: [t('Patientens informerede samtykke', 'The patient\'s informed consent'), t('Pårørendes ønske', 'Relatives\' wishes'), t('Lederens underskrift', 'The manager\'s signature'), t('Intet, hvis det er vigtigt', 'Nothing, if it is important')], r: 0, x: t('Medmindre loven siger andet, fx i akutte situationer.', 'Unless the law says otherwise, e.g. in emergencies.') },
        { q: t('Kan et samtykke tilbagekaldes?', 'Can consent be withdrawn?'), a: [t('Ja, til enhver tid', 'Yes, at any time'), t('Nej, aldrig', 'No, never'), t('Kun skriftligt inden for en uge', 'Only in writing within a week'), t('Kun af en læge', 'Only by a doctor')], r: 0, x: t('Det er en del af selvbestemmelsen.', 'It is part of self-determination.') },
        { q: t('Må pårørende få information om en patient?', 'May relatives get information about a patient?'), a: [t('Ja, hvis patienten har givet samtykke', 'Yes, if the patient has consented'), t('Altid', 'Always'), t('Aldrig', 'Never'), t('Kun hvis de beder pænt', 'Only if they ask nicely')], r: 0, x: t('Tavshedspligten gælder også over for pårørende.', 'Confidentiality also applies towards relatives.') },
        { q: t('Hvad er ikke i orden?', 'What is not acceptable?'), a: [t('At tale om en patient på sociale medier', 'Talking about a patient on social media'), t('At skrive i journalen', 'Writing in the record'), t('At spørge din leder til råds', 'Asking your manager for advice'), t('At give information med samtykke', 'Giving information with consent')], r: 0, x: t('Selv uden navn kan en patient kunne genkendes.', 'Even without a name a patient can be recognised.') }
      ] },
    { nr: 'III', min: 8, plancher: ['d-uheld'],
      titel: t('Når noget går galt', 'When something goes wrong'),
      intro: t('Alle kan begå fejl. Det vigtigste er, hvordan man håndterer dem, og hvad man lærer.', 'Anyone can make mistakes. What matters most is how they are handled and what is learned.'),
      afsnit: [
        { h: t('Utilsigtede hændelser', 'Adverse events'),
          p: t('<p>En <b>utilsigtet hændelse</b> er en hændelse i sundhedsvæsenet, der har eller kunne have ført til skade for en patient. Formålet med at melde dem er <b>læring</b>, så det ikke sker igen, ikke at finde syndebukke. En god kultur er, at man tør sige det, også ved næsten-fejl. Hvordan indberetning foregår, og hvilke regler der gælder, ændrer sig, så følg stedets vejledning.</p>',
               '<p>An <b>adverse event</b> is an event in healthcare that has or could have harmed a patient. The aim of reporting is <b>learning</b>, so it does not happen again, not finding scapegoats. A good culture is to dare to speak up, also about near misses. How reporting works and which rules apply change, so follow local guidance.</p>') },
        { h: t('Hvad gør du?', 'What do you do?'),
          p: t('<p>Sørg først for patientens sikkerhed og hjælp, hvis der er behov. Fortæl det til din leder eller den ansvarlige, og vær ærlig over for patienten om, hvad der er sket. Dokumentér objektivt, og indberet efter stedets regler. Tal med nogen, hvis det påvirker dig: det er normalt at blive berørt.</p>',
               '<p>First ensure the patient\'s safety and help if needed. Tell your manager or the person responsible, and be honest with the patient about what happened. Document objectively, and report according to local rules. Talk to someone if it affects you: being affected is normal.</p>') },
        { h: t('Klage og erstatning', 'Complaints and compensation'),
          p: t('<p>Patienter kan klage over behandling og over brud på patientrettigheder, og de kan søge erstatning, hvis de har lidt skade. Klager behandles af en offentlig myndighed, og erstatning behandles af en særskilt ordning. Det er patientens ret, og som sundhedsperson skal du ikke afholde nogen fra at klage. Du kan hjælpe med at finde vejledning, fx på borger.dk eller via regionens patientvejledning.</p>',
               '<p>Patients can complain about treatment and about breaches of patient rights, and can seek compensation if harmed. Complaints are handled by a public authority and compensation by a separate scheme. It is the patient\'s right, and as a professional you must not discourage anyone from complaining. You can help find guidance, for example at borger.dk or via the region\'s patient advisory service.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Hvis du opdager, at du selv har lavet en fejl, så sig det med det samme. Skjulte fejl er langt farligere end synlige.</p>', '<p>If you discover you have made a mistake, say so at once. Hidden mistakes are far more dangerous than visible ones.</p>'),
      quiz: [
        { q: t('Hvad er formålet med at melde utilsigtede hændelser?', 'What is the purpose of reporting adverse events?'), a: [t('Læring, så det ikke sker igen', 'Learning, so it does not happen again'), t('At finde skyldige', 'Finding someone to blame'), t('At straffe', 'Punishing'), t('At undgå dokumentation', 'Avoiding documentation')], r: 0, x: t('Også næsten-fejl er værd at dele.', 'Near misses are also worth sharing.') },
        { q: t('Hvad gør du først, når noget er gået galt?', 'What do you do first when something has gone wrong?'), a: [t('Sikrer patientens sikkerhed og hjælper', 'Ensure the patient\'s safety and help'), t('Skriver en rapport først', 'Write a report first'), t('Venter og håber', 'Wait and hope'), t('Skjuler det', 'Hide it')], r: 0, x: t('Derefter fortæller du det til din leder.', 'Then you tell your manager.') },
        { q: t('Må du afholde en patient fra at klage?', 'May you discourage a patient from complaining?'), a: [t('Nej, det er patientens ret', 'No, it is the patient\'s right'), t('Ja, hvis det virker overflødigt', 'Yes, if it seems unnecessary'), t('Ja, hvis lederen siger det', 'Yes, if the manager says so'), t('Ja, hvis det er en lille sag', 'Yes, if it is minor')], r: 0, x: t('Du kan hjælpe med at finde vejledning.', 'You can help find guidance.') },
        { q: t('Hvorfor skal reglerne altid tjekkes?', 'Why must the rules always be checked?'), a: [t('De ændrer sig over tid', 'They change over time'), t('De er altid ens', 'They are always the same'), t('De gælder kun i teorien', 'They only apply in theory'), t('De er valgfrie', 'They are optional')], r: 0, x: t('Brug lovtekst, sundhed.dk og stedets instrukser.', 'Use the law text, sundhed.dk and local instructions.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.etikjura = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.etikjura = pick(LES, 1);
  OB.KAPITLER.push({ id: 'etikjura', nr: 'XXV', titel: 'Etik, jura og patientrettigheder', klar: true, intro: 'Etiske principper, informeret samtykke, tavshedspligt og hvad man gør, når noget går galt. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { etikjura: { titel: 'Ethics, law and patient rights', intro: 'Ethical principles, informed consent, confidentiality and what to do when something goes wrong. Own texts and drawings.' } });
})();
