// Origo · Kapitel XXXII: Kemi for sundhedsfag. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): almen kemi (stabil basisviden), Sundhed.dk og Lex om blodets pH (7,35-7,45), kulsyre/bikarbonat-bufferen og syre-base-forstyrrelser. Ingen tekst fra OpenStax.
// Kapitlet er en grundlæggende introduktion. Beregninger i laboratoriet følger altid laboratoriets egne procedurer og enheder.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-atomer': { t: 'Atomer, bindinger og opløsninger', d: 'Kovalent, ion- og hydrogenbinding. Mol og koncentration.', src: 'img/d-atomer.svg' },
    'd-ph': { t: 'Syrer, baser og pH', d: 'pH-skalaen, buffere, acidose og alkalose.', src: 'img/d-ph.svg' },
    'd-organisk': { t: 'Organisk kemi: funktionelle grupper', d: 'Hydroxyl, carboxyl, amino, carbonyl og fosfat.', src: 'img/d-organisk.svg' }
  });
  const LES = [
    { nr: 'I', min: 10, plancher: ['d-atomer'],
      titel: t('Atomer, bindinger og koncentration', 'Atoms, bonds and concentration'),
      intro: t('Al kemi i kroppen og i laboratoriet bygger på få grundbegreber. Her får du dem og lærer at regne på dem.', 'All chemistry in the body and the laboratory builds on a few basic concepts. Here you get them and learn to calculate with them.'),
      afsnit: [
        { h: t('Atomer og grundstoffer', 'Atoms and elements'),
          p: t('<p>Et <b>atom</b> har en kerne af protoner og neutroner med elektroner uden om. Antallet af protoner bestemmer <b>grundstoffet</b>. Kroppen består mest af kulstof (C), brint (H), ilt (O) og kvælstof (N), dertil fosfor (P) og svovl (S). Ioner som natrium, kalium, calcium og chlorid er vigtige i nerver, muskler og væskebalance.</p>',
               '<p>An <b>atom</b> has a nucleus of protons and neutrons with electrons around it. The number of protons decides the <b>element</b>. The body consists mostly of carbon (C), hydrogen (H), oxygen (O) and nitrogen (N), plus phosphorus (P) and sulphur (S). Ions such as sodium, potassium, calcium and chloride are important in nerves, muscles and fluid balance.</p>') },
        { h: t('Bindinger', 'Bonds'),
          p: t('<p>Ved <b>kovalent binding</b> deler atomer elektroner (vand, kuldioxid, alle organiske molekyler). Ved <b>ionbinding</b> afgiver et atom en elektron til et andet, og de modsat ladede ioner trækker mod hinanden (natriumklorid). <b>Hydrogenbindinger</b> er svage tiltrækninger, fx mellem vandmolekyler, og de holder DNA-strengene sammen og giver proteiner deres form.</p>',
               '<p>In a <b>covalent bond</b> atoms share electrons (water, carbon dioxide, all organic molecules). In an <b>ionic bond</b> one atom gives an electron to another and the oppositely charged ions attract each other (sodium chloride). <b>Hydrogen bonds</b> are weak attractions, for example between water molecules, and they hold the DNA strands together and give proteins their shape.</p>') },
        { h: t('Mol og koncentration', 'Mole and concentration'),
          p: t('<p><b>Stofmængde</b> n (mol) er masse m (gram) divideret med <b>molar masse</b> M (g/mol). <b>Koncentration</b> c (mol/L) er stofmængde divideret med rumfang V (L). Eksempel: 9 g natriumklorid (M ca. 58,5 g/mol) i 1 L er ca. 0,15 mol/L, altså ca. 150 mmol/L. Det svarer til en 0,9 % saltvandsopløsning. Ved fortynding bevares stofmængden: c₁ · V₁ = c₂ · V₂. Tjek altid enhederne (g, mg, mmol, mol, L, mL).</p>',
               '<p><b>Amount of substance</b> n (mol) is mass m (grams) divided by <b>molar mass</b> M (g/mol). <b>Concentration</b> c (mol/L) is amount divided by volume V (L). Example: 9 g sodium chloride (M about 58.5 g/mol) in 1 L is about 0.15 mol/L, i.e. about 150 mmol/L. That corresponds to a 0.9% saline solution. In dilution the amount is conserved: c₁ · V₁ = c₂ · V₂. Always check the units (g, mg, mmol, mol, L, mL).</p>') }
      ],
      strukturer: [],
      klinik: t('<p>De fleste fejl i medicinregning og laboratoriearbejde er enhedsfejl. Skriv enheden ved hvert tal, og kontrollér, at resultatet er rimeligt.</p>', '<p>Most errors in drug calculation and laboratory work are unit errors. Write the unit with every number, and check that the result is reasonable.</p>'),
      quiz: [
        { q: t('Hvad bestemmer, hvilket grundstof et atom er?', 'What decides which element an atom is?'), a: [t('Antallet af protoner', 'The number of protons'), t('Antallet af elektroner i ydre skal', 'The number of electrons in the outer shell'), t('Massen alene', 'The mass alone'), t('Farven', 'The colour')], r: 0, x: t('Protonantallet kaldes atomnummeret.', 'The proton number is called the atomic number.') },
        { q: t('Hvilken binding findes mellem Na⁺ og Cl⁻ i salt?', 'Which bond exists between Na⁺ and Cl⁻ in salt?'), a: [t('Ionbinding', 'Ionic bond'), t('Kovalent binding', 'Covalent bond'), t('Hydrogenbinding', 'Hydrogen bond'), t('Ingen binding', 'No bond')], r: 0, x: t('Modsat ladede ioner trækker mod hinanden.', 'Oppositely charged ions attract each other.') },
        { q: t('Hvad er formlen for stofmængde?', 'What is the formula for amount of substance?'), a: [t('n = m / M', 'n = m / M'), t('n = m · M', 'n = m · M'), t('n = M / m', 'n = M / m'), t('n = c / V', 'n = c / V')], r: 0, x: t('Masse i gram divideret med molar masse i g/mol.', 'Mass in grams divided by molar mass in g/mol.') },
        { q: t('Hvis du fortynder 10 mL af en opløsning til 100 mL, hvad sker der med koncentrationen?', 'If you dilute 10 mL of a solution to 100 mL, what happens to the concentration?'), a: [t('Den bliver 10 gange mindre', 'It becomes 10 times lower'), t('Den bliver 10 gange større', 'It becomes 10 times higher'), t('Den er uændret', 'It is unchanged'), t('Den bliver 100 gange mindre', 'It becomes 100 times lower')], r: 0, x: t('c₁ · V₁ = c₂ · V₂.', 'c₁ · V₁ = c₂ · V₂.') }
      ] },
    { nr: 'II', min: 10, plancher: ['d-ph'],
      titel: t('Syrer, baser, pH og buffere', 'Acids, bases, pH and buffers'),
      intro: t('Blodets pH holdes inden for et smalt område. Her ser du hvorfor, og hvordan lunger og nyrer hjælper.', 'The pH of blood is kept within a narrow range. Here you see why, and how lungs and kidneys help.'),
      afsnit: [
        { h: t('Syrer, baser og pH', 'Acids, bases and pH'),
          p: t('<p>En <b>syre</b> er en protondonor (afgiver H⁺), en <b>base</b> en protonacceptor (optager H⁺). <b>pH</b> er den negative logaritme til H⁺-koncentrationen, så hvert trin på skalaen er en faktor 10. pH 7 er neutralt, lavere er surt, højere er basisk. En stærk syre afgiver næsten alle sine H⁺, en svag syre kun en del. Mavesaften er meget sur (cirka pH 1-2).</p>',
               '<p>An <b>acid</b> is a proton donor (releases H⁺), a <b>base</b> a proton acceptor (takes up H⁺). <b>pH</b> is the negative logarithm of the H⁺ concentration, so every step on the scale is a factor of 10. pH 7 is neutral, lower is acidic, higher is basic. A strong acid releases almost all of its H⁺, a weak acid only some. Gastric juice is very acidic (about pH 1-2).</p>') },
        { h: t('Blodets pH og bufferne', 'Blood pH and the buffers'),
          p: t('<p>Normal pH i arterieblod er <b>7,35-7,45</b>. En <b>buffer</b> består af en svag syre og dens base og modvirker pH-ændringer. Den vigtigste buffer i blodet er <b>kulsyre/bikarbonat</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Proteiner og hæmoglobin buffer også. Lungerne justerer CO₂ i løbet af minutter. Nyrerne justerer bikarbonat og udskiller H⁺ over timer til dage.</p>',
               '<p>Normal pH in arterial blood is <b>7.35-7.45</b>. A <b>buffer</b> consists of a weak acid and its base and counteracts pH changes. The most important buffer in blood is <b>carbonic acid/bicarbonate</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Proteins and haemoglobin also buffer. The lungs adjust CO₂ within minutes. The kidneys adjust bicarbonate and excrete H⁺ over hours to days.</p>') },
        { h: t('Acidose og alkalose', 'Acidosis and alkalosis'),
          p: t('<p>pH under 7,35 er <b>acidose</b>, over 7,45 <b>alkalose</b>. Er årsagen ændret bikarbonat, er den <b>metabolisk</b> (fx diabetisk ketoacidose, nyresvigt, opkast eller diarré). Er årsagen ændret CO₂, er den <b>respiratorisk</b> (fx for lidt ventilation giver højt CO₂ og acidose, hyperventilation giver lavt CO₂ og alkalose). Kroppen kompenserer: lungerne for metaboliske, nyrerne for respiratoriske forstyrrelser. Sygdommen afgøres ud fra pH sammen med pCO₂ og bikarbonat.</p>',
               '<p>pH below 7.35 is <b>acidosis</b>, above 7.45 <b>alkalosis</b>. If the cause is changed bicarbonate it is <b>metabolic</b> (for example diabetic ketoacidosis, kidney failure, vomiting or diarrhoea). If the cause is changed CO₂ it is <b>respiratory</b> (for example too little ventilation gives high CO₂ and acidosis, hyperventilation gives low CO₂ and alkalosis). The body compensates: the lungs for metabolic, the kidneys for respiratory disturbances. The disorder is determined from pH together with pCO₂ and bicarbonate.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Hurtig, dyb vejrtrækning hos en patient med diabetes kan være kroppens forsøg på at puste CO₂ af ved metabolisk acidose. Meld det med det samme.</p>', '<p>Rapid, deep breathing in a patient with diabetes can be the body\'s attempt to blow off CO₂ in metabolic acidosis. Report it immediately.</p>'),
      quiz: [
        { q: t('Hvad er normal pH i arterieblod?', 'What is normal pH in arterial blood?'), a: [t('7,35-7,45', '7.35-7.45'), t('6,0-6,5', '6.0-6.5'), t('7,8-8,2', '7.8-8.2'), t('1,0-2,0', '1.0-2.0')], r: 0, x: t('Et meget smalt område.', 'A very narrow range.') },
        { q: t('Hvor mange gange mere surt er pH 5 end pH 6?', 'How many times more acidic is pH 5 than pH 6?'), a: [t('10 gange', '10 times'), t('2 gange', '2 times'), t('100 gange', '100 times'), t('Det samme', 'The same')], r: 0, x: t('pH-skalaen er logaritmisk.', 'The pH scale is logarithmic.') },
        { q: t('Hvilken er den vigtigste buffer i blodet?', 'Which is the most important buffer in blood?'), a: [t('Kulsyre/bikarbonat', 'Carbonic acid/bicarbonate'), t('Natriumklorid', 'Sodium chloride'), t('Glukose', 'Glucose'), t('Urinstof', 'Urea')], r: 0, x: t('Lungerne regulerer CO₂, nyrerne bikarbonat.', 'The lungs regulate CO₂, the kidneys bicarbonate.') },
        { q: t('Hvad ses ved hyperventilation?', 'What is seen in hyperventilation?'), a: [t('Lavt CO₂ og risiko for alkalose', 'Low CO₂ and risk of alkalosis'), t('Højt CO₂ og acidose', 'High CO₂ and acidosis'), t('Ingen ændring', 'No change'), t('Lavt bikarbonat alene', 'Low bicarbonate alone')], r: 0, x: t('Man ånder for meget CO₂ ud.', 'Too much CO₂ is breathed out.') }
      ] },
    { nr: 'III', min: 10, plancher: ['d-organisk'],
      titel: t('Organisk kemi og biomolekyler', 'Organic chemistry and biomolecules'),
      intro: t('Livets molekyler er bygget på kulstof. Her ser du, hvordan funktionelle grupper giver molekylerne deres egenskaber.', 'The molecules of life are built on carbon. Here you see how functional groups give molecules their properties.'),
      afsnit: [
        { h: t('Kulstof og funktionelle grupper', 'Carbon and functional groups'),
          p: t('<p>Kulstof danner fire kovalente bindinger og kan bygge lange kæder og ringe. De fleste egenskaber bestemmes af <b>funktionelle grupper</b>: <b>hydroxyl</b> (–OH, alkoholer og sukkerstoffer), <b>carboxyl</b> (–COOH, syrer som aminosyrer og fedtsyrer), <b>amino</b> (–NH₂, optager H⁺), <b>carbonyl</b> (C=O, aldehyder og ketoner) og <b>fosfat</b> (–PO₄, i ATP og DNA).</p>',
               '<p>Carbon forms four covalent bonds and can build long chains and rings. Most properties are decided by <b>functional groups</b>: <b>hydroxyl</b> (–OH, alcohols and sugars), <b>carboxyl</b> (–COOH, acids such as amino acids and fatty acids), <b>amino</b> (–NH₂, takes up H⁺), <b>carbonyl</b> (C=O, aldehydes and ketones) and <b>phosphate</b> (–PO₄, in ATP and DNA).</p>') },
        { h: t('De fire byggesten', 'The four building blocks'),
          p: t('<p><b>Kulhydrater</b> er bygget af monosakkarider som glukose. <b>Fedtstoffer</b> består af fedtsyrer og glycerol. <b>Proteiner</b> består af aminosyrer. <b>Nukleinsyrer</b> (DNA og RNA) består af nukleotider. Se kapitlet om biokemi for deres funktion i stofskiftet.</p>',
               '<p><b>Carbohydrates</b> are built from monosaccharides such as glucose. <b>Fats</b> consist of fatty acids and glycerol. <b>Proteins</b> consist of amino acids. <b>Nucleic acids</b> (DNA and RNA) consist of nucleotides. See the chapter on biochemistry for their function in metabolism.</p>') },
        { h: t('Kondensation og hydrolyse', 'Condensation and hydrolysis'),
          p: t('<p>Små enheder bindes til store ved <b>kondensation</b>, hvor der fraspaltes vand. Store molekyler spaltes ved <b>hydrolyse</b>, hvor der tilføjes vand. Fordøjelse er hydrolyse katalyseret af enzymer. <b>Isomerer</b> har samme formel, men forskellig opbygning, fx glukose og fruktose, og kroppen behandler dem forskelligt.</p>',
               '<p>Small units are joined into large ones by <b>condensation</b>, in which water is removed. Large molecules are split by <b>hydrolysis</b>, in which water is added. Digestion is hydrolysis catalysed by enzymes. <b>Isomers</b> have the same formula but a different structure, for example glucose and fructose, and the body handles them differently.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Stoffers navne afslører ofte deres kemi: endelsen -ol tyder på en alkohol, -syre på en carboxylsyre og -ase på et enzym.</p>', '<p>The names of substances often reveal their chemistry: the ending -ol suggests an alcohol, -ic acid a carboxylic acid and -ase an enzyme.</p>'),
      quiz: [
        { q: t('Hvilken funktionel gruppe er –COOH?', 'Which functional group is –COOH?'), a: [t('Carboxyl', 'Carboxyl'), t('Hydroxyl', 'Hydroxyl'), t('Amino', 'Amino'), t('Fosfat', 'Phosphate')], r: 0, x: t('Den kan afgive H⁺ og er derfor en syre.', 'It can release H⁺ and is therefore an acid.') },
        { q: t('Hvad er proteiners byggesten?', 'What are the building blocks of proteins?'), a: [t('Aminosyrer', 'Amino acids'), t('Monosakkarider', 'Monosaccharides'), t('Nukleotider', 'Nucleotides'), t('Fedtsyrer', 'Fatty acids')], r: 0, x: t('De er bundet sammen med peptidbindinger.', 'They are joined by peptide bonds.') },
        { q: t('Hvad sker der ved hydrolyse?', 'What happens in hydrolysis?'), a: [t('Et stort molekyle spaltes ved tilføjelse af vand', 'A large molecule is split by adding water'), t('Små enheder bindes sammen under fraspaltning af vand', 'Small units join with removal of water'), t('Der dannes ilt', 'Oxygen is formed'), t('Intet', 'Nothing')], r: 0, x: t('Det er det modsatte af kondensation.', 'It is the opposite of condensation.') },
        { q: t('Hvilke stoffer er isomerer?', 'Which substances are isomers?'), a: [t('Glukose og fruktose', 'Glucose and fructose'), t('Vand og ilt', 'Water and oxygen'), t('DNA og RNA', 'DNA and RNA'), t('NaCl og KCl', 'NaCl and KCl')], r: 0, x: t('Samme formel, forskellig opbygning.', 'Same formula, different structure.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.kemi = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.kemi = pick(LES, 1);
  OB.KAPITLER.push({ id: 'kemi', nr: 'XXXII', titel: 'Kemi for sundhedsfag', klar: true, intro: 'Atomer og koncentration, syrer, baser og pH, og organisk kemi. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { kemi: { titel: 'Chemistry for health professions', intro: 'Atoms and concentration, acids, bases and pH, and organic chemistry. Own texts and drawings.' } });
})();
