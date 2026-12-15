// Origo · Kapitel XVI: Øvelsesbibliotek. Tekst og tegninger: Origo, skrevet og tegnet til dette kapitel. Dansk og engelsk skrives samlet.
// Øvelserne er almindelige grundøvelser til undervisning. De er ikke et behandlingsprogram og ikke tilpasset en bestemt person.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  const P = (id, tt, d) => ({ t: tt, d, src: 'img/d-ov-' + id + '.svg' });
  Object.assign(OB.PLANCHER, {
    'd-ov-squat': P('squat', 'Knebøjning', 'Start og bundposition med de muskler, der arbejder.'),
    'd-ov-lunge': P('lunge', 'Udfald', 'Start og bundposition med forreste ben fremhævet.'),
    'd-ov-bridge': P('bridge', 'Hoftebro', 'Liggende på ryggen, hofterne løftes.'),
    'd-ov-calf': P('calf', 'Tåhævning', 'Hælene løftes, lægmusklerne arbejder.'),
    'd-ov-pushup': P('pushup', 'Armstrækning', 'Oppe og nede med skuldre og overarm fremhævet.'),
    'd-ov-row': P('row', 'Roning med vægt', 'Foroverbøjet med en vægt, der trækkes ind mod kroppen.'),
    'd-ov-press': P('press', 'Skulderpres', 'Vægt fra skulderhøjde til over hovedet.'),
    'd-ov-plank': P('plank', 'Planke', 'Planke på tæer og en lettere version på knæ.'),
    'd-ov-birddog': P('birddog', 'Firbenet og strakte lemmer', 'Modsat arm og ben strækkes ud.'),
    'd-ov-deadbug': P('deadbug', 'Dead bug', 'Liggende, modsat arm og ben sænkes.'),
    'd-ov-balance': P('balance', 'Stå på ét ben', 'Balanceøvelse på ét ben.'),
    'd-ov-hamstring': P('hamstring', 'Udstrækning af baglår', 'Ben strakt frem, kroppen læner sig frem.')
  });
  // Én øvelse som afsnit: trin, hvad du bør mærke, typisk fejl og lettere og sværere version.
  const ov = (navn, trin, maerk, fejl, varia) => ({
    h: navn,
    p: t(
      '<p><b>Sådan gør du</b></p><ul>' + trin[0].map(s => '<li>' + s + '</li>').join('') + '</ul>' +
      '<p><b>Du bør mærke:</b> ' + maerk[0] + '</p><p><b>Typisk fejl:</b> ' + fejl[0] + '</p><p><b>Lettere eller sværere:</b> ' + varia[0] + '</p>',
      '<p><b>How to do it</b></p><ul>' + trin[1].map(s => '<li>' + s + '</li>').join('') + '</ul>' +
      '<p><b>You should feel:</b> ' + maerk[1] + '</p><p><b>Typical mistake:</b> ' + fejl[1] + '</p><p><b>Easier or harder:</b> ' + varia[1] + '</p>')
  });
  const LES = [
    { nr: 'I', min: 10, plancher: ['d-ov-squat', 'd-ov-lunge', 'd-ov-bridge', 'd-ov-calf'],
      titel: t('Underkrop', 'Lower body'),
      intro: t('Fire grundøvelser til ben og hofter. De bygger på de store muskler, du kender fra anatomien, og på momentet fra Biomekanik.', 'Four basic exercises for the legs and hips. They build on the large muscles you know from anatomy and on the moment from Biomechanics.'),
      afsnit: [
        ov(t('Knebøjning', 'Squat'),
          [['Stå med fødderne cirka skulderbredde fra hinanden og tæerne let udad.', 'Spænd op i maven, og hold brystet oppe.', 'Send hofterne bagud og ned, som om du sætter dig på en stol. Knæene følger samme retning som tæerne.', 'Kom op ved at presse hele foden mod gulvet.'],
           ['Stand with your feet about shoulder width apart and toes slightly out.', 'Tighten the abdomen and keep the chest up.', 'Send the hips back and down as if sitting on a chair. The knees follow the direction of the toes.', 'Come up by pressing the whole foot into the floor.']],
          [t('forlårene og sædemusklerne arbejde, især på vej op.', 'the thighs and gluteal muscles working, especially on the way up.')].map(x => [x.__t[0], x.__t[1]])[0],
          ['knæene falder indad, eller hælene letter fra gulvet.', 'the knees fall inward, or the heels lift off the floor.'],
          ['Start med at sætte dig på en stol og rejse dig igen. Gør den sværere med en vægt foran brystet.', 'Start by sitting down on a chair and standing up again. Make it harder with a weight held in front of the chest.']),
        ov(t('Udfald', 'Lunge'),
          [['Tag et stort skridt frem, og sænk dig lige ned, indtil begge knæ er bøjet cirka 90 grader.', 'Hold overkroppen oprejst, og lad forreste knæ pege samme vej som tæerne.', 'Pres fra med forreste fod, og kom tilbage til start.'],
           ['Take a big step forward and lower straight down until both knees are bent about 90 degrees.', 'Keep the trunk upright and let the front knee point the same way as the toes.', 'Push off with the front foot and return to the start.']],
          ['forlår og sædemuskel på det forreste ben, og du skal bruge balancen.', 'the thigh and gluteal muscle of the front leg, and you need your balance.'],
          ['et for kort skridt, så knæet skubbes langt frem over tæerne.', 'a step that is too short, so the knee is pushed far forward over the toes.'],
          ['Hold i en støtte, hvis balancen er svær. Gør den sværere med vægt i hænderne.', 'Hold on to a support if balance is difficult. Make it harder with weights in the hands.']),
        ov(t('Hoftebro', 'Hip bridge'),
          [['Lig på ryggen med bøjede knæ og fødderne i gulvet, cirka i hoftebredde.', 'Pres hælene i gulvet, og løft hofterne, til kroppen danner en lige linje fra skuldre til knæ.', 'Hold et øjeblik, og sænk langsomt.'],
           ['Lie on your back with bent knees and feet on the floor, about hip width apart.', 'Press the heels into the floor and lift the hips until the body forms a straight line from shoulders to knees.', 'Hold for a moment and lower slowly.']],
          ['sædemusklerne og baglårene, når hofterne løftes.', 'the gluteal muscles and hamstrings as the hips lift.'],
          ['at løfte så højt, at lænden svajer kraftigt.', 'lifting so high that the lower back arches strongly.'],
          ['Gør den sværere ved at løfte på ét ben ad gangen.', 'Make it harder by lifting on one leg at a time.']),
        ov(t('Tåhævning', 'Calf raise'),
          [['Stå med fødderne i hoftebredde, evt. med let støtte af en hånd.', 'Pres op på tæerne, så højt du kan, uden at knæene bøjer.', 'Sænk hælene langsomt ned igen.'],
           ['Stand with your feet hip width apart, with a hand on a support if needed.', 'Press up onto the toes as high as you can without the knees bending.', 'Lower the heels slowly back down.']],
          ['lægmusklerne bag på underbenet.', 'the calf muscles at the back of the lower leg.'],
          ['at vippe ud til siden, så anklerne ruller.', 'tipping outward so the ankles roll.'],
          ['Stå på kanten af en trappetrin for større bevægelse. Gør den sværere på ét ben.', 'Stand on the edge of a step for a larger range of movement. Make it harder on one leg.'])
      ],
      strukturer: [],
      klinik: t('<p>Når du instruerer en øvelse, så vis den først, brug korte og klare ord, og ret kun ét punkt ad gangen. Tilpas dybde og belastning til personens kunnen og smerte.</p>', '<p>When you instruct an exercise, demonstrate it first, use short and clear words, and correct only one point at a time. Adapt depth and load to the person’s ability and pain.</p>'),
      quiz: [
        { q: t('Hvilke muskler arbejder især i en knebøjning?', 'Which muscles work mainly in a squat?'), a: [t('Forlår og sædemuskler', 'Thighs and gluteal muscles'), t('Kun lægmusklerne', 'Only the calf muscles'), t('Kun mavemusklerne', 'Only the abdominal muscles'), t('Underarmsmusklerne', 'The forearm muscles')], r: 0, x: t('De store muskler om hofte og knæ udfører bevægelsen.', 'The large muscles around the hip and knee do the movement.') },
        { q: t('Hvad bør knæene gøre i en knebøjning?', 'What should the knees do in a squat?'), a: [t('Følge samme retning som tæerne', 'Follow the same direction as the toes'), t('Falde indad mod hinanden i bunden', 'Fall inward toward each other at the bottom'), t('Blive helt strakte hele vejen ned', 'Stay fully straight all the way down'), t('Løfte sig op på tæerne under bevægelsen', 'Lift up onto the toes during the movement')], r: 0, x: t('Så belastes knæleddet jævnt.', 'This loads the knee joint evenly.') },
        { q: t('Hvilke muskler arbejder i tåhævning?', 'Which muscles work in a calf raise?'), a: [t('Lægmusklerne', 'The calf muscles'), t('Sædemusklerne', 'The gluteal muscles'), t('Bryst og skuldre', 'Chest and shoulders'), t('Rygstrækkerne', 'The back extensors')], r: 0, x: t('Hælen løftes af musklerne bag på underbenet.', 'The heel is lifted by the muscles at the back of the lower leg.') },
        { q: t('Hvad gælder for en god instruktion?', 'What is true for good instruction?'), a: [t('Vis først, og ret ét punkt ad gangen', 'Demonstrate first and correct one point at a time'), t('Ret alle fejl på én gang for at spare tid', 'Correct all errors at once to save time'), t('Brug lange forklaringer, før de prøver', 'Use long explanations before they try'), t('Lad dem gætte teknikken selv uden hjælp', 'Let them guess the technique on their own')], r: 0, x: t('Det gør det lettere at huske og gennemføre.', 'This makes it easier to remember and carry out.') },
        { t: 'raek', q: t('Sæt trinnene i en knebøjning i rækkefølge.', 'Put the steps of a squat in order.'), a: [t('Stå med fødderne cirka skulderbredde fra hinanden', 'Stand with the feet about shoulder width apart'), t('Spænd op i maven, og hold brystet oppe', 'Tighten the abdomen and keep the chest up'), t('Send hofterne bagud og ned', 'Send the hips back and down'), t('Kom op ved at presse hele foden mod gulvet', 'Come up by pressing the whole foot into the floor')], x: t('Knæene følger samme retning som tæerne.', 'The knees follow the direction of the toes.') },
        { t: 'par', q: t('Match øvelse og de muskler, du især mærker.', 'Match the exercise with the muscles you mainly feel.'), p: [[t('Knebøjning', 'Squat'), t('Forlår og sædemuskler', 'Thighs and gluteal muscles')], [t('Hoftebro', 'Hip bridge'), t('Sædemuskler og baglår', 'Gluteal muscles and hamstrings')], [t('Tåhævning', 'Calf raise'), t('Lægmusklerne', 'The calf muscles')], [t('Udfaldsskridt', 'Lunge'), t('Forlår og sædemuskel på det forreste ben, og balance', 'Thigh and gluteal muscle of the front leg, and balance')]], x: t('De bygger på de store muskler, du kender fra anatomien.', 'They build on the large muscles you know from anatomy.') },
        { t: 'sf', q: t('I en hoftebro er målet at løfte så højt som muligt, også selv om lænden svajer.', 'In a hip bridge the aim is to lift as high as possible, even if the lower back arches.'), r: false, x: t('Løft, til kroppen danner en lige linje fra skuldre til knæ. At svaje kraftigt er en typisk fejl.', 'Lift until the body forms a straight line from shoulders to knees. Arching strongly is a typical mistake.') },
        { q: t('Hvad er en typisk fejl i et udfaldsskridt?', 'What is a typical mistake in a lunge?'), a: [t('Et for kort skridt, så knæet skubbes langt frem over tæerne', 'A step that is too short so the knee is pushed far forward over the toes'), t('At lade overkroppen hænge langt fremad og rundt i ryggen', 'Letting the upper body hang far forward with a rounded back'), t('At lade knæet falde indad, så det ikke peger samme vej som tæerne', 'Letting the knee fall inward, so it does not point the same way as the toes'), t('At holde begge knæ helt strakte hele vejen ned', 'Keeping both knees fully straight all the way down')], r: 0, x: t('Hold i en støtte, hvis balancen er svær.', 'Hold on to a support if balance is difficult.') }
      ] },

    { nr: 'II', min: 9, plancher: ['d-ov-pushup', 'd-ov-row', 'd-ov-press'],
      titel: t('Overkrop', 'Upper body'),
      intro: t('Tre øvelser, der træner skuldre, bryst og ryg: et skub, et træk og et løft over hovedet.', 'Three exercises that train the shoulders, chest and back: a push, a pull and a lift overhead.'),
      afsnit: [
        ov(t('Armstrækning', 'Push-up'),
          [['Placer hænderne lidt bredere end skuldrene og kroppen i en lige linje fra hoved til hæle.', 'Sænk brystet mod gulvet, med albuerne cirka 45 grader ud fra kroppen.', 'Pres dig op igen uden at lade hofterne synke.'],
           ['Place the hands slightly wider than the shoulders and the body in a straight line from head to heels.', 'Lower the chest toward the floor with the elbows about 45 degrees out from the body.', 'Press back up without letting the hips sag.']],
          ['bryst, forside af skulder og triceps, mens maven holder kroppen stiv.', 'chest, front of the shoulder and triceps, while the abdomen holds the body stiff.'],
          ['at hofterne synker, eller albuerne flyver langt ud til siden.', 'the hips sagging, or the elbows flaring far out to the sides.'],
          ['Start med hænderne på en bænk eller væg, eller med knæene i gulvet. Gør den sværere med fødderne hævet.', 'Start with the hands on a bench or wall, or with the knees on the floor. Make it harder with the feet raised.']),
        ov(t('Roning med vægt', 'Bent-over row'),
          [['Bøj let i knæene og hofterne, og hold ryggen lige, så overkroppen hælder frem.', 'Lad vægten hænge ned fra strakt arm.', 'Træk albuen ind mod kroppen, og klem skulderbladet let sammen.', 'Sænk vægten langsomt.'],
           ['Bend the knees and hips slightly and keep the back straight so the trunk leans forward.', 'Let the weight hang from a straight arm.', 'Pull the elbow in toward the body and squeeze the shoulder blade lightly.', 'Lower the weight slowly.']],
          ['øvre ryg, bagsiden af skulderen og biceps.', 'the upper back, the back of the shoulder and the biceps.'],
          ['at runde ryggen eller svinge med kroppen for at få vægten op.', 'rounding the back or swinging the body to get the weight up.'],
          ['Støt den frie hånd på en bænk. Brug en let vægt eller en vandflaske til at begynde med.', 'Support the free hand on a bench. Start with a light weight or a water bottle.']),
        ov(t('Skulderpres', 'Shoulder press'),
          [['Stå stabilt med vægte i skulderhøjde og albuerne lidt foran kroppen.', 'Pres vægtene op over hovedet, til armene er næsten strakte.', 'Sænk dem kontrolleret tilbage til skulderhøjde.'],
           ['Stand steadily with weights at shoulder height and the elbows slightly in front of the body.', 'Press the weights up overhead until the arms are nearly straight.', 'Lower them back to shoulder height under control.']],
          ['skuldrene og bagsiden af overarmen.', 'the shoulders and the back of the upper arm.'],
          ['at svaje i lænden og læne sig bagover.', 'arching the lower back and leaning backward.'],
          ['Sid på en stol med ryglæn, hvis du svajer. Brug små vægte, indtil teknikken sidder.', 'Sit on a chair with a backrest if you arch. Use small weights until the technique is secure.'])
      ],
      strukturer: [],
      klinik: t('<p>Har en patient ondt i skulderen ved løft over hovedet, så vælg en øvelse under skulderhøjde, og lad en fagperson vurdere skulderen.</p>', '<p>If a patient has shoulder pain when lifting overhead, choose an exercise below shoulder height and have a professional assess the shoulder.</p>'),
      quiz: [
        { q: t('Hvilken bevægelse er roning med vægt?', 'What kind of movement is the bent-over row?'), a: [t('Et træk', 'A pull'), t('Et skub', 'A push'), t('Et spring', 'A jump'), t('En udstrækning', 'A stretch')], r: 0, x: t('Vægten trækkes ind mod kroppen.', 'The weight is pulled toward the body.') },
        { q: t('Hvad skal du undgå i en armstrækning?', 'What should you avoid in a push-up?'), a: [t('At hofterne synker', 'The hips sagging'), t('At holde kroppen lige', 'Keeping the body straight'), t('At bruge mavemusklerne', 'Using the abdominal muscles'), t('At bøje albuerne', 'Bending the elbows')], r: 0, x: t('Kroppen skal danne en lige linje.', 'The body should form a straight line.') },
        { q: t('Hvordan gør du en armstrækning lettere?', 'How do you make a push-up easier?'), a: [t('Med hænderne på en bænk eller knæene i gulvet', 'With the hands on a bench or the knees on the floor'), t('Med fødderne hævet på en kasse eller et trin', 'With the feet raised on a box or a step'), t('Med en tung vægt placeret på øvre ryg', 'With a heavy weight placed on the upper back'), t('Ved at holde vejret og spænde hele kroppen', 'By holding the breath and tensing the whole body')], r: 0, x: t('Så flytter mindre af kropsvægten over på armene.', 'Then less body weight moves onto the arms.') },
        { q: t('Hvad er en typisk fejl i skulderpres?', 'What is a typical mistake in the shoulder press?'), a: [t('At svaje i lænden', 'Arching the lower back'), t('At stå stabilt', 'Standing steadily'), t('At sænke vægten langsomt', 'Lowering the weight slowly'), t('At bruge små vægte', 'Using small weights')], r: 0, x: t('Det belaster lænden unødigt.', 'It loads the lower back unnecessarily.') },
        { t: 'sf', q: t('I en armstrækning skal hofterne synke let ned mod gulvet.', 'In a push-up the hips should sink slightly toward the floor.'), r: false, x: t('Kroppen skal være en lige linje, og hofterne må ikke synke.', 'The body should be a straight line and the hips must not sag.') },
        { t: 'par', q: t('Match øvelse og bevægelsestype.', 'Match the exercise with its type of movement.'), p: [[t('Armstrækning', 'Push-up'), t('Et skub', 'A push')], [t('Roning med vægt', 'Bent-over row'), t('Et træk', 'A pull')], [t('Skulderpres', 'Shoulder press'), t('Et løft over hovedet', 'A lift overhead')]], x: t('De tre øvelser træner skuldre, bryst og ryg.', 'The three exercises train the shoulders, chest and back.') },
        { t: 'par', q: t('Match øvelse og typisk fejl.', 'Match the exercise with its typical mistake.'), p: [[t('Armstrækning', 'Push-up'), t('Hofterne synker, eller albuerne flyver ud', 'The hips sag or the elbows flare out')], [t('Roning med vægt', 'Bent-over row'), t('Ryggen rundes, eller kroppen svinger', 'The back rounds or the body swings')], [t('Skulderpres', 'Shoulder press'), t('At svaje i lænden og læne sig bagover', 'Arching the lower back and leaning backward')]], x: t('Ret kun ét punkt ad gangen, når du instruerer.', 'Correct only one point at a time when you instruct.') },
        { q: t('En patient har ondt i skulderen ved løft over hovedet. Hvad vælger du?', 'A patient has shoulder pain when lifting overhead. What do you choose?'), a: [t('En øvelse under skulderhøjde, og få skulderen vurderet af en fagperson', 'An exercise below shoulder height, and have the shoulder assessed by a professional'), t('Skulderpres over hovedet med en tungere vægt', 'Overhead shoulder press with a heavier weight'), t('At træne igennem smerten for at gøre skulderen stærkere', 'Training through the pain to make the shoulder stronger'), t('At skifte til en hurtigere øvelse over hovedet', 'Switching to a faster overhead exercise')], r: 0, x: t('Tilpas øvelsen til personens kunnen og smerte.', 'Adapt the exercise to the ability and pain of the person.') }
      ] },

    { nr: 'III', min: 9, plancher: ['d-ov-plank', 'd-ov-birddog', 'd-ov-deadbug'],
      titel: t('Krop og stabilitet', 'Core and stability'),
      intro: t('Tre øvelser, der træner mave og ryg til at holde kroppen stabil, mens armene og benene bevæger sig.', 'Three exercises that train the abdomen and back to keep the body stable while the arms and legs move.'),
      afsnit: [
        ov(t('Planke', 'Plank'),
          [['Læg underarmene på gulvet med albuerne under skuldrene.', 'Løft dig op på tæerne, så kroppen er en lige linje fra hoved til hæle.', 'Spænd mave og balder, og hold stillingen, mens du trækker vejret roligt.'],
           ['Place the forearms on the floor with the elbows under the shoulders.', 'Lift up onto the toes so the body is a straight line from head to heels.', 'Tighten the abdomen and buttocks and hold the position while breathing calmly.']],
          ['mavemusklerne og balderne arbejde for at holde kroppen lige.', 'the abdominal muscles and buttocks working to keep the body straight.'],
          ['at lænden synker, eller balderne skyder op i luften.', 'the lower back sagging, or the buttocks pushing up into the air.'],
          ['Start med at holde 10 til 20 sekunder, eller gå ned på knæene. Gør den sværere med længere tid.', 'Start by holding 10 to 20 seconds, or go down onto the knees. Make it harder with a longer time.']),
        ov(t('Firbenet og strakte lemmer', 'Bird-dog'),
          [['Gå på alle fire med hænderne under skuldrene og knæene under hofterne.', 'Stræk den ene arm frem og det modsatte ben bagud, til de er på linje med kroppen.', 'Hold et øjeblik uden at lade hofterne vride, og skift side.'],
           ['Get on all fours with the hands under the shoulders and the knees under the hips.', 'Stretch one arm forward and the opposite leg backward until they are in line with the body.', 'Hold for a moment without letting the hips twist, and switch sides.']],
          ['rygstrækkere, balder og dybe mavemuskler, der holder kroppen stille.', 'the back extensors, buttocks and deep abdominal muscles keeping the body still.'],
          ['at hofterne vrider, eller lænden svajer, når benet løftes for højt.', 'the hips twisting, or the lower back arching when the leg is lifted too high.'],
          ['Start med kun at løfte ét ben eller én arm ad gangen.', 'Start by lifting only one leg or one arm at a time.']),
        ov(t('Dead bug', 'Dead bug'),
          [['Lig på ryggen med armene mod loftet og hofter og knæ bøjet 90 grader.', 'Sænk en arm bagud og det modsatte ben ud, mens lænden bliver i kontakt med gulvet.', 'Kom tilbage til start, og skift side.'],
           ['Lie on your back with the arms toward the ceiling and hips and knees bent 90 degrees.', 'Lower one arm backward and the opposite leg out while the lower back stays in contact with the floor.', 'Return to the start and switch sides.']],
          ['de dybe mavemuskler, der holder lænden mod gulvet.', 'the deep abdominal muscles holding the lower back against the floor.'],
          ['at lænden løfter sig fra gulvet, når benet sænkes for langt.', 'the lower back lifting off the floor when the leg is lowered too far.'],
          ['Sænk kun benet halvt ned, eller bevæg kun benene. Gør den sværere med langsomt tempo.', 'Lower the leg only halfway, or move only the legs. Make it harder with a slow tempo.'])
      ],
      strukturer: [],
      klinik: t('<p>Stabilitet handler om at holde stillingen, ikke om at gøre bevægelsen stor. Lær patienten at mærke, om lænden holder sin stilling, og stop øvelsen, hvis den giver smerte.</p>', '<p>Stability is about holding the position, not about making the movement large. Teach the patient to feel whether the lower back keeps its position, and stop the exercise if it causes pain.</p>'),
      quiz: [
        { q: t('Hvad er målet i en planke?', 'What is the aim in a plank?'), a: [t('At holde kroppen i en lige linje', 'To hold the body in a straight line'), t('At bevæge sig så hurtigt som muligt', 'To move as fast as possible'), t('At løfte en så tung vægt som muligt', 'To lift as heavy a weight as possible'), t('At strække baglårene mest muligt', 'To stretch the hamstrings as much as possible')], r: 0, x: t('Maven og balderne holder kroppen stiv.', 'The abdomen and buttocks keep the body stiff.') },
        { q: t('Hvad strækkes ud i firbenet?', 'What is stretched out in the bird-dog?'), a: [t('Én arm og det modsatte ben', 'One arm and the opposite leg'), t('Begge arme på samme tid', 'Both arms at the same time'), t('Begge ben på samme tid', 'Both legs at the same time'), t('Kun hovedet og nakken', 'Only the head and neck')], r: 0, x: t('Modsat arm og ben udfordrer stabiliteten mest.', 'The opposite arm and leg challenge stability the most.') },
        { q: t('Hvad skal lænden gøre i dead bug?', 'What should the lower back do in the dead bug?'), a: [t('Blive i kontakt med gulvet', 'Stay in contact with the floor'), t('Svaje kraftigt', 'Arch strongly'), t('Løfte sig fra gulvet', 'Lift off the floor'), t('Vride til siden', 'Twist to the side')], r: 0, x: t('Så arbejder de dybe mavemuskler.', 'Then the deep abdominal muscles work.') },
        { q: t('Hvad gør du, hvis en øvelse giver smerte?', 'What do you do if an exercise causes pain?'), a: [t('Stopper og får den vurderet af en fagperson', 'Stop and have it assessed by a professional'), t('Gør øvelsen hurtigere, så smerten når at gå væk', 'Makes the exercise faster, so the pain has time to go away'), t('Tager en tungere vægt for at træne igennem', 'Takes a heavier weight to train through it'), t('Fortsætter, men holder vejret under bevægelsen', 'Continues, but holds the breath during the movement')], r: 0, x: t('Skarp eller tiltagende smerte er et tegn på at stoppe.', 'Sharp or increasing pain is a sign to stop.') },
        { t: 'sf', q: t('I planken skal lænden synke, så maven hviler.', 'In the plank the lower back should sag so the abdomen can rest.'), r: false, x: t('Kroppen skal være en lige linje. At lænden synker, er en typisk fejl.', 'The body should be a straight line. A sagging lower back is a typical mistake.') },
        { t: 'sf', q: t('Stabilitet handler om at holde stillingen, ikke om at gøre bevægelsen stor.', 'Stability is about holding the position, not making the movement large.'), r: true, x: t('Lær patienten at mærke, om lænden holder sin stilling.', 'Teach the patient to feel whether the lower back holds its position.') },
        { t: 'par', q: t('Match øvelse og typisk fejl.', 'Match the exercise with its typical mistake.'), p: [[t('Planke', 'Plank'), t('Lænden synker, eller balderne skyder op', 'The lower back sags or the buttocks shoot up')], [t('Firbenet', 'Bird-dog'), t('Hofterne vrider, eller lænden svajer', 'The hips twist or the lower back arches')], [t('Dead bug', 'Dead bug'), t('Lænden løfter sig fra gulvet', 'The lower back lifts off the floor')]], x: t('Alle tre træner mave og ryg til at holde kroppen stabil.', 'All three train the abdomen and back to keep the body stable.') },
        { q: t('Hvordan gør du dead bug lettere?', 'How do you make the dead bug easier?'), a: [t('Sænker kun benet halvt ned, eller bevæger kun benene', 'Lower the leg only halfway or move only the legs'), t('Sænker benet så langt som muligt og løfter lænden', 'Lowers the leg as far as possible and lifts the lower back'), t('Løfter lænden fra gulvet under hele bevægelsen', 'Lifts the lower back from the floor throughout the movement'), t('Gør bevægelsen hurtigere og hviler ikke imellem', 'Makes the movement faster and does not rest in between')], r: 0, x: t('Gør den sværere med langsomt tempo.', 'Make it harder with a slow tempo.') }
      ] },

    { nr: 'IV', min: 9, plancher: ['d-ov-balance', 'd-ov-hamstring'],
      titel: t('Balance, udstrækning og dosering', 'Balance, stretching and dosage'),
      intro: t('To øvelser til balance og bevægelighed, og de grundlæggende regler for, hvor meget og hvor ofte man træner.', 'Two exercises for balance and mobility, and the basic rules for how much and how often to train.'),
      afsnit: [
        ov(t('Stå på ét ben', 'Standing on one leg'),
          [['Stå ved siden af en væg eller et bord, så du kan gribe fat.', 'Løft det ene ben, og stå på det andet, så længe du kan, helst 20 til 30 sekunder.', 'Skift ben.'],
           ['Stand next to a wall or table so you can grab hold.', 'Lift one leg and stand on the other for as long as you can, preferably 20 to 30 seconds.', 'Switch legs.']],
          ['små justeringer i fod, ankel og hofte, mens du holder balancen.', 'small adjustments in the foot, ankle and hip as you keep your balance.'],
          ['at stå med låst knæ eller læne sig ind mod støtten.', 'standing with a locked knee or leaning on the support.'],
          ['Gør den sværere ved at lukke øjnene eller stå på en blød pude, når det er sikkert.', 'Make it harder by closing the eyes or standing on a soft cushion once it is safe.']),
        ov(t('Udstrækning af baglår', 'Hamstring stretch'),
          [['Stå med den ene hæl hvilende fremad på en lav bænk eller et trin med strakt ben og tæerne pegende op.', 'Hold ryggen lige, og læn dig fra hoften langsomt frem, til du mærker en let udstrækning bag på låret.', 'Hold i cirka 20 til 30 sekunder, og skift ben.'],
           ['Stand with one heel resting forward on a low bench or step, the leg straight and the toes pointing up.', 'Keep the back straight and lean forward slowly from the hip until you feel a gentle stretch at the back of the thigh.', 'Hold for about 20 to 30 seconds and switch legs.']],
          ['en let, jævn udstrækning bag på låret, ikke smerte.', 'a gentle, even stretch at the back of the thigh, not pain.'],
          ['at runde ryggen, så udstrækningen forsvinder fra låret.', 'rounding the back so the stretch leaves the thigh.'],
          ['Brug et lavere trin, hvis det er for hårdt, eller læg dig på ryggen med et håndklæde om foden.', 'Use a lower step if it is too hard, or lie on your back with a towel around the foot.']),
        { h: t('Sæt, gentagelser og progression', 'Sets, repetitions and progression'),
          p: t('<p>Et <b>sæt</b> er en række <b>gentagelser</b> i træk. En almindelig begyndermodel er 2 til 3 sæt af 8 til 15 gentagelser, hvor de sidste gentagelser føles tunge, men teknikken holder. Øg belastningen lidt ad gangen, som i kapitlet om væv under belastning, og hold hviledage mellem hårde pas.</p><p>Muskelømhed dagen efter er almindelig. <b>Skarp, stikkende eller tiltagende smerte</b> i et led er et tegn på at stoppe. Så skal en fagperson vurdere det.</p>',
               '<p>A <b>set</b> is a series of <b>repetitions</b> in a row. A common beginner model is 2 to 3 sets of 8 to 15 repetitions, where the last repetitions feel heavy but the technique holds. Increase the load a little at a time, as in the chapter on tissues under load, and keep rest days between hard sessions.</p><p>Muscle soreness the day after is common. <b>Sharp, stabbing or increasing pain</b> in a joint is a sign to stop. A professional should then assess it.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Balancetræning er særligt vigtig for ældre. Sørg altid for, at patienten kan gribe fat i noget stabilt, og øg sværhedsgraden først, når den lettere version er sikker.</p>', '<p>Balance training is especially important for older people. Always make sure the patient can grab hold of something stable, and increase difficulty only when the easier version is safe.</p>'),
      quiz: [
        { q: t('Hvad er et sæt?', 'What is a set?'), a: [t('En række gentagelser i træk', 'A series of repetitions in a row'), t('En hviledag mellem to træninger', 'A rest day between two workouts'), t('Den tungeste vægt man kan løfte', 'The heaviest weight you can lift'), t('En udstrækning efter træningen', 'A stretch after the workout')], r: 0, x: t('Fx 10 gentagelser i ét sæt.', 'For example 10 repetitions in one set.') },
        { q: t('Hvad skal du mærke i en udstrækning?', 'What should you feel in a stretch?'), a: [t('En let, jævn udstrækning', 'A gentle, even stretch'), t('Skarp smerte', 'Sharp pain'), t('Stikken i leddet', 'Stabbing in the joint'), t('Prikken i fingrene', 'Tingling in the fingers')], r: 0, x: t('Smerte er et tegn på at slække af.', 'Pain is a sign to ease off.') },
        { q: t('Hvad gør du først, når en øvelse er blevet sikker?', 'What do you do once an exercise has become safe?'), a: [t('Øger sværhedsgraden lidt', 'Increase the difficulty slightly'), t('Stopper med at træne', 'Stop training'), t('Fordobler vægten', 'Double the weight'), t('Springer hviledage over', 'Skip rest days')], r: 0, x: t('Progression sker lidt ad gangen.', 'Progression happens a little at a time.') },
        { q: t('Hvorfor skal en patient kunne gribe fat ved balancetræning?', 'Why should a patient be able to grab hold during balance training?'), a: [t('For at undgå fald', 'To avoid falls'), t('For at gøre det lettere at hvile', 'To make resting easier'), t('For at slippe for at bruge benene', 'To avoid using the legs'), t('For at øge vægten', 'To increase the weight')], r: 0, x: t('Sikkerhed kommer først.', 'Safety comes first.') },
        { t: 'sf', q: t('Skarp, stikkende eller tiltagende smerte i et led er et tegn på at stoppe.', 'Sharp, stabbing or increasing pain in a joint is a sign to stop.'), r: true, x: t('Så skal en fagperson vurdere det.', 'Then a professional should assess it.') },
        { t: 'sf', q: t('Muskelømhed dagen efter er almindelig.', 'Muscle soreness the next day is common.'), r: true, x: t('Det skal skelnes fra skarp smerte i et led.', 'It must be told apart from sharp pain in a joint.') },
        { t: 'par', q: t('Match begreb og betydning.', 'Match the term with its meaning.'), p: [[t('Sæt', 'Set'), t('En række gentagelser i træk', 'A series of repetitions in a row')], [t('Gentagelse', 'Repetition'), t('Én gennemførelse af øvelsen', 'One completion of the exercise')], [t('Progression', 'Progression'), t('At øge belastningen lidt ad gangen', 'Increasing the load a little at a time')], [t('Hviledag', 'Rest day'), t('Pause mellem hårde pas', 'A break between hard sessions')]], x: t('En begyndermodel er 2 til 3 sæt af 8 til 15 gentagelser.', 'A beginner model is 2 to 3 sets of 8 to 15 repetitions.') },
        { q: t('Hvad skal du gøre, før du gør balanceøvelsen sværere, fx ved at lukke øjnene?', 'What must you do before making a balance exercise harder, e.g. by closing the eyes?'), a: [t('Sikre, at den lettere version er sikker', 'Make sure the easier version is safe'), t('Fjerne støtten med det samme', 'Remove the support at once'), t('Stå på et ben i længere tid først med lukkede øjne', 'Stand longer first with closed eyes'), t('Springe udstrækningen over', 'Skip the stretch')], r: 0, x: t('Øg sværhedsgraden først, når den lettere version er sikker.', 'Increase the difficulty only when the easier version is safe.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.oevelser = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.oevelser = pick(LES, 1);
  OB.KAPITLER.push({ id: 'oevelser', nr: 'XVI', titel: 'Øvelsesbibliotek', klar: true, intro: 'Grundøvelser til ben, overkrop, mave og balance med egne tegninger. Til undervisning, ikke til behandling.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { oevelser: { titel: 'Exercise library', intro: 'Basic exercises for legs, upper body, core and balance with own drawings. For teaching, not for treatment.' } });
})();
