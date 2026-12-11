// Origo · Kapitel XXVII: Folkesundhed og forebyggelse. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): Sundhedsstyrelsens anbefalinger om fysisk aktivitet (30 min. dagligt for voksne) og alkohol (10-4), Den Nationale Sundhedsprofil, Sundhedsstyrelsens terminologi om forebyggelse. Tal og anbefalinger opdateres af Sundhedsstyrelsen: tjek sst.dk. Ingen tekst fra OpenStax.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-forebyggelse': { t: 'Tre niveauer af forebyggelse', d: 'Primær, sekundær og tertiær forebyggelse med eksempler.', src: 'img/d-forebyggelse.svg' },
    'd-bestemmere': { t: 'Sundhedens bestemmere', d: 'Individ, levevaner, fællesskab og samfund. Ulighed i sundhed.', src: 'img/d-bestemmere.svg' },
    'd-kram': { t: 'KRAM: de fire livsstilsfaktorer', d: 'Kost, rygning, alkohol og motion.', src: 'img/d-kram.svg' }
  });
  const LES = [
    { nr: 'I', min: 8, plancher: ['d-forebyggelse'],
      titel: t('Hvad er folkesundhed og forebyggelse?', 'What are public health and prevention?'),
      intro: t('Sundhedsvæsenet behandler sygdom, men meget sygdom kan forebygges. Folkesundhed handler om hele befolkningens sundhed.', 'Healthcare treats disease, but much disease can be prevented. Public health is about the health of the whole population.'),
      afsnit: [
        { h: t('Folkesundhed', 'Public health'),
          p: t('<p><b>Folkesundhed</b> handler om befolkningens sundhed og om, hvordan den kan forbedres gennem samfundets indsatser: love, miljø, information, vaccinationer og adgang til sundhedsydelser. Man kigger på mønstre i grupper og ikke kun på den enkelte patient. I Danmark følger man udviklingen blandt andet i Den Nationale Sundhedsprofil, hvor mange borgere svarer på spørgsmål om deres helbred og vaner.</p>',
               '<p><b>Public health</b> is about the health of the population and how it can be improved through society\'s efforts: laws, environment, information, vaccination and access to health services. One looks at patterns in groups and not only at the individual patient. In Denmark developments are followed, among other things, in the National Health Profile, where many citizens answer questions about their health and habits.</p>') },
        { h: t('Primær, sekundær og tertiær forebyggelse', 'Primary, secondary and tertiary prevention'),
          p: t('<p>Forebyggelse opdeles ofte i tre niveauer. <b>Primær</b> forebyggelse forhindrer, at sygdom opstår (fx vaccination og tobaksregler). <b>Sekundær</b> finder sygdom tidligt (fx screening). <b>Tertiær</b> begrænser følger og tilbagefald hos dem, der allerede er syge (fx rehabilitering). Indsatser kan rettes mod hele befolkningen eller mod grupper med høj risiko.</p>',
               '<p>Prevention is often divided into three levels. <b>Primary</b> prevention stops disease from arising (for example vaccination and tobacco rules). <b>Secondary</b> finds disease early (for example screening). <b>Tertiary</b> limits consequences and relapse in those already ill (for example rehabilitation). Efforts can be aimed at the whole population or at high-risk groups.</p>') },
        { h: t('Sundhedsfremme', 'Health promotion'),
          p: t('<p><b>Sundhedsfremme</b> handler om at styrke det, der giver sundhed og trivsel, ikke kun at undgå sygdom: gode rammer for bevægelse, fællesskaber, meningsfuldt arbejde og indflydelse på eget liv.</p>',
               '<p><b>Health promotion</b> is about strengthening what creates health and wellbeing, not only avoiding disease: good conditions for movement, communities, meaningful work and influence over one\'s own life.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Også i behandling kan du forebygge: at hjælpe en patient med at komme op af sengen tidligt forebygger fx tab af funktion. Spørg dig selv, hvilket niveau din indsats ligger på.</p>', '<p>You can also prevent within treatment: helping a patient out of bed early prevents, for example, loss of function. Ask yourself which level your effort belongs to.</p>'),
      quiz: [
        { q: t('Hvilken type forebyggelse er screening?', 'Which type of prevention is screening?'), a: [t('Sekundær', 'Secondary'), t('Primær', 'Primary'), t('Tertiær', 'Tertiary'), t('Ingen af dem', 'None of them')], r: 0, x: t('Den finder sygdom tidligt.', 'It finds disease early.') },
        { q: t('Hvilken type er vaccination?', 'Which type is vaccination?'), a: [t('Primær', 'Primary'), t('Sekundær', 'Secondary'), t('Tertiær', 'Tertiary'), t('Rehabilitering', 'Rehabilitation')], r: 0, x: t('Den forhindrer, at sygdom opstår.', 'It stops disease from arising.') },
        { q: t('Hvad er rehabilitering ofte et eksempel på?', 'What is rehabilitation often an example of?'), a: [t('Tertiær forebyggelse', 'Tertiary prevention'), t('Primær forebyggelse', 'Primary prevention'), t('Screening', 'Screening'), t('Sundhedsfremme alene', 'Health promotion alone')], r: 0, x: t('Den begrænser følger og tilbagefald.', 'It limits consequences and relapse.') },
        { q: t('Hvad kigger folkesundhed især på?', 'What does public health mainly look at?'), a: [t('Mønstre i befolkningen og grupper', 'Patterns in the population and groups'), t('Kun den enkelte patient', 'Only the individual patient'), t('Kun hospitaler', 'Only hospitals'), t('Kun medicin', 'Only medicine')], r: 0, x: t('Men enkeltpersoner tæller naturligvis også.', 'But individuals of course also count.') }
      ] },
    { nr: 'II', min: 9, plancher: ['d-bestemmere'],
      titel: t('Hvad bestemmer vores sundhed?', 'What determines our health?'),
      intro: t('Helbred skabes ikke kun af den enkeltes valg. Rammerne omkring os betyder meget.', 'Health is not created by individual choices alone. The conditions around us matter a lot.'),
      afsnit: [
        { h: t('Lagene omkring os', 'The layers around us'),
          p: t('<p>Tænk på lag: inderst <b>alder, køn og arv</b>, derefter <b>levevaner</b> (kost, rygning, alkohol, motion, søvn), så <b>fællesskab og forhold</b> (familie, venner, arbejde, bolig, uddannelse) og yderst <b>samfundet</b> (økonomi, love, afgifter, miljø, adgang til sundhedsvæsen). Alle lag påvirker hinanden.</p>',
               '<p>Think of layers: innermost <b>age, sex and heredity</b>, then <b>lifestyle</b> (diet, smoking, alcohol, exercise, sleep), then <b>community and relationships</b> (family, friends, work, housing, education) and outermost <b>society</b> (economy, laws, taxes, environment, access to healthcare). All layers affect each other.</p>') },
        { h: t('Ulighed i sundhed', 'Inequality in health'),
          p: t('<p>Sundhed er skævt fordelt. Personer med kortere uddannelse og lavere indkomst har generelt flere sygdomme og kortere liv. Det kaldes <b>social ulighed i sundhed</b>. Det skyldes ikke kun valg, men også arbejdsvilkår, penge, viden, stress og muligheder. Sundhedsprofilerne peger på, at fysisk aktivitet er lavere, mental sundhed er under pres, og andelen med svær overvægt er steget. Opdaterede tal findes hos Sundhedsstyrelsen.</p>',
               '<p>Health is unevenly distributed. People with shorter education and lower income generally have more illness and shorter lives. This is called <b>social inequality in health</b>. It is not only due to choices but also working conditions, money, knowledge, stress and opportunities. The health profiles point out that physical activity is lower, mental health is under pressure and the share with severe overweight has increased. Updated figures are available from the Danish Health Authority.</p>') },
        { h: t('Strukturel og individuel forebyggelse', 'Structural and individual prevention'),
          p: t('<p><b>Strukturel</b> forebyggelse ændrer rammerne (fx afgifter, regler om røg og gode cykelstier). <b>Individuel</b> forebyggelse retter sig mod den enkelte (fx rådgivning). Strukturelle tiltag når ofte bredt og har større effekt på ulighed, mens rådgivning er vigtig for dem, der ønsker støtte til at ændre vaner.</p>',
               '<p><b>Structural</b> prevention changes the conditions (for example taxes, rules on smoking and good cycle paths). <b>Individual</b> prevention targets the person (for example counselling). Structural measures often reach widely and have more effect on inequality, while counselling is important for those who want support to change habits.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Når en patient ikke følger råd, så spørg, hvad der gør det svært. Ofte er forklaringen penge, tid, arbejde eller manglende støtte, ikke manglende vilje.</p>', '<p>When a patient does not follow advice, ask what makes it difficult. Often the explanation is money, time, work or lack of support, not lack of will.</p>'),
      quiz: [
        { q: t('Hvad kaldes sociale forskelle i sundhed?', 'What are social differences in health called?'), a: [t('Ulighed i sundhed', 'Inequality in health'), t('Sundhedsfremme', 'Health promotion'), t('Screening', 'Screening'), t('Compliance', 'Compliance')], r: 0, x: t('Den hænger sammen med uddannelse, indkomst og vilkår.', 'It is linked to education, income and conditions.') },
        { q: t('Hvilket er et eksempel på strukturel forebyggelse?', 'Which is an example of structural prevention?'), a: [t('Afgifter og røgregler', 'Taxes and smoking rules'), t('En samtale om kost', 'A talk about diet'), t('Et råd til én patient', 'Advice to one patient'), t('En blodprøve', 'A blood test')], r: 0, x: t('Den ændrer rammerne for alle.', 'It changes the conditions for everyone.') },
        { q: t('Hvilket lag hører til levevaner?', 'Which layer belongs to lifestyle?'), a: [t('Kost, rygning, alkohol, motion og søvn', 'Diet, smoking, alcohol, exercise and sleep'), t('Love og afgifter', 'Laws and taxes'), t('Arv', 'Heredity'), t('Bolig', 'Housing')], r: 0, x: t('Love og bolig hører til andre lag.', 'Laws and housing belong to other layers.') },
        { q: t('Hvad kan ligge bag, at en patient ikke følger et råd?', 'What can lie behind a patient not following advice?'), a: [t('Penge, tid, arbejde eller manglende støtte', 'Money, time, work or lack of support'), t('Altid dovenskab', 'Always laziness'), t('Altid uvidenhed', 'Always ignorance'), t('Altid modvilje', 'Always reluctance')], r: 0, x: t('Spørg nysgerrigt frem for at dømme.', 'Ask with curiosity rather than judging.') }
      ] },
    { nr: 'III', min: 9, plancher: ['d-kram'],
      titel: t('KRAM: kost, rygning, alkohol og motion', 'KRAM: diet, smoking, alcohol and exercise'),
      intro: t('De fire faktorer forklarer en stor del af sygdomsbyrden. Sundhedsstyrelsen giver officielle anbefalinger, som opdateres.', 'The four factors explain a large part of the disease burden. The Danish Health Authority gives official recommendations, which are updated.'),
      afsnit: [
        { h: t('Motion og alkohol', 'Exercise and alcohol'),
          p: t('<p>Sundhedsstyrelsen anbefaler, at voksne er fysisk aktive mindst <b>30 minutter hver dag</b> med moderat intensitet, så man bliver let forpustet, og indimellem med høj intensitet. Anbefalingerne ligger tæt på WHO\'s, som angiver mindst 150 minutters moderat aktivitet om ugen. For alkohol er anbefalingen <b>10-4</b>: højst 10 genstande om ugen og højst 4 ved en enkelt lejlighed.</p>',
               '<p>The Danish Health Authority recommends that adults are physically active at least <b>30 minutes every day</b> at moderate intensity, so one gets slightly out of breath, and occasionally at high intensity. The recommendations are close to WHO\'s, which specify at least 150 minutes of moderate activity per week. For alcohol the recommendation is <b>10-4</b>: at most 10 units a week and at most 4 on a single occasion.</p>') },
        { h: t('Kost og rygning', 'Diet and smoking'),
          p: t('<p>De officielle kostråd lægger vægt på en varieret kost med meget grønt, frugt og fuldkorn, mere fisk og bælgfrugter og mindre sukker, salt og forarbejdet kød. Rygning øger risikoen for bl.a. kræft, hjerte-kar-sygdom og lungesygdom, og passiv rygning skader også. At stoppe gavner i alle aldre, og der findes hjælp via læge og kommunen. Tjek altid de aktuelle råd på sst.dk.</p>',
               '<p>The official dietary advice emphasises a varied diet with plenty of vegetables, fruit and whole grains, more fish and legumes and less sugar, salt and processed meat. Smoking increases the risk of, among others, cancer, cardiovascular disease and lung disease, and passive smoking also harms. Quitting benefits at any age, and help is available through the doctor and the municipality. Always check the current advice at sst.dk.</p>') },
        { h: t('Rådgivning, der virker', 'Counselling that works'),
          p: t('<p>Spørg, hvad personen selv ønsker. Brug åbne spørgsmål og små, konkrete mål (se kapitlerne om psykologi). Undgå skræmmekampagner og skyld. Henvis til støtte, fx læge, kommunens sundhedscenter og rygestoplinjen. Husk, at ikke alle har lige gode muligheder.</p>',
               '<p>Ask what the person wants. Use open questions and small, concrete goals (see the chapters on psychology). Avoid scare tactics and blame. Refer to support, for example the doctor, the municipality\'s health centre and quitline. Remember that not everyone has equal opportunities.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Spørg til vaner som en naturlig del af anamnesen, uden at dømme: "Hvordan ser en almindelig dag ud med hensyn til bevægelse?" Gem de officielle tal til, når nogen spørger.</p>', '<p>Ask about habits as a natural part of the history, without judging: "What does an ordinary day look like in terms of movement?" Save the official figures for when someone asks.</p>'),
      quiz: [
        { q: t('Hvad er alkoholanbefalingen 10-4?', 'What is the alcohol recommendation 10-4?'), a: [t('Højst 10 genstande om ugen og højst 4 ad gangen', 'At most 10 units a week and at most 4 at a time'), t('Mindst 10 genstande om ugen', 'At least 10 units a week'), t('10 dage uden alkohol og 4 med', '10 days without alcohol and 4 with'), t('Højst 4 om ugen', 'At most 4 a week')], r: 0, x: t('Det gælder både mænd og kvinder.', 'It applies to both men and women.') },
        { q: t('Hvad anbefaler Sundhedsstyrelsen voksne om motion?', 'What does the Danish Health Authority recommend for adults about exercise?'), a: [t('Mindst 30 minutter hver dag, moderat intensitet', 'At least 30 minutes every day, moderate intensity'), t('Kun weekender', 'Weekends only'), t('Kun hård træning', 'Only hard training'), t('Intet', 'Nothing')], r: 0, x: t('Små pauser på mindst 10 minutter tæller også.', 'Short bouts of at least 10 minutes also count.') },
        { q: t('Hvad bør du undgå i rådgivning?', 'What should you avoid in counselling?'), a: [t('Skræmmekampagner og skyld', 'Scare tactics and blame'), t('Åbne spørgsmål', 'Open questions'), t('Små mål', 'Small goals'), t('At spørge, hvad personen ønsker', 'Asking what the person wants')], r: 0, x: t('De virker sjældent og kan skabe modstand.', 'They seldom work and can create resistance.') },
        { q: t('Hvor tjekker du de nyeste officielle anbefalinger?', 'Where do you check the latest official recommendations?'), a: [t('Hos Sundhedsstyrelsen (sst.dk)', 'With the Danish Health Authority (sst.dk)'), t('På et tilfældigt forum', 'On a random forum'), t('Fra hukommelsen', 'From memory'), t('I en gammel lærebog', 'In an old textbook')], r: 0, x: t('Anbefalinger opdateres.', 'Recommendations are updated.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.folkesundhed = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.folkesundhed = pick(LES, 1);
  OB.KAPITLER.push({ id: 'folkesundhed', nr: 'XXVII', titel: 'Folkesundhed og forebyggelse', klar: true, intro: 'Forebyggelsens niveauer, sundhedens bestemmere og ulighed, og KRAM. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { folkesundhed: { titel: 'Public health and prevention', intro: 'Levels of prevention, determinants of health and inequality, and KRAM. Own texts and drawings.' } });
})();
