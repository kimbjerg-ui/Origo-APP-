// English overlay for chapter IX (Fysiologi under arbejde). Merged by app.js when LANG === 'en'.
OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
OB.KAPITLER_EN = OB.KAPITLER_EN || {};
OB.LEKTIONER_EN.fysiologi = [
  {
    titel: `How a muscle contracts`,
    intro: `From a nerve impulse to a movement takes a few thousandths of a second. These are the steps along the way.`,
    afsnit: [
      { h: `The motor unit`, p: `<p>A <b>motor unit</b> is one motor neuron and all the muscle fibres it supplies. In the eye muscles one neuron controls few fibres, so the movement is precise. In the thigh muscles one neuron controls hundreds of fibres, which gives force.</p>` },
      { h: `From nerve to muscle`, p: `<ol><li>The nerve impulse reaches the <b>motor end plate</b>, where the nerve releases <b>acetylcholine</b>.</li><li>The muscle fibre membrane is depolarised, and an action potential runs in through the <b>T-tubules</b>.</li><li>The <b>sarcoplasmic reticulum</b> releases <b>Ca²⁺</b>.</li><li>Calcium binds to <b>troponin</b>, which moves <b>tropomyosin</b>, so the binding sites on actin become free.</li><li>The myosin heads bind to actin and pull: a <b>cross-bridge cycle</b>.</li><li><b>ATP</b> releases the myosin head so it can pull again. When the impulse stops, calcium is pumped back and the muscle relaxes.</li></ol>` },
      { h: `The sliding filament theory`, p: `<p>The sarcomere is the smallest contractile unit of the muscle, between two <b>Z-lines</b>. Thin filaments of <b>actin</b> are anchored in the Z-lines, and thick filaments of <b>myosin</b> lie in the middle. During contraction they slide past each other: the Z-lines move closer, the I-band and H-zone get shorter, but the A-band (the length of the myosin) is unchanged.</p>` },
      { h: `Length and force`, p: `<p>A muscle is strongest at a middle length, where the most myosin heads can reach actin. If it is stretched a lot, the filaments overlap too little. If it is very shortened, they run into each other. This explains, for example, why gastrocnemius is weak with a bent knee.</p>` }
    ],
    klinik: `<p>In <b>rigor mortis</b> after death there is no more ATP, so the myosin heads cannot let go of actin. This shows that ATP is used not only for pulling, but also for releasing.</p>`,
    quiz: [
      { q: `Which transmitter is released at the motor end plate?`, a: [`Noradrenaline`, `Acetylcholine`, `Dopamine`, `Serotonin`], r: 1, x: `Acetylcholine binds to receptors on the muscle fibre.` },
      { q: `What does calcium bind to in order to start the contraction?`, a: [`Actin`, `Myosin`, `Troponin`, `Tropomyosin`], r: 2, x: `Calcium binds to troponin, which moves tropomyosin away from the binding sites on actin.` },
      { q: `What does not get shorter when the sarcomere contracts?`, a: [`The I-band`, `The H-zone`, `The A-band`, `The distance between the Z-lines`], r: 2, x: `The A-band corresponds to the length of the myosin and does not change.` },
      { q: `What is ATP used for in the cross-bridge cycle?`, a: [`Only for pulling`, `To release the myosin head from actin`, `To release acetylcholine`, `To form calcium`], r: 1, x: `ATP releases the myosin head so it can get ready for a new pull.` }
    ]
  },
  {
    titel: `Fibre types and muscle work`,
    intro: `Not all muscle fibres are the same. Some are built for endurance, others for force and speed.`,
    afsnit: [
      { h: `The fibre types`, p: `<table class="rom"><thead><tr><th></th><th>Type I</th><th>Type IIa</th><th>Type IIx</th></tr></thead><tbody><tr><td>Speed</td><td>Slow</td><td>Fast</td><td>Very fast</td></tr><tr><td>Energy</td><td>Aerobic</td><td>Aerobic and anaerobic</td><td>Mostly anaerobic</td></tr><tr><td>Fatigue</td><td>Slow</td><td>Medium</td><td>Fast</td></tr><tr><td>Typical in</td><td>Soleus, the back muscles</td><td>Most muscles</td><td>Sprinters, weightlifters</td></tr></tbody></table>` },
      { h: `Recruitment`, p: `<p>When you need little force, the small motor units with type I fibres are activated first. The more force is needed, the more and larger units are brought in. This is called <b>Henneman's size principle</b>. The body can also increase force by sending the impulses faster.</p>` },
      { h: `Types of muscle work`, p: `<ul><li><b>Concentric</b>: the muscle shortens, for example when you lift a weight.</li><li><b>Eccentric</b>: the muscle lengthens under tension, for example when you lower the weight slowly. This is where you can produce the most force, and it most often causes muscle soreness the next day.</li><li><b>Isometric</b>: the muscle works without changing length, for example when you hold a plank.</li></ul>` },
      { h: `Strength training`, p: `<p>In the first weeks of strength training, progress comes mostly from the nervous system getting better at activating the muscles. Later the muscles grow because the fibres get thicker. Muscle force depends on the muscle's <b>cross-sectional area</b>.</p>` }
    ],
    klinik: `<p>In rehabilitation, <b>eccentric training</b> is used a lot, for example for tendon pain in the Achilles tendon and the knee. After immobilisation, type I fibres in particular waste away in postural muscles such as soleus and vastus medialis.</p>`,
    quiz: [
      { q: `Which fibre type has the most endurance?`, a: [`Type I`, `Type IIa`, `Type IIx`, `They are equally enduring`], r: 0, x: `Type I fibres are slow, aerobic and tire slowly.` },
      { q: `What is muscle work called where the muscle lengthens under tension?`, a: [`Concentric`, `Eccentric`, `Isometric`, `Isokinetic`], r: 1, x: `Eccentric work, for example when you lower a weight in a controlled way.` },
      { q: `Which motor units are activated first at low force?`, a: [`The largest`, `The small ones with type I fibres`, `Type IIx`, `Random ones`], r: 1, x: `Henneman's size principle: small units first.` },
      { q: `What gives the first progress in strength training?`, a: [`The fibres getting thicker`, `The nervous system activating the muscle better`, `More muscle fibres`, `More capillaries`], r: 1, x: `In the first weeks the progress is mostly neural.` }
    ]
  },
  {
    titel: `The energy systems`,
    intro: `Muscles can only use ATP directly, and they only have enough for a few seconds. The rest must be made along the way, and the body has three ways of doing it.`,
    afsnit: [
      { h: `The three systems`, p: `<table class="rom"><thead><tr><th>System</th><th>Fuel</th><th>Dominates</th><th>Example</th></tr></thead><tbody><tr><td>ATP-CP (creatine phosphate)</td><td>Creatine phosphate in the muscle</td><td>Up to about 10 seconds</td><td>A jump, a 60 m sprint</td></tr><tr><td>Anaerobic glycolysis</td><td>Glucose and glycogen, without oxygen</td><td>About 30 seconds to 2 minutes</td><td>A 400 m run</td></tr><tr><td>Aerobic metabolism</td><td>Carbohydrate and fat, with oxygen in the mitochondria</td><td>From a few minutes onwards</td><td>A 5 km run, a long walk</td></tr></tbody></table>` },
      { h: `Lactate`, p: `<p>Anaerobic glycolysis produces <b>lactate</b> and hydrogen ions. It is mainly the acid that makes the muscle "burn". Lactate is not a waste product: it is used as fuel in the heart and other muscles and converted into glucose in the liver.</p>` },
      { h: `Afterburn`, p: `<p>After hard work the body still uses extra oxygen for a while. This is called <b>EPOC</b> (excess post-exercise oxygen consumption) and is used to rebuild creatine phosphate, remove lactate and cool the body down.</p>` }
    ],
    klinik: `<p>In <b>interval training</b> you alternate between hard work and rests, so the anaerobic systems are loaded while the total amount of work becomes large. It is also used in rehabilitation, for example for heart and lung patients, where the intensity is adjusted to the individual.</p>`,
    quiz: [
      { q: `Which system dominates the first approx. 10 seconds of maximal work?`, a: [`Aerobic metabolism`, `Anaerobic glycolysis`, `ATP-CP`, `Fat oxidation`], r: 2, x: `Creatine phosphate regenerates ATP very quickly, but the store is small.` },
      { q: `Where does aerobic metabolism take place?`, a: [`In the cytoplasm`, `In the mitochondria`, `In the sarcoplasmic reticulum`, `In the blood`], r: 1, x: `The mitochondria use oxygen to burn carbohydrate and fat.` },
      { q: `What happens to lactate?`, a: [`It is a pure waste product`, `It is used as fuel and converted into glucose in the liver`, `It causes soreness the next day`, `It is stored in the muscle`], r: 1, x: `Lactate is recycled, for example in the heart and the liver.` },
      { q: `What is the extra oxygen consumption after hard work called?`, a: [`VO₂max`, `EPOC`, `Respiratory quotient`, `Lactate threshold`], r: 1, x: `Excess post-exercise oxygen consumption.` }
    ]
  },
  {
    titel: `Circulation, breathing and heat during exercise`,
    intro: `When you work hard, oxygen must reach the muscles and the heat must go. The heart, the lungs and the skin work together to do it.`,
    afsnit: [
      { h: `Rest versus maximal work`, p: `<table class="rom"><thead><tr><th></th><th>Rest</th><th>Maximal work, untrained</th></tr></thead><tbody><tr><td>Heart rate</td><td>60–80 beats/min</td><td>About 220 minus age (very rough)</td></tr><tr><td>Stroke volume</td><td>About 70 ml</td><td>About 100–120 ml</td></tr><tr><td>Cardiac output</td><td>About 5 l/min</td><td>About 20 l/min</td></tr><tr><td>Share of blood to the muscles</td><td>About 15–20 %</td><td>About 80 %</td></tr><tr><td>Ventilation</td><td>About 6–8 l/min</td><td>Over 100 l/min</td></tr></tbody></table><p class="note">Typical, rounded values. Well-trained endurance athletes can reach a much higher cardiac output.</p>` },
      { h: `VO₂max`, p: `<p>The largest amount of oxygen the body can take up and use per minute. It is limited mostly by how much blood the heart can pump. It is often given per kg of body weight and is a good measure of fitness.</p>` },
      { h: `Temperature`, p: `<p>Only about a quarter of the energy in the muscles becomes work. The rest becomes heat. The body gets rid of the heat by sending more blood out to the skin and by <b>sweat evaporation</b>. During long work in the heat you can lose more than a litre of sweat an hour, so it is important to drink.</p>` },
      { h: `Adaptation to training`, p: `<p>With endurance training the heart becomes bigger and stronger, stroke volume rises, and the <b>resting heart rate falls</b>. The muscles get more capillaries and mitochondria and become better at burning fat.</p>` }
    ],
    klinik: `<p>Use the <b>Borg scale</b> (rating of perceived exertion) or heart rate to guide intensity in patients. Remember that some heart medicines, for example beta blockers, keep the heart rate down, so heart rate is a poor guide for them.</p>`,
    quiz: [
      { q: `What is cardiac output approx. at maximal work in an untrained person?`, a: [`5 l/min`, `10 l/min`, `20 l/min`, `50 l/min`], r: 2, x: `About four times the resting value.` },
      { q: `What happens to the resting heart rate with endurance training?`, a: [`It rises`, `It falls`, `It is unchanged`, `It becomes irregular`], r: 1, x: `Stroke volume rises, so the heart needs fewer beats to pump the same amount.` },
      { q: `How does the body get rid of most of the heat during hard work?`, a: [`By breathing faster`, `By sweat evaporation`, `Through the urine`, `By lowering the metabolism`], r: 1, x: `Sweat evaporating from the skin removes a lot of heat.` },
      { q: `Why is heart rate a poor guide in patients on beta blockers?`, a: [`The medicine raises the heart rate`, `The medicine keeps the heart rate down`, `The medicine causes an irregular heart rate`, `The heart rate cannot be measured`], r: 1, x: `Use, for example, the Borg scale instead to guide intensity.` }
    ]
  },
  {
    titel: `Static work`,
    intro: `When you hold a weight still, nothing moves, and yet you tire quickly. Static work affects the circulation differently from dynamic work, and it matters when you train patients.`,
    afsnit: [
      { h: `What is static work`, p: `<p>In <b>static</b> (isometric) work the muscle develops force without changing length. Examples are holding a plank, carrying a heavy box or pushing against a wall. In physics, work is force × distance, so the external work is zero. The muscle cells do, however, use a lot of energy to hold the tension.</p>` },
      { h: `The blood supply gets worse`, p: `<p>When a muscle contracts hard, it presses on the vessels running through it. From about 20 to 30 % of maximal force, the blood flow begins to fall, and at high force it is almost stopped. The muscle therefore gets little oxygen and cannot get rid of the waste products of metabolism.</p><p>That is why the muscle depends on energy without oxygen, waste products build up, and fatigue comes quickly. The higher the force, the shorter the time it can be held.</p>` },
      { h: `The response of the circulation`, p: `<p>Despite a small muscle mass, blood pressure rises sharply. Both the <b>systolic</b> and the <b>diastolic</b> pressure rise, while the heart rate rises moderately. This is because:</p><ul><li>the compressed vessels in the muscle create high resistance (TPR rises),</li><li>substances from the oxygen-poor muscle activate receptors that increase sympathetic activity (the <b>pressor reflex</b>).</li></ul><p>By comparison, in dynamic work only the systolic pressure rises, and the total resistance falls.</p>` },
      { h: `The Valsalva manoeuvre`, p: `<p>In heavy lifts many people hold their breath and press against a closed glottis. This is called <b>Valsalva</b>. The pressure in the chest rises, the venous return falls, and the blood pressure first rises and then falls. It strains the heart and circulation and can cause dizziness. Therefore ask patients to breathe evenly under load.</p>` },
      { h: `Use in practice`, p: `<ul><li><b>Joint pain:</b> isometric training loads the joint less than movement and can be used early after injuries or operations.</li><li><b>Testing:</b> maximal isometric force can be measured, for example with a handgrip dynamometer (grip strength), and is used as a measure of general muscle strength.</li><li><b>Heart and blood pressure:</b> heart patients and patients with high blood pressure should avoid long, heavy static contractions. Use low to moderate force, short holds and even breathing.</li></ul>` }
    ],
    klinik: `<p>For a patient with high blood pressure, a lift with Valsalva is a bad idea. Choose dynamic training with a low load and many repetitions, and measure the blood pressure before starting.</p>`,
    quiz: [
      { q: `What happens to blood pressure during hard static work?`, a: [`Only the systolic rises`, `Both systolic and diastolic rise`, `Both fall`, `It is unchanged`], r: 1, x: `The vessels in the muscle are compressed, so resistance rises, and both pressures rise.` },
      { q: `Why do you tire quickly from static work at high force?`, a: [`The muscle gets too much oxygen`, `Blood flow in the muscle falls, so waste products build up`, `The nervous system is resting`, `The muscle loses all ATP at once`], r: 1, x: `The muscle's own tension squeezes the vessels shut.` },
      { q: `What is the Valsalva manoeuvre?`, a: [`Breathing very slowly`, `Pressing against a closed glottis, for example in a heavy lift`, `Coughing hard`, `Hyperventilating`], r: 1, x: `It increases the pressure in the chest and strains the circulation.` }
    ]
  }
];
OB.KAPITLER_EN.fysiologi = {
  titel: `Physiology during exercise`,
  intro: `What happens in the muscles, heart and lungs when you work? This is the foundation of all the training you will plan.`
};
