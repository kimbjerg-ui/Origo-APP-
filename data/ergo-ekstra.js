// Origo · Ekstra øvelsesspørgsmål til de fire ergoterapi-kapitler (aktivitetsanalyse, hånden, ergonomi, hjælpemidler). Egne spørgsmål, bygget på kapitlernes tekster.
// Køres efter kapitlerne og lægger spørgsmål til hver lektions quiz på dansk og engelsk.
(function () {
  const T = (a) => ({ __t: a });
  const M = (q, o, x) => ({ q: q, a: o, r: 0, x: x });
  const S = (q, r, x) => ({ t: 'sf', q: q, r: r, x: x });
  const P = (q, p, x) => ({ t: 'par', q: q, p: p, x: x });
  const R = (q, a, x) => ({ t: 'raek', q: q, a: a, x: x });
  const X = {
    'aktivitetsanalyse:0': [
      M(['Hvad består aktiviteten af?', 'What does the activity consist of?'], [['Trin, redskaber og krav', 'Steps, tools and demands'], ['Kun personens ønsker', 'Only the person’s wishes'], ['Rummet og tiden', 'The room and the time'], ['Kun et redskab', 'Only one tool']], ['Rum og tid hører til omgivelserne.', 'Room and time belong to the environment.']),
      M(['Hvad hører til omgivelserne?', 'What belongs to the environment?'], [['Rummet, de andre mennesker og tiden', 'The room, the other people and the time'], ['Kroppen og sanserne', 'The body and the senses'], ['Trinene i opgaven', 'The steps of the task'], ['Personens tanker', 'The person’s thoughts']], ['Personen har krop, sanser, tanker og ønsker.', 'The person has body, senses, thoughts and wishes.']),
      S(['Når en aktivitet ikke lykkes, er det altid personen, der skal ændres.', 'When an activity does not succeed, it is always the person who must change.'], false, ['Ofte er det letteste at ændre aktivitet eller omgivelser.', 'Often the easiest is to change the activity or environment.']),
      M(['En træt person kan lave morgenmad i et lille køkken, men ikke i et med højt placerede tallerkener. Hvad har ændret sig?', 'A tired person can make breakfast in a small kitchen but not in one with high-placed plates. What has changed?'], [['Omgivelserne', 'The environment'], ['Personen', 'The person'], ['Aktivitetens navn', 'The name of the activity'], ['Intet', 'Nothing']], ['Personen er den samme.', 'The person is the same.'])
    ],
    'aktivitetsanalyse:1': [
      R(['Sæt de fire trin i rækkefølge.', 'Put the four steps in order.'], [['Del opgaven op', 'Break the task down'], ['Se på kravene til kroppen', 'Look at the demands on the body'], ['Se på kravene til omgivelserne', 'Look at the demands of the environment'], ['Tilpas', 'Adapt']], ['Analysen ender i en tilpasning.', 'The analysis ends in an adaptation.']),
      S(['En aktivitetsanalyse siger noget om aktiviteten, ikke om personen.', 'An activity analysis says something about the activity, not the person.'], true, ['Den sammenholdes bagefter med, hvad personen kan og vil.', 'It is afterwards set against what the person can and wants.']),
      M(['Hvilket spørgsmål kan du stille, når personen skal koge te?', 'Which question can you ask when the person is to make tea?'], [['Kan personen løfte en fyldt kedel?', 'Can the person lift a full kettle?'], ['Hvad hedder personens nabo?', 'What is the name of the person’s neighbour?'], ['Hvornår blev kedlen produceret?', 'When was the kettle produced?'], ['Hvilken farve har koppen?', 'What colour is the cup?']], ['Spørgsmålene viser, hvor det kan knibe.', 'The questions show where it can be difficult.']),
      M(['Hvilke krav til kroppen kan en aktivitet stille?', 'Which demands on the body can an activity make?'], [['Bevægelse, kraft, sansning og tænkning', 'Movement, strength, senses and thinking'], ['Kun kraft', 'Only strength'], ['Kun hukommelse', 'Only memory'], ['Ingen', 'None']], ['Alle fire kan spille ind.', 'All four can play a part.'])
    ],
    'aktivitetsanalyse:2': [
      R(['Sæt støtte-skalaen i rækkefølge, fra mest til mindst støtte.', 'Put the support scale in order, from most to least support.'], [['Hjælperen gør det hele', 'The helper does everything'], ['Hjælperen gør dele', 'The helper does parts'], ['Personen bruger tilpasset redskab', 'The person uses an adapted tool'], ['Personen gør det selv', 'The person does it alone']], ['Du vælger det punkt, hvor opgaven er tilpas svær.', 'You choose the point where the task is suitably hard.']),
      M(['Hvad sker der, hvis en opgave er for let?', 'What happens if a task is too easy?'], [['Personen kedsommer', 'The person gets bored'], ['Personen udvikler sig hurtigt', 'The person develops quickly'], ['Personen får frustration', 'The person gets frustrated'], ['Ingenting', 'Nothing']], ['For svær giver frustration og opgivelse.', 'Too hard gives frustration and giving up.']),
      S(['En kombination af tilpasninger hjælper ofte bedst.', 'A combination of adaptations often helps best.'], true, ['Redskab, omgivelser, metode og støtte kan kombineres.', 'Tool, environment, method and support can be combined.']),
      M(['Hvilken tilpasning er en huskeliste med billeder?', 'Which adaptation is a reminder list with pictures?'], [['Støtte', 'Support'], ['Redskab', 'Tool'], ['Omgivelser', 'Environment'], ['Metode', 'Method']], ['Den støtter hukommelsen og rækkefølgen.', 'It supports memory and sequence.'])
    ],
    'ergohaand:0': [
      M(['Hvor mange knogler har hånden i alt?', 'How many bones does the hand have in total?'], [['27', '27'], ['10', '10'], ['5', '5'], ['54', '54']], ['8 håndrodsknogler, 5 mellemhåndsknogler og 14 falanger.', '8 carpals, 5 metacarpals and 14 phalanges.']),
      M(['Hvilket led ligger ved fingerens grund?', 'Which joint is at the base of the finger?'], [['MCP', 'MCP'], ['PIP', 'PIP'], ['DIP', 'DIP'], ['Karpaltunnelen', 'The carpal tunnel']], ['PIP ligger i midten og DIP yderst.', 'PIP is in the middle and DIP outermost.']),
      S(['PIP- og DIP-leddene er hængselled, som kun bøjer og strækker.', 'The PIP and DIP joints are hinge joints that only bend and straighten.'], true, ['MCP kan også sprede fingrene.', 'The MCP can also spread the fingers.']),
      M(['Hvad hedder bevægelsen, hvor tommelfingerspidsen føres over til de andre fingre?', 'What is the movement called where the thumb tip is brought to the other fingers?'], [['Modstilling (opposition)', 'Opposition'], ['Spredning', 'Abduction of fingers'], ['Strækning', 'Extension'], ['Nøglegreb', 'Key grip']], ['Uden den kan vi ikke gribe fint.', 'Without it we cannot grip finely.'])
    ],
    'ergohaand:1': [
      M(['Hvilket greb omslutter en kop eller en stang?', 'Which grip encloses a cup or a rod?'], [['Cylindergreb', 'Cylinder grip'], ['Pincetgreb', 'Pinch grip'], ['Krogegreb', 'Hook grip'], ['Nøglegreb', 'Key grip']], ['Kraftgreb med hele hånden.', 'A power grip with the whole hand.']),
      M(['Hvilket greb bruger man til at bære en pose?', 'Which grip is used to carry a bag?'], [['Krogegreb', 'Hook grip'], ['Pincetgreb', 'Pinch grip'], ['Kuglegreb', 'Spherical grip'], ['Cylindergreb', 'Cylinder grip']], ['Bøjede fingre fungerer som en krog.', 'Bent fingers work as a hook.']),
      S(['De fleste aktiviteter kræver et skift mellem kraftgreb og præcisionsgreb.', 'Most activities require a shift between power grip and precision grip.'], true, ['Fx at holde en pen og derefter løfte en kop.', 'For example holding a pen and then lifting a cup.']),
      M(['Hvad kan ergoterapeuten gøre, når et greb bliver svært?', 'What can the occupational therapist do when a grip becomes hard?'], [['Ændre redskabet eller måden aktiviteten udføres på', 'Change the tool or the way the activity is done'], ['Opgive aktiviteten', 'Give up the activity'], ['Kun give smertestillende', 'Only give painkillers'], ['Ændre personens ønsker', 'Change the person’s wishes']], ['Fx tykkere skafter.', 'For example thicker handles.'])
    ],
    'ergohaand:2': [
      M(["Hvornår er snurren fra karpaltunnelen ofte værst?", "When is tingling from the carpal tunnel often worst?"], [["Om natten", "At night"], ["Lige efter et måltid", "Right after a meal"], ["Når hånden er varm", "When the hand is warm"], ["Når armen hænger ned", "When the arm hangs down"]], ["Mange sover med bøjet håndled, og så stiger trykket i tunnelen.", "Many people sleep with a bent wrist, which raises the pressure in the tunnel."]),
      M(['Hvilken nerve giver følelse på håndryggen og løfter håndleddet?', 'Which nerve gives sensation on the back of the hand and lifts the wrist?'], [['N. radialis', 'The radial nerve'], ['N. medianus', 'The median nerve'], ['N. ulnaris', 'The ulnar nerve'], ['N. femoralis', 'The femoral nerve']], ['Den strækker også fingrene.', 'It also extends the fingers.']),
      S(['Prikken i tommel, pege- og langfinger kan tyde på tryk på n. medianus, men det er ikke en diagnose.', 'Tingling in thumb, index and middle finger can suggest pressure on the median nerve, but it is not a diagnosis.'], true, ['Vurderingen hører til en læge.', 'The assessment belongs to a doctor.']),
      M(['Hvilken nerve styrer de fleste af håndens små muskler?', 'Which nerve controls most of the small muscles of the hand?'], [['N. ulnaris', 'The ulnar nerve'], ['N. radialis', 'The radial nerve'], ['N. medianus', 'The median nerve'], ['N. ischiadicus', 'The sciatic nerve']], ['Den giver også følelse til lillefingeren.', 'It also gives sensation to the little finger.'])
    ],
    'ergonomi:0': [
      M(['Hvor langt væk bør skærmen være?', 'How far away should the screen be?'], [['Omkring en armslængde', 'About an arm’s length'], ['Så tæt som muligt', 'As close as possible'], ['Fem meter', 'Five metres'], ['Lige under næsen', 'Right under the nose']], ['Skærmen er omkring øjenhøjde.', 'The screen is around eye level.']),
      M(['Hvor bør albuerne være?', 'Where should the elbows be?'], [['Omkring en ret vinkel og tæt på kroppen', 'Around a right angle and close to the body'], ['Højt oppe ved ørerne', 'High up by the ears'], ['Helt strakte', 'Fully straight'], ['Bag ryggen', 'Behind the back']], ['Så belastes skuldrene mindre.', 'This strains the shoulders less.']),
      S(['Vinklerne i ergonomi er en facitliste, der passer alle.', 'The angles in ergonomics are an answer key that fits everyone.'], false, ['De er tommelfingerregler. Spørg personen.', 'They are rules of thumb. Ask the person.']),
      M(['Hvor mange ting justerer du ad gangen?', 'How many things do you adjust at a time?'], [['En ad gangen', 'One at a time'], ['Alt på én gang', 'Everything at once'], ['Ingenting', 'Nothing'], ['Fem på én gang', 'Five at once']], ['Så kan du mærke, hvad der hjælper.', 'Then you can feel what helps.'])
    ],
    'ergonomi:1': [
      S(['Kapaciteten er den samme hver dag.', 'The capacity is the same every day.'], false, ['Den falder ved dårlig søvn, sygdom, smerte og stress.', 'It falls with poor sleep, illness, pain and stress.']),
      M(['Hvilket tiltag mindsker kravene?', 'Which measure reduces the demands?'], [['Dele opgaven op og bruge hjælpemidler', 'Splitting the task and using aids'], ['Sove mere', 'Sleeping more'], ['Træne musklerne', 'Training the muscles'], ['Lære teknik', 'Learning technique']], ['De andre øger kapaciteten.', 'The others increase capacity.']),
      M(['Hvilket tiltag øger kapaciteten?', 'Which measure increases capacity?'], [['Hvile og træne', 'Rest and training'], ['Flere gentagelser', 'More repetitions'], ['Tungere løft', 'Heavier lifts'], ['Mere tidspres', 'More time pressure']], ['Hvile og søvn er en del af kapaciteten.', 'Rest and sleep are part of capacity.']),
      M(['Hvad hører til kravene?', 'What belongs to the demands?'], [['Vægt, hyppighed og tidspres', 'Weight, frequency and time pressure'], ['Muskelstyrke', 'Muscle strength'], ['Erfaring', 'Experience'], ['Søvn', 'Sleep']], ['Kapacitet er styrke, hvile, teknik og helbred.', 'Capacity is strength, rest, technique and health.'])
    ],
    'ergonomi:2': [
      M(['Hvordan er håndleddet i en neutral stilling?', 'How is the wrist in a neutral position?'], [['Lige', 'Straight'], ['Bøjet langt op', 'Bent far up'], ['Bøjet langt ned', 'Bent far down'], ['Drejet ud til siden', 'Turned out to the side']], ['Her glider senerne frit.', 'Here the tendons glide freely.']),
      M(['Hvilken stilling belaster mere?', 'Which position strains more?'], [['En arm over skulderhøjde', 'An arm above shoulder height'], ['Skulderen hænger afslappet', 'The shoulder hangs relaxed'], ['Oprejst nakke', 'Upright neck'], ['Støttet ryg', 'Supported back']], ['Yderstillinger belaster mere.', 'Extreme positions strain more.']),
      S(['Ofte er det arbejdet, der skal flytte sig, ikke personen.', 'Often it is the work that must move, not the person.'], true, ['Fx hæv skærmen eller bring materialerne tættere på.', 'For example raise the screen or bring materials closer.']),
      M(['Hvad kan hjælpe et håndled, der er bøjet ved brug af værktøj?', 'What can help a wrist that is bent when using a tool?'], [['Et redskab med bøjet skaft', 'A tool with a bent handle'], ['Mere kraft', 'More force'], ['Længere pauser uden ændring', 'Longer breaks without change'], ['Intet', 'Nothing']], ['Så kan håndleddet være lige.', 'Then the wrist can be straight.'])
    ],
    'hjaelpemidler:0': [
      M(['Hvilke fire slags løsning findes der?', 'Which four kinds of solution exist?'], [['Træne, ændre metode, ændre omgivelser, bruge hjælpemiddel', 'Train, change method, change environment, use an aid'], ['Kun hjælpemidler', 'Only aids'], ['Kun træning', 'Only training'], ['Kun medicin', 'Only medicine']], ['Ofte er en kombination bedst.', 'Often a combination is best.']),
      S(['Reglerne for hjælpemidler er lokale og ændrer sig.', 'The rules for aids are local and change.'], true, ['Find de aktuelle regler hos kommunen.', 'Find the current rules at the municipality.']),
      M(['Hvad bruger du til at finde stedet, hvor det går galt?', 'What do you use to find where it goes wrong?'], [['Aktivitetsanalyse', 'Activity analysis'], ['Et produktkatalog', 'A product catalogue'], ['Et tilfældigt gæt', 'A random guess'], ['Et prisoverslag', 'A price estimate']], ['Start med aktiviteten, ikke produktet.', 'Start with the activity, not the product.']),
      M(['Hvem betaler afhænger af?', 'Who pays depends on…'], [['Kommunen, regionen eller personen selv', 'The municipality, the region or the person themselves'], ['Altid staten', 'Always the state'], ['Altid personen', 'Always the person'], ['Altid ergoterapeuten', 'Always the occupational therapist']], ['Det er fastsat i lovgivningen.', 'It is set in legislation.'])
    ],
    'hjaelpemidler:1': [
      M(['Hvad er en risikabel kombination i badet?', 'What is a risky combination in the bathroom?'], [['Karkant, glat gulv og våde fødder', 'Tub edge, slippery floor and wet feet'], ['Håndbruser og badebænk', 'Handheld shower and bath bench'], ['Skridsikring og lys', 'Non-slip and light'], ['Støttegreb og fri gang', 'Grab rail and clear way']], ['Skridsikring og badebænk er løsninger.', 'Non-slip and bath bench are solutions.']),
      S(['Mange fald sker på vej til toilettet om natten.', 'Many falls happen on the way to the toilet at night.'], true, ['Lys og fri gang er ofte vigtigere end et nyt produkt.', 'Light and a clear way are often more important than a new product.']),
      M(['Hvilket hjælpemiddel kan hjælpe, når det er svært at rejse sig fra toilettet?', 'Which aid can help when it is hard to rise from the toilet?'], [['Toiletforhøjer eller støttegreb', 'Raised toilet seat or grab rails'], ['Ekstra tæppe', 'An extra rug'], ['Glat måtte', 'A slippery mat'], ['Dørtrin', 'A door threshold']], ['Et godt greb skal være fastgjort sikkert.', 'A good rail must be securely fixed.']),
      M(['Hvad skal du vurdere, udover hvordan personen sidder?', 'What should you assess besides how the person sits?'], [['Hvordan personen kommer ind og ud', 'How the person gets in and out'], ['Badeværelsets farve', 'The colour of the bathroom'], ['Prisen på flisen', 'The price of the tile'], ['Intet', 'Nothing']], ['Adgang er en del af løsningen.', 'Access is part of the solution.'])
    ],
    'hjaelpemidler:2': [
      M(['Hvad giver en rollator, som en stok ikke giver?', 'What does a walker give that a stick does not?'], [['Mere stabilitet', 'More stability'], ['Mindre støtte', 'Less support'], ['Ingen støtte', 'No support'], ['Kun feedback', 'Only feedback']], ['Nogle har også sæde til hvil.', 'Some also have a seat for rest.']),
      S(['Et hjælpemiddel skal afprøves og tilpasses personen i hjemmet.', 'An aid must be tried and adapted to the person in the home.'], true, ['Kan døre og gange rumme det?', 'Can doors and corridors take it?']),
      M(["Hvorfor er det lettere at rejse sig fra en høj stol?", "Why is it easier to stand up from a high chair?"], [["Benene skal løfte kroppen et kortere stykke", "The legs have to lift the body a shorter distance"], ["Armene får flere kræfter, når stolen er høj", "The arms get more strength when the chair is high"], ["Kroppen vejer mindre i en høj stol", "The body weighs less in a high chair"], ["Fødderne behøver ikke at røre gulvet", "The feet do not need to touch the floor"]], ["Hofte og knæ er mindre bøjede fra start.", "Hip and knee are less bent from the start."]),
      M(['Hvilket spørgsmål stiller du, når en borger skal hjælpes af andre?', 'Which question do you ask when a citizen is to be helped by others?'], [['Hvad kan personen selv?', 'What can the person do alone?'], ['Hvor tung er du?', 'How heavy are you?'], ['Hvem betaler?', 'Who pays?'], ['Hvornår er det slut?', 'When is it over?']], ['Brug glidebræt, drejeskive eller lift efter risikovurdering.', 'Use a slide sheet, turntable or lift after risk assessment.'])
    ],
    'hjaelpemidler:3': [
      M(['Hvad kan hjælpe ved svagt greb ved spisning?', 'What can help with a weak grip when eating?'], [['Tykkere og vinklede håndtag', 'Thicker and angled handles'], ['Tyndere bestik', 'Thinner cutlery'], ['Glat tallerken', 'A slippery plate'], ['Intet', 'Nothing']], ['Antiglidemåtte og tallerken med kant hjælper også.', 'A non-slip mat and a plate with a rim also help.']),
      M(["Hvad kan hjælpe, når det er svært at bøje sig ned til skoene?", "What can help when it is hard to bend down to your shoes?"], [["Et langskaftet skohorn", "A long-handled shoehorn"], ["En kop med to hanke", "A cup with two handles"], ["En antiglidemåtte", "A non-slip mat"], ["En åbner til dåser", "A can opener"]], ["Sko med velcro eller elastik kan også gøre det lettere.", "Shoes with velcro or elastic can also make it easier."]),
      S(['Tøjvalg er en del af personens identitet, så spørg, hvordan personen vil klæde sig.', 'Clothing is part of a person’s identity, so ask how the person wants to dress.'], true, ['Hjælp skal passe til personens ønsker.', 'Help must fit the person’s wishes.']),
      M(['Hvilke hjælpemidler kan spare leddene i køkkenet?', 'Which aids can spare the joints in the kitchen?'], [['Gribetang og åbnere til dåser og flasker', 'Grabber and openers for cans and bottles'], ['Tungt køkkenudstyr', 'Heavy kitchen equipment'], ['Små greb', 'Small grips'], ['Højere skabe', 'Higher cupboards']], ['Let køkkenudstyr hjælper også.', 'Light kitchen equipment also helps.'])
    ]
  };
  const ids = ['aktivitetsanalyse', 'ergohaand', 'ergonomi', 'hjaelpemidler'];
  const conv = (v, i) => Array.isArray(v) ? (v.length === 2 && typeof v[0] === 'string' && typeof v[1] === 'string' ? v[i] : v.map(x => conv(x, i))) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'r' || k === 't' ? x : conv(x, i)])) : v;
  for (const [key, list] of Object.entries(X)) {
    const [id, n] = key.split(':');
    [[OB.LEKTIONER, 0], [OB.LEKTIONER_EN, 1]].forEach(([store, i]) => {
      const les = store[id] && store[id][+n];
      if (!les) return;
      list.forEach(q => les.quiz.push(conv(JSON.parse(JSON.stringify(q)), i)));
    });
  }
})();
