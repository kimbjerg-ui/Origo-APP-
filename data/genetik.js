// Origo · Kapitel XXVIII: Genetik. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): NHGRI og CDC (offentlige amerikanske kilder) som faktatjek af grundbegreber: 46 kromosomer i 23 par, to alleler pr. gen, dominant (50 %) og recessiv (25 % når begge er bærere) arv. Ingen tekst eller figurer kopieret, og intet fra OpenStax (CC BY-NC-SA).
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-dna': { t: 'Fra DNA til protein', d: 'Kerne, gen, mRNA og protein. Gener og miljø.', src: 'img/d-dna.svg' },
    'd-arv': { t: 'Arvegange', d: 'Dominant og recessiv arv med små skemaer.', src: 'img/d-arv.svg' },
    'd-genklinik': { t: 'Genetik i klinikken', d: 'Familiehistorie, genetisk test, gen og livsstil, fortrolighed.', src: 'img/d-genklinik.svg' }
  });
  const LES = [
    { nr: 'I', min: 8, plancher: ['d-dna'],
      titel: t('DNA, gener og kromosomer', 'DNA, genes and chromosomes'),
      intro: t('Genetik er læren om arv. Her er de grundlæggende begreber, du møder i alle sundhedsfag.', 'Genetics is the study of heredity. Here are the basic concepts you meet in all health professions.'),
      afsnit: [
        { h: t('Fra DNA til kromosom', 'From DNA to chromosome'),
          p: t('<p><b>DNA</b> er et langt molekyle, der bærer arvelig information i rækkefølgen af fire byggesten (baser). Det er pakket i <b>kromosomer</b> inde i cellekernen. Mennesker har 46 kromosomer i 23 par, hvor ét kromosom i hvert par stammer fra moderen og ét fra faderen. Alle DNA i kroppen kaldes <b>genomet</b>.</p>',
               '<p><b>DNA</b> is a long molecule that carries hereditary information in the order of four building blocks (bases). It is packed into <b>chromosomes</b> inside the cell nucleus. Humans have 46 chromosomes in 23 pairs, where one chromosome of each pair comes from the mother and one from the father. All the DNA in the body is called the <b>genome</b>.</p>') },
        { h: t('Gener og proteiner', 'Genes and proteins'),
          p: t('<p>Et <b>gen</b> er et afsnit af DNA med instruktioner til at lave et protein. DNA kopieres til <b>mRNA</b> (<b>transskription</b>), og mRNA bruges til at bygge proteinet (<b>translation</b>). Proteiner danner og styrer meget af kroppen: enzymer, muskler, hormoner og receptorer. Du har to <b>alleler</b> af hvert gen, én fra hver forælder. Små forskelle i DNA er normale og gør os forskellige.</p>',
               '<p>A <b>gene</b> is a section of DNA with instructions for making a protein. DNA is copied into <b>mRNA</b> (<b>transcription</b>), and the mRNA is used to build the protein (<b>translation</b>). Proteins form and control much of the body: enzymes, muscles, hormones and receptors. You have two <b>alleles</b> of each gene, one from each parent. Small differences in DNA are normal and make us different.</p>') },
        { h: t('Mutationer', 'Mutations'),
          p: t('<p>En <b>mutation</b> er en ændring i DNA. Mange er uden betydning, nogle giver sygdom, og nogle er gavnlige. Ændringer kan arves fra forældre eller opstå hos den enkelte i løbet af livet, fx ved celledeling eller påvirkning fra UV-lys og rygning. De fleste sygdomme skyldes en kombination af gener og miljø.</p>',
               '<p>A <b>mutation</b> is a change in DNA. Many have no effect, some cause disease, and some are beneficial. Changes can be inherited from parents or arise in the individual during life, for example in cell division or through UV light and smoking. Most diseases are caused by a combination of genes and environment.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Når en patient siger "det er arveligt", så spørg, hvad der menes: Er det en kendt genetisk sygdom, eller bare noget, der løber i familien? Det kan ikke afgøres ud fra et enkelt udsagn.</p>', '<p>When a patient says "it is hereditary", ask what is meant: is it a known genetic disease, or just something that runs in the family? It cannot be decided from a single statement.</p>'),
      quiz: [
        { q: t('Hvor mange kromosomer har et menneske normalt?', 'How many chromosomes does a human normally have?'), a: [t('46 i 23 par', '46 in 23 pairs'), t('23 i 46 par', '23 in 46 pairs'), t('44 i 22 par', '44 in 22 pairs'), t('92 i 46 par', '92 in 46 pairs')], r: 0, x: t('Ét kromosom i hvert par kommer fra hver forælder.', 'One chromosome in each pair comes from each parent.') },
        { q: t('Hvad er et gen?', 'What is a gene?'), a: [t('Et afsnit af DNA med instruktioner til et protein', 'A section of DNA with instructions for a protein'), t('En celle', 'A cell'), t('Et hormon', 'A hormone'), t('Et kromosompar', 'A chromosome pair')], r: 0, x: t('Proteinet udfører så opgaven i kroppen.', 'The protein then does the job in the body.') },
        { q: t('Hvad kaldes processen, hvor DNA kopieres til mRNA?', 'What is the process of copying DNA into mRNA called?'), a: [t('Transskription', 'Transcription'), t('Translation', 'Translation'), t('Mutation', 'Mutation'), t('Mitose', 'Mitosis')], r: 0, x: t('Translation er næste trin: mRNA bliver til protein.', 'Translation is the next step: mRNA becomes protein.') },
        { q: t('Hvad skyldes de fleste sygdomme?', 'What are most diseases caused by?'), a: [t('En kombination af gener og miljø', 'A combination of genes and environment'), t('Kun gener', 'Genes only'), t('Kun miljø', 'Environment only'), t('Kun tilfældigheder', 'Chance only')], r: 0, x: t('Derfor kan vaner også gøre en forskel.', 'That is why habits can also make a difference.') }
      ] },
    { nr: 'II', min: 8, plancher: ['d-arv'],
      titel: t('Arv og arvegange', 'Inheritance and patterns'),
      intro: t('Nogle sygdomme følger enkle arvemønstre. Her er de to vigtigste.', 'Some diseases follow simple inheritance patterns. Here are the two most important.'),
      afsnit: [
        { h: t('Dominant arv', 'Dominant inheritance'),
          p: t('<p>Ved <b>autosomal dominant</b> arv er <b>én</b> ændret kopi af genet nok til at give tilstanden. "Autosomal" betyder, at genet ligger på et af de nummererede kromosomer, ikke på kønskromosomerne. Hvis en forælder har tilstanden, er der 50 % risiko for, at barnet arver den. Risikoen gælder for hvert barn.</p>',
               '<p>In <b>autosomal dominant</b> inheritance, <b>one</b> changed copy of the gene is enough to cause the condition. "Autosomal" means the gene is on one of the numbered chromosomes, not the sex chromosomes. If a parent has the condition, there is a 50% risk that the child inherits it. The risk applies to each child.</p>') },
        { h: t('Recessiv arv og bærere', 'Recessive inheritance and carriers'),
          p: t('<p>Ved <b>autosomal recessiv</b> arv skal man have <b>to</b> ændrede kopier, én fra hver forælder. Forældrene er ofte <b>bærere</b>: de har én ændret kopi, men er selv raske. Hvis begge forældre er bærere, er der 25 % risiko for, at barnet får tilstanden, 50 % for at barnet bliver bærer og 25 % for, at barnet ikke arver nogen ændret kopi.</p>',
               '<p>In <b>autosomal recessive</b> inheritance you need <b>two</b> changed copies, one from each parent. The parents are often <b>carriers</b>: they have one changed copy but are healthy themselves. If both parents are carriers, there is a 25% risk that the child gets the condition, a 50% chance that the child becomes a carrier and a 25% chance that the child inherits no changed copy.</p>') },
        { h: t('Kønsbundet arv og andre mønstre', 'Sex-linked inheritance and other patterns'),
          p: t('<p>Gener på <b>X-kromosomet</b> giver <b>X-bundet</b> arv, som oftere rammer drenge, fordi de kun har ét X. Mange almindelige sygdomme (fx hjertesygdom og type 2-diabetes) er ikke enkle arvegange, men påvirkes af mange gener og miljøet. Kromosomafvigelser, fx ekstra kromosom 21 ved Downs syndrom, opstår typisk ved en fejl i celledelingen.</p>',
               '<p>Genes on the <b>X chromosome</b> give <b>X-linked</b> inheritance, which more often affects boys because they have only one X. Many common diseases (for example heart disease and type 2 diabetes) are not simple inheritance patterns but are influenced by many genes and the environment. Chromosome abnormalities, for example an extra chromosome 21 in Down syndrome, typically arise from an error in cell division.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Tallene er sandsynligheder for hver graviditet, ikke forudsigelser. Familier har brug for rolig, faglig rådgivning fra en specialist, ikke gæt.</p>', '<p>The figures are probabilities for each pregnancy, not predictions. Families need calm professional counselling from a specialist, not guesses.</p>'),
      quiz: [
        { q: t('Hvad er risikoen for, at et barn arver en autosomal dominant tilstand fra en påvirket forælder?', 'What is the risk that a child inherits an autosomal dominant condition from an affected parent?'), a: [t('50 %', '50%'), t('25 %', '25%'), t('100 %', '100%'), t('0 %', '0%')], r: 0, x: t('Det gælder for hvert barn.', 'It applies to each child.') },
        { q: t('Hvad er en bærer ved recessiv arv?', 'What is a carrier in recessive inheritance?'), a: [t('En person med én ændret kopi, som selv er rask', 'A person with one changed copy who is healthy themselves'), t('En person med to ændrede kopier', 'A person with two changed copies'), t('En person uden gener', 'A person without genes'), t('En syg person', 'A sick person')], r: 0, x: t('Bærere kan give genet videre.', 'Carriers can pass the gene on.') },
        { q: t('Hvis begge forældre er bærere, hvad er risikoen for et påvirket barn?', 'If both parents are carriers, what is the risk of an affected child?'), a: [t('25 %', '25%'), t('50 %', '50%'), t('75 %', '75%'), t('0 %', '0%')], r: 0, x: t('50 % bliver bærere, 25 % påvirkes ikke.', '50% become carriers, 25% are unaffected.') },
        { q: t('Hvorfor rammer X-bundne sygdomme oftere drenge?', 'Why do X-linked diseases more often affect boys?'), a: [t('De har kun ét X-kromosom', 'They have only one X chromosome'), t('De har to X-kromosomer', 'They have two X chromosomes'), t('De har flere gener', 'They have more genes'), t('Det er tilfældigt', 'It is chance')], r: 0, x: t('Pigerne har typisk en ekstra rask kopi.', 'Girls typically have an extra healthy copy.') }
      ] },
    { nr: 'III', min: 7, plancher: ['d-genklinik'],
      titel: t('Genetik i klinikken', 'Genetics in the clinic'),
      intro: t('Du skal ikke lave genetisk rådgivning, men du møder patienter med spørgsmål, bekymringer og familiehistorier.', 'You will not do genetic counselling, but you meet patients with questions, worries and family histories.'),
      afsnit: [
        { h: t('Familiehistorie', 'Family history'),
          p: t('<p>Spørg til sygdom hos nære slægtninge: hvilken sygdom, og hvor gamle de var. Mønstre som tidlig sygdom, flere ramte i familien eller sjældne sygdomme kan give anledning til at henvise til læge. Notér oplysningerne i journalen efter stedets regler.</p>',
               '<p>Ask about illness in close relatives: which illness and how old they were. Patterns such as early disease, several affected in the family or rare diseases may be a reason to refer to a doctor. Record the information in the record according to local rules.</p>') },
        { h: t('Genetisk test og rådgivning', 'Genetic testing and counselling'),
          p: t('<p>En genetisk test kan afsløre øget risiko eller bekræfte en diagnose, men resultatet kan også påvirke resten af familien. Derfor foregår test normalt frivilligt med informeret samtykke og rådgivning før og efter. Spørgsmål om arvelighed og test hører hjemme hos læge eller klinisk genetisk afdeling.</p>',
               '<p>A genetic test can reveal increased risk or confirm a diagnosis, but the result can also affect the rest of the family. Testing is therefore normally voluntary with informed consent and counselling before and after. Questions about heredity and testing belong with the doctor or a clinical genetics department.</p>') },
        { h: t('Gen, livsstil og fortrolighed', 'Genes, lifestyle and confidentiality'),
          p: t('<p>Gener giver risiko, ikke skæbne. En person med øget arvelig risiko kan ofte gøre meget for at mindske den (se kapitlet om folkesundhed). Genetiske oplysninger er følsomme helbredsoplysninger og er omfattet af tavshedspligt (se kapitlet om etik og jura).</p>',
               '<p>Genes give risk, not destiny. A person with increased inherited risk can often do much to reduce it (see the chapter on public health). Genetic information is sensitive health information and covered by confidentiality (see the chapter on ethics and law).</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Hvis en patient er bange for en arvelig sygdom, så lyt først, og henvis derefter. Du behøver ikke have svaret, men du kan vise vej.</p>', '<p>If a patient is afraid of a hereditary disease, listen first, then refer. You do not need to have the answer, but you can show the way.</p>'),
      quiz: [
        { q: t('Hvad er en vigtig oplysning ved familiehistorie?', 'What is important information in a family history?'), a: [t('Hvilken sygdom og hvor gamle de var', 'Which illness and how old they were'), t('Kun navnet på slægtningen', 'Only the relative\'s name'), t('Kun om de er i live', 'Only whether they are alive'), t('Intet af det', 'None of it')], r: 0, x: t('Tidlig sygdom kan være særligt vigtig.', 'Early disease can be especially important.') },
        { q: t('Hvordan foregår genetisk test normalt?', 'How is genetic testing normally carried out?'), a: [t('Frivilligt, med samtykke og rådgivning', 'Voluntarily, with consent and counselling'), t('Uden at patienten ved det', 'Without the patient knowing'), t('Altid for hele familien', 'Always for the whole family'), t('Kun hos børn', 'Only in children')], r: 0, x: t('Resultatet kan påvirke andre i familien.', 'The result can affect others in the family.') },
        { q: t('Hvad betyder "gener giver risiko, ikke skæbne"?', 'What does "genes give risk, not destiny" mean?'), a: [t('Livsstil og miljø kan ofte mindske risikoen', 'Lifestyle and environment can often reduce the risk'), t('Gener afgør alt', 'Genes decide everything'), t('Gener betyder intet', 'Genes mean nothing'), t('Risikoen kan ikke påvirkes', 'The risk cannot be influenced')], r: 0, x: t('Se kapitlet om folkesundhed.', 'See the chapter on public health.') },
        { q: t('Hvad gør du, hvis en patient er bange for en arvelig sygdom?', 'What do you do if a patient is afraid of a hereditary disease?'), a: [t('Lytter og henviser til læge eller klinisk genetik', 'Listen and refer to a doctor or clinical genetics'), t('Gætter på risikoen', 'Guess the risk'), t('Afviser bekymringen', 'Dismiss the worry'), t('Beder dem glemme det', 'Ask them to forget it')], r: 0, x: t('Du behøver ikke have svaret, men kan vise vej.', 'You need not have the answer, but can show the way.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.genetik = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.genetik = pick(LES, 1);
  OB.KAPITLER.push({ id: 'genetik', nr: 'XXVIII', titel: 'Genetik', klar: true, intro: 'DNA, gener og kromosomer, arvegange og genetik i klinikken. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { genetik: { titel: 'Genetics', intro: 'DNA, genes and chromosomes, inheritance patterns and genetics in the clinic. Own texts and drawings.' } });
})();
