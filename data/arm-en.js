// English overlay for chapters III (Skulderen) and IV (Albue, underarm og hånd). Merged by app.js when LANG === 'en'.
OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
OB.KAPITLER_EN = OB.KAPITLER_EN || {};

// ---------- III. Skulderen ----------
OB.LEKTIONER_EN.skulder = [
  {
    titel: `The bones and joints`,
    intro: `The shoulder is not one joint but four that work together. When you lift the arm, all four move.`,
    afsnit: [
      { h: `Four joints in one complex`, p: `<ul><li>The <b>glenohumeral joint</b> between the head of the humerus and the glenoid cavity. This is what is normally called the shoulder joint.</li><li>The <b>acromioclavicular joint</b> (AC joint) between the acromion and the clavicle.</li><li>The <b>sternoclavicular joint</b> (SC joint) between the clavicle and the sternum. It is the arm's only bony connection to the rest of the skeleton.</li><li>The <b>scapulothoracic gliding plane</b>, where the scapula glides on the thorax. It is not a true joint with a capsule, but it moves like one.</li></ul>` },
      { h: `Mobility over stability`, p: `<p>The glenoid cavity is flat and only about a third the size of the head of the humerus. The <b>glenoid labrum</b>, a ring of fibrocartilage, makes the socket a little deeper. The capsule is loose, especially at the bottom. The result is a large range of motion, but the joint is held in place mostly by muscles, especially the rotator cuff.</p>` },
      { h: `The scapulohumeral rhythm`, p: `<p>In full abduction to about 180°, the glenohumeral joint accounts for about 120° and the scapula, which rotates upward on the thorax, for about 60°. The ratio is called the <b>scapulohumeral rhythm</b> and is about 2:1. If the scapula does not rotate, the arm does not get above horizontal.</p>` },
      { h: `Bony landmarks you must be able to find`, p: `<p>On the <b>scapula</b>: acromion, coracoid process, spine of the scapula, glenoid cavity, supraspinous fossa, infraspinous fossa and subscapular fossa, inferior angle. On the <b>humerus</b>: head, anatomical neck, surgical neck, greater and lesser tubercles with the intertubercular sulcus between them, and the deltoid tuberosity. On the <b>clavicle</b>: the sternal and the acromial end.</p>` }
    ],
    klinik: `<p>The <b>clavicle</b> most often breaks in the middle, typically in a fall on an outstretched arm or on the shoulder. The <b>surgical neck</b> breaks especially in older people with osteoporosis, and here the axillary nerve lies close to the bone. Therefore check the function of deltoid and the sensation over the muscle.</p>`,
    quiz: [
      { q: `Which joint is the arm's only bony connection to the rest of the skeleton?`, a: [`Glenohumeral joint`, `Acromioclavicular joint`, `Sternoclavicular joint`, `The scapulothoracic gliding plane`], r: 2, x: `The clavicle connects the arm to the sternum at the SC joint. Everything else hangs in muscles.` },
      { q: `Approximately how much of 180° abduction does the scapula account for?`, a: [`About 30°`, `About 60°`, `About 90°`, `About 120°`], r: 1, x: `The scapulohumeral rhythm is about 2:1, that is, 120° at the shoulder joint and 60° from the scapula.` },
      { q: `Which nerve is at risk in a fracture of the surgical neck of the humerus?`, a: [`Radial nerve`, `Axillary nerve`, `Suprascapular nerve`, `Musculocutaneous nerve`], r: 1, x: `The axillary nerve winds around the back of the surgical neck together with the posterior circumflex humeral artery.` },
      { q: `What does the glenoid labrum do?`, a: [`Attaches the biceps tendon to the greater tubercle`, `Makes the socket deeper`, `Connects the acromion and the clavicle`, `Covers the head of the humerus with hyaline cartilage`], r: 1, x: `The labrum is a ring of fibrocartilage on the rim of the glenoid cavity that makes the flat socket a little deeper.` }
    ]
  },
  {
    titel: `The rotator cuff`,
    intro: `Four small muscles hold the head of the humerus in the flat glenoid cavity. Without them deltoid cannot lift the arm.`,
    afsnit: [
      { h: `SITS: remember them in order`, p: `<p><b>S</b>upraspinatus, <b>I</b>nfraspinatus and <b>T</b>eres minor attach in that order from top to bottom on the three facets of the greater tubercle. <b>S</b>ubscapularis lies alone at the front and attaches to the lesser tubercle. All four tendons fuse with the joint capsule and form a cuff around the head of the humerus.</p>` },
      { h: `What the cuff really does`, p: `<p>When deltoid pulls, it tends to lift the head of the humerus up against the acromion. The cuff at the same time pulls the head down and into the socket. The two muscle groups form a <b>force couple</b>: deltoid lifts the arm, and the cuff holds the pivot in place. That is why a weak cuff gives pain and reduced strength, even if deltoid is strong.</p>` },
      { h: `The rotations`, p: `<p>From behind, <b>infraspinatus and teres minor rotate externally</b>. From the front, <b>subscapularis rotates internally</b>. <b>Supraspinatus</b> starts the abduction. Remember that teres minor is supplied by the axillary nerve, while supraspinatus and infraspinatus are both supplied by the suprascapular nerve.</p>` }
    ],
    klinik: `<p>The supraspinatus tendon runs under the acromion and the coracoacromial ligament and can be pinched in <b>impingement</b>. The patient typically has a <b>painful arc</b> around 60–120° of abduction. Test it with <b>Jobe's test</b> (empty can). External rotation against resistance tests infraspinatus and teres minor, and the <b>lift-off test</b> tests subscapularis.</p>`,
    quiz: [
      { q: `Which nerve supplies teres minor?`, a: [`Suprascapular nerve`, `Axillary nerve`, `Subscapular nerve`, `Radial nerve`], r: 1, x: `Teres minor is the only cuff muscle supplied by the axillary nerve, like deltoid.` },
      { q: `Where does subscapularis attach?`, a: [`Greater tubercle, top facet`, `Greater tubercle, bottom facet`, `Lesser tubercle`, `Crest of the lesser tubercle`], r: 2, x: `Subscapularis is the only cuff muscle at the front and the only one that attaches to the lesser tubercle.` },
      { q: `Which cuff muscle starts the abduction?`, a: [`Supraspinatus`, `Infraspinatus`, `Teres minor`, `Subscapularis`], r: 0, x: `Supraspinatus starts the abduction and at the same time centres the head of the humerus.` },
      { q: `Which two muscles rotate the shoulder externally?`, a: [`Subscapularis and teres major`, `Infraspinatus and teres minor`, `Supraspinatus and deltoid`, `Latissimus dorsi and teres major`], r: 1, x: `Infraspinatus and teres minor lie at the back of the scapula and pull the greater tubercle backwards.` }
    ]
  },
  {
    titel: `Deltoid and the muscles of the scapula`,
    intro: `The big muscles move the arm. The muscles of the scapula make sure the socket follows along and is positioned correctly.`,
    afsnit: [
      { h: `Deltoid in three parts`, p: `<p>Deltoid has three parts, each with its own function. The <b>clavicular part</b> at the front flexes and internally rotates. The <b>acromial part</b> in the middle abducts. The <b>spinal part</b> at the back extends and externally rotates. The whole muscle attaches to the deltoid tuberosity and is supplied by the axillary nerve.</p>` },
      { h: `The big adductors and internal rotators`, p: `<p><b>Pectoralis major</b> at the front and <b>latissimus dorsi</b> and <b>teres major</b> at the back adduct and internally rotate. Latissimus and teres major also extend. A good aid to memory: latissimus attaches to the floor of the intertubercular sulcus, between pectoralis major on the lateral lip and teres major on the medial lip.</p>` },
      { h: `The stabilisers of the scapula`, p: `<ul><li><b>Trapezius</b>: the descending part elevates, the transverse part retracts, the ascending part depresses.</li><li><b>Rhomboids</b> and <b>levator scapulae</b> retract and elevate and rotate the scapula downward.</li><li><b>Serratus anterior</b> protracts and holds the scapula against the thorax.</li><li><b>Pectoralis minor</b> tilts the scapula forward and downward.</li></ul>` },
      { h: `Upward rotation is teamwork`, p: `<p>When the arm is lifted above horizontal, the scapula rotates upward. This is done by <b>the upper and lower parts of trapezius together with serratus anterior</b>. They pull at opposite ends of the scapula, and the scapula turns about an axis near the middle.</p>` }
    ],
    klinik: `<p>Injury to the <b>long thoracic nerve</b> paralyses serratus anterior. The medial border of the scapula lifts off the thorax, especially when the patient pushes against a wall: <b>winged scapula</b>. Injury to the <b>accessory nerve</b>, for example during surgery on the neck, weakens trapezius, so the shoulder droops and the arm cannot be lifted fully.</p>`,
    quiz: [
      { q: `Which part of deltoid abducts?`, a: [`Clavicular part`, `Acromial part`, `Spinal part`, `All three equally`], r: 1, x: `The acromial part in the middle is the real abductor. The other two parts move the arm forward and back.` },
      { q: `Injury to which nerve causes winged scapula?`, a: [`Dorsal scapular nerve`, `Accessory nerve`, `Long thoracic nerve`, `Thoracodorsal nerve`], r: 2, x: `The long thoracic nerve supplies serratus anterior, which holds the scapula against the thorax.` },
      { q: `Which muscles rotate the scapula upward?`, a: [`Rhomboids and levator scapulae`, `Trapezius and serratus anterior`, `Pectoralis minor and subclavius`, `Latissimus dorsi and teres major`], r: 1, x: `The upper and lower parts of trapezius and serratus anterior pull at opposite ends of the scapula, so it turns upward.` },
      { q: `Where does latissimus dorsi attach?`, a: [`Crest of the greater tubercle`, `The floor of the intertubercular sulcus`, `The deltoid tuberosity`, `The lesser tubercle`], r: 1, x: `Latissimus attaches to the floor of the intertubercular sulcus, between pectoralis major and teres major.` }
    ]
  },
  {
    titel: `Nerves and vessels`,
    intro: `The brachial plexus supplies the whole arm. For the shoulder it is especially the suprascapular nerve and the axillary nerve you need to know.`,
    afsnit: [
      { h: `The brachial plexus in five steps`, p: `<p>Mnemonic: <b>R</b>oots, <b>T</b>runks, <b>D</b>ivisions, <b>C</b>ords and <b>B</b>ranches. The roots <b>C5–T1</b> join into three trunks (superior, middle, inferior), each of which divides into an anterior and a posterior division. They become three cords, named after their position around the axillary artery: <b>lateral, posterior and medial</b>. From them come the five large arm nerves: the musculocutaneous, axillary, radial, median and ulnar nerves.</p>` },
      { h: `The shoulder's own nerves`, p: `<ul><li>The <b>suprascapular nerve</b> (C5–C6) from the superior trunk to supraspinatus and infraspinatus.</li><li>The <b>axillary nerve</b> (C5–C6) from the posterior cord to deltoid and teres minor.</li><li>The <b>long thoracic nerve</b> (C5–C7) directly from the roots to serratus anterior.</li><li>The <b>dorsal scapular nerve</b> (C5) to the rhomboids and levator scapulae.</li><li>The <b>thoracodorsal nerve</b> (C6–C8) to latissimus dorsi.</li></ul>` },
      { h: `The axillary artery: the 1-2-3 rule`, p: `<p>The subclavian artery is called the <b>axillary artery</b> from the outer edge of the 1st rib to the lower border of teres major. Pectoralis minor divides it into three parts, and parts 1, 2 and 3 have 1, 2 and 3 branches:</p><ol><li>The superior thoracic artery.</li><li>The thoracoacromial artery and the lateral thoracic artery.</li><li>The subscapular artery and the anterior and posterior circumflex humeral arteries.</li></ol><p>Then it continues as the brachial artery.</p>` },
      { h: `Veins and lymph`, p: `<p>The <b>cephalic vein</b> runs in the deltopectoral groove and drains into the axillary vein. Most of the lymph from the arm and chest runs to the <b>lymph nodes in the axilla</b>. When they are removed, for example in breast cancer, the arm can swell: lymphoedema.</p>` }
    ],
    klinik: `<p><b>Erb's palsy</b> is an injury to the upper part of the plexus (C5–C6), for example at birth or in falls where the head and shoulder are pulled apart. The arm hangs internally rotated with the elbow extended. The <b>axillary nerve</b> can be injured in shoulder dislocation: check abduction strength and sensation over deltoid.</p>`,
    quiz: [
      { q: `Which roots form the brachial plexus?`, a: [`C3–C7`, `C4–C8`, `C5–T1`, `C6–T2`], r: 2, x: `The brachial plexus is formed by the roots C5, C6, C7, C8 and T1.` },
      { q: `From which cord does the axillary nerve come?`, a: [`Lateral cord`, `Posterior cord`, `Medial cord`, `It comes directly from the roots`], r: 1, x: `The posterior cord gives off the axillary nerve and the radial nerve.` },
      { q: `Which muscle divides the axillary artery into three parts?`, a: [`Pectoralis major`, `Pectoralis minor`, `Subclavius`, `Teres major`], r: 1, x: `Part 1 lies before pectoralis minor, part 2 behind it and part 3 after it.` },
      { q: `Which muscles does the suprascapular nerve supply?`, a: [`Supraspinatus and infraspinatus`, `Supraspinatus and teres minor`, `Deltoid and teres minor`, `Subscapularis and teres major`], r: 0, x: `The suprascapular nerve runs through the scapular notch to supraspinatus and on to infraspinatus.` }
    ]
  },
  {
    titel: `Clinic and tests`,
    intro: `Now the anatomy is to be used. Here are the ranges of motion, the typical shoulder problems and the tests you need to be able to perform.`,
    afsnit: [
      { h: `Normal ranges of motion`, p: `<table class="rom"><thead><tr><th>Movement</th><th>Approx. range</th><th>Main muscles</th></tr></thead><tbody><tr><td>Flexion</td><td>180°</td><td>Deltoid (anterior), pectoralis major (clavicular part), coracobrachialis</td></tr><tr><td>Extension</td><td>50–60°</td><td>Latissimus dorsi, teres major, deltoid (posterior)</td></tr><tr><td>Abduction</td><td>180°</td><td>Deltoid (middle), supraspinatus</td></tr><tr><td>External rotation</td><td>80–90°</td><td>Infraspinatus, teres minor</td></tr><tr><td>Internal rotation</td><td>70°</td><td>Subscapularis, pectoralis major, latissimus dorsi, teres major</td></tr></tbody></table><p class="note">Normal values vary between sources and individuals.</p>` },
      { h: `The typical shoulder problems`, p: `<ul><li><b>Subacromial pain syndrome</b> (impingement): painful arc, pain with work above head height.</li><li><b>Rotator cuff tear</b>: most often supraspinatus. Weakness and possibly a positive drop arm test.</li><li><b>Frozen shoulder</b> (adhesive capsulitis): stiffness in a <b>capsular pattern</b>, where external rotation is most limited, then abduction, then internal rotation.</li><li><b>Dislocation</b>: the vast majority go anteriorly. Afterwards the shoulder can be unstable.</li><li><b>AC joint injury</b>: a fall directly onto the shoulder. Tenderness over the AC joint.</li></ul>` },
      { h: `The tests`, p: `<table class="rom"><thead><tr><th>Test</th><th>What it tests</th><th>Positive if</th></tr></thead><tbody><tr><td>Painful arc</td><td>Subacromial pinching</td><td>Pain at about 60–120° of abduction</td></tr><tr><td>Jobe's test (empty can)</td><td>Supraspinatus</td><td>Pain or weakness against resistance</td></tr><tr><td>Hawkins-Kennedy</td><td>Impingement</td><td>Pain with internal rotation at 90° of flexion</td></tr><tr><td>External rotation against resistance</td><td>Infraspinatus, teres minor</td><td>Weakness or pain</td></tr><tr><td>Lift-off (Gerber's test)</td><td>Subscapularis</td><td>Cannot lift the hand off the lower back</td></tr><tr><td>Apprehension</td><td>Anterior instability</td><td>Apprehension with external rotation at 90° of abduction</td></tr><tr><td>Drop arm</td><td>Cuff tear</td><td>The arm drops uncontrollably</td></tr></tbody></table>` }
    ],
    klinik: `<p>No test stands alone. Combine the patient's history, inspection, range of motion, strength and several tests before you conclude anything. Refer on if you suspect a fracture, nerve injury, an acute tear in a young patient or red flags.</p>`,
    quiz: [
      { q: `Which movement is most limited in frozen shoulder?`, a: [`Flexion`, `Internal rotation`, `External rotation`, `Extension`], r: 2, x: `The capsular pattern is external rotation most, then abduction, then internal rotation.` },
      { q: `What does the lift-off test test?`, a: [`Supraspinatus`, `Subscapularis`, `Infraspinatus`, `Biceps brachii`], r: 1, x: `The patient must lift the hand off the lower back, which requires internal rotation from subscapularis.` },
      { q: `Where is the painful arc typically?`, a: [`0–30° of abduction`, `30–60° of abduction`, `60–120° of abduction`, `150–180° of abduction`], r: 2, x: `Between about 60 and 120° the distance between the greater tubercle and the acromion is smallest.` },
      { q: `In which direction do most shoulder dislocations go?`, a: [`Anteriorly`, `Posteriorly`, `Downward`, `Upward`], r: 0, x: `The vast majority of shoulder dislocations go anteriorly, typically when the arm is abducted and externally rotated.` }
    ]
  }
];
OB.KAPITLER_EN.skulder = {
  titel: `The shoulder`,
  intro: `The most mobile joint in the body. It pays for the mobility with stability, and that is why you see it again and again in the clinic.`
};

