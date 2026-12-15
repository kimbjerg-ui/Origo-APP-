// English overlay for chapters I (Bevægelser og planer) and II (Knogler og led). Merged by app.js when LANG === 'en'.
OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
OB.KAPITLER_EN = OB.KAPITLER_EN || {};
OB.LEKTIONER_EN.bevaegelser = [
  {
    titel: `Anatomical position and directions`,
    intro: `Anatomy has its own language for directions. When you know it, you can describe precisely where something is, however the patient is lying.`,
    afsnit: [
      { h: `The anatomical position`, p: `<p>All directions are described from the same position: the person stands upright, looks straight ahead, has the arms down by the sides and the <b>palms facing forward</b>. That is why the radius lies laterally and the ulna medially in the forearm, even though they cross when you stand with the palms against the thigh.</p>` },
      { h: `The directions`, p: `<table class="rom"><thead><tr><th>Term</th><th>Means</th></tr></thead><tbody><tr><td>Cranial / caudal</td><td>Towards the head / towards the tail (the feet)</td></tr><tr><td>Superior / inferior</td><td>Above / below</td></tr><tr><td>Anterior (ventral) / posterior (dorsal)</td><td>In front / behind</td></tr><tr><td>Medial / lateral</td><td>Towards the midline / away from the midline</td></tr><tr><td>Proximal / distal</td><td>Close to the body / further out on a limb</td></tr><tr><td>Superficial / deep</td><td>Close to the surface / deep</td></tr><tr><td>Ipsilateral / contralateral</td><td>Same side / opposite side</td></tr><tr><td>Palmar / plantar</td><td>The palm / the sole of the foot</td></tr></tbody></table>` },
      { h: `An example`, p: `<p>"The elbow is <b>proximal</b> to the wrist, and the thumb is <b>lateral</b> to the little finger." "The sternum lies <b>anterior</b> to the heart, and the spine lies <b>posterior</b>."</p>` }
    ],
    klinik: `<p>In the patient record you must be able to describe precisely where the patient has pain or an injury, for example "tenderness 2 cm proximal to the lateral malleolus on the posterior edge of the fibula". It makes it possible for colleagues to find the same spot.</p>`,
    quiz: [
      { q: `Which way do the palms face in the anatomical position?`, a: [`Towards the thigh`, `Backwards`, `Forwards`, `Upwards`], r: 2, x: `The palms face forward. That is why the radius lies laterally.` },
      { q: `What does distal mean?`, a: [`Close to the midline of the body`, `Further out on a limb`, `Toward the back of the body`, `Toward the head`], r: 1, x: `Distal means further away from the body, for example the hand is distal to the elbow.` },
      { q: `The thumb lies … in relation to the little finger.`, a: [`Medially`, `Laterally`, `Proximally`, `Posteriorly`], r: 1, x: `In the anatomical position with the palms forward, the thumb is lateral.` },
      { q: `What does contralateral mean?`, a: [`Same side`, `Opposite side`, `In front`, `In the midline`], r: 1, x: `Contralateral = opposite side. Ipsilateral = same side.` },
      { t: 'sf', q: `All directions are described from the anatomical position with the palms facing forward.`, r: true, x: `So the radius lies laterally and the ulna medially.` },
      { t: 'sf', q: `Proximal means farther out on a limb.`, r: false, x: `That is distal. Proximal means close to the body.` },
      { t: 'par', q: `Match the word with its meaning.`, p: [[`Cranial`, `Toward the head`], [`Anterior`, `Toward the front`], [`Medial`, `Toward the midline`], [`Superficial`, `Close to the surface`]], x: `Caudal is toward the tail, i.e. the feet.` },
      { q: `Is the sternum anterior or posterior to the heart?`, a: [`Anterior`, `Posterior`, `Lateral`, `Distal`], r: 0, x: `The vertebral column lies posterior to the heart.` }
    ]
  },
  {
    titel: `Planes, axes and movements`,
    intro: `All movements can be described as a rotation about an axis in a plane. This is the key to understanding what a muscle does.`,
    afsnit: [
      { h: `The three planes`, p: `<table class="rom"><thead><tr><th>Plane</th><th>Axis</th><th>Movements</th></tr></thead><tbody><tr><td>Sagittal plane (divides into right and left)</td><td>Frontal (side to side)</td><td>Flexion and extension, dorsiflexion and plantarflexion</td></tr><tr><td>Frontal plane (divides into front and back)</td><td>Sagittal (front to back)</td><td>Abduction and adduction, lateral flexion, inversion and eversion</td></tr><tr><td>Transverse plane (divides into upper and lower)</td><td>Longitudinal (vertical)</td><td>Internal and external rotation, pronation and supination</td></tr></tbody></table>` },
      { h: `The movements`, p: `<ul><li><b>Flexion</b>: bending, the angle gets smaller. <b>Extension</b>: straightening.</li><li><b>Abduction</b>: away from the midline. <b>Adduction</b>: towards the midline.</li><li><b>Internal and external rotation</b> (medial and lateral rotation) about the long axis of the bone.</li><li><b>Pronation</b>: palm down. <b>Supination</b>: palm up.</li><li><b>Dorsiflexion</b>: foot up. <b>Plantarflexion</b>: foot down.</li><li><b>Inversion</b>: sole of the foot inwards. <b>Eversion</b>: sole of the foot outwards.</li><li><b>Elevation and depression</b>, <b>protraction and retraction</b> of the scapula.</li><li><b>Circumduction</b>: a combination, so the limb traces a cone.</li><li><b>Opposition</b>: the thumb towards the other fingers.</li></ul>` },
      { h: `Degrees of freedom`, p: `<p>A joint with one axis, for example the hinge joint of the elbow, has one degree of freedom. The wrist has two, and the shoulder and hip have three. The more degrees of freedom, the more mobile, but also the less stable.</p>` }
    ],
    klinik: `<p>When you measure range of motion with a goniometer, the pivot is placed at the axis of the joint, and the two arms follow the bones in the plane in which the movement takes place.</p>`,
    quiz: [
      { q: `In which plane do flexion and extension take place?`, a: [`The frontal plane`, `The sagittal plane`, `The transverse plane`, `In all three`], r: 1, x: `Flexion and extension take place in the sagittal plane about a frontal axis.` },
      { q: `About which axis does abduction take place?`, a: [`Frontal axis`, `Sagittal axis`, `Longitudinal axis`, `Transverse axis`], r: 1, x: `Abduction takes place in the frontal plane about a sagittal axis.` },
      { q: `What is the movement called where the sole of the foot turns inwards?`, a: [`Eversion`, `Inversion`, `Pronation`, `Dorsiflexion`], r: 1, x: `Inversion: the sole faces inwards.` },
      { q: `How many degrees of freedom does the hip joint have?`, a: [`1`, `2`, `3`, `6`], r: 2, x: `A ball-and-socket joint can move about three axes.` },
      { t: 'sf', q: `Flexion and extension occur in the sagittal plane.`, r: true, x: `The movement is about a frontal axis.` },
      { t: 'sf', q: `The wrist has three degrees of freedom and the hip has two.`, r: false, x: `The wrist has two, and the shoulder and hip have three.` },
      { t: 'par', q: `Match the plane with the movement.`, p: [[`Sagittal plane`, `Flexion and extension`], [`Frontal plane`, `Abduction and adduction`], [`Transverse plane`, `Rotation, pronation and supination`]], x: `Each movement belongs to a plane and an axis.` },
      { t: 'par', q: `Match the movement with its description.`, p: [[`Pronation`, `Palm downward`], [`Supination`, `Palm upward`], [`Dorsiflexion`, `Foot up`], [`Inversion`, `Sole inward`]], x: `Plantarflexion is the foot down, eversion is the sole outward.` }
    ]
  },
  {
    titel: `Muscle work and levers`,
    intro: `Muscles work in teams, and bones are levers. This determines how much force is needed to move something.`,
    afsnit: [
      { h: `The roles of the muscles`, p: `<ul><li><b>Agonist</b>: the muscle that performs the movement, for example biceps in elbow flexion.</li><li><b>Antagonist</b>: the one that opposes it, for example triceps.</li><li><b>Synergist</b>: helps the agonist or removes unwanted movements, for example brachialis.</li><li><b>Stabiliser</b>: holds another joint still so the movement can take place, for example the muscles of the shoulder when you bend the elbow.</li></ul>` },
      { h: `Types of muscle work`, p: `<ul><li><b>Concentric</b>: the muscle shortens while it works.</li><li><b>Eccentric</b>: the muscle lengthens while it works, for example when you sit down slowly on a chair.</li><li><b>Isometric</b>: the muscle works without changing length.</li></ul>` },
      { h: `Open and closed chain`, p: `<p>In <b>open chain</b> the outermost part moves freely, for example knee extension in a machine. In <b>closed chain</b> the outermost part is fixed, for example a squat. Closed chain activates more muscles around several joints at once.</p>` },
      { h: `Levers`, p: `<p>A joint is a pivot, and the bone is the lever. <b>Moment of force = force × moment arm</b>. Most muscles in the body are <b>third-class levers</b>: they attach close to the joint and therefore have to produce a large force, but in return they move the end of the bone quickly and far.</p>` }
    ],
    klinik: `<p>When you give a patient an exercise, you can make it easier or harder by changing the <b>moment arm</b>: a straight arm in a lateral raise is much heavier than a bent one, even with the same weight in the hand.</p>`,
    quiz: [
      { q: `What role does triceps have when biceps flexes the elbow?`, a: [`Agonist`, `Antagonist`, `Synergist`, `Stabiliser`], r: 1, x: `Triceps opposes elbow flexion and is the antagonist.` },
      { q: `What is it called when the muscle lengthens during work?`, a: [`Concentric`, `Eccentric`, `Isometric`, `Closed chain`], r: 1, x: `Eccentric work, for example when you sit down slowly.` },
      { q: `What kind of lever is biceps in elbow flexion?`, a: [`First class`, `Second class`, `Third class`, `None of them`], r: 2, x: `The muscle force acts between the joint and the load in the hand.` },
      { q: `What is the moment of force?`, a: [`Force + moment arm`, `Force × moment arm`, `Force ÷ moment arm`, `Only the force`], r: 1, x: `Moment of force = force × the perpendicular distance to the joint.` },
      { t: 'sf', q: `The triceps is the antagonist when the biceps flexes the elbow.`, r: true, x: `The brachialis is a synergist.` },
      { t: 'sf', q: `In eccentric work the muscle shortens.`, r: false, x: `The muscle lengthens while it works, e.g. when you sit down slowly on a chair.` },
      { t: 'par', q: `Match the role with an example.`, p: [[`Agonist`, `Biceps in elbow flexion`], [`Antagonist`, `Triceps in elbow flexion`], [`Synergist`, `Brachialis`], [`Stabiliser`, `The shoulder muscles when you bend the elbow`]], x: `The stabiliser holds another joint still.` },
      { t: 'par', q: `Match the type of muscle work with its feature.`, p: [[`Concentric`, `The muscle shortens`], [`Eccentric`, `The muscle lengthens`], [`Isometric`, `The muscle does not change length`], [`Closed chain`, `The outer part is fixed, e.g. a squat`]], x: `Closed chain activates more muscles around more joints.` }
    ]
  }
];
OB.KAPITLER_EN.bevaegelser = {
  titel: `Movements and planes`,
  intro: `The language of anatomy: directions, planes, axes and movements. Start here so the rest of the chapters make sense.`
};

