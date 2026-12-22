// Origo · Kapitel LL: Sygepleje i praksis, del 2. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig baggrund er almen sygeplejefaglig viden, intet kopieret. Tegningerne er egne forenklede skemaer.
// Kapitlet er undervisning, ikke en instruktion til en bestemt patient. Ingen doser og ingen grænseværdier. Følg altid dit arbejdssteds retningslinjer. Bør gennemses af en sygeplejerske.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-vener': { t: 'Vener i albuebøjningen', d: 'De tre vener, der oftest bruges til blodprøve, og pulsåren, der ligger tæt på.', src: 'img/sy-vener.svg' },
    'd-smerte': { t: 'Smerteskala og de fire trin', d: 'Skalaen fra 0 til 10, tre spørgsmål og kredsløbet spørg, mål, gør noget, mål igen.', src: 'img/sy-smerte.svg' },
    'd-tryksaar': { t: 'Fire kategorier af tryksår', d: 'Hudens lag og hvor dybt såret går i hver kategori.', src: 'img/sy-tryksaar.svg' }
  });
  const LES = [
    { nr: 'I', min: 7, plancher: ['d-vener'],
      titel: t('Vener i albuebøjningen', 'Veins at the elbow crease'),
      intro: t('Blodprøver tages ofte fra en vene i albuebøjningen. Her lærer du, hvilke vener der ligger hvor, og hvorfor stedet vælges med omtanke. Du lærer ikke selve teknikken.', 'Blood samples are often taken from a vein at the elbow crease. Here you learn which veins lie where, and why the site is chosen with care. You do not learn the technique itself.'),
      afsnit: [
        { h: t('Vener og pulsårer er ikke det samme', 'Veins and arteries are not the same'),
          p: t('<p><b>Vener</b> fører blod tilbage mod hjertet. De ligger overfladisk, har tyndere vægge og pulserer ikke. <b>Pulsårer</b> fører blod ud fra hjertet, ligger dybere og pulserer. Derfor kan du ofte se og mærke en vene som en blød streng, mens en pulsåre mærkes som et bankende rør.</p>',
               '<p><b>Veins</b> carry blood back towards the heart. They lie near the surface, have thinner walls and do not pulse. <b>Arteries</b> carry blood away from the heart, lie deeper and pulse. So you can often see and feel a vein as a soft cord, while an artery feels like a beating tube.</p>') },
        { h: t('De tre vener', 'The three veins'),
          p: t('<p>I albuebøjningen ligger tre vener i et mønster, der ofte ligner et M eller et H. <b>Den ydre vene</b> (v. cephalica) ligger mod tommelsiden. <b>Den indre vene</b> (v. basilica) ligger mod lillefingersiden. <b>Den midterste vene</b> (v. mediana cubiti) forbinder de to og er ofte let at se. Mønsteret varierer fra person til person.</p>',
               '<p>At the elbow crease three veins lie in a pattern that often looks like an M or an H. The <b>outer vein</b> (cephalic) lies towards the thumb side. The <b>inner vein</b> (basilic) lies towards the little-finger side. The <b>middle vein</b> (median cubital) joins the two and is often easy to see. The pattern varies from person to person.</p>') },
        { h: t('Hvorfor vælges stedet med omtanke?', 'Why is the site chosen with care?'),
          p: t('<p>Tæt på den indre vene ligger <b>pulsåren</b> (a. brachialis) og en nerve. Du mærker derfor altid efter pulsen først, så du ved, hvor åren ligger. Skrøbelige vener, hævelse, ar, blå mærker og en arm med dropkanyle eller lymfeødem undgås. Hvilken arm og hvilket sted der bruges, følger arbejdsstedets procedure.</p>',
               '<p>Close to the inner vein lie the <b>artery</b> (brachial) and a nerve. So you always feel for the pulse first, to know where the artery lies. Fragile veins, swelling, scars, bruises and an arm with an IV line or lymphoedema are avoided. Which arm and which site are used follows the workplace procedure.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Blodprøvetagning må kun udføres af personer med uddannelse og beføjelse til det. Hvis du er i tvivl om sted eller teknik, så spørg. Patienten kan være nervøs, så forklar, hvad der sker, og spørg, om patienten har haft problemer før.</p>',
               '<p>Taking blood may only be done by people with the training and authority for it. If you are unsure about site or technique, ask. The patient may be nervous, so explain what is happening and ask whether there have been problems before.</p>'),
      quiz: [
        { q: t('Hvad skiller en vene fra en pulsåre?', 'What distinguishes a vein from an artery?'), a: [t('Venen fører blod mod hjertet og pulserer ikke', 'The vein carries blood towards the heart and does not pulse'), t('Venen ligger altid dybere end pulsåren', 'The vein always lies deeper than the artery'), t('Venen har tykkere vægge end pulsåren', 'The vein has thicker walls than the artery'), t('Venen fører blod væk fra hjertet', 'The vein carries blood away from the heart')], r: 0, x: t('Pulsårer fører blod ud og pulserer.', 'Arteries carry blood out and pulse.') },
        { q: t('Hvorfor mærker man efter pulsen, før man vælger sted i albuebøjningen?', 'Why feel for the pulse before choosing a site at the elbow crease?'), a: [t('For at vide, hvor pulsåren ligger', 'To know where the artery lies'), t('For at tælle pulsen i minuttet', 'To count the pulse per minute'), t('For at gøre venen større og blødere', 'To make the vein larger and softer'), t('For at teste patientens reflekser', 'To test the patient\'s reflexes')], r: 0, x: t('Pulsåren ligger tæt på den indre vene.', 'The artery lies close to the inner vein.') },
        { q: t('Hvilken vene forbinder de to andre i albuebøjningen?', 'Which vein joins the other two at the elbow crease?'), a: [t('V. mediana cubiti', 'The median cubital vein'), t('V. cephalica', 'The cephalic vein'), t('V. basilica', 'The basilic vein'), t('A. brachialis', 'The brachial artery')], r: 0, x: t('Den midterste vene danner midten af M eller H.', 'The middle vein forms the middle of the M or H.') },
        { t: 'par', q: t('Match navn og placering.', 'Match name and location.'), p: [[t('V. cephalica', 'Cephalic vein'), t('Mod tommelsiden', 'Towards the thumb side')], [t('V. basilica', 'Basilic vein'), t('Mod lillefingersiden', 'Towards the little-finger side')], [t('A. brachialis', 'Brachial artery'), t('Pulsåre tæt på den indre vene', 'Artery close to the inner vein')]], x: t('Se tegningen.', 'See the drawing.') }
      ] },
    { nr: 'II', min: 7, plancher: ['d-smerte'],
      titel: t('Smertevurdering', 'Pain assessment'),
      intro: t('Smerte er det, patienten siger, den er. Du kan ikke se den udefra, så du spørger. En skala og et par faste spørgsmål gør svaret sammenligneligt fra gang til gang.', 'Pain is what the patient says it is. You cannot see it from outside, so you ask. A scale and a few fixed questions make the answer comparable from time to time.'),
      afsnit: [
        { h: t('Skalaen fra 0 til 10', 'The 0 to 10 scale'),
          p: t('<p>Patienten vælger et tal: <b>0</b> betyder ingen smerte og <b>10</b> den værst tænkelige. Tallet er patientens eget. Du skal ikke rette det eller sætte dit eget i stedet. Skalaen fungerer ikke for alle, for eksempel små børn eller personer med demens. Her bruges andre redskaber, som arbejdsstedet vælger.</p>',
               '<p>The patient picks a number: <b>0</b> means no pain and <b>10</b> the worst imaginable. The number is the patient\'s own. You do not correct it or put your own in its place. The scale does not work for everyone, for example small children or people with dementia. Other tools are used there, chosen by the workplace.</p>') },
        { h: t('Tre spørgsmål', 'Three questions'),
          p: t('<p>Spørg om <b>hvor</b> det gør ondt, <b>hvordan</b> det føles (brændende, murrende, stikkende, trykkende) og <b>hvornår</b> det kom, og hvad der gør det bedre eller værre. Svarene hjælper læge og sygeplejerske med at forstå, hvad smerten kommer fra.</p>',
               '<p>Ask <b>where</b> it hurts, <b>what</b> it feels like (burning, dull, stabbing, pressing) and <b>when</b> it started and what makes it better or worse. The answers help the doctor and nurse understand where the pain comes from.</p>') },
        { h: t('Spørg, mål, gør noget, mål igen', 'Ask, rate, act, rate again'),
          p: t('<p>Når du har målt smerten, handler du efter retningslinjerne: lejring, ro, varme eller kulde efter aftale eller at give besked videre, så den ansvarlige kan vurdere behandling. Derefter måler du igen, så du ved, om det hjalp. Notér tallene, så andre kan se forløbet.</p>',
               '<p>After rating the pain you act according to the guidelines: positioning, calm, heat or cold as agreed, or passing the message on so the responsible person can assess treatment. Then you rate again, so you know whether it helped. Record the numbers so others can see the course.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Tag altid patientens smerte alvorligt, også når den ser ud til at være større eller mindre end forventet. Pludselig, kraftig eller ny smerte skal du melde videre med det samme efter arbejdsstedets retningslinjer.</p>',
               '<p>Always take the patient\'s pain seriously, even when it seems larger or smaller than expected. Sudden, severe or new pain must be reported at once according to your workplace guidelines.</p>'),
      quiz: [
        { q: t('Hvis patienten siger 7 på smerteskalaen, hvem bestemmer så tallet?', 'If the patient says 7 on the pain scale, who decides the number?'), a: [t('Patienten selv', 'The patient'), t('Den sygeplejerske, der spørger', 'The nurse who asks'), t('Lægen, når han kommer forbi', 'The doctor when he comes by'), t('Pårørende, der sidder ved sengen', 'The relatives at the bedside')], r: 0, x: t('Tallet er patientens eget.', 'The number is the patient\'s own.') },
        { q: t('Hvad gør du, efter at du har gjort noget for at lindre smerten?', 'What do you do after acting to relieve the pain?'), a: [t('Måler smerten igen', 'Rate the pain again'), t('Går ud fra, at det virkede', 'Assume it worked'), t('Stopper med at spørge om smerte', 'Stop asking about pain'), t('Skriver kun, hvad du selv gjorde', 'Only record what you did yourself')], r: 0, x: t('Så ved du, om det hjalp.', 'Then you know whether it helped.') },
        { q: t('Hvilket af disse er et spørgsmål til smertens karakter?', 'Which of these is a question about the character of the pain?'), a: [t('Hvordan føles det: brændende, stikkende eller murrende?', 'What does it feel like: burning, stabbing or dull?'), t('Hvor gammel er du?', 'How old are you?'), t('Hvornår fik du sidst mad?', 'When did you last eat?'), t('Hvem er din læge?', 'Who is your doctor?')], r: 0, x: t('Karakteren fortæller noget om smertens årsag.', 'The character says something about the cause of the pain.') },
        { t: 'par', q: t('Match spørgsmål og tema.', 'Match question and topic.'), p: [[t('Hvor gør det ondt?', 'Where does it hurt?'), t('Sted', 'Location')], [t('Hvordan føles det?', 'What does it feel like?'), t('Karakter', 'Character')], [t('Hvornår kom det?', 'When did it start?'), t('Forløb', 'Course')]], x: t('Tre faste spørgsmål.', 'Three fixed questions.') }
      ] },
    { nr: 'III', min: 7, plancher: ['d-tryksaar', 'd-lejring'],
      titel: t('Tryksår: fire kategorier', 'Pressure ulcers: four categories'),
      intro: t('Et tryksår går fra rød hud til et dybt sår. Når du kender hudens lag, kan du forstå, hvad forskellen på kategorierne betyder, og hvorfor tidlig opmærksomhed er så vigtig.', 'A pressure ulcer ranges from red skin to a deep sore. When you know the layers of the skin, you can understand what the categories mean and why early attention matters so much.'),
      afsnit: [
        { h: t('Hudens lag', 'The layers of the skin'),
          p: t('<p>Øverst ligger <b>overhuden</b>, derunder <b>læderhuden</b> med blodkar og nerver, og så <b>fedtvævet</b>. Under det ligger <b>musklerne</b> og til sidst <b>knoglen</b>. Et tryksår kan starte i huden, men det kan også starte dybt ved knoglen, hvor trykket er størst, og brede sig udad.</p>',
               '<p>At the top lies the <b>epidermis</b>, beneath it the <b>dermis</b> with blood vessels and nerves, and then the <b>fat layer</b>. Under that lie the <b>muscles</b> and finally the <b>bone</b>. A pressure ulcer can start in the skin, but it can also start deep at the bone, where the pressure is greatest, and spread outward.</p>') },
        { h: t('De fire kategorier', 'The four categories'),
          p: t('<p><b>Kategori 1:</b> rød hud, der ikke bliver hvid, når du trykker. <b>Kategori 2:</b> et overfladisk sår eller en blære i det øverste hudlag. <b>Kategori 3:</b> såret går gennem huden ned i fedtvævet. <b>Kategori 4:</b> såret går ned til muskel, sene eller knogle. Jo højere kategori, jo sværere og længere er helingen.</p>',
               '<p><b>Category 1:</b> red skin that does not turn white when you press. <b>Category 2:</b> a shallow sore or blister in the top skin layer. <b>Category 3:</b> the sore goes through the skin into the fat layer. <b>Category 4:</b> the sore goes down to muscle, tendon or bone. The higher the category, the harder and longer the healing.</p>') },
        { h: t('Forebyg og opdag tidligt', 'Prevent and detect early'),
          p: t('<p>Se på huden over knogleudspringene, når du hjælper patienten. Rødme, der ikke forsvinder, er kategori 1 og et tidligt tegn. Aflast trykket med lejring, hold huden ren og tør og giv besked videre efter arbejdsstedets retningslinjer. Gnid ikke på rød hud.</p>',
               '<p>Look at the skin over the bony points when you help the patient. Redness that does not fade is category 1 and an early sign. Relieve the pressure with positioning, keep the skin clean and dry and pass it on according to your workplace guidelines. Do not rub red skin.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Forebyggelse er langt lettere end behandling. Når en patient ligger længe, så tænk på lejring, underlag, hud og ernæring som en helhed.</p>',
               '<p>Prevention is far easier than treatment. When a patient lies for a long time, think of positioning, mattress, skin and nutrition as a whole.</p>'),
      quiz: [
        { q: t('Hvad kendetegner kategori 1?', 'What characterises category 1?'), a: [t('Rød hud, der ikke bliver hvid ved tryk', 'Red skin that does not turn white under pressure'), t('Et sår ned til knoglen', 'A sore down to the bone'), t('En blære fyldt med blod i fedtvævet', 'A blood-filled blister in the fat layer'), t('Tør og afskallet hud uden rødme', 'Dry, flaking skin without redness')], r: 0, x: t('Det er et tidligt tegn, hvor huden endnu er hel.', 'It is an early sign, with the skin still intact.') },
        { q: t('Hvilken kategori går ned i fedtvævet, men ikke til muskel?', 'Which category goes into the fat layer but not to muscle?'), a: [t('Kategori 3', 'Category 3'), t('Kategori 1', 'Category 1'), t('Kategori 2', 'Category 2'), t('Kategori 4', 'Category 4')], r: 0, x: t('Kategori 4 går videre til muskel, sene eller knogle.', 'Category 4 continues to muscle, tendon or bone.') },
        { q: t('Hvad bør du gøre ved rød hud over hælen, der ikke forsvinder?', 'What should you do about red skin over the heel that does not fade?'), a: [t('Aflaste trykket og give besked videre', 'Relieve the pressure and pass it on'), t('Gnide huden kraftigt for at få blodet til at løbe', 'Rub the skin hard to get the blood flowing'), t('Vente og se, om det bliver bedre af sig selv', 'Wait and see if it improves on its own'), t('Tildække med en tæt bandage uden at kigge efter', 'Cover with a tight bandage without looking')], r: 0, x: t('Tidlig opmærksomhed forhindrer, at det bliver et sår.', 'Early attention prevents it becoming a sore.') },
        { t: 'par', q: t('Match kategori og dybde.', 'Match category and depth.'), p: [[t('Kategori 1', 'Category 1'), t('Rød, hel hud', 'Red, intact skin')], [t('Kategori 2', 'Category 2'), t('Øverste hudlag', 'Top skin layer')], [t('Kategori 3', 'Category 3'), t('Ned i fedtvævet', 'Into the fat layer')], [t('Kategori 4', 'Category 4'), t('Til muskel, sene eller knogle', 'To muscle, tendon or bone')]], x: t('Se tegningen fra venstre mod højre.', 'See the drawing from left to right.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.sygeplejepraksis2 = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.sygeplejepraksis2 = pick(LES, 1);
  OB.KAPITLER.push({ id: 'sygeplejepraksis2', nr: 'LL', titel: 'Sygepleje i praksis, del 2', klar: true, intro: 'Vener i albuebøjningen, smertevurdering og tryksårets fire kategorier med egne tegninger. Principper, ingen doser. Følg altid dit arbejdssteds retningslinjer.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { sygeplejepraksis2: { titel: 'Nursing in practice, part 2', intro: 'Veins at the elbow crease, pain assessment and the four pressure ulcer categories with own drawings. Principles, no doses. Always follow your workplace guidelines.' } });
})();
