// English overlay for chapter XI (Fordøjelse og ernæring). Merged by app.js when LANG === 'en'.
OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
OB.KAPITLER_EN = OB.KAPITLER_EN || {};
OB.LEKTIONER_EN.fordoejelse = [
  {
    titel: `The digestive tract`,
    intro: `The digestive tract is a long tube through the body. Along the way food is broken down so the body can use it.`,
    afsnit: [
      { h: `A tube with stations`, p: `<p>The digestive tract runs from the mouth to the rectum. Each station has its job: the <b>mouth</b> chews and mixes with saliva, the <b>oesophagus</b> transports, the <b>stomach</b> mixes and starts protein digestion, the <b>small intestine</b> digests and absorbs most of it, and the <b>large intestine</b> absorbs water and salts and forms the stool.</p>` },
      { h: `Peristalsis`, p: `<p>The smooth muscle of the tract contracts in waves, so the food is pushed forward. This is called <b>peristalsis</b>. You do not have to think about it, because it is controlled by the autonomic nervous system and by the tract's own nerves.</p>` },
      { h: `The stomach`, p: `<p>In the stomach the food is mixed with gastric juice, which contains <b>hydrochloric acid</b> and the enzyme <b>pepsin</b>. The acid kills many bacteria and helps get protein breakdown started. The result is a thick paste, <b>chyme</b>, which is released into the small intestine in small portions.</p>` },
      { h: `The small intestine and its helpers`, p: `<p>The small intestine has a large surface area because the wall is folded and covered with tiny projections (<b>villi</b>), so many nutrients can be absorbed. Here the food meets <b>bile</b> from the liver (stored in the gallbladder) and enzymes and bicarbonate from the <b>pancreas</b>. The bicarbonate neutralises the stomach acid.</p>` },
      { h: `The large intestine`, p: `<p>Here water and salts are absorbed. The gut bacteria ferment fibre and produce, among other things, short-chain fatty acids, which the gut cells can use. What is left becomes stool and is stored in the rectum until it is emptied.</p>` }
    ],
    klinik: `<p>You will meet many patients with gastrointestinal problems, and digestion is affected by stress, medication and low activity. Abdominal pain, persistent diarrhoea, blood in the stool or unexplained weight loss must be assessed by a doctor. It is not something you should treat yourself.</p>`,
    quiz: [
      { q: `What are the wave-like contractions that push the food forward called?`, a: [`Peristalsis`, `Phagocytosis`, `Diffusion`, `Emulsification`], r: 0, x: `Peristalsis is waves of smooth muscle through the tract.` },
      { q: `What is the thick paste that leaves the stomach called?`, a: [`Bile`, `Chyme`, `Lymph`, `Saliva`], r: 1, x: `Food mixed with gastric juice is called chyme.` },
      { q: `Which organ produces bile?`, a: [`The gallbladder`, `The pancreas`, `The liver`, `The spleen`], r: 2, x: `The liver produces bile. The gallbladder stores and concentrates it.` },
      { q: `What is the main purpose of the villi of the small intestine?`, a: [`To produce stomach acid for digestion`, `To increase the surface for absorption`, `To store fat for later use`, `To ferment fibre into gas`], r: 1, x: `The villi make the surface large, so more nutrients can be absorbed.` },
      { q: `What mainly happens in the large intestine?`, a: [`Proteins are broken down into amino acids`, `Water and salts are absorbed, and the stool is formed`, `Bile is produced`, `Starch is broken down by saliva`], r: 1, x: `The large intestine absorbs water and salts and forms the stool.` },
      { t: 'sf', q: `Peristalsis is waves of contraction in the smooth muscle of the tract.`, r: true, x: `It is controlled by the autonomic nervous system and the nerves of the tract itself.` },
      { t: 'sf', q: `Bicarbonate from the pancreas neutralises the stomach acid in the small intestine.`, r: true, x: `Bile comes from the liver and is stored in the gallbladder.` },
      { t: 'raek', q: `Put the food in order, station by station.`, a: [`Mouth`, `Oesophagus`, `Stomach`, `Small intestine`, `Large intestine`], x: `The small intestine digests and absorbs most, the large intestine absorbs water and salts.` },
      { t: 'par', q: `Match the station with its job.`, p: [[`Mouth`, `Chews and mixes with saliva`], [`Stomach`, `Mixes and starts protein digestion`], [`Small intestine`, `Digests and absorbs most`], [`Large intestine`, `Absorbs water and salts and forms stool`]], x: `Each station has its job.` }
    ]
  },
  {
    titel: `From food to nutrient`,
    intro: `Starch, protein and fat are too large to get into the blood. They must first be cut into small pieces.`,
    afsnit: [
      { h: `Three substances, three routes`, p: `<table class="rom"><thead><tr><th>Substance</th><th>Broken down by</th><th>Ends up as</th></tr></thead><tbody><tr><td>Carbohydrate</td><td>Amylase and enzymes in the wall of the small intestine</td><td>Glucose, fructose, galactose</td></tr><tr><td>Protein</td><td>Pepsin, then enzymes from the pancreas and gut</td><td>Amino acids and small peptides</td></tr><tr><td>Fat</td><td>Bile and lipase</td><td>Fatty acids and monoglycerides</td></tr></tbody></table>` },
      { h: `Bile is soap, not an enzyme`, p: `<p>Fat clumps together in watery surroundings. <b>Bile</b> breaks it up into small droplets (<b>emulsification</b>), so <b>lipase</b> from the pancreas can reach the fat. Bile therefore contains no digestive enzymes, but makes the enzymes effective.</p>` },
      { h: `Absorption`, p: `<p>Glucose and amino acids go from the gut cells to the blood and are carried by the <b>portal vein</b> to the <b>liver</b>. Here they are sorted, stored and converted. Fatty acids and monoglycerides are reassembled in the gut cells and sent via the <b>lymph</b> to the blood. That is why fat does not go directly to the liver.</p>` },
      { h: `Vitamins and fibre`, p: `<p>The <b>fat-soluble vitamins</b> (A, D, E and K) are absorbed together with the fat. <b>Dietary fibre</b> cannot be broken down by human enzymes. It adds bulk to the stool, and gut bacteria ferment part of it.</p>` }
    ],
    klinik: `<p>In <b>lactose intolerance</b> the enzyme lactase is missing, so milk sugar is not broken down and causes gas and loose stools. In <b>coeliac disease</b> the immune system reacts to gluten and damages the villi of the small intestine, so absorption is reduced. Both need to be clarified by a doctor.</p>`,
    quiz: [
      { q: `What does bile do to fat?`, a: [`Breaks it down to glucose`, `Splits it into small droplets (emulsifies)`, `Neutralises it`, `Absorbs it into the blood`], r: 1, x: `Bile emulsifies fat, so lipase can break it down.` },
      { q: `Which enzyme breaks down starch in the mouth?`, a: [`Pepsin`, `Lipase`, `Amylase`, `Lactase`], r: 2, x: `Saliva contains amylase, which starts the breakdown of starch.` },
      { q: `What are the end products of protein digestion?`, a: [`Fatty acids and glycerol`, `Amino acids and small peptides`, `Glucose and fructose`, `Cholesterol and triglycerides`], r: 1, x: `Proteins are broken down into amino acids and small peptides.` },
      { q: `Which route does glucose take from the gut?`, a: [`Via the lymph directly to the heart`, `Via the portal vein to the liver`, `Directly to the muscles`, `Via the bile duct`], r: 1, x: `Glucose is absorbed into the blood and goes with the portal vein to the liver.` },
      { q: `Which vitamins are absorbed together with fat?`, a: [`B and C`, `A, D, E and K`, `Only C`, `Only B12`], r: 1, x: `A, D, E and K are fat-soluble.` },
      { q: `Case: A patient gets gas and loose stools from milk. Which enzyme may be missing?`, a: [`Amylase`, `Pepsin`, `Lactase`, `Lipase`], r: 2, x: `Lactase breaks down milk sugar (lactose).` },
      { t: 'sf', q: `Bile contains digestive enzymes that break down fat.`, r: false, x: `Bile contains no enzymes but splits fat into small droplets (emulsification) so lipase can work.` },
      { t: 'sf', q: `Fatty acids and monoglycerides go via the lymph to the blood and not directly to the liver.`, r: true, x: `Glucose and amino acids go to the liver via the portal vein.` },
      { t: 'par', q: `Match the nutrient with its end product.`, p: [[`Carbohydrate`, `Glucose, fructose and galactose`], [`Protein`, `Amino acids and small peptides`], [`Fat`, `Fatty acids and monoglycerides`]], x: `The fat-soluble vitamins A, D, E and K are absorbed along with the fat.` },
      { q: `What do dietary fibres do in the gut?`, a: [`They give bulk to the stool, and gut bacteria ferment part of them`, `They are broken down by human enzymes to glucose`, `They are absorbed together with fat`, `They form bile`], r: 0, x: `Human enzymes cannot break them down.` }
    ]
  },
  {
    titel: `Energy and energy needs`,
    intro: `Food is fuel. How much you need to eat depends on how much you use.`,
    afsnit: [
      { h: `Energy in food`, p: `<p>Energy is measured in <b>kilojoules (kJ)</b> or <b>kilocalories (kcal)</b>. 1 kcal is about 4.2 kJ. Per gram, fat gives almost twice as much energy as carbohydrate and protein.</p><ul><li>Fat: about 37 kJ (9 kcal)</li><li>Alcohol: about 29 kJ (7 kcal)</li><li>Carbohydrate: about 17 kJ (4 kcal)</li><li>Protein: about 17 kJ (4 kcal)</li></ul>` },
      { h: `Energy expenditure`, p: `<p>The body's energy expenditure consists of the <b>resting metabolic rate</b> (what the body uses to keep going), <b>physical activity</b> and the <b>thermic effect of food</b> (energy to digest and absorb the food, about 10 %). The resting metabolic rate is the largest part for most people.</p>` },
      { h: `Energy balance`, p: `<p>If you eat as much energy as you use, your weight is stable. If you eat more, the surplus is stored, especially as fat. If you eat less, the body draws on its stores. To estimate the need, the resting metabolic rate is multiplied by a <b>physical activity level (PAL)</b>.</p>` },
      { h: `Muscle and metabolism`, p: `<p>Muscle tissue uses more energy at rest than fat tissue. More muscle mass therefore raises the resting metabolic rate slightly. The effect is smaller than many people think.</p>` }
    ],
    klinik: `<p>Many patients ask you about weight and diet. You can explain energy balance, but detailed diet and nutrition plans belong to a clinical dietitian. Be particularly alert to signs that a patient is eating too little, for example rapid weight loss, fatigue and frequent injuries, and talk to them about it.</p>`,
    quiz: [
      { q: `Which nutrient gives the most energy per gram?`, a: [`Carbohydrate`, `Protein`, `Fat`, `Vitamin`], r: 2, x: `Fat gives about 37 kJ per gram, almost twice as much as carbohydrate and protein.` },
      { q: `Approximately how many kJ is 1 kcal?`, a: [`1`, `2`, `4.2`, `10`], r: 2, x: `1 kcal is about 4.2 kJ.` },
      { q: `What normally makes up the largest part of energy expenditure?`, a: [`Physical activity`, `The resting metabolic rate`, `Digestion`, `Shivering`], r: 1, x: `The resting metabolic rate is the largest part for most people.` },
      { q: `What does it mean that the energy balance is positive?`, a: [`You use more than you eat`, `You eat more than you use`, `You have no stores`, `You only eat fat`], r: 1, x: `A positive energy balance means intake is greater than expenditure.` },
      { q: `What is the energy used to digest and absorb food called?`, a: [`Resting metabolic rate`, `Activity factor`, `The thermic effect of food`, `Calorie count`], r: 2, x: `Digestion costs about 10 % of the energy the food provides.` },
      { t: 'sf', q: `Fat gives almost twice as much energy per gram as carbohydrate and protein.`, r: true, x: `Alcohol lies in between at about 7 kcal per gram.` },
      { t: 'sf', q: `The resting metabolic rate is normally the smallest part of energy expenditure.`, r: false, x: `The resting metabolic rate is the largest part in most people.` },
      { t: 'par', q: `Match the nutrient with its energy per gram.`, p: [[`Fat`, `About 9 kcal`], [`Alcohol`, `About 7 kcal`], [`Carbohydrate`, `About 4 kcal (carbohydrate)`], [`Protein`, `About 4 kcal (protein)`]], x: `1 kcal is about 4.2 kJ.` },
      { q: `What happens when you eat less energy than you use?`, a: [`The body uses its stores`, `The surplus is stored as fat`, `Weight is stable`, `Resting metabolism rises sharply`], r: 0, x: `If you eat more, the surplus is stored mainly as fat.` }
    ]
  },
  {
    titel: `Dietary advice and nutrients`,
    intro: `There is no single right way to eat. There are, however, some frameworks that most people can stay within.`,
    afsnit: [
      { h: `Macro and micro`, p: `<p><b>Macronutrients</b> are carbohydrate, fat and protein. They provide energy and building blocks. <b>Micronutrients</b> are vitamins and minerals. They do not provide energy, but are necessary for the body's functions. Water and dietary fibre are also part of a healthy diet.</p>` },
      { h: `Nordic recommendations`, p: `<p>The recommendations are given as a share of energy intake, <b>E%</b>: carbohydrate 45–60 E%, fat 25–40 E% and protein 10–20 E%. Saturated fat should be at most 10 E%, and preferably a large part of the fat should be unsaturated. Added sugar should be kept low. Older people often need more protein (15–20 E%).</p>` },
      { h: `The official dietary guidelines`, p: `<p>The Danish Veterinary and Food Administration's dietary guidelines concern the whole meal and not single substances. In general: eat plant-rich and varied, and do not eat too much. Vegetables, fruit, wholegrain and fish take up more of the plate, and red meat, processed meat, sugar and salt take up less.</p>` },
      { h: `Protein`, p: `<p>Protein is used to build and maintain tissue, enzymes and much more. The body cannot store protein the way it stores fat and carbohydrate. The <b>essential amino acids</b> must come from the diet, because the body cannot make them itself.</p>` },
      { h: `Water`, p: `<p>Water makes up most of the body's weight and is lost through urine, sweat, exhaled air and stool. Thirst and the colour of the urine are a good guide for most people.</p>` }
    ],
    klinik: `<p>Dietary advice is for healthy adults. In illness, pregnancy, allergy, eating disorders or other special conditions the needs may be different. Here you should refer to a doctor or a clinical dietitian. Suspicion of an eating disorder must always be taken seriously and passed on.</p>`,
    quiz: [
      { q: `What does E% stand for?`, a: [`Electrolyte percentage in the blood`, `Percentage of energy intake`, `Essential percentage of the vitamins`, `Energy per hour at rest`], r: 1, x: `E% is the share of total energy intake.` },
      { q: `Which interval is recommended for carbohydrate in adults?`, a: [`10–20 E%`, `25–40 E%`, `45–60 E%`, `70–80 E%`], r: 2, x: `Carbohydrate is recommended at 45–60 E%.` },
      { q: `How much saturated fat is recommended at most?`, a: [`10 E%`, `30 E%`, `40 E%`, `0 E%`], r: 0, x: `Saturated fat should make up at most 10 E%.` },
      { q: `What are essential amino acids?`, a: [`Amino acids the body can make itself`, `Amino acids that must come from the diet`, `Amino acids in fat`, `Amino acids that are not used`], r: 1, x: `The body cannot make the essential amino acids itself.` },
      { q: `What are micronutrients?`, a: [`Carbohydrate and fat`, `Vitamins and minerals`, `Protein and water`, `Fibre`], r: 1, x: `Micronutrients are vitamins and minerals.` },
      { q: `Case: A 78-year-old patient has lost weight and eats little. What is reasonable to do?`, a: [`Praise the weight loss, because it is healthy to lose weight`, `Take it seriously and talk to a doctor or dietitian`, `Recommend fasting, so the body can cleanse itself`, `Ignore it, because it belongs to old age`], r: 1, x: `Unintended weight loss in older people can have many causes and must be followed up.` },
      { t: 'sf', q: `The essential amino acids must come from the diet.`, r: true, x: `The body cannot make them itself.` },
      { t: 'sf', q: `The body stores protein in the same way as fat and carbohydrate.`, r: false, x: `The body cannot store protein like fat and carbohydrate.` },
      { t: 'par', q: `Match the term with its description.`, p: [[`Macronutrients`, `Carbohydrate, fat and protein, which give energy and building blocks`], [`Micronutrients`, `Vitamins and minerals, which give no energy`], [`E%`, `Share of energy intake`]], x: `Water and dietary fibre also belong to a healthy diet.` },
      { q: `What is a good guide to fluid balance for most people?`, a: [`Thirst and the colour of urine`, `Only the weight on the scale`, `Only how much you have eaten`, `Only how long you slept`], r: 0, x: `Water is lost via urine, sweat, breathing and stool.` }
    ]
  },
  {
    titel: `Food and exercise`,
    intro: `What you eat around training affects both performance and recovery.`,
    afsnit: [
      { h: `Carbohydrate is quick fuel`, p: `<p>The muscles and the liver store carbohydrate as <b>glycogen</b>. The stores are limited and are used especially in longer and harder work. If they are empty, performance falls. That is why many people eat carbohydrate before and after longer training.</p>` },
      { h: `Protein for building`, p: `<p>Protein supplies the building blocks for muscle and other tissue. Active people often need more than sedentary people. It is an advantage to spread the protein over the day's meals and to have some after training.</p>` },
      { h: `Fluid`, p: `<p>Sweat causes fluid loss. Even a small loss can be felt as poorer performance and headache. Drink regularly, and let thirst and the colour of the urine be your guide. In long or hot training you may also need salt.</p>` },
      { h: `Too little energy`, p: `<p>If you eat too little compared with what you use, it can cause fatigue, poor recovery, more frequent injuries and, in some people, disturbances in the hormone balance. It can affect both recreational exercisers and elite athletes.</p>` }
    ],
    klinik: `<p>When you advise on training, you can briefly mention the importance of diet. You can explain basic principles, but individual plans and supplements belong to the dietitian. Be critical of supplements and written dietary advice on the internet.</p>`,
    quiz: [
      { q: `What is the body's store of carbohydrate called?`, a: [`Glycogen`, `Cholesterol`, `Pepsin`, `Fibrin`], r: 0, x: `Glycogen is stored in muscles and liver.` },
      { q: `Why is protein after training an advantage?`, a: [`It provides building blocks for repair and growth`, `It fills the glycogen stores better than carbohydrate`, `It replaces the water lost through sweat`, `It lowers the heart rate quickly after the work`], r: 0, x: `Protein supplies amino acids for building and repairing tissue.` },
      { q: `What is a simple guide for fluid balance?`, a: [`Heart rate`, `The colour of the urine`, `Body temperature`, `Weight in the morning`], r: 1, x: `Dark urine suggests too little fluid.` },
      { q: `What can eating too little compared with expenditure cause over time?`, a: [`Better recovery and more energy`, `Fatigue and poorer recovery`, `Bigger muscles without extra training`, `No difference in body or energy`], r: 1, x: `Low energy availability causes, among other things, fatigue and poorer recovery.` },
      { q: `Case: A patient wants a supplement recommended. What is reasonable?`, a: [`Recommend any product that many people use today`, `Briefly mention basic principles and refer to a dietitian for individual advice`, `Refuse to talk about diet and supplements at all with the patient`, `Make a fixed meal plan with supplements for the patient to follow`], r: 1, x: `You can give basic principles, but individual advice belongs to the dietitian.` },
      { t: 'sf', q: `Muscles and liver store carbohydrate as glycogen.`, r: true, x: `The stores are limited and are used mainly in longer and harder work.` },
      { t: 'sf', q: `Eating too little relative to what you use gives only benefits for performance.`, r: false, x: `It can cause fatigue, poor recovery, more injuries and in some hormone disturbances.` },
      { t: 'par', q: `Match the nutrient with its role in training.`, p: [[`Carbohydrate`, `Fills the glycogen stores`], [`Protein`, `Supplies building blocks for muscle and other tissue`], [`Fluid`, `Replaces losses through sweat`], [`Salt`, `May be needed in long or hot training`]], x: `Spread the protein over the meals of the day.` },
      { q: `What is the advantage of spreading protein over the meals of the day?`, a: [`The muscles get building blocks evenly and you get some after training`, `You can do without carbohydrate if you eat enough protein`, `The protein is stored as glycogen in the muscles`, `You do not need to drink when you get protein`], r: 0, x: `Active people often need more protein than sedentary ones.` }
    ]
  },
  {
    titel: `Blood sugar and insulin`,
    intro: `The brain and the muscles constantly need sugar (glucose). The body keeps blood sugar within a narrow range with the help of two hormones that work against each other.`,
    afsnit: [
      { h: `Normal blood sugar`, p: `<p>Fasting, blood sugar (plasma glucose) is normally about <b>4 to 6 mmol/l</b>. After a meal it rises temporarily and then falls again. The brain depends heavily on glucose, so too low a blood sugar quickly causes symptoms.</p>` },
      { h: `Insulin lowers blood sugar`, p: `<p>The pancreas has small islands (the islets of Langerhans). Here the <b>beta cells</b> make the hormone <b>insulin</b> when blood sugar rises. Insulin:</p><ul><li>makes muscle and fat cells take up glucose (via the glucose transporter GLUT4),</li><li>makes the liver and muscles store glucose as <b>glycogen</b>,</li><li>promotes fat storage and inhibits the liver from making new glucose.</li></ul>` },
      { h: `Glucagon raises blood sugar`, p: `<p>If blood sugar falls, for example during fasting, the <b>alpha cells</b> release the hormone <b>glucagon</b>. It makes the liver break down glycogen into glucose (<b>glycogenolysis</b>) and make new glucose from amino acids and other substances (<b>gluconeogenesis</b>). Adrenaline, cortisol and growth hormone work in the same direction.</p>` },
      { h: `Blood sugar and exercise`, p: `<p>During exercise insulin falls, while glucagon and adrenaline rise. The muscle can also take up glucose <b>without insulin</b>, because the contraction itself brings the glucose transporters to the cell membrane. That is why exercise lowers blood sugar. After exercise the cells are more sensitive to insulin for a period.</p>` },
      { h: `Diabetes`, p: `<p>In <b>type 1 diabetes</b> the immune system destroys the beta cells, so insulin is lacking. The treatment is insulin. In <b>type 2 diabetes</b> insulin works less well (insulin resistance), often together with overweight and a sedentary life, and over time the pancreas may produce too little. The diagnosis is made, among other things, by a fasting plasma glucose of at least 7.0 mmol/l or an HbA1c of at least 48 mmol/mol. Check the limits against your own teaching.</p><p>High blood sugar over a long time damages small vessels and nerves, for example in the eyes, kidneys and feet.</p>` },
      { h: `Too low blood sugar`, p: `<p>Hypoglycaemia causes shaking, sweating, palpitations, hunger and difficulty concentrating, and can end in confusion and loss of consciousness. It can occur with insulin treatment if you exercise without eating. First aid is fast carbohydrates, for example glucose tablets or squash.</p>` }
    ],
    klinik: `<p>For patients with diabetes, exercise is beneficial, but plan it. In type 1, exercise can cause hypoglycaemia during and for several hours after, so blood sugar is measured before, during and after, and fast carbohydrates must be at hand. In type 2, regular exercise improves insulin sensitivity and lowers HbA1c.</p>`,
    quiz: [
      { q: `Which cells make insulin?`, a: [`Alpha cells in the islets of Langerhans`, `Beta cells in the islets of Langerhans`, `Liver cells in the liver lobules`, `Muscle cells in the skeletal muscles`], r: 1, x: `The beta cells make insulin, the alpha cells glucagon.` },
      { q: `What does glucagon do?`, a: [`Lowers the blood sugar by increasing uptake into the cells`, `Makes the liver release glucose and raises blood sugar`, `Stores glucose as fat in adipose tissue`, `Breaks down protein in the gut into amino acids`], r: 1, x: `Glucagon increases glycogenolysis and gluconeogenesis in the liver.` },
      { q: `Why does exercise lower blood sugar?`, a: [`The muscles can take up glucose without insulin during contraction`, `Insulin rises sharply during exercise`, `The liver produces more glucose throughout the exercise`, `Adipose tissue takes up most of the sugar during the work`], r: 0, x: `The contraction brings the glucose transporters to the cell membrane.` },
      { q: `What is the underlying cause of type 1 diabetes?`, a: [`Insulin resistance in muscle and liver after many years`, `The immune system destroys the beta cells, so insulin is lacking`, `Too little glucagon from the alpha cells`, `Too much food and too little exercise throughout life`], r: 1, x: `It is an autoimmune disease.` },
      { t: 'sf', q: `Insulin makes muscle and fat cells take up glucose.`, r: true, x: `This happens via the glucose transporter GLUT4.` },
      { t: 'sf', q: `During exercise insulin rises while glucagon and adrenaline fall.`, r: false, x: `It is the other way round: insulin falls while glucagon and adrenaline rise.` },
      { t: 'par', q: `Match the cell or hormone with its effect.`, p: [[`Beta cells`, `Make insulin when blood sugar rises`], [`Alpha cells`, `Release glucagon when blood sugar falls`], [`Glycogenolysis`, `Glycogen is broken down to glucose`], [`Gluconeogenesis`, `New glucose is made from amino acids and other substances`]], x: `Adrenaline, cortisol and growth hormone act in the same direction as glucagon.` },
      { t: 'par', q: `Match the type of diabetes with its feature.`, p: [[`Type 1`, `The immune system destroys the beta cells so insulin is lacking`], [`Type 2`, `Insulin works less well (insulin resistance)`], [`Hypoglycaemia`, `Shaking, sweating, hunger and poor concentration`]], x: `First aid for hypoglycaemia is fast carbohydrates, e.g. glucose.` }
    ]
  }
];
OB.KAPITLER_EN.fordoejelse = {
  titel: `Digestion and nutrition`,
  intro: `How does food become energy and building blocks, and how are diet and exercise connected? For you in your 2nd semester.`
};
