// Origo · Kapitel LS: Holdtræning: opbyg og led et pas. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Almindeligt kendte principper for at opbygge og lede et hold i egne ord, intet kopieret. Ingen gentagelser, tider eller belastninger. Bør gennemses af en fysioterapeut.
// Kapitlet er undervisning, ikke en instruktion til en bestemt patient. Ingen doser og ingen grænseværdier. Følg altid dit arbejdssteds retningslinjer. Bør gennemses af en fagperson.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    "d-ht-pas": { t: "Et pas har tre dele", d: "Opvarmning, hoveddel og nedkøling med en skitse af belastningen.", src: "img/ht-pas.svg" },
    "d-ht-instruktion": { t: "Instruktion: stå, vis, se", d: "Hvor lederen står, og fire gode vaner.", src: "img/ht-instruktion.svg" },
    "d-ht-tilpas": { t: "Tilpas øvelsen til deltageren", d: "Lettere, almindelig og sværere, og hvornår du stopper.", src: "img/ht-tilpas.svg" }
  });
  const LES = [
    { nr: "I", min: 7, plancher: ["d-ht-pas"],
      titel: t("Et pas har tre dele", "A class has three parts"),
      intro: t("Et godt holdpas føles som en helhed. Bag den ligger en enkel opbygning, som du kan bruge, uanset hvilket hold du skal lede.", "A good class feels like a whole. Behind it lies a simple structure you can use whatever group you lead."),
      afsnit: [
        { h: t("Opvarmning, hoveddel, nedkøling", "Warm-up, main part, cool-down"), p: t("<p><b>Opvarmningen</b> gør kroppen og hovedet klar med let og stigende bevægelse. <b>Hoveddelen</b> er det, passet handler om, og øvelserne kommer i en tydelig rækkefølge. <b>Nedkølingen</b> er roligere bevægelse, udstrækning og en kort opsamling.</p>", "<p>The <b>warm-up</b> gets body and mind ready with light, gradually rising movement. The <b>main part</b> is what the class is about, with exercises in a clear order. The <b>cool-down</b> is calmer movement, stretching and a short wrap-up.</p>") },
        { h: t("Belastningen stiger og falder", "Load rises and falls"), p: t("<p>Tegningen viser princippet: belastningen stiger roligt, holder sig i hoveddelen og falder igen. Det er en skitse, ikke en opskrift. Hvor meget der er rigtigt, afhænger af holdet og af, hvad en fysioterapeut har aftalt.</p>", "<p>The drawing shows the principle: load rises gently, holds during the main part and falls again. It is a sketch, not a recipe. How much is right depends on the group and on what a physiotherapist has agreed.</p>") },
        { h: t("Planlæg på forhånd", "Plan ahead"), p: t("<p>Skriv dit pas ned: hvad skal der ske, og i hvilken rækkefølge? Tænk også på rummet, redskaberne og plads nok til alle. Hav en plan B, hvis noget ikke virker eller tager længere tid.</p>", "<p>Write your class down: what will happen, and in what order? Also think about the room, equipment and enough space for everyone. Have a plan B in case something does not work or takes longer.</p>") }
      ],
      strukturer: [],
      klinik: t("<p>Prøv at tegne dit eget pas som tre kasser med en overskrift og tre ord i hver. Kan en anden forstå det uden dig?</p>", "<p>Try drawing your own class as three boxes with a heading and three words in each. Can someone else understand it without you?</p>"),
      quiz: [
        { q: t("Hvad er en opvarmnings opgave?", "What is the job of a warm-up?"), a: [t("At gøre kroppen og hovedet klar", "To get body and mind ready"), t("At tage den hårdeste øvelse først", "To do the hardest exercise first"), t("At afslutte passet", "To end the class"), t("At skippe pausen", "To skip the break")], r: 0, x: t("Opvarmningen forbereder kroppen med let og stigende bevægelse.", "The warm-up prepares the body with light, gradually rising movement.") },
        { q: t("Hvad hører til nedkølingen?", "What belongs to the cool-down?"), a: [t("Roligere bevægelse og kort opsamling", "Calmer movement and a short wrap-up"), t("Den sværeste øvelse", "The hardest exercise"), t("Ny teknik, der skal læres", "New technique to be learned"), t("At sende alle hjem uden afslutning", "Sending everyone home without a finish")], r: 0, x: t("Nedkølingen bringer holdet roligt ned og afrunder passet.", "The cool-down brings the group calmly down and rounds off the class.") },
        { t: 'par', q: t("Match del og indhold.", "Match part and content."), p: [[t("Opvarmning", "Warm-up"), t("Let og stigende bevægelse", "Light, rising movement")], [t("Hoveddel", "Main part"), t("Det, passet handler om", "What the class is about")], [t("Nedkøling", "Cool-down"), t("Ro og opsamling", "Calm and wrap-up")]], x: t("Tre dele giver et pas en tydelig rytme.", "Three parts give a class a clear rhythm.") }
      ] },
    { nr: "II", min: 7, plancher: ["d-ht-instruktion"],
      titel: t("Instruktion: stå, vis, se", "Instruction: stand, show, watch"),
      intro: t("At lede et hold handler lige så meget om at se deltagerne som om at kunne øvelserne.", "Leading a group is as much about watching the participants as knowing the exercises."),
      afsnit: [
        { h: t("Stå, hvor alle kan se dig", "Stand where everyone can see you"), p: t("<p>Vælg et sted, hvor alle ser dig, og du ser alle. Stå ikke med ryggen til nogen. Er der et spejl, så brug det med omtanke, så du stadig kan se deltagerne.</p>", "<p>Choose a spot where everyone sees you and you see everyone. Do not stand with your back to anyone. If there is a mirror, use it with care so you can still see the participants.</p>") },
        { h: t("Vis og sig kort", "Show and say briefly"), p: t("<p>Vis øvelsen, og sig kort, hvad der sker og hvad deltagerne skal mærke. Ét budskab ad gangen er nok. Brug korte ord, og undgå at tale i lange rækker, mens deltagerne venter.</p>", "<p>Show the exercise and say briefly what happens and what participants should feel. One message at a time is enough. Use short words and avoid long stretches of talking while participants wait.</p>") },
        { h: t("Se og ret", "Watch and correct"), p: t("<p>Når øvelsen er i gang, så se hele holdet, også dem bagerst. Gå rundt. Ret kort og venligt, og ros det, der går godt. Ret helst én ting ad gangen, så deltageren kan nå at mærke forskellen.</p>", "<p>Once the exercise is under way, watch the whole group, also those at the back. Walk around. Correct briefly and kindly, and praise what goes well. Preferably correct one thing at a time, so the participant has time to feel the difference.</p>") }
      ],
      strukturer: [],
      klinik: t("<p>Bed en ven lede dig gennem tre øvelser. Hvad hjalp mest: det, hun viste, det, hun sagde, eller det, hun rettede?</p>", "<p>Ask a friend to lead you through three exercises. What helped most: what she showed, what she said, or what she corrected?</p>"),
      quiz: [
        { q: t("Hvor bør du stå som leder?", "Where should you stand as the leader?"), a: [t("Hvor alle ser dig, og du ser alle", "Where everyone sees you and you see everyone"), t("Bagest i rummet", "At the back of the room"), t("Med ryggen til holdet hele tiden", "With your back to the group all the time"), t("Uden for rummet", "Outside the room")], r: 0, x: t("Overblik gør det muligt at se, hvem der har brug for hjælp.", "An overview makes it possible to see who needs help.") },
        { q: t("Hvordan retter du bedst en deltager?", "What is the best way to correct a participant?"), a: [t("Kort og venligt, og én ting ad gangen", "Briefly and kindly, one thing at a time"), t("Med mange rettelser på én gang", "With many corrections at once"), t("Højt, så alle kan høre det", "Loudly so everyone can hear"), t("Slet ikke", "Not at all")], r: 0, x: t("Én rettelse ad gangen er til at mærke og huske.", "One correction at a time is easy to feel and remember.") },
        { t: 'par', q: t("Match handling og formål.", "Match action and purpose."), p: [[t("At stå, hvor alle ser dig", "Standing where everyone sees you"), t("Alle kan følge med", "Everyone can follow")], [t("At gå rundt", "Walking around"), t("Du ser hele holdet", "You see the whole group")], [t("At rose det, der går godt", "Praising what goes well"), t("Deltagerne bliver trygge", "Participants feel safe")]], x: t("Tryghed og overblik gør instruktionen lettere at tage imod.", "Safety and overview make instruction easier to receive.") }
      ] },
    { nr: "III", min: 7, plancher: ["d-ht-tilpas"],
      titel: t("Tilpas til deltageren", "Adapt to the participant"),
      intro: t("På et hold er ingen ens. Det, der er passende for én, er for let eller for svært for en anden. Løsningen er at have flere valg.", "On a team nobody is the same. What suits one person is too easy or too hard for another. The answer is to offer more than one choice."),
      afsnit: [
        { h: t("Lettere, almindelig, sværere", "Easier, standard, harder"), p: t("<p>Tænk hver øvelse i tre trin. Eksemplet at rejse sig fra en stol kan gøres lettere med hænderne som hjælp, almindeligt uden hænder og sværere ved at gøre det langsomt og kontrolleret. Fortæl alle, at de må vælge det trin, der passer dem i dag.</p>", "<p>Think of each exercise in three steps. The example of standing up from a chair can be made easier with hands as help, standard without hands and harder by doing it slowly and in control. Tell everyone they may choose the step that suits them today.</p>") },
        { h: t("Spørg og lyt", "Ask and listen"), p: t("<p>Spørg til smerte og velbefindende før og under passet. Deltagerens egen oplevelse er vigtig. Hvis nogen siger, at noget gør ondt, så tilbyd en anden version eller en pause.</p>", "<p>Ask about pain and wellbeing before and during the class. The participant's own experience matters. If someone says something hurts, offer a different version or a break.</p>") },
        { h: t("Hvornår du stopper", "When you stop"), p: t("<p>Hvis nogen får skarp smerte, svimmelhed eller åndenød, så stop øvelsen, få personen til at sidde eller ligge, og følg stedets retningslinjer. Tilkald hjælp, hvis du er i tvivl. Kend stedets plan, før passet begynder.</p>", "<p>If someone gets sharp pain, dizziness or breathlessness, stop the exercise, have the person sit or lie down, and follow the workplace guidelines. Call for help if you are in doubt. Know the local plan before the class begins.</p>") }
      ],
      strukturer: [],
      klinik: t("<p>Før hvert pas, så tjek, om du ved, hvor nærmeste telefon og hjælp er. Det er en del af forberedelsen.</p>", "<p>Before each class, check that you know where the nearest phone and help are. It is part of the preparation.</p>"),
      quiz: [
        { q: t("Hvorfor tilbyder du både en lettere og en sværere version?", "Why do you offer both an easier and a harder version?"), a: [t("Så alle kan være med på deres niveau", "So everyone can take part at their own level"), t("Så ingen skal gøre øvelsen", "So no one has to do the exercise"), t("Så passet bliver længere", "So the class gets longer"), t("Så du kan sidde ned", "So you can sit down")], r: 0, x: t("Flere valg gør, at holdet kan rumme forskellige behov.", "More choices let the group handle different needs.") },
        { q: t("Hvad gør du, hvis en deltager får skarp smerte?", "What do you do if a participant gets sharp pain?"), a: [t("Stopper øvelsen og følger stedets retningslinjer", "Stop the exercise and follow the workplace guidelines"), t("Beder personen fortsætte", "Ask the person to carry on"), t("Gør øvelsen sværere", "Make the exercise harder"), t("Ignorerer det", "Ignore it")], r: 0, x: t("Sikkerhed går forud for at gennemføre passet.", "Safety comes before completing the class.") },
        { t: 'par', q: t("Match trin og eksempel.", "Match step and example."), p: [[t("Lettere", "Easier"), t("Hænderne hjælper med at skubbe fra", "Hands help to push off")], [t("Almindelig", "Standard"), t("Uden hænder, med armene frem", "No hands, arms forward")], [t("Sværere", "Harder"), t("Langsomt og kontrolleret", "Slowly and in control")]], x: t("Tre trin gør øvelsen mulig for flere.", "Three steps make the exercise possible for more people.") }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.holdtraening = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.holdtraening = pick(LES, 1);
  OB.KAPITLER.push({ id: "holdtraening", nr: "LS", titel: "Holdtræning: opbyg og led et pas", klar: true, intro: "Opbygning af et pas, instruktion og tilpasning til deltagerne. Uden tal og doser." });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { holdtraening: { titel: "Group exercise: build and lead a class", intro: "How to build a class, instruct and adapt to participants. No figures or doses." } });
})();