// ---------- IV. Albue, underarm og hånd ----------
OB.LEKTIONER_EN.albue = [
  {
    titel: `The elbow and the bones of the forearm`,
    intro: `The elbow is three joints in one joint capsule. Two of them bend the arm, and the third rotates the forearm.`,
    afsnit: [
      { h: `Three joints in one capsule`, p: `<ul><li>The <b>humeroulnar joint</b> between the trochlea of the humerus and the trochlear notch of the ulna. A pure hinge joint: flexion and extension.</li><li>The <b>humeroradial joint</b> between the capitulum of the humerus and the head of the radius. Follows along in flexion and lets the radius rotate.</li><li>The <b>proximal radioulnar joint</b> between the head of the radius and the radial notch of the ulna. This is where pronation and supination take place.</li></ul><p>Further down, the radius and ulna are connected by the <b>interosseous membrane</b> and by the <b>distal radioulnar joint</b> at the wrist.</p>` },
      { h: `The ligaments`, p: `<p>The <b>ulnar collateral ligament</b> on the medial side protects against valgus, that is, against the forearm being pushed outwards. The <b>radial collateral ligament</b> on the lateral side merges into the <b>annular ligament of the radius</b>, a ring that holds the head of the radius against the ulna and lets it turn.</p>` },
      { h: `Pronation and supination`, p: `<p>When you turn the palm downward (pronation), the radius crosses over the ulna. The ulna stays almost still, and the radius rotates around it. With the elbow bent 90° you can tell the rotation of the forearm from that of the shoulder. Normal range is about 80° of pronation and 80–90° of supination. The elbow flexes to about 145° and extends to 0°.</p>` },
      { h: `The carrying angle`, p: `<p>With the arm straight and the forearm supinated, the forearm points slightly outwards in relation to the upper arm. This angle is called the <b>carrying angle</b> and is normally about 5–15°, often a little larger in women.</p>` },
      { h: `Bony landmarks you must be able to find`, p: `<p>On the <b>humerus</b>: the medial and lateral epicondyles, trochlea, capitulum and olecranon fossa. On the <b>ulna</b>: olecranon, coronoid process and the ulnar styloid process. On the <b>radius</b>: head of the radius, radial tuberosity and the radial styloid process, which reaches further down than that of the ulna. The two epicondyles and the olecranon form a straight line with the elbow extended and a triangle with the elbow bent.</p>` }
    ],
    klinik: `<p><b>Subluxation of the radial head</b> ("pulled elbow") is seen in small children when someone pulls hard on the arm. The head of the radius partly slips out of the annular ligament. A <b>supracondylar humerus fracture</b> in children after a fall on an outstretched arm can injure the brachial artery and the median nerve. Therefore check the pulse and sensation in the hand.</p>`,
    quiz: [
      { q: `In which joint at the elbow do pronation and supination take place?`, a: [`Humeroulnar joint`, `Humeroradial joint`, `Proximal radioulnar joint`, `Radiocarpal joint`], r: 2, x: `The head of the radius rotates in the radial notch of the ulna and is held in place by the annular ligament of the radius.` },
      { q: `What holds the head of the radius against the ulna?`, a: [`Ulnar collateral ligament`, `Annular ligament of the radius`, `Interosseous membrane`, `Flexor retinaculum`], r: 1, x: `The annular ligament of the radius is a ring around the head of the radius that attaches to the ulna.` },
      { q: `Which ligament protects against valgus load on the elbow?`, a: [`Radial collateral ligament`, `Annular ligament of the radius`, `Ulnar collateral ligament`, `Quadrate ligament`], r: 2, x: `The ulnar collateral ligament is on the medial side and tightens when the forearm is pushed outwards.` },
      { q: `Which bone rotates around the other in pronation?`, a: [`Ulna around radius`, `Radius around ulna`, `Both rotate equally`, `Humerus around ulna`], r: 1, x: `The ulna stays almost still, and the radius turns across it.` }
    ]
  },
  {
    titel: `The muscles of the elbow`,
    intro: `Three muscles bend the elbow, one straightens it, and four rotate the forearm. Which one works most depends on how the hand is turned.`,
    afsnit: [
      { h: `The flexors`, p: `<ul><li><b>Biceps brachii</b> is strongest with the forearm supinated, because it attaches to the radial tuberosity and at the same time supinates.</li><li><b>Brachialis</b> attaches to the ulna and flexes equally well however the forearm is turned. It is called the workhorse of the elbow.</li><li><b>Brachioradialis</b> is strongest with the forearm in the neutral position, as when you lift a cup.</li></ul>` },
      { h: `The extensors`, p: `<p><b>Triceps brachii</b> extends the elbow. The long head also crosses the shoulder joint. <b>Anconeus</b> is a small helper on the lateral side of the olecranon. Both are supplied by the radial nerve.</p>` },
      { h: `Pronators and supinators`, p: `<p>Pronation: <b>pronator quadratus</b> (the most important) and <b>pronator teres</b>. Supination: <b>supinator</b> and <b>biceps brachii</b>. Biceps is the strongest supinator, especially with the elbow bent. That is why most right-handed people drive screws in with supination.</p>` },
      { h: `The cubital fossa`, p: `<p>The bend of the elbow is a triangle. Laterally it is bounded by brachioradialis, medially by pronator teres and at the top by a line between the epicondyles. The contents from lateral to medial: <b>the biceps tendon, the brachial artery and the median nerve</b>. Mnemonic: <b>TAN</b> (Tendon, Artery, Nerve).</p>` }
    ],
    klinik: `<p>A rupture of the <b>long head of the biceps tendon</b> at the shoulder gives a bulge on the upper arm, but only a little loss of strength. A <b>distal biceps rupture</b> at the elbow gives a noticeable loss of supination strength and should be assessed quickly. Blood pressure is measured over the brachial artery in the cubital fossa, and blood samples are typically taken from the median cubital vein.</p>`,
    quiz: [
      { q: `Which muscle flexes the elbow equally well however the forearm is turned?`, a: [`Biceps brachii`, `Brachialis`, `Brachioradialis`, `Pronator teres`], r: 1, x: `Brachialis attaches to the ulna, which does not rotate, so its line of pull does not change.` },
      { q: `What lies in the middle of the cubital fossa between the biceps tendon and the median nerve?`, a: [`Radial nerve`, `Brachial artery`, `Cephalic vein`, `Ulnar nerve`], r: 1, x: `TAN from lateral to medial: the biceps tendon, the brachial artery, the median nerve.` },
      { q: `Which muscle is the strongest supinator?`, a: [`Supinator`, `Brachioradialis`, `Biceps brachii`, `Anconeus`], r: 2, x: `Biceps is the strongest supinator, especially with the elbow bent.` },
      { q: `Which nerve supplies triceps brachii?`, a: [`Musculocutaneous nerve`, `Axillary nerve`, `Radial nerve`, `Ulnar nerve`], r: 2, x: `The radial nerve supplies all the extensors of the upper arm and forearm.` }
    ]
  },
  {
    titel: `The flexors and extensors of the forearm`,
    intro: `The flexors start on the medial epicondyle, the extensors on the lateral epicondyle. That rule will take you far.`,
    afsnit: [
      { h: `The front: the flexors in three layers`, p: `<ul><li><b>Superficial</b>, from radial to ulnar: pronator teres, flexor carpi radialis, palmaris longus and flexor carpi ulnaris. Put your opposite hand on the forearm with the thumb on the medial epicondyle: the fingers point in the same direction as the four muscles.</li><li><b>Middle</b>: flexor digitorum superficialis.</li><li><b>Deep</b>: flexor digitorum profundus, flexor pollicis longus and pronator quadratus.</li></ul>` },
      { h: `Who supplies the flexors?`, p: `<p>Almost all are supplied by the <b>median nerve</b>. Only one and a half muscles are the exception: <b>flexor carpi ulnaris</b> and <b>the ulnar half of flexor digitorum profundus</b>, which are supplied by the <b>ulnar nerve</b>.</p>` },
      { h: `The back: the extensors in two layers`, p: `<ul><li><b>Superficial</b>: brachioradialis, extensor carpi radialis longus and brevis, extensor digitorum, extensor digiti minimi and extensor carpi ulnaris.</li><li><b>Deep</b>: supinator, abductor pollicis longus, extensor pollicis brevis and longus and extensor indicis.</li></ul><p>All are supplied by the <b>radial nerve</b>, most via its deep branch, the <b>posterior interosseous nerve</b>.</p>` },
      { h: `The anatomical snuffbox`, p: `<p>Extend the thumb and you see a small hollow on the radial side of the wrist: <b>the anatomical snuffbox</b>. The ulnar border is the tendon of extensor pollicis longus, the radial border is abductor pollicis longus and extensor pollicis brevis. In the floor you feel the <b>scaphoid</b>, and the radial artery runs through it.</p>` }
    ],
    klinik: `<p><b>Lateral epicondylalgia</b> (tennis elbow) is an overload of the common extensor tendon, especially from extensor carpi radialis brevis. It hurts at the lateral epicondyle on dorsiflexion against resistance (Cozen's test). <b>Medial epicondylalgia</b> (golfer's elbow) gives pain on palmar flexion and pronation against resistance. <b>De Quervain's tenosynovitis</b> affects the tendon sheath of abductor pollicis longus and extensor pollicis brevis. Finkelstein's test provokes the pain.</p>`,
    quiz: [
      { q: `Which muscle on the front of the forearm is supplied by the ulnar nerve?`, a: [`Flexor carpi radialis`, `Flexor carpi ulnaris`, `Palmaris longus`, `Pronator teres`], r: 1, x: `Flexor carpi ulnaris and the ulnar half of flexor digitorum profundus are the only flexors the ulnar nerve supplies.` },
      { q: `Which muscle is the only one that can flex the DIP joints of the fingers?`, a: [`Flexor digitorum superficialis`, `The lumbricals`, `Flexor digitorum profundus`, `The interossei`], r: 2, x: `Profundus attaches to the distal phalanx. Superficialis stops at the middle phalanx.` },
      { q: `Where do the extensors of the forearm originate?`, a: [`Medial epicondyle`, `Lateral epicondyle`, `Olecranon`, `Coronoid process`], r: 1, x: `The extensors have a common origin on the lateral epicondyle. That is why tennis elbow hurts here.` },
      { q: `Which bone do you feel in the floor of the snuffbox?`, a: [`Lunate`, `Trapezium`, `Scaphoid`, `Capitate`], r: 2, x: `The scaphoid lies in the floor. Tenderness here after a fall may mean a scaphoid fracture.` }
    ]
  },
  {
    titel: `The wrist and the hand`,
    intro: `Eight small bones in the wrist, five in the palm and fourteen in the fingers. The hand is built for both strength and precision.`,
    afsnit: [
      { h: `The eight bones of the wrist`, p: `<table class="rom"><thead><tr><th>Row</th><th>From radial to ulnar</th></tr></thead><tbody><tr><td>Proximal</td><td>Scaphoid, lunate, triquetrum, pisiform</td></tr><tr><td>Distal</td><td>Trapezium, trapezoid, capitate, hamate</td></tr></tbody></table><p>An English mnemonic is "Some Lovers Try Positions That They Can't Handle". The thumb sits on the trapezium, and the hamate has a hook, the <b>hamulus</b>, which you can feel in the palm.</p>` },
      { h: `The joints`, p: `<p>The <b>radiocarpal joint</b> is the wrist joint between the radius and the proximal row. The ulna does not touch the carpus directly, but is separated by an articular disc. The <b>midcarpal joint</b> lies between the two rows. The <b>CMC joint</b> of the thumb is a saddle joint, and that makes opposition possible. The fingers have MCP, PIP and DIP joints. Normal range of motion at the wrist is about 80° of palmar flexion, 70° of dorsiflexion, 20° of radial and 30° of ulnar deviation.</p>` },
      { h: `The carpal tunnel`, p: `<p>The carpus forms a groove, and the <b>flexor retinaculum</b> puts a lid on it. Through the tunnel run the <b>median nerve and nine tendons</b>: four from flexor digitorum superficialis, four from profundus and flexor pollicis longus. The ulnar nerve and the ulnar artery pass outside the tunnel through <b>Guyon's canal</b>.</p>` },
      { h: `The muscles of the hand itself`, p: `<ul><li><b>Thenar</b> (the ball of the thumb): abducts, flexes and opposes the thumb. Median nerve.</li><li><b>Hypothenar</b> (the ball of the little finger): the same functions for the little finger. Ulnar nerve.</li><li><b>Adductor pollicis</b>: adducts the thumb. Ulnar nerve.</li><li><b>Lumbricals</b>: flex the MCP and extend the PIP and DIP. 1–2 by the median nerve, 3–4 by the ulnar nerve.</li><li><b>Interossei</b>: the dorsal abduct (DAB), the palmar adduct (PAD). Ulnar nerve.</li></ul>` }
    ],
    klinik: `<p><b>Scaphoid fracture</b> typically happens in a fall on an outstretched hand. Suspect it with tenderness in the snuffbox, even if the X-ray looks normal. The blood supply comes from distally, so the proximal part can die (avascular necrosis) if the fracture is missed. <b>Froment's sign</b>: if adductor pollicis is weak (ulnar nerve), the patient flexes the IP joint of the thumb with flexor pollicis longus to hold a piece of paper.</p>`,
    quiz: [
      { q: `Which carpal bone does the thumb sit on?`, a: [`Scaphoid`, `Trapezium`, `Trapezoid`, `Capitate`], r: 1, x: `The CMC joint of the thumb is a saddle joint between the trapezium and the first metacarpal.` },
      { q: `Which nerve runs through the carpal tunnel?`, a: [`Ulnar nerve`, `Radial nerve`, `Median nerve`, `Musculocutaneous nerve`], r: 2, x: `The median nerve and nine tendons. The ulnar nerve passes outside through Guyon's canal.` },
      { q: `What do the dorsal interossei do?`, a: [`Adduct the fingers`, `Abduct the fingers`, `Flex the DIP joints`, `Oppose the thumb`], r: 1, x: `DAB: Dorsal ABduct. PAD: Palmar ADduct.` },
      { q: `Which nerve supplies adductor pollicis?`, a: [`Median nerve`, `Ulnar nerve`, `Radial nerve`, `Anterior interosseous nerve`], r: 1, x: `Adductor pollicis is supplied by the deep branch of the ulnar nerve, even though it lies by the thumb.` }
    ]
  },
  {
    titel: `Nerves, vessels and clinic`,
    intro: `Three nerves share the forearm and hand between them. When one of them is injured, it gives a picture of injury that you can recognise by looking at the hand.`,
    afsnit: [
      { h: `Three nerves, three territories`, p: `<ul><li>The <b>median nerve</b> (C6–T1) has no branches in the upper arm. It supplies most of the flexors in the forearm, passes through the carpal tunnel and supplies the thenar muscles and lumbricals 1–2. Mnemonic for the median-nerve muscles of the hand: <b>LOAF</b> (Lumbricals 1–2, Opponens pollicis, Abductor pollicis brevis, Flexor pollicis brevis).</li><li>The <b>ulnar nerve</b> (C8–T1) runs behind the medial epicondyle and supplies flexor carpi ulnaris, half of profundus and most of the small muscles of the hand.</li><li>The <b>radial nerve</b> (C5–T1) runs in the radial groove on the back of the humerus and supplies all the extensors.</li></ul>` },
      { h: `Sensation in the hand`, p: `<p>On the palm, the <b>median nerve</b> covers the 3½ radial fingers and the <b>ulnar nerve</b> the 1½ ulnar fingers. On the back of the hand, the <b>radial nerve</b> covers the radial side and the <b>ulnar nerve</b> the ulnar side. The most reliable place to test the radial nerve is the skin between the thumb and index finger on the back of the hand.</p>` },
      { h: `The injury patterns`, p: `<table class="rom"><thead><tr><th>Nerve</th><th>Typical cause</th><th>What you see</th></tr></thead><tbody><tr><td>Radial nerve</td><td>Fracture of the humeral shaft</td><td>Wrist drop: cannot dorsiflex the wrist or extend the fingers</td></tr><tr><td>Ulnar nerve</td><td>Pressure or injury at the elbow</td><td>Claw hand in the 4th–5th fingers, weak adductor pollicis (Froment's sign)</td></tr><tr><td>Median nerve, high</td><td>Injury at the elbow</td><td>Cannot flex the 2nd–3rd fingers when the patient makes a fist ("hand of benediction")</td></tr><tr><td>Median nerve, low</td><td>Carpal tunnel syndrome, cut wounds</td><td>Weak and atrophic thenar, cannot oppose the thumb</td></tr></tbody></table>` },
      { h: `Arteries and veins`, p: `<p>The <b>brachial artery</b> divides in the cubital fossa into the <b>radial artery</b> and the <b>ulnar artery</b>. In the hand they form two arches: the <b>superficial palmar arch</b> (mostly from the ulnar artery) and the <b>deep palmar arch</b> (mostly from the radial artery). The radial pulse is felt lateral to the tendon of flexor carpi radialis. The superficial veins are the <b>cephalic vein</b> on the radial side, the <b>basilic vein</b> on the ulnar side and the <b>median cubital vein</b>, which connects them in the bend of the elbow.</p>` }
    ],
    klinik: `<p><b>Carpal tunnel syndrome</b>: the median nerve is compressed in the tunnel. The patient feels tingling and pins and needles in the 3½ radial fingers, often worst at night, and drops things. Later the thenar wastes. Test with <b>Phalen's test</b> (the wrists are held in maximal palmar flexion for about a minute) and <b>Tinel's sign</b> (tapping over the nerve at the wrist). <b>Allen's test</b> shows whether the radial artery and the ulnar artery can each supply the hand on their own.</p>`,
    quiz: [
      { q: `Which nerve causes wrist drop when injured?`, a: [`Median nerve`, `Ulnar nerve`, `Radial nerve`, `Musculocutaneous nerve`], r: 2, x: `The radial nerve supplies all the extensors, so the patient cannot lift the hand.` },
      { q: `What does LOAF stand for?`, a: [`The ulnar-nerve muscles of the hand`, `The median-nerve muscles of the hand`, `The deep extensors of the forearm`, `The contents of the cubital fossa`], r: 1, x: `Lumbricals 1–2, Opponens pollicis, Abductor pollicis brevis and Flexor pollicis brevis: the muscles of the hand supplied by the median nerve.` },
      { q: `Which artery mainly forms the superficial palmar arch?`, a: [`Radial artery`, `Ulnar artery`, `Interosseous artery`, `Brachial artery`], r: 1, x: `The superficial arch comes mostly from the ulnar artery, the deep one mostly from the radial artery.` },
      { q: `Which test is used when carpal tunnel syndrome is suspected?`, a: [`Finkelstein's test`, `Phalen's test`, `Cozen's test`, `Jobe's test`], r: 1, x: `Phalen's test compresses the median nerve in the tunnel by holding the wrist in palmar flexion.` }
    ]
  }
];
OB.KAPITLER_EN.albue = {
  titel: `Elbow, forearm and hand`,
  intro: `From the bend of the elbow to the fingertips. Here you need to know three nerves really well, because you see their injury patterns again and again.`
};
