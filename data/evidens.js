// Origo · Kapitel XXVI: Videnskabelig metode og evidens. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): almindeligt kendte begreber i evidensbaseret praksis (evidenspyramide, randomiseret forsøg, bias, relativ og absolut risiko). Ingen tekst fra OpenStax.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-evidens': { t: 'Evidenspyramiden', d: 'Fra ekspertudsagn til systematiske oversigter.', src: 'img/d-evidens.svg' },
    'd-forsoeg': { t: 'Forsøg og skævhed', d: 'Kontrolgruppe, randomisering, blinding og antal deltagere. Sammenhæng og årsag.', src: 'img/d-forsoeg.svg' },
    'd-kritisk': { t: 'At læse en undersøgelse kritisk', d: 'Fem spørgsmål: hvem, hvad, hvordan, hvor stor og hvem betalte.', src: 'img/d-kritisk.svg' }
  });
  const LES = [
    { nr: 'I', min: 8, plancher: ['d-evidens'],
      titel: t('Hvad er evidens?', 'What is evidence?'),
      intro: t('Evidensbaseret praksis betyder at træffe beslutninger ud fra den bedste viden, faglig erfaring og patientens ønsker.', 'Evidence-based practice means making decisions from the best knowledge, professional experience and the patient\'s wishes.'),
      afsnit: [
        { h: t('Tre ben', 'Three legs'),
          p: t('<p>Evidensbaseret praksis står på tre ben: <b>forskning</b> (den bedste tilgængelige viden), <b>din faglige erfaring</b> og <b>patientens værdier og ønsker</b>. Forskning alene afgør ikke, hvad der er bedst for den enkelte.</p>',
               '<p>Evidence-based practice stands on three legs: <b>research</b> (the best available knowledge), <b>your professional experience</b> and <b>the patient\'s values and wishes</b>. Research alone does not decide what is best for the individual.</p>') },
        { h: t('Evidenspyramiden', 'The evidence pyramid'),
          p: t('<p>Undersøgelser kan rangeres efter, hvor godt de beskytter mod fejl. Øverst står <b>systematiske oversigter</b> og <b>randomiserede forsøg</b>. Lavere ligger <b>kohorte- og case-control-studier</b>, derefter <b>case-rapporter</b> og nederst <b>ekspertudsagn</b>. Rangeringen er en tommelfingerregel: et dårligt udført forsøg kan være mindre pålideligt end et godt observationsstudie.</p>',
               '<p>Studies can be ranked by how well they protect against error. At the top are <b>systematic reviews</b> and <b>randomised trials</b>. Lower are <b>cohort and case-control studies</b>, then <b>case reports</b> and at the bottom <b>expert opinion</b>. The ranking is a rule of thumb: a poorly done trial can be less reliable than a good observational study.</p>') },
        { h: t('Fra spørgsmål til svar', 'From question to answer'),
          p: t('<p>Et godt spørgsmål beskriver <b>P</b> (patienter), <b>I</b> (indsats), <b>C</b> (sammenligning) og <b>O</b> (effekt). Fx: Har voksne med lænderygsmerter (P), der får træning (I), mindre smerte (O) end dem, der får almindelig pleje (C)? Søg i databaser som PubMed og i retningslinjer fra fx Sundhedsstyrelsen.</p>',
               '<p>A good question describes <b>P</b> (patients), <b>I</b> (intervention), <b>C</b> (comparison) and <b>O</b> (outcome). For example: do adults with low back pain (P) who receive exercise (I) have less pain (O) than those who get usual care (C)? Search databases like PubMed and guidelines from, for example, the Danish Health Authority.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Når en kollega siger "sådan har vi altid gjort", er det ikke nødvendigvis forkert, men det er et godt spørgsmål, hvad vi ved om, at det virker.</p>', '<p>When a colleague says "we have always done it this way", it is not necessarily wrong, but it is a good question what we know about whether it works.</p>'),
      quiz: [
        { q: t('Hvilke tre ting indgår i evidensbaseret praksis?', 'Which three things are part of evidence-based practice?'), a: [t('Forskning, faglig erfaring og patientens ønsker', 'Research, professional experience and patient wishes'), t('Kun forskning', 'Research only'), t('Kun erfaring', 'Experience only'), t('Kun lederens ønske', 'Only the manager\'s wish')], r: 0, x: t('Alle tre skal tænkes ind.', 'All three must be considered.') },
        { q: t('Hvad står øverst i evidenspyramiden?', 'What is at the top of the evidence pyramid?'), a: [t('Systematiske oversigter', 'Systematic reviews'), t('Ekspertudsagn', 'Expert opinion'), t('Case-rapporter', 'Case reports'), t('Én patients historie', 'One patient\'s story')], r: 0, x: t('De samler mange undersøgelser.', 'They pool many studies.') },
        { q: t('Hvad står P, I, C og O for?', 'What do P, I, C and O stand for?'), a: [t('Patient, indsats, sammenligning, effekt', 'Patient, intervention, comparison, outcome'), t('Plan, idé, kontrol, orden', 'Plan, idea, control, order'), t('Pleje, information, case, opfølgning', 'Care, information, case, follow-up'), t('Pris, indhold, kilde, år', 'Price, content, source, year')], r: 0, x: t('Det hjælper dig med at formulere et spørgsmål, du kan søge på.', 'It helps you formulate a question you can search for.') },
        { q: t('Er en høj placering i pyramiden altid en garanti?', 'Is a high place in the pyramid always a guarantee?'), a: [t('Nej, et dårligt udført forsøg kan være upålideligt', 'No, a poorly done trial can be unreliable'), t('Ja, altid', 'Yes, always'), t('Nej, pyramiden er ligegyldig', 'No, the pyramid is irrelevant'), t('Ja, hvis det er nyt', 'Yes, if it is new')], r: 0, x: t('Det er en tommelfingerregel.', 'It is a rule of thumb.') }
      ] },
    { nr: 'II', min: 10, plancher: ['d-forsoeg'],
      titel: t('Forsøg, skævhed og tal', 'Trials, bias and numbers'),
      intro: t('Hvorfor kan to undersøgelser give forskellige svar? Ofte skyldes det, hvordan de er lavet.', 'Why can two studies give different answers? Often it is due to how they were done.'),
      afsnit: [
        { h: t('Hvad gør et forsøg troværdigt?', 'What makes a trial trustworthy?'),
          p: t('<p>En <b>kontrolgruppe</b> viser, hvad der sker uden indsatsen. <b>Randomisering</b> fordeler deltagerne ved lodtrækning, så grupperne ligner hinanden. <b>Blinding</b> betyder, at deltagere og/eller forskere ikke ved, hvem der får hvad, så forventninger ikke påvirker resultatet. Man skal også have nok deltagere, ellers kan tilfældigheder dominere.</p>',
               '<p>A <b>control group</b> shows what happens without the intervention. <b>Randomisation</b> divides participants by lot so the groups resemble each other. <b>Blinding</b> means that participants and/or researchers do not know who gets what, so expectations do not affect the result. You also need enough participants, otherwise chance can dominate.</p>') },
        { h: t('Skævhed (bias) og forstyrrende faktorer', 'Bias and confounders'),
          p: t('<p><b>Bias</b> er systematiske fejl, der skubber resultatet i én retning, fx hvis kun de raske deltager, eller hvis nogle falder fra. En <b>forstyrrende faktor</b> hænger sammen med både indsats og effekt, fx alder. <b>Sammenhæng er ikke årsag:</b> to ting kan følges ad uden, at den ene forårsager den anden.</p>',
               '<p><b>Bias</b> is systematic error that pushes the result in one direction, for example if only the healthy take part or some drop out. A <b>confounder</b> is linked to both intervention and outcome, for example age. <b>Correlation is not causation:</b> two things can go together without one causing the other.</p>') },
        { h: t('Tal, der kan snyde', 'Numbers that can mislead'),
          p: t('<p>"Risikoen halveres" lyder stort, men hvis den falder fra 2 til 1 ud af 1000, er den <b>absolutte</b> forskel meget lille. Spørg derfor både efter <b>relativ</b> og <b>absolut</b> risiko. En <b>p-værdi</b> fortæller, hvor forenelig data er med, at der ingen effekt er, men ikke hvor stor eller vigtig effekten er. Et <b>konfidensinterval</b> viser usikkerheden omkring et estimat. Statistisk signifikant er ikke det samme som klinisk vigtigt.</p>',
               '<p>"The risk is halved" sounds big, but if it falls from 2 to 1 in 1000, the <b>absolute</b> difference is very small. So ask for both <b>relative</b> and <b>absolute</b> risk. A <b>p-value</b> tells how compatible the data are with there being no effect, but not how large or important the effect is. A <b>confidence interval</b> shows the uncertainty around an estimate. Statistically significant is not the same as clinically important.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Når en patient spørger "virker det?", så prøv at svare med tal i hverdagssprog: "Af 100 personer, der får det, får cirka X en bedre effekt, end hvis de ikke fik det."</p>', '<p>When a patient asks "does it work?", try to answer with numbers in everyday language: "Of 100 people who get it, about X get a better effect than if they did not."</p>'),
      quiz: [
        { q: t('Hvad gør randomisering?', 'What does randomisation do?'), a: [t('Fordeler deltagerne ved lodtrækning, så grupperne ligner hinanden', 'Divides participants by lot so groups resemble each other'), t('Skjuler resultaterne', 'Hides the results'), t('Gør forsøget kortere', 'Makes the trial shorter'), t('Øger antallet af deltagere', 'Increases the number of participants')], r: 0, x: t('Det mindsker skævhed i grupperne.', 'It reduces bias between the groups.') },
        { q: t('Hvad betyder blinding?', 'What does blinding mean?'), a: [t('At deltagere og/eller forskere ikke ved, hvem der får hvad', 'That participants and/or researchers do not know who gets what'), t('At ingen læser resultaterne', 'That nobody reads the results'), t('At data slettes', 'That data are deleted'), t('At forsøget er hemmeligt', 'That the trial is secret')], r: 0, x: t('Det begrænser forventningers indflydelse.', 'It limits the influence of expectations.') },
        { q: t('Hvis en risiko falder fra 2 til 1 ud af 1000, hvad er sandt?', 'If a risk falls from 2 to 1 in 1000, what is true?'), a: [t('Den relative risiko er halveret, men den absolutte forskel er lille', 'The relative risk is halved, but the absolute difference is small'), t('Der er ingen forskel', 'There is no difference'), t('Den absolutte risiko er halveret', 'The absolute risk is halved'), t('Det er et stort fald i absolutte tal', 'It is a large drop in absolute terms')], r: 0, x: t('Spørg altid efter både relative og absolutte tal.', 'Always ask for both relative and absolute numbers.') },
        { q: t('Hvad gælder for sammenhæng og årsag?', 'What applies to correlation and causation?'), a: [t('Sammenhæng beviser ikke årsag', 'Correlation does not prove causation'), t('Sammenhæng er altid årsag', 'Correlation is always causation'), t('Årsag kræver aldrig sammenhæng', 'Causation never needs correlation'), t('De er det samme', 'They are the same')], r: 0, x: t('Tænk på is og drukneulykker.', 'Think of ice cream and drownings.') }
      ] },
    { nr: 'III', min: 8, plancher: ['d-kritisk'],
      titel: t('Kritisk læsning og brug i praksis', 'Critical reading and use in practice'),
      intro: t('Du møder forskning i fagtidsskrifter, retningslinjer og nyheder. Her er en simpel måde at vurdere den på.', 'You meet research in journals, guidelines and the news. Here is a simple way to assess it.'),
      afsnit: [
        { h: t('Fem spørgsmål', 'Five questions'),
          p: t('<p><b>Hvem</b> blev undersøgt, og ligner de mine patienter? <b>Hvad</b> blev sammenlignet med hvad? <b>Hvordan</b> blev det gjort (kontrolgruppe, randomisering, blinding, frafald)? <b>Hvor stor</b> var effekten, og hvor sikker er den? <b>Hvem betalte</b>, og er der interessekonflikter?</p>',
               '<p><b>Who</b> was studied, and do they resemble my patients? <b>What</b> was compared with what? <b>How</b> was it done (control group, randomisation, blinding, dropout)? <b>How large</b> was the effect and how certain is it? <b>Who paid</b>, and are there conflicts of interest?</p>') },
        { h: t('Kilder du kan stole på', 'Sources you can trust'),
          p: t('<p>Brug først og fremmest nationale retningslinjer, systematiske oversigter og fagtidsskrifter med <b>peer review</b>. Vær varsom med kilder, der sælger noget, sociale medier og enkeltstående forsøg. En overskrift siger sjældent hele sandheden: læs mere end overskriften.</p>',
               '<p>First and foremost use national guidelines, systematic reviews and journals with <b>peer review</b>. Be careful with sources that sell something, social media and single trials. A headline seldom tells the whole truth: read more than the headline.</p>') },
        { h: t('Fra forskning til din patient', 'From research to your patient'),
          p: t('<p>Resultater er gennemsnit af grupper. Din patient kan afvige. Overvej, om patienten ligner dem i undersøgelsen, om indsatsen kan gennemføres hos jer, og hvad patienten selv ønsker. Angiv kilder, når du skriver opgaver, og gengiv andres tekst i egne ord med henvisning, så du ikke plagierer.</p>',
               '<p>Results are group averages. Your patient may differ. Consider whether the patient resembles those in the study, whether the intervention can be done where you work, and what the patient wants. Cite sources when writing assignments, and put others\' text in your own words with a reference so you do not plagiarise.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Hvis en ny metode lyder for god til at være sand, så tjek, hvem der har undersøgt den, og om flere uafhængige har fundet det samme.</p>', '<p>If a new method sounds too good to be true, check who studied it and whether several independent groups found the same.</p>'),
      quiz: [
        { q: t('Hvad betyder peer review?', 'What does peer review mean?'), a: [t('At andre fageksperter vurderer en artikel før udgivelse', 'Other experts assess an article before publication'), t('At artiklen er gratis', 'The article is free'), t('At artiklen er anbefalet af en læge', 'The article is recommended by a doctor'), t('At artiklen er kort', 'The article is short')], r: 0, x: t('Det er ingen garanti, men et vigtigt filter.', 'It is no guarantee but an important filter.') },
        { q: t('Hvorfor er interessekonflikter vigtige at kende?', 'Why are conflicts of interest important to know?'), a: [t('De kan påvirke, hvordan resultater præsenteres', 'They can affect how results are presented'), t('De gør altid studiet ugyldigt', 'They always invalidate the study'), t('De er ligegyldige', 'They are irrelevant'), t('De gælder kun for lægemidler', 'They only apply to drugs')], r: 0, x: t('Læs med kritisk blik, ikke med mistillid på forhånd.', 'Read critically, not with distrust in advance.') },
        { q: t('Hvad gælder for resultater fra forsøg?', 'What applies to results from trials?'), a: [t('De er gruppegennemsnit, og din patient kan afvige', 'They are group averages and your patient may differ'), t('De gælder præcis for alle', 'They apply exactly to everyone'), t('De gælder ikke i praksis', 'They do not apply in practice'), t('De er altid sikre', 'They are always certain')], r: 0, x: t('Tænk på patientens ønsker og forudsætninger.', 'Consider the patient\'s wishes and circumstances.') },
        { q: t('Hvordan undgår du plagiat?', 'How do you avoid plagiarism?'), a: [t('Skriv i egne ord og angiv kilden', 'Write in your own words and cite the source'), t('Kopiér og fjern anførselstegn', 'Copy and remove quotation marks'), t('Skriv uden kilder', 'Write without sources'), t('Brug kun overskrifter', 'Use only headlines')], r: 0, x: t('Citér kort og tydeligt, når du citerer.', 'Quote briefly and clearly when you quote.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.evidens = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.evidens = pick(LES, 1);
  OB.KAPITLER.push({ id: 'evidens', nr: 'XXVI', titel: 'Videnskabelig metode og evidens', klar: true, intro: 'Evidensbaseret praksis, forsøg og skævhed, tal der kan snyde, og kritisk læsning. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { evidens: { titel: 'Scientific method and evidence', intro: 'Evidence-based practice, trials and bias, numbers that can mislead, and critical reading. Own texts and drawings.' } });
})();
