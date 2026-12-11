// Origo · Kapitel XIX: Forflytning og løft. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Bygger på kapitlet Biomekanik. Faglig reference (intet kopieret): Arbejdstilsynets og branchearbejdsmiljørådenes vejledninger om forflytning og manuelt arbejde.
// Kapitlet er undervisning, ikke en instruktion til en bestemt patient. Følg altid dit arbejdssteds retningslinjer, uddannelse og vejleder.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-loft-arm': { t: 'Tæt på eller langt væk', d: 'Lastens arm bliver længere, når den holdes væk fra kroppen, og momentet i ryggen vokser med den.', src: 'img/d-loft-arm.svg' },
    'd-forflytning-valg': { t: 'Før forflytningen: fire spørgsmål', d: 'Kan patienten hjælpe, hvor tung er opgaven, hvordan er rummet, og hvad er udstyret?', src: 'img/d-forflytning-valg.svg' },
    'd-forebyg': { t: 'Fire lag i forebyggelsen', d: 'Planlæg, brug hjælpemidler, brug teknik og variér arbejdet.', src: 'img/d-forebyg.svg' }
  });
  const LES = [
    { nr: 'I', min: 8, plancher: ['d-loft-arm'],
      titel: t('Principper for løft og forflytning', 'Principles of lifting and transfers'),
      intro: t('Hvis du forstår, hvorfor et løft belaster ryggen, kan du selv finde den gode teknik. Princippet er det samme som i biomekanik: kraft gange arm.', 'If you understand why a lift loads the back, you can work out good technique yourself. The principle is the same as in biomechanics: force times arm.'),
      afsnit: [
        { h: t('Kort arm, lille moment', 'Short arm, small moment'),
          p: t('<p>Når du løfter noget, virker byrdens vægt i en afstand fra din ryg, og afstanden er <b>armen</b>. Jo længere væk byrden er, jo større bliver momentet, og jo mere skal rygmusklerne arbejde. Hold derfor byrden og patienten så tæt på kroppen som muligt, og stil dig så tæt på, som du kan.</p>',
               '<p>When you lift something, the weight of the load acts at a distance from your back, and that distance is the <b>arm</b>. The further away the load, the larger the moment and the harder the back muscles must work. Keep the load, and the patient, as close to your body as possible, and stand as close as you can.</p>') },
        { h: t('Stabil base og ingen vridning', 'A stable base and no twisting'),
          p: t('<p>Stå med fødderne i skulderbredde og med den ene fod lidt foran, så støttefladen er stor. Brug benenes muskler og skift vægt fra fod til fod i stedet for at bøje ryggen frem. Undgå at dreje overkroppen, mens du bærer en last. Vend hele kroppen ved at flytte fødderne. Vridning med belastning er hårdt for rygsøjlens led og skiver.</p>',
               '<p>Stand with your feet shoulder-width apart and one foot slightly forward, so the base of support is large. Use the leg muscles and shift weight from foot to foot instead of bending the back forward. Avoid twisting the trunk while carrying a load. Turn the whole body by moving your feet. Twisting under load is hard on the joints and discs of the spine.</p>') },
        { h: t('Planlæg før du bevæger dig', 'Plan before you move'),
          p: t('<p>Sig til patienten, hvad der skal ske, og bed om hjælp, hvor det er muligt. En patient, der selv gør en del af arbejdet, belaster dig mindre og bevarer sin egen funktion. Aftal tempo og tegn, så alle ved, hvornår der løftes, og sørg for plads og fri vej.</p>',
               '<p>Tell the patient what is going to happen and ask for help where possible. A patient who does part of the work loads you less and keeps their own function. Agree on pace and signals so everyone knows when the lift happens, and make sure there is space and a clear route.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Det gælder både den, der løfter, og den, der løftes. Skøre eller smertepåvirkede patienter må ikke trækkes i arme eller skuldre. Støt dem under de store led og lad dem bruge deres egen kraft, så meget de kan.</p>',
               '<p>This applies both to the person lifting and to the person being lifted. Frail or painful patients must not be pulled by the arms or shoulders. Support them around the large joints and let them use their own strength as much as they can.</p>'),
      quiz: [
        { q: t('Hvad sker der med momentet i ryggen, når byrden holdes længere væk?', 'What happens to the moment in the back when the load is held further away?'), a: [t('Det bliver større', 'It gets larger'), t('Det bliver mindre', 'It gets smaller'), t('Det er uændret', 'It is unchanged'), t('Det forsvinder', 'It disappears')], r: 0, x: t('Armen bliver længere, og moment er kraft gange arm.', 'The arm gets longer, and moment is force times arm.') },
        { q: t('Hvad er den bedste måde at vende sig med en last på?', 'What is the best way to turn while carrying a load?'), a: [t('Flytte fødderne', 'Move the feet'), t('Dreje overkroppen', 'Twist the trunk'), t('Bøje ryggen frem', 'Bend the back forward'), t('Holde vejret', 'Hold the breath')], r: 0, x: t('Så undgår du vridning i rygsøjlen.', 'That avoids twisting the spine.') },
        { q: t('Hvorfor bør patienten hjælpe, hvis det er muligt?', 'Why should the patient help if possible?'), a: [t('Det belaster dig mindre og bevarer patientens funktion', 'It loads you less and keeps the patient\'s function'), t('Det går hurtigere', 'It is faster'), t('Det er reglen i alle tilfælde', 'It is the rule in all cases'), t('Så patienten ikke behøver udstyr', 'So the patient needs no equipment')], r: 0, x: t('Begge dele gavner, men vurdér altid, hvad patienten kan.', 'Both help, but always assess what the patient can do.') },
        { q: t('Hvilken støtteflade giver bedst stabilitet?', 'Which base of support gives the best stability?'), a: [t('Fødderne i skulderbredde og den ene lidt foran', 'Feet shoulder-width apart and one slightly forward'), t('Fødderne samlet', 'Feet together'), t('Stå på tæerne', 'Standing on tiptoe'), t('Stå på ét ben', 'Standing on one leg')], r: 0, x: t('En stor støtteflade giver bedre balance.', 'A large base gives better balance.') }
      ] },

    { nr: 'II', min: 8, plancher: ['d-forflytning-valg'],
      titel: t('Planlægning, hjælpemidler og samarbejde', 'Planning, aids and cooperation'),
      intro: t('Den bedste teknik er den, du slipper for at bruge. Her lærer du at vurdere situationen og vælge hjælpemidler.', 'The best technique is the one you do not need. Here you learn to assess the situation and choose aids.'),
      afsnit: [
        { h: t('Fire spørgsmål før en forflytning', 'Four questions before a transfer'),
          p: t('<ol><li><b>Kan patienten hjælpe</b> og forstå, hvad der skal ske?</li><li><b>Hvor tung og krævende er opgaven</b>, og hvor længe varer den?</li><li><b>Hvordan er rummet</b>, og er der fri vej, nok plads og en passende seng- eller stolehøjde?</li><li><b>Hvilke hjælpemidler og hvor mange hænder skal der til?</b></li></ol>',
               '<ol><li><b>Can the patient help</b> and understand what is going to happen?</li><li><b>How heavy and demanding is the task</b>, and how long will it last?</li><li><b>What is the room like</b>, and is there a clear route, enough space and a suitable bed or chair height?</li><li><b>Which aids and how many pairs of hands are needed?</b></li></ol>') },
        { h: t('Hjælpemidler', 'Aids'),
          p: t('<p>Hævesænke-senge, glidelagner, drejeskiver, løftere og stålifte gør forflytninger lettere og sikrere for begge parter. De skal bruges efter instruktion, og man skal vide, hvor de er, og hvordan de virker, før man har brug for dem. Reglen er, at hvad udstyret kan løse, skal du ikke løse med din ryg.</p>',
               '<p>Height-adjustable beds, slide sheets, turntables, hoists and standing aids make transfers easier and safer for both parties. They must be used as instructed, and you must know where they are and how they work before you need them. The rule is that what equipment can solve, you should not solve with your back.</p>') },
        { h: t('Arbejd sammen', 'Work together'),
          p: t('<p>Nogle opgaver skal løses af to eller flere. Aftal, hvem der leder, og brug klare tegn, fx "klar, og nu". Sig til, hvis du ikke kan klare opgaven, og vent på hjælp. Ingen bliver skadet af at vente, men mange skader opstår, når man løfter for tungt alene.</p>',
               '<p>Some tasks must be done by two or more people. Agree who leads and use clear signals such as "ready, and now". Say so if you cannot manage the task and wait for help. Nobody is harmed by waiting, but many injuries happen when people lift too heavily alone.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Patientens tilstand kan ændre sig fra dag til dag. Smerter, svimmelhed, forvirring eller ny medicin kan betyde, at en forflytning, som gik fint i går, i dag kræver mere hjælp. Vurder igen hver gang, og sig det videre til dine kolleger.</p>',
               '<p>A patient\'s condition can change from day to day. Pain, dizziness, confusion or new medication can mean that a transfer that went well yesterday needs more help today. Reassess each time and pass it on to your colleagues.</p>'),
      quiz: [
        { q: t('Hvad er første spørgsmål før en forflytning?', 'What is the first question before a transfer?'), a: [t('Kan patienten hjælpe?', 'Can the patient help?'), t('Hvor hurtigt kan det gøres?', 'How fast can it be done?'), t('Hvem kigger på?', 'Who is watching?'), t('Hvad er klokken?', 'What time is it?')], r: 0, x: t('Patientens egen indsats kan gøre opgaven lettere og mere sikker.', 'The patient\'s own effort can make the task easier and safer.') },
        { q: t('Hvad gør du, hvis opgaven er for tung til dig alene?', 'What do you do if the task is too heavy for you alone?'), a: [t('Venter på hjælp eller bruger udstyr', 'Wait for help or use equipment'), t('Tager chancen', 'Take the chance'), t('Skynder dig', 'Hurry'), t('Lader patienten selv klare det', 'Leave the patient to manage')], r: 0, x: t('At vente er bedre end at skade sig selv eller patienten.', 'Waiting is better than hurting yourself or the patient.') },
        { q: t('Hvad er en fordel ved glidelagen?', 'What is an advantage of a slide sheet?'), a: [t('Mindre friktion og mindre kraft', 'Less friction and less force'), t('Mere friktion', 'More friction'), t('Patienten bliver tungere', 'The patient gets heavier'), t('Det kræver flere personer', 'It requires more people')], r: 0, x: t('Mindre friktion betyder, at du skal bruge mindre kraft.', 'Less friction means you need less force.') },
        { q: t('Hvorfor skal du vurdere patienten hver gang?', 'Why should you assess the patient every time?'), a: [t('Tilstanden kan ændre sig fra dag til dag', 'The condition can change from day to day'), t('Det er en tradition', 'It is a tradition'), t('Fordi vagten skifter', 'Because shifts change'), t('Det er ikke nødvendigt', 'It is not necessary')], r: 0, x: t('Smerter, svimmelhed og medicin kan ændre, hvad patienten kan.', 'Pain, dizziness and medication can change what the patient can do.') }
      ] },

    { nr: 'III', min: 8, plancher: ['d-forebyg'],
      titel: t('Rygbelastning og forebyggelse', 'Back loading and prevention'),
      intro: t('Rygskader kommer sjældent af ét løft. De opstår ofte af mange belastninger over tid. Her ser du, hvordan du kan forebygge.', 'Back injuries rarely come from a single lift. They often arise from many loads over time. Here you see how to prevent them.'),
      afsnit: [
        { h: t('Hvad belastes?', 'What is loaded?'),
          p: t('<p>Ryggen består af hvirvler, mellemhvirvelskiver, led, ledbånd og muskler. Skiverne virker som støddæmpere, og musklerne holder ryggen stabil. Når man løfter med en lang arm, skal musklerne yde meget kraft, og trykket i skiverne stiger. Tungt, gentaget eller vredet arbejde kan over tid give smerter og skade.</p>',
               '<p>The back consists of vertebrae, intervertebral discs, joints, ligaments and muscles. The discs act as shock absorbers, and the muscles keep the back stable. When lifting with a long arm, the muscles must produce a lot of force and pressure in the discs rises. Heavy, repeated or twisted work can over time cause pain and injury.</p>') },
        { h: t('Fire lag i forebyggelsen', 'Four layers of prevention'),
          p: t('<ol><li><b>Planlæg:</b> tænk over opgaven, patienten og rummet.</li><li><b>Brug hjælpemidler:</b> hæve-sænke-senge, glidelagner og lifte.</li><li><b>Brug teknik:</b> tæt på, stabil base og ingen vridning.</li><li><b>Variér:</b> skift mellem opgaver og stillinger, så belastningen ikke rammer det samme sted hele tiden.</li></ol><p>Hvert lag tager noget af belastningen. Kun at stole på teknik er det svageste lag.</p>',
               '<ol><li><b>Plan:</b> think about the task, the patient and the room.</li><li><b>Use aids:</b> height-adjustable beds, slide sheets and hoists.</li><li><b>Use technique:</b> close, stable base and no twisting.</li><li><b>Vary:</b> alternate between tasks and positions so the load does not fall on the same place all the time.</li></ol><p>Each layer takes part of the load. Relying only on technique is the weakest layer.</p>') },
        { h: t('Egen krop og tidlige tegn', 'Your own body and early signs'),
          p: t('<p>God almen form, regelmæssig træning og søvn hjælper kroppen. Lyt til tidlige tegn som stivhed, ømhed eller udstråling, og sig det til din vejleder eller leder i stedet for at arbejde videre. Tidlig handling gør ofte, at problemer bliver mindre. Meld arbejdsskader efter arbejdsstedets regler.</p>',
               '<p>Good general fitness, regular exercise and sleep help the body. Listen to early signs such as stiffness, soreness or radiating pain, and tell your supervisor or manager rather than working on. Acting early often keeps problems smaller. Report work injuries according to your workplace\'s rules.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Forebyggelse handler ikke kun om dig. Når du bruger hjælpemidler og aktiverer patienten, er det også bedre for patienten: færre fald, mindre smerte og bedre funktion. Det er en del af sundhedsfaglig kvalitet.</p>',
               '<p>Prevention is not only about you. When you use aids and activate the patient, it is also better for the patient: fewer falls, less pain and better function. It is part of professional quality.</p>'),
      quiz: [
        { q: t('Hvilken rolle har mellemhvirvelskiverne?', 'What role do the intervertebral discs have?'), a: [t('De virker som støddæmpere', 'They act as shock absorbers'), t('De laver blod', 'They make blood'), t('De styrer vejrtrækningen', 'They control breathing'), t('De danner hormoner', 'They produce hormones')], r: 0, x: t('Skiverne sidder mellem hvirvlerne og tager imod tryk.', 'The discs sit between the vertebrae and take up pressure.') },
        { q: t('Hvad er det svageste lag i forebyggelsen?', 'What is the weakest layer in prevention?'), a: [t('Kun at stole på teknik', 'Relying only on technique'), t('Planlægning', 'Planning'), t('Hjælpemidler', 'Aids'), t('Variation', 'Variation')], r: 0, x: t('Teknik er vigtig, men aflaster mindre end at undgå løftet.', 'Technique matters, but it relieves less than avoiding the lift.') },
        { q: t('Hvad gør du, hvis du får smerter i ryggen under arbejdet?', 'What do you do if you get back pain during work?'), a: [t('Siger det til din vejleder eller leder', 'Tell your supervisor or manager'), t('Arbejder videre uden at sige noget', 'Keep working without saying anything'), t('Ignorerer det i en uge', 'Ignore it for a week'), t('Tager flere opgaver', 'Take on more tasks')], r: 0, x: t('Tidlig handling kan forhindre, at det bliver værre.', 'Acting early can prevent it from getting worse.') },
        { q: t('Hvad betyder variation i arbejdet?', 'What does variation in work mean?'), a: [t('At skifte mellem opgaver og stillinger', 'Alternating between tasks and positions'), t('At arbejde hurtigere', 'Working faster'), t('At gøre det samme hele dagen', 'Doing the same all day'), t('At undgå pauser', 'Avoiding breaks')], r: 0, x: t('Så belastningen ikke rammer det samme sted hele tiden.', 'So the load does not fall on the same place all the time.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.forflytning = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.forflytning = pick(LES, 1);
  OB.KAPITLER.push({ id: 'forflytning', nr: 'XIX', titel: 'Forflytning og løft', klar: true, intro: 'Principper for løft, planlægning og hjælpemidler, rygbelastning og forebyggelse. Egne tekster og tegninger. Følg altid dit arbejdssteds retningslinjer.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { forflytning: { titel: 'Transfers and lifting', intro: 'Principles of lifting, planning and aids, back loading and prevention. Own texts and drawings. Always follow your workplace guidelines.' } });
})();
