// English overlay for chapters V (Hofte og knæ), VI (Underben, fod og ankel) and VII (Ryg, bug og hals). Merged by app.js when LANG === 'en'.
OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
OB.KAPITLER_EN = OB.KAPITLER_EN || {};

// ---------- V. Hofte og knæ ----------
OB.LEKTIONER_EN.hofte = [
  {
    titel: `The pelvis and the hip joint`,
    intro: `The hip is a deep ball-and-socket joint that has to carry the body's weight. Here stability matters more than mobility, the opposite of the shoulder.`,
    afsnit: [
      { h: `The pelvic ring`, p: `<p>Each <b>os coxae</b> is three bones that have fused in the acetabulum: the <b>ilium</b> above, the <b>ischium</b> behind and below, and the <b>pubis</b> in front. The two hip bones meet at the front in the <b>pubic symphysis</b> and at the back in the two <b>sacroiliac joints</b> against the sacrum. Together they form a ring that transfers the weight from the spine down into the legs.</p>` },
      { h: `Femur`, p: `<p>The femoral head sits on the <b>femoral neck</b>, which forms an angle of about 125° with the shaft. The neck also points slightly forward (anteversion, normally about 10–15°). Laterally sits the <b>greater trochanter</b>, where the glutei attach, and medially the <b>lesser trochanter</b>, where iliopsoas attaches. At the back runs the <b>linea aspera</b>.</p>` },
      { h: `The hip joint`, p: `<p>A ball-and-socket joint with three axes. The acetabulum is deep and is made deeper by the <b>acetabular labrum</b>. Three strong ligaments wind around the neck: the <b>iliofemoral ligament</b> (Y-shaped and the strongest in the body), the <b>pubofemoral ligament</b> and the <b>ischiofemoral ligament</b>. They all tighten in extension, so you can stand upright without using much muscle force.</p>` },
      { h: `Range of motion`, p: `<table class="rom"><thead><tr><th>Movement</th><th>Approx. range</th></tr></thead><tbody><tr><td>Flexion (knee bent)</td><td>120°</td></tr><tr><td>Extension</td><td>10–20°</td></tr><tr><td>Abduction</td><td>40–45°</td></tr><tr><td>Adduction</td><td>20–30°</td></tr><tr><td>Internal rotation</td><td>35–40°</td></tr><tr><td>External rotation</td><td>45°</td></tr></tbody></table><p class="note">Normal values vary between sources and individuals.</p>` }
    ],
    klinik: `<p><b>Femoral neck fracture</b> is seen especially in older people after falls. The leg is typically shortened and externally rotated. The blood supply to the head comes mostly through the neck, so the head can die after the fracture. In <b>hip osteoarthritis</b> the patient loses internal rotation first of all, then flexion and abduction.</p>`,
    quiz: [
      { q: `Which three bones fuse in the acetabulum?`, a: [`Ilium, ischium and pubis`, `Ilium, sacrum and pubis`, `Ischium, femur and pubis`, `Ilium, ischium and sacrum`], r: 0, x: `The hip bone is ilium, ischium and pubis, which meet in the acetabulum.` },
      { q: `Which ligament is the strongest in the body?`, a: [`Pubofemoral ligament`, `Ischiofemoral ligament`, `Iliofemoral ligament`, `Ligament of the head of the femur`], r: 2, x: `The Y-shaped iliofemoral ligament in front of the hip joint.` },
      { q: `Where does iliopsoas attach?`, a: [`Greater trochanter`, `Lesser trochanter`, `Linea aspera`, `Gluteal tuberosity`], r: 1, x: `Iliopsoas attaches to the lesser trochanter on the medial side of the femur.` },
      { q: `Which movement typically disappears first in hip osteoarthritis?`, a: [`Extension`, `Adduction`, `Internal rotation`, `External rotation`], r: 2, x: `Internal rotation is limited early in hip osteoarthritis.` },
      { t: 'sf', q: `The iliofemoral ligament is the strongest ligament in the body.`, r: true, x: `It is Y-shaped and winds together with the pubofemoral and ischiofemoral ligaments around the neck.` },
      { t: 'sf', q: `The ligaments of the hip are most slack in extension.`, r: false, x: `They all tighten in extension, so you can stand upright without using much muscle force.` },
      { t: 'par', q: `Match the bone of the hip bone with its position.`, p: [[`Ilium`, `Above`], [`Ischium`, `Behind and below`], [`Pubis`, `In front`]], x: `The three bones have grown together in the acetabulum.` },
      { q: `What is typically seen in a fracture of the femoral neck in the elderly?`, a: [`The leg is shortened and externally rotated`, `The leg is lengthened and internally rotated`, `The leg is normal and without pain`, `Only the knee is swollen`], r: 0, x: `Fractures of the neck are seen especially in the elderly after falls.` },
      { q: `Why can the femoral head die after a fracture of the neck?`, a: [`The blood supply comes mostly through the neck`, `There are no vessels in the acetabulum`, `The acetabular labrum squeezes the vessels`, `The joint fluid stops after the fracture`], r: 0, x: `If the neck breaks, the head can lose its blood supply.` },
      { q: `Which movement does the patient lose first in hip osteoarthritis?`, a: [`Internal rotation`, `External rotation`, `Extension`, `Adduction`], r: 0, x: `Next the patient loses flexion and abduction.` }
    ]
  },
  {
    titel: `The muscles of the hip`,
    intro: `The glutei carry you up stairs and keep the pelvis level when you walk. Iliopsoas lifts the leg.`,
    afsnit: [
      { h: `The muscles of the hip sorted by function`, p: `<table class="rom"><thead><tr><th>Movement</th><th>Main muscles</th></tr></thead><tbody><tr><td>Flexion</td><td>Iliopsoas, rectus femoris, sartorius, tensor fasciae latae</td></tr><tr><td>Extension</td><td>Gluteus maximus, hamstrings</td></tr><tr><td>Abduction</td><td>Gluteus medius and minimus, tensor fasciae latae</td></tr><tr><td>Adduction</td><td>Adductor longus, brevis and magnus, gracilis, pectineus</td></tr><tr><td>External rotation</td><td>Piriformis, gemelli, obturator internus and externus, quadratus femoris, gluteus maximus</td></tr><tr><td>Internal rotation</td><td>Gluteus medius and minimus (anterior parts), tensor fasciae latae</td></tr></tbody></table>` },
      { h: `Gluteus medius keeps the pelvis level`, p: `<p>When you stand on the left leg, the pelvis tends to drop to the right. This is prevented by <b>gluteus medius and minimus on the left side</b>, which pull between the pelvis and the greater trochanter. If they are weak, the pelvis drops on the side where the leg is lifted: <b>Trendelenburg's sign</b>.</p>` },
      { h: `The deep external rotators`, p: `<p>Under gluteus maximus lie six small muscles: <b>piriformis, superior gemellus, obturator internus, inferior gemellus, quadratus femoris</b> and, deepest, <b>obturator externus</b>. They externally rotate and hold the femoral head in the acetabulum, just as the rotator cuff does in the shoulder.</p>` }
    ],
    klinik: `<p><b>Trendelenburg's test</b>: the patient stands on one leg. If the pelvis drops to the opposite side, the abductors on the stance-leg side are weak. <b>Thomas' test</b> shows a shortened iliopsoas: with one knee pulled up to the chest, the other thigh lifts off the couch. In <b>piriformis syndrome</b> a tight piriformis can irritate the sciatic nerve.</p>`,
    quiz: [
      { q: `Which muscle is the strongest hip flexor?`, a: [`Rectus femoris`, `Sartorius`, `Iliopsoas`, `Tensor fasciae latae`], r: 2, x: `Iliopsoas is the strongest flexor of the hip.` },
      { q: `The patient stands on the right leg, and the left side of the pelvis drops. What is weak?`, a: [`Left gluteus medius`, `Right gluteus medius`, `Right iliopsoas`, `Left adductors`], r: 1, x: `The abductors on the stance-leg side keep the pelvis level.` },
      { q: `Which nerve supplies gluteus maximus?`, a: [`Superior gluteal nerve`, `Inferior gluteal nerve`, `Sciatic nerve`, `Femoral nerve`], r: 1, x: `Gluteus maximus: inferior gluteal nerve. Medius and minimus: superior gluteal nerve.` },
      { q: `Which muscle does the sciatic nerve typically pass out under?`, a: [`Gluteus medius`, `Quadratus femoris`, `Piriformis`, `Obturator externus`], r: 2, x: `The sciatic nerve leaves the pelvis just below piriformis.` },
      { t: 'sf', q: `Trendelenburg's sign: the pelvis drops on the side where the leg is lifted.`, r: true, x: `It is caused by weak abductors (gluteus medius and minimus) on the side of the standing leg.` },
      { t: 'sf', q: `The deep external rotators lie on top of gluteus maximus.`, r: false, x: `They lie under gluteus maximus.` },
      { t: 'par', q: `Match the movement with one of the most important muscles.`, p: [[`Flexion`, `Iliopsoas`], [`Extension`, `Gluteus maximus`], [`Abduction`, `Gluteus medius and minimus`], [`Adduction`, `Adductor longus, brevis and magnus`], [`External rotation`, `Piriformis`]], x: `Several muscles take part in each movement.` },
      { t: 'raek', q: `Put the six deep external rotators in order from top to bottom.`, a: [`Piriformis`, `Superior gemellus`, `Obturator internus`, `Inferior gemellus`, `Quadratus femoris`, `Obturator externus`], x: `They externally rotate and hold the femoral head in the acetabulum, like the rotator cuff in the shoulder.` },
      { q: `The patient stands on one leg, and the pelvis drops to the opposite side. What is weak?`, a: [`The abductors on the side of the standing leg`, `The abductors on the side of the lifted leg`, `The adductors on the side of the standing leg`, `Iliopsoas on the lifted leg`], r: 0, x: `That is the Trendelenburg test.` },
      { q: `The Thomas test shows shortening of which muscle?`, a: [`Iliopsoas`, `Piriformis`, `Gluteus medius`, `Gracilis`], r: 0, x: `With one knee pulled up toward the chest, the other thigh lifts from the couch.` }
    ]
  },
  {
    titel: `The muscles of the thigh`,
    intro: `The thigh has three compartments: the front extends the knee, the medial side adducts, and the back flexes the knee. Each compartment has its own nerve.`,
    afsnit: [
      { h: `The front: quadriceps and sartorius`, p: `<p><b>Quadriceps femoris</b> has four heads: rectus femoris and vastus lateralis, medialis and intermedius. They come together in the quadriceps tendon around the patella and continue as the <b>patellar ligament</b> to the tibial tuberosity. Only rectus femoris also crosses the hip joint. <b>Sartorius</b> is the longest muscle in the body and runs obliquely from the ASIS to the medial side of the knee. The whole front is supplied by the <b>femoral nerve</b>.</p>` },
      { h: `The medial side: the adductors`, p: `<p>Pectineus, adductor longus, brevis and magnus and gracilis run from the pubis and ischium to the linea aspera. They are supplied by the <b>obturator nerve</b>. The adductors are important for stabilising the pelvis when you run and kick.</p>` },
      { h: `The back: hamstrings`, p: `<p><b>Biceps femoris</b> laterally and <b>semitendinosus</b> and <b>semimembranosus</b> medially run from the ischial tuberosity down past the knee. They extend the hip and flex the knee. They are supplied by the <b>sciatic nerve</b>. The short head of biceps femoris crosses only the knee.</p>` },
      { h: `Pes anserinus`, p: `<p>Three tendons attach together on the medial side of the tibia just below the knee: <b>S</b>artorius, <b>G</b>racilis and semi<b>T</b>endinosus. Mnemonic: <b>SGT</b>. The three muscles come from different compartments and each has its own nerve.</p>` }
    ],
    klinik: `<p><b>Hamstring injuries</b> typically happen in sprinting, when the muscles brake the lower leg. <b>Groin injuries</b> often affect adductor longus in football players. After knee injuries the quadriceps wastes quickly, especially vastus medialis, so early rehabilitation of the quadriceps is important.</p>`,
    quiz: [
      { q: `Which part of quadriceps also crosses the hip joint?`, a: [`Vastus lateralis`, `Vastus medialis`, `Vastus intermedius`, `Rectus femoris`], r: 3, x: `Rectus femoris originates from the AIIS and therefore also flexes the hip.` },
      { q: `Which nerve supplies the adductors?`, a: [`Femoral nerve`, `Obturator nerve`, `Sciatic nerve`, `Superior gluteal nerve`], r: 1, x: `The medial side of the thigh is supplied by the obturator nerve.` },
      { q: `Which three muscles attach at the pes anserinus?`, a: [`Sartorius, gracilis and semitendinosus`, `Sartorius, gracilis and semimembranosus`, `Gracilis, semitendinosus and biceps femoris`, `Sartorius, rectus femoris and gracilis`], r: 0, x: `SGT: Sartorius, Gracilis, semiTendinosus.` },
      { q: `Where do the hamstrings originate (apart from the short head of biceps femoris)?`, a: [`Iliac crest`, `Ischial tuberosity`, `Pubis`, `Linea aspera`], r: 1, x: `The hamstrings originate from the ischial tuberosity, the sitting bone.` },
      { t: 'sf', q: `Of the four heads of the quadriceps, only rectus femoris also crosses the hip joint.`, r: true, x: `Quadriceps femoris is rectus femoris and vastus lateralis, medialis and intermedius.` },
      { t: 'sf', q: `The adductors are innervated by the femoral nerve.`, r: false, x: `They are innervated by the obturator nerve. The femoral nerve supplies the front of the thigh.` },
      { t: 'par', q: `Match the compartment of the thigh with the nerve.`, p: [[`The front`, `Femoral nerve`], [`The medial side`, `Obturator nerve`], [`The back`, `Sciatic nerve`]], x: `Each compartment has its own nerve.` },
      { t: 'par', q: `Match the letter in SGT with the muscle in the pes anserinus.`, p: [[`S`, `Sartorius`], [`G`, `Gracilis`], [`T`, `Semitendinosus`]], x: `They attach together on the medial side of the tibia just below the knee.` },
      { t: 'raek', q: `Put the path of the force from the quadriceps to the tibia in order.`, a: [`Quadriceps femoris`, `The quadriceps tendon around the patella`, `Patellar ligament`, `Tibial tuberosity`], x: `The patella lies in the quadriceps tendon.` },
      { q: `Which muscle is the longest in the body?`, a: [`Sartorius`, `Rectus femoris`, `Gracilis`, `Semimembranosus`], r: 0, x: `It runs obliquely from the ASIS to the medial side of the knee.` },
      { q: `A footballer has a groin injury. Which muscle is often affected?`, a: [`Adductor longus`, `Rectus femoris`, `Biceps femoris`, `Sartorius`], r: 0, x: `The adductors stabilise the pelvis when you run and kick.` }
    ]
  },
  {
    titel: `The knee joint`,
    intro: `The knee is the largest joint in the body. It is held together by ligaments and muscles, not by the shape of the bones, and that is why it is often injured.`,
    afsnit: [
      { h: `Two joints in one`, p: `<p>The <b>tibiofemoral joint</b> between the condyles of the femur and tibia and the <b>patellofemoral joint</b> between the patella and the femur. The knee flexes to about 135–140° and extends to 0°. With the knee bent, the tibia can also rotate a little.</p>` },
      { h: `The menisci`, p: `<p>Two crescent-shaped discs of fibrocartilage lie on the tibia. They deepen the joint surface and distribute the pressure. The <b>medial meniscus</b> is C-shaped and fused to the medial collateral ligament. It cannot move as much and is injured more often than the <b>lateral</b> one, which is almost round and more mobile.</p>` },
      { h: `The cruciate ligaments`, p: `<p>They cross each other inside the joint. The <b>anterior cruciate ligament</b> (ACL) prevents the tibia from sliding forward in relation to the femur. The <b>posterior cruciate ligament</b> (PCL) prevents the tibia from sliding backward. The names come from where they attach on the tibia.</p>` },
      { h: `The collateral ligaments`, p: `<p>The <b>medial collateral ligament</b> (MCL) protects against valgus, that is, the knee being pushed inwards. It is fused to the capsule and the medial meniscus. The <b>lateral collateral ligament</b> (LCL) protects against varus and lies free outside the capsule.</p>` },
      { h: `The locking`, p: `<p>In the last degrees of extension the tibia rotates slightly outwards, and the knee is locked. This is called the <b>screw-home mechanism</b>. When you need to bend the knee again, <b>popliteus</b> unlocks it by internally rotating the tibia.</p>` }
    ],
    klinik: `<p><b>ACL rupture</b> typically happens with a twist or a landing with the knee in valgus. Test with <b>Lachman's test</b> and <b>the anterior drawer test</b>. A strong valgus trauma can injure the MCL, the medial meniscus and the ACL at once. <b>Valgus and varus stress tests</b> test the collateral ligaments, and <b>McMurray's test</b> provokes meniscal injuries.</p>`,
    quiz: [
      { q: `Which meniscus is injured most often, and why?`, a: [`The lateral, because it is the smallest`, `The medial, because it is fused to the MCL`, `The lateral, because it carries the most weight`, `Both equally often`], r: 1, x: `The medial meniscus is attached to the MCL and cannot move away from the load.` },
      { q: `What does the anterior cruciate ligament prevent?`, a: [`The tibia sliding backward`, `The tibia sliding forward`, `Valgus`, `Varus`], r: 1, x: `The ACL prevents the tibia from sliding forward in relation to the femur. It is tested with Lachman's test.` },
      { q: `Which muscle unlocks the extended knee?`, a: [`Gastrocnemius`, `Popliteus`, `Biceps femoris`, `Vastus medialis`], r: 1, x: `Popliteus internally rotates the tibia and releases the screw-home locking.` },
      { q: `Which ligament lies outside the joint capsule?`, a: [`The medial collateral ligament`, `The anterior cruciate ligament`, `The lateral collateral ligament`, `The posterior cruciate ligament`], r: 2, x: `The LCL is a free cord between the femur and the fibular head outside the capsule.` },
      { t: 'sf', q: `The medial meniscus is C-shaped and is injured more often than the lateral.`, r: true, x: `It is attached to the medial collateral ligament and cannot move as much.` },
      { t: 'sf', q: `The lateral collateral ligament is fused with the capsule and the medial meniscus.`, r: false, x: `That is the MCL. The LCL lies free outside the capsule.` },
      { t: 'par', q: `Match the ligament with what it prevents.`, p: [[`ACL`, `The tibia gliding forward relative to the femur`], [`PCL`, `The tibia gliding backward`], [`MCL`, `Valgus, that is the knee being pushed inward`], [`LCL`, `Varus`]], x: `The cruciate ligaments cross each other inside the joint.` },
      { t: 'par', q: `Match the test with what it examines.`, p: [[`Lachman's test`, `ACL`], [`McMurray's test`, `Meniscal injury`], [`Valgus and varus stress test`, `The collateral ligaments`]], x: `The anterior drawer test also examines the ACL.` },
      { q: `What does popliteus do when the knee is to be bent again?`, a: [`Unlocks the knee by internally rotating the tibia`, `Locks the knee by externally rotating the tibia`, `Extends the knee strongly`, `Flexes the hip`], r: 0, x: `In the last degrees of extension the tibia rotates slightly outward (screw home), and the knee is locked.` },
      { q: `A strong valgus trauma to the knee. Which structures can be injured at the same time?`, a: [`MCL, the medial meniscus and ACL`, `LCL, the lateral meniscus and PCL`, `Only the patella and the quadriceps tendon`, `Only the patellar ligament`], r: 0, x: `An ACL rupture often happens in a twist or a landing with the knee in valgus.` },
      { q: `What is the ligament C on the inner side of the knee called?`, fig: 'knae', a: [`Medial collateral ligament (MCL)`, `Lateral collateral ligament (LCL)`, `Anterior cruciate ligament (ACL)`, `Posterior cruciate ligament (PCL)`], r: 0, x: `The MCL protects against valgus and is fused with the capsule and the medial meniscus.` },
      { q: `What is the ligament A?`, fig: 'knae', a: [`Anterior cruciate ligament (ACL)`, `Posterior cruciate ligament (PCL)`, `Medial collateral ligament (MCL)`, `Patellar ligament`], r: 0, x: `The ACL prevents the tibia from gliding forward relative to the femur.` },
      { q: `What does the ligament B prevent?`, fig: 'knae', a: [`The tibia gliding backward`, `The tibia gliding forward`, `Valgus, that is the knee being pushed inward`, `Varus, that is the knee being pushed outward`], r: 0, x: `B is the posterior cruciate ligament (PCL).` },
      { q: `Which structure is marked E?`, fig: 'knae', a: [`The medial meniscus`, `The lateral meniscus`, `The anterior cruciate ligament`, `The patellar ligament`], r: 0, x: `The medial meniscus is attached to the MCL and is therefore injured more often than the lateral.` }
    ]
  },
  {
    titel: `Nerves, vessels and clinic`,
    intro: `The leg is supplied by two plexuses: the lumbar plexus to the front and medial side, and the sacral plexus to the buttock, the back and the whole lower leg.`,
    afsnit: [
      { h: `The lumbar plexus (L1–L4)`, p: `<ul><li>The <b>femoral nerve</b> (L2–L4) passes under the inguinal ligament to quadriceps, sartorius and the skin of the front of the thigh. Its branch, the saphenous nerve, continues down along the medial side of the lower leg.</li><li>The <b>obturator nerve</b> (L2–L4) passes through the obturator foramen to the adductors.</li><li>The <b>lateral femoral cutaneous nerve</b> passes close to the ASIS to the skin of the lateral side of the thigh.</li></ul>` },
      { h: `The sacral plexus (L4–S4)`, p: `<ul><li>The <b>superior gluteal nerve</b> (L4–S1) to gluteus medius, minimus and tensor fasciae latae.</li><li>The <b>inferior gluteal nerve</b> (L5–S2) to gluteus maximus.</li><li>The <b>sciatic nerve</b> (L4–S3), the thickest nerve in the body, leaves under piriformis, runs down the back of the thigh to the hamstrings and divides above the popliteal fossa into the <b>tibial nerve</b> and the <b>common peroneal nerve</b>.</li></ul>` },
      { h: `The arteries`, p: `<p>The external iliac artery changes name to the <b>femoral artery</b> when it passes under the inguinal ligament. The pulse is felt in the middle of the groin. It gives off the <b>deep femoral artery</b> to the muscles of the thigh and continues down behind the knee as the <b>popliteal artery</b>. In the groin the structures lie, from lateral to medial, in the order <b>nerve, artery, vein</b> (mnemonic: NAV).</p>` }
    ],
    klinik: `<p><b>Sciatica</b>: a disc herniation or a narrowing in the lower back can compress a nerve root, typically L5 or S1, and cause pain down the leg. <b>Lasègue's test</b> (straight leg raise) stretches the nerve and provokes the pain. Injections in the buttock are given in the <b>upper outer quadrant</b> to avoid the sciatic nerve. <b>Meralgia paraesthetica</b> is a compression of the lateral femoral cutaneous nerve with burning pain on the lateral side of the thigh.</p>`,
    quiz: [
      { q: `Which nerve supplies quadriceps?`, a: [`Obturator nerve`, `Femoral nerve`, `Sciatic nerve`, `Superior gluteal nerve`], r: 1, x: `The femoral nerve (L2–L4) supplies the front of the thigh.` },
      { q: `Where does the sciatic nerve typically divide?`, a: [`In the pelvis`, `Under piriformis`, `Above the popliteal fossa`, `At the ankle`], r: 2, x: `It divides above the popliteal fossa into the tibial nerve and the common peroneal nerve.` },
      { q: `What is the order in the groin from lateral to medial?`, a: [`Artery, vein, nerve`, `Nerve, artery, vein`, `Vein, artery, nerve`, `Nerve, vein, artery`], r: 1, x: `NAV: femoral nerve, femoral artery, femoral vein.` },
      { q: `Where is an injection in the buttock given most safely?`, a: [`Lower medial quadrant`, `Lower lateral quadrant`, `Upper medial quadrant`, `Upper lateral quadrant`], r: 3, x: `The upper lateral quadrant lies away from the sciatic nerve.` },
      { t: 'sf', q: `The sciatic nerve is the thickest nerve in the body.`, r: true, x: `It exits under piriformis and divides above the popliteal fossa into the tibial nerve and the common peroneal nerve.` },
      { t: 'sf', q: `Injections in the buttock are given in the lower medial quadrant.`, r: false, x: `They are given in the upper lateral quadrant to avoid the sciatic nerve.` },
      { t: 'par', q: `Match the nerve with what it supplies.`, p: [[`Femoral nerve`, `Quadriceps, sartorius and the skin on the front of the thigh`], [`Obturator nerve`, `The adductors`], [`Superior gluteal nerve`, `Gluteus medius, minimus and tensor fasciae latae`], [`Inferior gluteal nerve`, `Gluteus maximus`], [`Lateral femoral cutaneous nerve`, `The skin on the lateral side of the thigh`]], x: `The first two come from the lumbar plexus and the next two from the sacral plexus.` },
      { t: 'raek', q: `Put the structures in the groin in order from lateral to medial.`, a: [`Nerve`, `Artery`, `Vein`], x: `Mnemonic: NAV.` },
      { q: `Which nerve is compressed in meralgia paraesthetica?`, a: [`Lateral femoral cutaneous nerve`, `The femoral nerve to quadriceps`, `The sciatic nerve to the back of the thigh`, `The obturator nerve to the adductors`], r: 0, x: `It causes burning pain on the lateral side of the thigh.` },
      { q: `A patient has pain from the lower back down along the leg, and Lasègue's test provokes it. What do you suspect?`, a: [`A compressed nerve root (sciatica)`, `A meniscal injury`, `A scaphoid fracture`, `A weak gluteus medius`], r: 0, x: `It is typically L5 or S1, compressed by a disc herniation or a narrowing in the lower back.` }
    ]
  }
];
OB.KAPITLER_EN.hofte = {
  titel: `Hip and knee`,
  intro: `From the pelvis to the knee. The hip carries the body's weight, and the knee is the joint you will examine most of all in the clinic.`
};