OB.LEKTIONER_EN.knogler = [
  {
    titel: `Bone tissue`,
    intro: `Bones are living tissue that is constantly built up and broken down. They adapt to the load they receive.`,
    afsnit: [
      { h: `The jobs of the bones`, p: `<p>The skeleton carries the body, protects the organs, gives the muscles something to pull on, is a store of <b>calcium and phosphate</b> and produces blood cells in the <b>red bone marrow</b>.</p>` },
      { h: `Types of bone`, p: `<table class="rom"><thead><tr><th>Type</th><th>Example</th></tr></thead><tbody><tr><td>Long</td><td>Femur, humerus, phalanges</td></tr><tr><td>Short</td><td>The carpal bones</td></tr><tr><td>Flat</td><td>Sternum, scapula, the bones of the skull</td></tr><tr><td>Irregular</td><td>The vertebrae</td></tr><tr><td>Sesamoid</td><td>Patella, lies in a tendon</td></tr></tbody></table>` },
      { h: `A long bone`, p: `<p>The shaft is called the <b>diaphysis</b>, the ends the <b>epiphyses</b> and the transition the <b>metaphysis</b>. In children the bone grows in length at the <b>epiphyseal plate</b>, which closes after puberty. On the outside sits the <b>periosteum</b> with blood vessels and nerves. The shaft is thick <b>compact bone</b>, and the ends are <b>spongy (cancellous) bone</b> with trabeculae that follow the lines of load.</p>` },
      { h: `The bone cells`, p: `<ul><li><b>Osteoblasts</b> build new bone.</li><li><b>Osteocytes</b> are osteoblasts that are walled into the bone. They sense the load.</li><li><b>Osteoclasts</b> break down bone.</li></ul><p>Bone adapts to its load (<b>Wolff's law</b>): it becomes stronger where it is loaded and weaker where it is not.</p>` }
    ],
    klinik: `<p>In <b>osteoporosis</b> more bone is broken down than is built, and the bones break more easily, typically the wrist, vertebrae and hip. Weight-bearing training and strength training help to prevent it. An ordinary fracture has typically healed enough to be loaded after about 6–12 weeks, but this depends on the bone, the fracture and the patient's age.</p>`,
    quiz: [
      { q: `Which cells break down bone tissue?`, a: [`Osteoblasts`, `Osteocytes`, `Osteoclasts`, `Chondrocytes`], r: 2, x: `Osteoclasts break down, osteoblasts build up.` },
      { q: `Where does a long bone grow in length in children?`, a: [`In the diaphysis`, `In the epiphyseal plate`, `In the periosteum`, `In the medullary cavity`], r: 1, x: `The epiphyseal plate is the growth zone, which closes after puberty.` },
      { q: `What kind of bone is the patella?`, a: [`Long bone`, `Short bone`, `Sesamoid bone`, `Flat bone`], r: 2, x: `The patella lies in the quadriceps tendon and is the largest sesamoid bone of the body.` },
      { q: `What does Wolff's law say?`, a: [`Bones keep growing all through life`, `Bones adapt to the load they receive`, `Bones always heal in exactly six weeks`, `Bones cannot change shape after adulthood`], r: 1, x: `Bone becomes stronger where it is loaded.` },
      { t: 'sf', q: `Osteoclasts break down bone and osteoblasts build new bone.`, r: true, x: `Osteocytes are osteoblasts walled in within the bone.` },
      { t: 'sf', q: `In children a long bone grows in length in the diaphysis.`, r: false, x: `It grows in length in the growth plate.` },
      { t: 'par', q: `Match the bone type with an example.`, p: [[`Long bones`, `Femur and humerus`], [`Short bones`, `The carpal bones`], [`Flat bones`, `Sternum and scapula`], [`Sesamoid bones`, `Patella, in a tendon`]], x: `The vertebrae are irregular bones.` },
      { t: 'par', q: `Match the part of the long bone with its description.`, p: [[`Diaphysis`, `The shaft, thick compact bone`], [`Epiphysis`, `The end, spongy bone`], [`Metaphysis`, `The transition between shaft and end`], [`Periosteum`, `The bone membrane with vessels and nerves`]], x: `Wolff law: bone adapts to its loading.` }
    ]
  },
  {
    titel: `The types of joint`,
    intro: `A joint is where two bones meet. Some joints do not move at all, others can move in all directions.`,
    afsnit: [
      { h: `Three main types`, p: `<table class="rom"><thead><tr><th>Type</th><th>Connected by</th><th>Example</th></tr></thead><tbody><tr><td>Fibrous joints</td><td>Connective tissue</td><td>The sutures of the skull, between tibia and fibula distally</td></tr><tr><td>Cartilaginous joints</td><td>Cartilage</td><td>Pubic symphysis, the discs between the vertebrae, the epiphyseal plate</td></tr><tr><td>Synovial joints</td><td>A joint capsule with synovial fluid</td><td>Shoulder, elbow, hip, knee and most others</td></tr></tbody></table>` },
      { h: `A synovial joint`, p: `<p>The bone ends are covered with smooth <b>hyaline articular cartilage</b>. Around it sits a <b>joint capsule</b> with an outer fibrous layer and an inner <b>synovial layer</b> that produces the <b>synovial fluid</b>. The fluid lubricates and nourishes the cartilage. Many joints also have <b>ligaments</b>, and some have an articular disc, a meniscus or a labrum.</p>` },
      { h: `The six types of synovial joint`, p: `<table class="rom"><thead><tr><th>Joint type</th><th>Axes</th><th>Example</th></tr></thead><tbody><tr><td>Ball-and-socket joint</td><td>3</td><td>Shoulder, hip</td></tr><tr><td>Hinge joint</td><td>1</td><td>The elbow (humeroulnar), the IP joints of the fingers</td></tr><tr><td>Pivot joint</td><td>1</td><td>Atlas around the dens, radial head against the ulna</td></tr><tr><td>Ellipsoid joint</td><td>2</td><td>The wrist</td></tr><tr><td>Saddle joint</td><td>2</td><td>The CMC joint of the thumb</td></tr><tr><td>Plane (gliding) joint</td><td>Gliding</td><td>Facet joints, between the carpal bones</td></tr></tbody></table>` }
    ],
    klinik: `<p>In <b>osteoarthritis</b> the articular cartilage gradually breaks down, and the joint becomes stiff and painful. Exercise that loads the joint appropriately is the first choice in the treatment of knee and hip osteoarthritis, for example the GLA:D programme.</p>`,
    quiz: [
      { q: `What kind of joint is the pubic symphysis?`, a: [`Fibrous`, `Cartilaginous`, `Synovial ball-and-socket`, `Synovial plane`], r: 1, x: `The two pubic bones are connected by a fibrocartilage disc.` },
      { q: `How many axes does a saddle joint have?`, a: [`1`, `2`, `3`, `None, it glides`], r: 1, x: `The saddle joint, for example the CMC joint of the thumb, has two axes.` },
      { q: `What produces the synovial fluid?`, a: [`The cartilage on the bone ends`, `The synovial layer of the joint capsule`, `The ligaments that hold the joint`, `The bone marrow inside the bone`], r: 1, x: `The synovial membrane produces the synovial fluid.` },
      { q: `Which of these is a pivot joint?`, a: [`The hip joint between thigh bone and pelvis`, `The joint between atlas and the dens of axis`, `The wrist between forearm and hand`, `The knee joint between thigh bone and shin`], r: 1, x: `Atlas rotates around the dens like around a pivot.` },
      { t: 'sf', q: `Synovial joints have a joint capsule with synovial fluid.`, r: true, x: `The synovial fluid lubricates and nourishes the cartilage.` },
      { t: 'sf', q: `The pubic symphysis is a synovial joint.`, r: false, x: `It is a cartilaginous joint, connected by cartilage.` },
      { t: 'par', q: `Match the joint type with an example.`, p: [[`Ball-and-socket`, `Shoulder and hip`], [`Hinge`, `The elbow and finger IP joints`], [`Ellipsoid`, `The wrist`], [`Saddle`, `The CMC joint of the thumb`]], x: `A plane joint glides, and a pivot joint has one axis.` },
      { t: 'par', q: `Match the joint type with the number of axes.`, p: [[`Ball-and-socket`, `Three axes`], [`Ellipsoid`, `Two axes (ellipsoid)`], [`Hinge`, `One axis (hinge)`]], x: `A saddle joint also has two axes.` }
    ]
  },
  {
    titel: `Cartilage, tendons and ligaments`,
    intro: `The soft tissue around the joints has to hold everything together. It has a poor blood supply, and that is why it heals slowly.`,
    afsnit: [
      { h: `Three kinds of cartilage`, p: `<table class="rom"><thead><tr><th>Type</th><th>Found in</th></tr></thead><tbody><tr><td>Hyaline cartilage</td><td>The joint surfaces, the costal cartilage, the trachea</td></tr><tr><td>Fibrocartilage</td><td>Menisci, discs, pubic symphysis</td></tr><tr><td>Elastic cartilage</td><td>The ear, the epiglottis</td></tr></tbody></table><p>Cartilage has <b>no blood vessels</b> and is nourished through the synovial fluid. Movement and varying load are therefore important for the health of the cartilage.</p>` },
      { h: `Tendons, ligaments and fascia`, p: `<ul><li><b>Tendons</b> connect muscle to bone.</li><li><b>Ligaments</b> connect bone to bone and guide the movement of the joint.</li><li><b>Fascia</b> are sheets of connective tissue that surround the muscles and divide them into compartments.</li><li><b>Bursae</b> are small fluid-filled sacs that reduce friction where a tendon glides over bone.</li><li><b>Tendon sheaths</b> surround long tendons, for example at the wrist and the ankle.</li></ul>` },
      { h: `How soft tissue heals`, p: `<table class="rom"><thead><tr><th>Phase</th><th>Duration (approx.)</th><th>What happens</th></tr></thead><tbody><tr><td>Inflammation</td><td>The first days</td><td>Swelling, redness, heat and pain. Clean-up.</td></tr><tr><td>Proliferation</td><td>From days to approx. 3–6 weeks</td><td>New, disorganised collagen is formed.</td></tr><tr><td>Remodelling</td><td>Months to over a year</td><td>The collagen is organised according to the load and becomes stronger.</td></tr></tbody></table>` }
    ],
    klinik: `<p>Ligament sprains are divided into <b>grade I</b> (stretch), <b>grade II</b> (partial rupture) and <b>grade III</b> (complete rupture). Gradually increased load in the remodelling phase helps to organise the new collagen and make the tissue strong again.</p>`,
    quiz: [
      { q: `What does a ligament connect?`, a: [`Muscle to bone`, `Bone to bone`, `Muscle to muscle`, `Tendon to bone`], r: 1, x: `Ligaments: bone to bone. Tendon: muscle to bone.` },
      { q: `What kind of cartilage is found in the menisci?`, a: [`Hyaline`, `Fibrous`, `Elastic`, `Spongy`], r: 1, x: `Menisci, discs and symphyses are fibrocartilage.` },
      { q: `How is the articular cartilage nourished?`, a: [`Through its own blood vessels`, `Through the synovial fluid`, `Through the bone marrow`, `Through the tendons`], r: 1, x: `Cartilage has no blood vessels and gets nourishment from the synovial fluid.` },
      { q: `In which phase is the new collagen organised according to the load?`, a: [`Inflammation`, `Proliferation`, `Remodelling`, `None of them`], r: 2, x: `Remodelling lasts months and is guided by the load.` },
      { t: 'sf', q: `Cartilage has no blood vessels and is nourished through the synovial fluid.`, r: true, x: `Movement and changing load are therefore important.` },
      { t: 'sf', q: `Ligaments connect muscle to bone.`, r: false, x: `Tendons connect muscle to bone. Ligaments connect bone to bone.` },
      { t: 'par', q: `Match the cartilage type with its location.`, p: [[`Hyaline cartilage`, `Joint surfaces, costal cartilage and the trachea`], [`Fibrocartilage`, `Menisci, discs and the pubic symphysis`], [`Elastic cartilage`, `The ear and the epiglottis`]], x: `Fibrocartilage is found in the menisci.` },
      { t: 'raek', q: `Put the healing phases of the tissue in order.`, a: [`Inflammation: swelling, redness, warmth and pain`, `Proliferation: new, disordered collagen is formed`, `Remodelling: collagen is arranged according to load`], x: `Remodelling takes months to over a year.` }
    ]
  }
];
OB.KAPITLER_EN.knogler = {
  titel: `Bones and joints`,
  intro: `How bones, joints, cartilage and ligaments are built, and how they heal.`
};