// ---------- VI. Underben, fod og ankel ----------
OB.LEKTIONER_EN.fod = [
  {
    titel: `The bones and joints of the foot`,
    intro: `The foot has 26 bones and a long list of joints. It has to be both a stiff lever arm and a soft shock absorber, depending on where you are in the step.`,
    afsnit: [
      { h: `The bones`, p: `<p>At the back the <b>talus</b> lies on top of the <b>calcaneus</b>. In front of them lie the <b>navicular</b> medially and the <b>cuboid</b> laterally, and in front of the navicular the three <b>cuneiforms</b>. Then follow five <b>metatarsals</b> and 14 <b>phalanges</b>. The big toe has two phalanges, the other toes three.</p>` },
      { h: `The ankle joint and the subtalar joint`, p: `<ul><li>The <b>talocrural joint</b> (the ankle joint): the talus sits in a mortise between the tibia and the two malleoli. A hinge joint for dorsiflexion and plantarflexion. The talus is widest at the front, so the joint is most stable in dorsiflexion and least stable in plantarflexion.</li><li>The <b>subtalar joint</b> between the talus and calcaneus accounts for most of inversion and eversion.</li></ul>` },
      { h: `The ligaments`, p: `<p>Laterally there are three ligaments: the <b>anterior talofibular ligament</b>, the <b>calcaneofibular ligament</b> and the <b>posterior talofibular ligament</b>. Medially sits the strong, triangular <b>deltoid ligament</b>. The anterior talofibular ligament is the one most often torn.</p>` },
      { h: `The arches of the foot`, p: `<p>The foot has a <b>medial longitudinal arch</b> (the highest), a <b>lateral longitudinal arch</b> and a <b>transverse arch</b>. They are held up by the shape of the bones, by ligaments such as the <b>plantar aponeurosis</b> and the spring ligament, and by muscles, especially <b>tibialis posterior</b> and <b>peroneus longus</b>. When you go up on your toes, the plantar aponeurosis tightens and the arch rises. This is called the <b>windlass mechanism</b>.</p>` }
    ],
    klinik: `<p>Normal range at the ankle is about 20° of dorsiflexion and 40–50° of plantarflexion. An <b>inversion injury</b>, where the foot is twisted inwards in plantarflexion, is the most common sports injury. It hits the anterior talofibular ligament first. Use the <b>Ottawa rules</b> to decide whether an X-ray should be taken: tenderness at the posterior edge or tip of the malleoli, at the navicular or the base of the fifth metatarsal, or inability to take four steps.</p>`,
    quiz: [
      { q: `Which ligament is torn most often in an inversion injury?`, a: [`Deltoid ligament`, `Anterior talofibular ligament`, `Calcaneofibular ligament`, `Posterior talofibular ligament`], r: 1, x: `The anterior talofibular ligament is taut in plantarflexion and tears first.` },
      { q: `In which joint does most inversion and eversion take place?`, a: [`Talocrural joint`, `Subtalar joint`, `Lisfranc's joint`, `The MTP joints`], r: 1, x: `The subtalar joint between the talus and calcaneus.` },
      { q: `When is the ankle joint most stable?`, a: [`In plantarflexion`, `In dorsiflexion`, `In inversion`, `It is equally stable throughout`], r: 1, x: `The talus is widest at the front and is wedged into the mortise in dorsiflexion.` },
      { q: `Which muscle especially supports the medial arch of the foot?`, a: [`Peroneus brevis`, `Tibialis anterior`, `Tibialis posterior`, `Soleus`], r: 2, x: `Tibialis posterior attaches under the navicular and cuneiforms and lifts the medial arch.` },
      { t: 'sf', q: `The ankle joint is most stable in dorsiflexion, because the talus is widest at the front.`, r: true, x: `In plantarflexion the joint is least stable.` },
      { t: 'sf', q: `The deltoid ligament lies laterally and is the ligament most often torn.`, r: false, x: `The deltoid ligament lies medially. It is the anterior talofibular ligament, laterally, that is most often torn.` },
      { t: 'par', q: `Match the structure with its role.`, p: [[`Deltoid ligament`, `Strong, triangular ligament medially`], [`Anterior talofibular ligament`, `Lateral ligament that is most often torn`], [`Plantar aponeurosis`, `Holds up the arch of the foot and is tightened by the windlass mechanism`]], x: `Laterally there are three ligaments: anterior talofibular, calcaneofibular and posterior talofibular.` },
      { t: 'raek', q: `Put the bones of the foot in order from the heel forward.`, a: [`Calcaneus and talus`, `Navicular and cuboid`, `Cuneiform bones`, `Metatarsals`, `Phalanges`], x: `The foot has 26 bones: five metatarsals and 14 phalanges.` },
      { q: `What is the most common sports injury?`, a: [`Inversion injury of the ankle`, `Eversion injury of the ankle`, `Achilles tendon rupture`, `Fracture of the scaphoid`], r: 0, x: `The foot is twisted inward in plantarflexion and hits the anterior talofibular ligament first.` },
      { q: `What belongs to the Ottawa rules for X-ray of the ankle?`, a: [`Inability to take four steps`, `Swelling in the knee`, `Pain on deep inspiration`, `Hard skin under the foot`], r: 0, x: `The rules also cover tenderness at the posterior edge or tip of the malleoli, over the navicular and at the base of the fifth metatarsal.` },
      { q: `What is the windlass mechanism?`, a: [`The arch of the foot rises when the plantar aponeurosis is tightened on the toes`, `The Achilles tendon is slackened when the foot is dorsiflexed`, `The talus turns out of the ankle mortise at toe-off`, `The transverse arch collapses when the foot is loaded`], r: 0, x: `When you go up on your toes, the plantar aponeurosis is tightened and the arch rises.` }
    ]
  },
  {
    titel: `The muscles of the lower leg`,
    intro: `The lower leg is divided into three compartments by bones and fascia. Each compartment has its function and its nerve.`,
    afsnit: [
      { h: `The three compartments`, p: `<table class="rom"><thead><tr><th>Compartment</th><th>Muscles</th><th>Function</th><th>Nerve</th></tr></thead><tbody><tr><td>Anterior</td><td>Tibialis anterior, extensor hallucis longus, extensor digitorum longus</td><td>Dorsiflexion, extension of the toes</td><td>Deep peroneal nerve</td></tr><tr><td>Lateral</td><td>Peroneus longus and brevis</td><td>Eversion</td><td>Superficial peroneal nerve</td></tr><tr><td>Posterior</td><td>Gastrocnemius, soleus, popliteus, tibialis posterior, flexor digitorum longus, flexor hallucis longus</td><td>Plantarflexion, inversion, flexion of the toes</td><td>Tibial nerve</td></tr></tbody></table>` },
      { h: `Triceps surae and the Achilles tendon`, p: `<p><b>Gastrocnemius</b> and <b>soleus</b> are together called triceps surae. They attach with the strongest tendon in the body, the <b>Achilles tendon</b>, to the calcaneal tuberosity. Gastrocnemius also crosses the knee, so it is weakest as a plantarflexor with the knee bent. Soleus works equally well in all knee positions.</p>` },
      { h: `Behind the medial malleolus`, p: `<p>From front to back: <b>T</b>ibialis posterior, flexor <b>D</b>igitorum longus, <b>A</b>rtery and <b>V</b>ein (posterior tibial), tibial <b>N</b>erve and flexor <b>H</b>allucis longus. Mnemonic: "Tom, Dick And Very Nervous Harry".</p>` }
    ],
    klinik: `<p><b>Achilles tendon rupture</b> gives a snap behind the heel, as if someone had kicked you. Test with <b>Thompson's test</b>: the patient lies on the stomach, and when you squeeze the calf, the foot does not plantarflex. <b>Compartment syndrome</b> in the anterior compartment gives severe pain that does not fit the injury and is an emergency.</p>`,
    quiz: [
      { q: `Which nerve supplies the anterior compartment of the lower leg?`, a: [`Tibial nerve`, `Superficial peroneal nerve`, `Deep peroneal nerve`, `Saphenous nerve`], r: 2, x: `The deep peroneal nerve: tibialis anterior and the long extensors.` },
      { q: `Which muscles evert the foot?`, a: [`Tibialis anterior and posterior`, `Peroneus longus and brevis`, `Gastrocnemius and soleus`, `The long toe flexors`], r: 1, x: `The lateral compartment, the peroneal muscles, evert.` },
      { q: `Why is gastrocnemius weakest with the knee bent?`, a: [`Because it crosses the knee and goes slack`, `Because soleus inhibits it`, `Because the tibial nerve is stretched`, `It is not weaker`], r: 0, x: `Gastrocnemius originates on the femur. With the knee bent it is shortened and cannot produce as much force.` },
      { q: `What does a positive Thompson's test show?`, a: [`Anterior cruciate ligament rupture (ACL)`, `Achilles tendon rupture`, `Fracture of the ankle joint`, `Foot drop from nerve damage`], r: 1, x: `The foot does not plantarflex when the calf is squeezed, because the tendon is torn.` },
      { t: 'sf', q: `Soleus works equally well in all knee positions.`, r: true, x: `Gastrocnemius also crosses the knee and is weakest as a plantar flexor with the knee bent.` },
      { t: 'sf', q: `Gastrocnemius is strongest as a plantar flexor with the knee bent.`, r: false, x: `It also crosses the knee, so it is weakest with the knee bent.` },
      { t: 'par', q: `Match the compartment of the lower leg with the nerve.`, p: [[`Anterior compartment`, `Deep peroneal nerve`], [`Lateral compartment`, `Superficial peroneal nerve`], [`Posterior compartment`, `Tibial nerve`]], x: `Each compartment has its own function and its own nerve.` },
      { t: 'raek', q: `Put the structures behind the medial malleolus in order from front to back.`, a: [`Tibialis posterior`, `Flexor digitorum longus`, `Posterior tibial artery and vein`, `Tibial nerve`, `Flexor hallucis longus`], x: `Mnemonic: Tom, Dick And Very Nervous Harry.` },
      { q: `What does Thompson's test test?`, a: [`Achilles tendon rupture`, `Rupture of the talofibular ligament`, `Foot drop from nerve injury`, `Plantar fasciitis`], r: 0, x: `The patient lies on the stomach, and when you squeeze the calf, the foot does not plantarflex.` },
      { q: `A patient has severe pain in the anterior compartment of the lower leg that does not fit the injury. What is it?`, a: [`Compartment syndrome, an acute condition`, `Ordinary muscle soreness after exercise`, `Plantar fasciitis in the heel`, `Foot drop after nerve injury`], r: 0, x: `It is acute and needs a quick assessment.` }
    ]
  },
  {
    titel: `The muscles of the foot and gait`,
    intro: `The small muscles of the sole hold the arches up and the toes against the ground. Together with the muscles of the lower leg, they make walking possible.`,
    afsnit: [
      { h: `The muscles of the sole`, p: `<p>The sole has four layers of muscles. In the outermost layer lie <b>abductor hallucis</b>, <b>flexor digitorum brevis</b> and <b>abductor digiti minimi</b>. Deeper lie quadratus plantae, the lumbricals and the interossei. They are supplied by the <b>medial and lateral plantar nerves</b>, branches of the tibial nerve. Under them all lies the taut <b>plantar aponeurosis</b>.</p>` },
      { h: `The gait cycle`, p: `<p>A step for one leg is a <b>stance phase</b> (about 60 %) and a <b>swing phase</b> (about 40 %). The stance phase is divided into heel strike, foot flat, midstance, heel-off and toe-off.</p><table class="rom"><thead><tr><th>Phase</th><th>What is working</th></tr></thead><tbody><tr><td>Heel strike</td><td>Tibialis anterior lowers the foot softly (eccentric)</td></tr><tr><td>Midstance</td><td>Gluteus medius holds the pelvis level, soleus controls the tibia forward</td></tr><tr><td>Toe-off</td><td>Triceps surae and flexor hallucis longus push off</td></tr><tr><td>Swing phase</td><td>Iliopsoas pulls the leg forward, tibialis anterior lifts the foot clear of the ground</td></tr></tbody></table>` }
    ],
    klinik: `<p><b>Plantar fasciitis</b> causes pain under the heel, worst with the first steps in the morning. It is an overload of the attachment of the plantar aponeurosis on the calcaneus. <b>Foot drop</b> is seen as a "slapping" foot at heel strike or a high lift of the knee in the swing phase, so the toes do not drag.</p>`,
    quiz: [
      { q: `How large a part of the gait cycle is stance phase?`, a: [`About 40 %`, `About 50 %`, `About 60 %`, `About 80 %`], r: 2, x: `The stance phase is about 60 % and the swing phase about 40 %.` },
      { q: `What does tibialis anterior do at heel strike?`, a: [`Strongly plantarflexes the foot`, `Lowers the foot softly towards the ground`, `Everts the foot`, `Locks the knee`], r: 1, x: `It works eccentrically and prevents the forefoot from slapping down.` },
      { q: `Which nerve supplies the muscles of the sole?`, a: [`Superficial peroneal nerve`, `Deep peroneal nerve`, `Tibial nerve via the plantar nerves`, `Saphenous nerve`], r: 2, x: `The medial and lateral plantar nerves are branches of the tibial nerve.` },
      { q: `When is the pain typically worst in plantar fasciitis?`, a: [`In the evening after a long day`, `With the first steps in the morning`, `When sitting down and resting`, `Only during the run itself`], r: 1, x: `The aponeurosis tightens with the first steps after rest.` },
      { t: 'sf', q: `A gait cycle for one leg is about 60 % stance phase and 40 % swing phase.`, r: true, x: `The stance phase is divided into heel strike, foot flat, midstance, heel-off and toe-off.` },
      { t: 'sf', q: `At heel strike tibialis anterior lifts the foot concentrically.`, r: false, x: `Tibialis anterior lowers the foot gently, that is eccentrically.` },
      { t: 'raek', q: `Put the steps of the stance phase in order.`, a: [`Heel strike`, `Foot flat`, `Midstance`, `Heel-off`, `Toe-off`], x: `The swing phase follows.` },
      { t: 'par', q: `Match the gait phase with what is working.`, p: [[`Heel strike`, `Tibialis anterior lowers the foot gently`], [`Midstance`, `Gluteus medius keeps the pelvis level`], [`Toe-off`, `Triceps surae and flexor hallucis longus push off`], [`Swing phase`, `Iliopsoas pulls the leg forward`]], x: `In the swing phase tibialis anterior also lifts the foot clear of the ground.` },
      { q: `Which condition causes pain under the heel, worst with the first steps in the morning?`, a: [`Plantar fasciitis`, `Achilles tendon rupture`, `Foot drop`, `Inversion injury`], r: 0, x: `It is an overload of the attachment of the plantar aponeurosis on the calcaneus.` },
      { q: `Which nerves innervate the muscles of the sole of the foot?`, a: [`Medial and lateral plantar nerves`, `Deep peroneal nerve`, `Superficial peroneal nerve`, `Femoral nerve`], r: 0, x: `They are branches of the tibial nerve.` }
    ]
  },
  {
    titel: `Nerves, vessels and clinic`,
    intro: `The sciatic nerve divides into two nerves above the knee. One lies protected at the back of the leg, the other just under the skin at the fibula.`,
    afsnit: [
      { h: `The tibial nerve`, p: `<p>Continues straight down through the popliteal fossa and the calf, supplies all the muscles in the posterior compartment and passes behind the medial malleolus through the tarsal tunnel. Under the foot it divides into the <b>medial and lateral plantar nerves</b>.</p>` },
      { h: `The common peroneal nerve`, p: `<p>Winds around the <b>neck of the fibula</b> just under the skin and divides into the <b>deep peroneal nerve</b> to the anterior compartment and the <b>superficial peroneal nerve</b> to the peroneal muscles and the skin of the dorsum of the foot. Injury causes <b>foot drop</b>: the patient cannot dorsiflex the foot and lifts the knee high to clear the toes.</p>` },
      { h: `The arteries and the pulses`, p: `<p>The <b>popliteal artery</b> divides below the knee into the <b>anterior tibial artery</b> and the <b>posterior tibial artery</b>. The anterior tibial artery continues as the <b>dorsalis pedis artery</b> on the dorsum of the foot, where the pulse is felt lateral to the tendon of extensor hallucis longus. The pulse from the posterior tibial artery is felt behind the medial malleolus.</p>` }
    ],
    klinik: `<p>Always feel the <b>dorsalis pedis and posterior tibial pulses</b> if poor circulation in the leg is suspected. Pressure on the common peroneal nerve at the fibular head, for example from a tight cast or a long time with crossed legs, can cause a temporary foot drop.</p>`,
    quiz: [
      { q: `Where is the common peroneal nerve most exposed?`, a: [`In the popliteal fossa`, `Around the neck of the fibula`, `Behind the medial malleolus`, `In the tarsal tunnel`], r: 1, x: `It lies just under the skin where it winds around the neck of the fibula.` },
      { q: `What is foot drop a sign of?`, a: [`Injury to the tibial nerve at the tarsal tunnel`, `Injury to the peroneal nerve (common or deep)`, `Achilles tendon rupture with absent plantarflexion`, `Fracture of the malleoli with swelling`], r: 1, x: `The muscles of the anterior compartment are paralysed, so the foot cannot be dorsiflexed.` },
      { q: `Where do you feel the dorsalis pedis artery?`, a: [`Behind the medial malleolus, between the tendons and the heel`, `In the popliteal fossa behind the middle of the knee joint`, `On the dorsum of the foot lateral to the tendon of extensor hallucis longus`, `Under the heel at the middle of the calcaneus`], r: 2, x: `The dorsalis pedis artery lies on the dorsum of the foot just lateral to the big toe's extensor tendon.` },
      { q: `Which nerve runs through the tarsal tunnel?`, a: [`Tibial nerve`, `Deep peroneal nerve`, `Sural nerve`, `Saphenous nerve`], r: 0, x: `The tibial nerve passes behind the medial malleolus through the tarsal tunnel.` },
      { t: 'sf', q: `The common peroneal nerve winds around the neck of the fibula just under the skin.`, r: true, x: `That is why pressure there can cause foot drop.` },
      { t: 'sf', q: `The pulse from the posterior tibial artery is felt behind the lateral malleolus.`, r: false, x: `It is felt behind the medial malleolus.` },
      { t: 'par', q: `Match the nerve with what it supplies.`, p: [[`Tibial nerve`, `All muscles in the posterior compartment`], [`Deep peroneal nerve`, `The anterior compartment`], [`Superficial peroneal nerve`, `The peroneal muscles and the skin on the top of the foot`]], x: `The sciatic nerve divides above the knee into the tibial nerve and the common peroneal nerve.` },
      { t: 'raek', q: `Put the path of the artery from the popliteal fossa to the top of the foot in order.`, a: [`Popliteal artery`, `Anterior tibial artery`, `Dorsalis pedis artery`], x: `The pulse is felt on the top of the foot lateral to the tendon of extensor hallucis longus.` },
      { q: `After a long time with crossed legs a patient has a temporary foot drop. Which nerve was compressed?`, a: [`Common peroneal nerve at the fibular head`, `Tibial nerve in the tarsal tunnel`, `Sciatic nerve in the buttock`, `Femoral nerve in the groin`], r: 0, x: `The patient cannot dorsiflex the foot and lifts the knee high to clear the toes.` },
      { q: `Which pulses do you feel when you suspect poor circulation in the leg?`, a: [`Dorsalis pedis and posterior tibial`, `Only the radial artery at the wrist`, `Only the carotid artery in the neck`, `Only the brachial artery at the elbow crease`], r: 0, x: `Always feel them if you suspect poor circulation in the leg.` }
    ]
  }
];
OB.KAPITLER_EN.fod = {
  titel: `Lower leg, foot and ankle`,
  intro: `From the knee to the toes. Ankle sprains, Achilles tendons and foot drop: everything you need to recognise on the sports field and in the clinic.`
};

// ---------- VII. Ryg, bug og hals ----------
OB.LEKTIONER_EN.ryg = [
  {
    titel: `The spine and the vertebrae`,
    intro: `The spine has to carry, move and protect the spinal cord. Each region is built a little differently for its job.`,
    afsnit: [
      { h: `The structure`, p: `<p>7 cervical vertebrae (C), 12 thoracic (T), 5 lumbar (L), the sacrum (5 fused) and the coccyx. Seen from the side, the spine has four curves: <b>lordosis</b> in the neck and lower back and <b>kyphosis</b> in the thoracic spine and sacrum. The curves act like a spring.</p>` },
      { h: `A typical vertebra`, p: `<p>At the front sits the <b>body</b>, which carries the weight. At the back the <b>vertebral arch</b> forms an arch around the vertebral foramen, where the spinal cord runs. From the arch the <b>spinous process</b> projects backwards, two <b>transverse processes</b> to the sides and four <b>articular processes</b>, which form the facet joints with the neighbours.</p>` },
      { h: `The differences between the regions`, p: `<table class="rom"><thead><tr><th>Region</th><th>Characteristics</th></tr></thead><tbody><tr><td>Cervical</td><td>Small bodies, a hole in the transverse process for the vertebral artery. Atlas (C1) has no body, axis (C2) has the dens. A lot of rotation.</td></tr><tr><td>Thoracic</td><td>Articular surfaces for the ribs. Long spinous processes that point downwards. The rib cage limits movement.</td></tr><tr><td>Lumbar</td><td>Large bodies. The facet joints are almost vertical, so there is a lot of flexion and extension, but little rotation.</td></tr></tbody></table>` },
      { h: `Discs and ligaments`, p: `<p>Between the bodies lies an <b>intervertebral disc</b>: a jelly-like core, the <b>nucleus pulposus</b>, surrounded by rings of fibrocartilage, the <b>anulus fibrosus</b>. Ligaments bind the vertebrae together: the <b>anterior and posterior longitudinal ligaments</b> in front of and behind the bodies, the <b>ligamentum flavum</b> between the arches and the interspinous and supraspinous ligaments between the spinous processes.</p>` },
      { h: `The spinal nerves`, p: `<p>There are 31 pairs of spinal nerves. In the neck the nerve exits <b>above</b> the vertebra with the same number (C1–C7), and C8 exits below C7. From the thoracic spine downwards the nerve exits <b>below</b> its vertebra. Each nerve divides into a <b>dorsal ramus</b> to the back and a <b>ventral ramus</b> to the front of the body and the plexuses.</p>` }
    ],
    klinik: `<p><b>Disc herniation</b> most often happens in the lower back between L4–L5 and L5–S1. The nucleus typically pushes backwards and laterally and hits the nerve root that exits one segment further down. A herniation between L4 and L5 therefore most often hits the L5 root. The patient gets radiating pain, sensory disturbances and possibly reduced strength in the area of the root.</p>`,
    quiz: [
      { q: `How many lumbar vertebrae does a human normally have?`, a: [`4`, `5`, `7`, `12`], r: 1, x: `7 cervical, 12 thoracic and 5 lumbar.` },
      { q: `What is the jelly-like core of the disc called?`, a: [`Anulus fibrosus`, `Nucleus pulposus`, `Ligamentum flavum`, `Vertebral body`], r: 1, x: `The nucleus pulposus is surrounded by the anulus fibrosus.` },
      { q: `Which vertebra has no body?`, a: [`Axis (C2)`, `Atlas (C1)`, `C7`, `L5`], r: 1, x: `Atlas is a ring that rests on the dens of the axis.` },
      { q: `Which root is most often hit by a herniation between L4 and L5?`, a: [`L3`, `L4`, `L5`, `S1`], r: 2, x: `A posterolateral herniation hits the root that exits one segment further down.` },
      { t: 'sf', q: `Seen from the side the spine has lordosis in the neck and lower back and kyphosis in the thoracic region and sacrum.`, r: true, x: `The curves act like a spring.` },
      { t: 'sf', q: `The atlas (C1) has a body, but the axis (C2) does not.`, r: false, x: `The atlas has no body, and the axis has the dens.` },
      { t: 'sf', q: `In the neck the spinal nerve exits above the vertebra with the same number.`, r: true, x: `C8 exits below C7, and from the thoracic spine downward the nerve exits below its vertebra.` },
      { t: 'par', q: `Match the ligament with its position.`, p: [[`Anterior and posterior longitudinal ligaments`, `In front of and behind the bodies`], [`Ligamentum flavum`, `Between the arches`], [`Interspinous and supraspinous ligaments`, `Between the spinous processes`]], x: `Ligaments bind the vertebrae together.` },
      { q: `What is the nucleus pulposus?`, a: [`The gelatinous core of the disc`, `The rings of fibrocartilage`, `The ligament in front of the bodies`, `The hole where the spinal cord runs`], r: 0, x: `The rings around the core are called the anulus fibrosus.` },
      { q: `Which nerve root does a prolapse between L4 and L5 most often hit?`, a: [`L5`, `L4`, `S1`, `L3`], r: 0, x: `The core typically pushes backward and laterally and hits the nerve root that exits one segment further down.` },
      { q: `What is the structure B between the two vertebral bodies?`, fig: 'ryg', a: [`Intervertebral disc`, `Ligamentum flavum`, `Transverse process`, `Facet joint`], r: 0, x: `The disc acts as a shock absorber between the vertebrae and has a gelatinous core, the nucleus pulposus.` },
      { q: `What is the backward-pointing bony projection C, which you can feel on the back, called?`, fig: 'ryg', a: [`Spinous process`, `Transverse process`, `Vertebral body`, `Vertebral arch`], r: 0, x: `The spinous process is what you count the vertebrae from when you palpate the back.` },
      { q: `What lies in the canal marked D?`, fig: 'ryg', a: [`The spinal cord and nerve roots`, `The nucleus pulposus`, `The anterior longitudinal ligament`, `The intervertebral disc`], r: 0, x: `The spinal cord and nerve roots lie protected in the vertebral canal.` },
      { q: `What is the large rounded part A at the front of the vertebra called?`, fig: 'ryg', a: [`Vertebral body`, `Spinous process`, `Vertebral arch`, `Vertebral foramen`], r: 0, x: `The vertebral body carries the weight of the body.` }
    ]
  },
  {
    titel: `The back muscles`,
    intro: `The deep muscles of the back lie in layers, from the long and powerful ones to the small ones that control each single segment.`,
    afsnit: [
      { h: `The layers`, p: `<ul><li><b>Superficial</b>: trapezius, latissimus dorsi, rhomboids and levator scapulae. They really belong to the arm and are supplied by other nerves.</li><li><b>Deep</b>, the true back muscles: erector spinae, multifidus, rotatores and, in the neck, splenius and the suboccipital muscles. They are supplied by the <b>dorsal rami</b>.</li></ul>` },
      { h: `Erector spinae`, p: `<p>Three long columns on each side of the spine: <b>iliocostalis</b> laterally, <b>longissimus</b> in the middle and <b>spinalis</b> medially. They extend the back and work all the time when you stand and sit, especially when you bend forward.</p>` },
      { h: `Multifidus and rotatores`, p: `<p>Short muscles that span a few segments. They control the movement between the individual vertebrae and give the brain information about the position of the back. In many people with long-lasting low back pain, <b>multifidus</b> is weaker and partly replaced by fat.</p>` },
      { h: `Quadratus lumborum`, p: `<p>Lies deep in the side of the lower back between the iliac crest, the 12th rib and the lumbar vertebrae. It laterally flexes the lower back and lifts the pelvis to the same side, for example when you walk with a hip that cannot bend.</p>` }
    ],
    klinik: `<p>Most low back pain is <b>non-specific</b>: there is no particular injury that can be pointed to. Here activity and exercise help, while bed rest makes it worse. Always ask about <b>red flags</b>, for example difficulty urinating, sensory disturbances in the saddle area, fever, weight loss or previous cancer.</p>`,
    quiz: [
      { q: `What supplies the deep back muscles?`, a: [`Ventral rami`, `Dorsal rami`, `Accessory nerve`, `Lumbar plexus`], r: 1, x: `The true back muscles are supplied by the posterior branches of the spinal nerves.` },
      { q: `Which column of erector spinae lies laterally?`, a: [`Spinalis`, `Longissimus`, `Iliocostalis`, `Multifidus`], r: 2, x: `From lateral to medial: iliocostalis, longissimus, spinalis.` },
      { q: `Which muscles especially stabilise the individual segment in the lower back?`, a: [`Multifidus muscles`, `Latissimus dorsi`, `Trapezius`, `Rectus abdominis`], r: 0, x: `Multifidus spans a few segments and controls the movement between the vertebrae.` },
      { q: `Which muscle lifts the pelvis to the same side?`, a: [`Rectus abdominis`, `Quadratus lumborum`, `Multifidus`, `Splenius`], r: 1, x: `Quadratus lumborum pulls between the iliac crest and the 12th rib.` },
      { t: 'sf', q: `Trapezius and latissimus dorsi are true back muscles innervated by the dorsal rami.`, r: false, x: `They really belong to the arm and are innervated by other nerves. The true back muscles lie deep.` },
      { t: 'sf', q: `Bed rest makes most non-specific low back pain worse.`, r: true, x: `Here activity and exercise help.` },
      { t: 'par', q: `Match the muscle with its function.`, p: [[`Erector spinae`, `Extends the back and works all the time`], [`Multifidi and rotatores`, `Control the movement between the individual vertebrae`], [`Quadratus lumborum`, `Laterally flexes the lower back and lifts the pelvis`]], x: `In many people with long-lasting low back pain the multifidus is weaker.` },
      { t: 'raek', q: `Put the erector spinae columns in order from lateral to medial.`, a: [`Iliocostalis`, `Longissimus`, `Spinalis`], x: `They are three long columns on each side of the spine.` },
      { q: `Which of these is a red flag in low back pain?`, a: [`Sensory disturbance in the perineum`, `Stiffness in the morning for a few minutes`, `Tiredness after a long day`, `Soreness after a new workout`], r: 0, x: `Other red flags are trouble urinating, fever, weight loss and previous cancer.` }
    ]
  },
  {
    titel: `The abdominal wall and deep stability`,
    intro: `Four abdominal muscles in three layers. Together with the diaphragm, the pelvic floor and multifidus they form a pressure vessel that stiffens the lower back.`,
    afsnit: [
      { h: `The four abdominal muscles`, p: `<ul><li><b>Rectus abdominis</b> runs vertically on each side of the linea alba and is divided by tendinous intersections: the "six-pack".</li><li><b>External oblique</b> is the outermost layer. The fibres run forward and downward, like hands in pockets.</li><li><b>Internal oblique</b> lies beneath, with fibres perpendicular to the external oblique.</li><li><b>Transversus abdominis</b> is innermost, with horizontal fibres like a corset.</li></ul><p>The aponeuroses from the three flat muscles form the <b>rectus sheath</b> around rectus and meet in the <b>linea alba</b>.</p>` },
      { h: `Rotation with the oblique muscles`, p: `<p>When you turn the upper body to the right, the <b>left external oblique</b> works together with the <b>right internal oblique</b>. The external oblique rotates to the opposite side, the internal to the same side.</p>` },
      { h: `The pressure vessel`, p: `<p>The abdominal cavity is closed by the <b>diaphragm</b> above, the <b>pelvic floor</b> below, <b>transversus abdominis</b> around and <b>multifidus</b> behind. When they tense at the same time, the pressure in the abdominal cavity rises and the lower back is stiffened, for example when you lift something heavy.</p>` }
    ],
    klinik: `<p><b>Inguinal hernia</b>: bowel is pushed out through the inguinal canal (indirect) or through the abdominal wall right next to it (direct). <b>Rectus diastasis</b> after pregnancy is a widening of the linea alba between the two recti. <b>Pelvic floor training</b> is used for incontinence and after childbirth.</p>`,
    quiz: [
      { q: `Which abdominal muscle is innermost?`, a: [`External oblique`, `Internal oblique`, `Transversus abdominis`, `Rectus abdominis`], r: 2, x: `From the outside: external, internal, transversus.` },
      { q: `Which direction do the fibres of the external oblique run?`, a: [`Horizontal`, `Vertical`, `Forward and downward`, `Forward and upward`], r: 2, x: `Like hands in pockets: forward and downward.` },
      { q: `You turn the upper body to the right. Which external oblique works?`, a: [`The right`, `The left`, `Both`, `Neither`], r: 1, x: `The external oblique rotates to the opposite side.` },
      { q: `What closes the abdominal cavity below?`, a: [`Diaphragm`, `The pelvic floor`, `Transversus abdominis`, `Quadratus lumborum`], r: 1, x: `The pelvic floor with levator ani is the floor of the abdominal cavity.` },
      { t: 'sf', q: `The external oblique has fibres running forward and downward, like hands in pockets.`, r: true, x: `The internal oblique has fibres at right angles to the external.` },
      { t: 'sf', q: `Transversus abdominis lies outermost and has vertical fibres.`, r: false, x: `It lies innermost with horizontal fibres like a corset.` },
      { t: 'raek', q: `Put the flat abdominal muscles in order from outermost to innermost.`, a: [`External oblique`, `Internal oblique`, `Transversus abdominis`], x: `The aponeuroses form the rectus sheath and meet in the linea alba.` },
      { t: 'par', q: `Match the abdominal muscle with the direction of its fibres.`, p: [[`External oblique`, `Forward and downward, like hands in pockets`], [`Internal oblique`, `At right angles to the external`], [`Transversus abdominis`, `Horizontal, like a corset`], [`Rectus abdominis`, `Vertical on each side of the linea alba`]], x: `The rectus is divided by tendinous intersections: the six-pack.` },
      { q: `Which muscles work together when you turn the upper body to the right?`, a: [`Left external oblique and right internal oblique`, `Right external oblique and left internal oblique`, `Both external obliques`, `Both internal obliques`], r: 0, x: `The external rotates to the opposite side, the internal to the same side.` },
      { q: `What bounds the pressure chamber that stiffens the lower back?`, a: [`Diaphragm, pelvic floor, transversus and multifidi`, `Rectus abdominis, latissimus and trapezius`, `Only the two oblique abdominal muscles`, `Quadratus lumborum and psoas alone`], r: 0, x: `When they are tensed at the same time, the pressure in the abdominal cavity rises.` }
    ]
  },
  {
    titel: `The neck`,
    intro: `The neck carries a head of about five kilos and can turn it almost 90° to each side. It takes both mobile joints and precise muscle control.`,
    afsnit: [
      { h: `The upper neck joints`, p: `<p>Between the skull and atlas most of the <b>nodding</b> movement takes place. Between atlas and axis, where atlas rotates around the dens, about <b>half of the neck's rotation</b> takes place. The dens is held in place by the <b>transverse ligament of the atlas</b>.</p>` },
      { h: `The muscles`, p: `<ul><li><b>Sternocleidomastoid</b>: on one side, lateral flexion to the same side and rotation to the opposite side.</li><li><b>Scalenes</b>: lift the two uppermost ribs and laterally flex.</li><li><b>Longus colli and capitis</b>: the deep neck flexors, which stabilise the cervical spine.</li><li><b>Splenius</b> and the <b>suboccipital muscles</b>: extend and rotate the head.</li><li>The <b>upper part of trapezius</b> and <b>levator scapulae</b> connect the neck to the shoulder.</li></ul>` },
      { h: `The cervical plexus and the phrenic nerve`, p: `<p>The roots C1–C4 form the cervical plexus to the muscles and skin of the neck. The most important branch is the <b>phrenic nerve</b> (C3–C5) to the diaphragm. The brachial plexus and the subclavian artery pass out between <b>scalenus anterior and medius</b>.</p>` }
    ],
    klinik: `<p><b>Whiplash</b> after a rear-end collision gives neck pain and stiffness. Training of the deep neck flexors is often part of the rehabilitation. In <b>cervical radiculopathy</b> the pain radiates into the arm. <b>Spurling's test</b> (extension, lateral flexion and pressure down towards the symptomatic side) can provoke the pain.</p>`,
    quiz: [
      { q: `Where does about half of the neck's rotation take place?`, a: [`Between the skull and atlas`, `Between atlas and axis`, `Between C5 and C6`, `Between C7 and T1`], r: 1, x: `Atlas rotates around the dens of the axis.` },
      { q: `You turn the head to the left. Which sternocleidomastoid works?`, a: [`The left`, `The right`, `Both`, `Neither`], r: 1, x: `Sternocleidomastoid rotates the head to the opposite side.` },
      { q: `Which roots form the phrenic nerve?`, a: [`C1–C3`, `C3–C5`, `C5–C7`, `C7–T1`], r: 1, x: `"C3, 4 and 5 keep the diaphragm alive."` },
      { q: `What passes out between scalenus anterior and medius?`, a: [`The phrenic nerve`, `The brachial plexus and the subclavian artery`, `The internal jugular vein`, `The accessory nerve`], r: 1, x: `The so-called scalene gap. Tight conditions here can cause thoracic outlet syndrome.` },
      { t: 'sf', q: `About half of the rotation of the neck takes place between the atlas and the axis.`, r: true, x: `The atlas turns around the dens, which is held in place by the transverse ligament of the atlas.` },
      { t: 'sf', q: `The phrenic nerve comes from the roots C6–C8.`, r: false, x: `The phrenic nerve comes from C3–C5 and supplies the diaphragm.` },
      { t: 'par', q: `Match the neck muscle with its function.`, p: [[`Sternocleidomastoid`, `Lateral flexion to the same side and rotation to the opposite side`], [`Scalenes`, `Lift the two upper ribs and laterally flex`], [`Longus colli and capitis`, `Deep neck flexors that stabilise the cervical spine`]], x: `Training of the deep neck flexors is often part of rehabilitation after whiplash.` },
      { q: `What holds the dens in place?`, a: [`Transverse ligament of the atlas`, `Ligamentum flavum`, `Supraspinous ligament`, `Anterior longitudinal ligament`], r: 0, x: `The atlas turns around the dens.` },
      { q: `Pain radiates to the arm in cervical radiculopathy. Which test can provoke the pain?`, a: [`Spurling's test`, `Lasègue's test`, `Thomas' test`, `Thompson's test`], r: 0, x: `Spurling's test is extension, lateral flexion and downward pressure toward the symptomatic side.` },
      { q: `What passes between scalenus anterior and medius?`, a: [`Brachial plexus and subclavian artery`, `Phrenic nerve and carotid artery`, `Spinal cord and vertebral artery`, `Cervical plexus and jugular vein`], r: 0, x: `The roots C1–C4 form the cervical plexus, which lies elsewhere.` }
    ]
  }
];
OB.KAPITLER_EN.ryg = {
  titel: `Back, abdomen and neck`,
  intro: `The spine, the back muscles, the abdominal wall and the neck. Back and neck pain are among the most common reasons people see a physiotherapist.`
};
