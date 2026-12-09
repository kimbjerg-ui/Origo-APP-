// Origo · English version of chapter X (Pathology). Translation of data/patologi.js, merged on top of the Danish lessons when the language is English.
// HLR figures checked against sundhed.dk / Dansk Råd for Genoplivning; hand hygiene against WHO and SSI. The rest is written by Origo: check against your own teaching.
OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
OB.LEKTIONER_EN.patologi = [
  {
    titel: `Inflammation`,
    intro: `When you sprain an ankle it becomes red, warm and swollen. That is not the injury itself, but the body's response to it.`,
    afsnit: [
      { h: `A defence, not a fault`, p: `<p><b>Inflammation</b> is the body's immediate response to injury or infection. It has to remove the cause, clear away dead cells and prepare the tissue for healing. It is therefore necessary, and only becomes a problem when it is too strong or lasts too long.</p>` },
      { h: `What happens`, p: `<ol><li>Damaged cells and <b>mast cells</b> release signalling substances, including <b>histamine</b>.</li><li>The vessels in the area <b>dilate</b>, and their walls become <b>more permeable</b>.</li><li>Fluid and proteins seep out into the tissue and cause swelling.</li><li><b>Neutrophil granulocytes</b> arrive first and eat bacteria and debris (<b>phagocytosis</b>). Later <b>monocytes</b> arrive, become <b>macrophages</b> and continue the clean-up.</li></ol>` },
      { h: `The five cardinal signs`, p: `<table class="rom"><thead><tr><th>Sign</th><th>Means</th><th>Caused by</th></tr></thead><tbody><tr><td>Rubor</td><td>Redness</td><td>More blood in the dilated vessels</td></tr><tr><td>Calor</td><td>Heat</td><td>Increased blood flow</td></tr><tr><td>Tumor</td><td>Swelling</td><td>Fluid and cells in the tissue</td></tr><tr><td>Dolor</td><td>Pain</td><td>Pressure and signalling substances affect nerve endings</td></tr><tr><td>Functio laesa</td><td>Reduced function</td><td>Pain and swelling make the area difficult to use</td></tr></tbody></table>` },
      { h: `Acute and chronic`, p: `<p><b>Acute inflammation</b> starts within minutes and lasts hours to days. <b>Chronic inflammation</b> lasts weeks to months, and macrophages and lymphocytes are prominent. Persistent inflammation can cause tissue damage and increased formation of scar tissue. Inflammation can also be <b>systemic</b>, and then you feel fever and tiredness and a blood test shows raised <b>CRP</b> and more white blood cells.</p>` },
      { h: `Tendon pain is not always inflammation`, p: `<p>Long-lasting tendon pain, e.g. in the Achilles tendon, is most often called <b>tendinopathy</b> and not tendinitis. This is because the changes in the tendon are mostly about altered structure and load, not a classic inflammatory reaction. This matters for how you treat it.</p>` }
    ],
    klinik: `<p>In acute injuries inflammation is necessary for healing. That is why it is recommended today to avoid prolonged rest and instead load gradually. Many use the principles <b>PEACE &amp; LOVE</b> (Dubois and Esculier, British Journal of Sports Medicine, 2019): PEACE covers acute care, and LOVE covers later management, including gradual loading. The authors suggest that anti-inflammatory drugs may interfere with tissue repair. Because pain relievers of the NSAID type dampen inflammation, there is disagreement about how early and how much they should be used (see lesson V). Ask your teachers which model you should use.</p>`,
    quiz: [
      { q: `Which substance do mast cells mainly release in an acute injury?`, a: [`Insulin`, `Histamine`, `Adrenaline`, `Collagen`], r: 1, x: `Histamine dilates the vessels and makes their walls more permeable.` },
      { q: `What does the sign "calor" mean?`, a: [`Redness`, `Pain`, `Heat`, `Swelling`], r: 2, x: `Calor is heat, because the area receives more blood.` },
      { q: `Which cells typically arrive at the injury site first?`, a: [`Neutrophil granulocytes`, `Macrophages`, `Fibroblasts`, `Red blood cells`], r: 0, x: `Neutrophils arrive first. Macrophages appear later and continue the clean-up.` },
      { q: `Why does swelling (tumor) occur?`, a: [`The muscles contract`, `Fluid and cells seep out of more permeable vessels`, `New collagen forms immediately`, `Lymph flow stops completely`], r: 1, x: `Increased permeability lets fluid and proteins pass out into the tissue.` },
      { q: `Case: A patient has had pain in the Achilles tendon for four months, with no signs of acute inflammation. Which term is most precise?`, a: [`Acute inflammation`, `Tendinopathy`, `Necrosis`, `Systemic infection`], r: 1, x: `Long-lasting tendon pain is most often tendinopathy, where the structure of the tendon has changed, more than a classic inflammation.` }
    ]
  },
  {
    titel: `How tissue heals`,
    intro: `After the inflammation the body starts to build. What it builds depends on the tissue, and on how you load it.`,
    afsnit: [
      { h: `The four phases`, p: `<ol><li><b>Haemostasis</b> (minutes to hours): the vessels constrict, platelets and fibrin form a plug.</li><li><b>Inflammation</b> (the first ~3-4 days): neutrophils and macrophages clean the wound area.</li><li><b>Proliferation</b> (from about day 3 and up to about 3 weeks): <b>fibroblasts</b> produce collagen (type III), new vessels grow in, and <b>granulation tissue</b> fills the area.</li><li><b>Remodelling</b> (weeks to up to a year): collagen type III is replaced by the stronger type I, and the fibres align with the load.</li></ol><p>The phases overlap. The time ranges are approximate.</p>` },
      { h: `Scar tissue`, p: `<p>Scar tissue is real tissue, but it is rarely identical to the original. It has fewer elastic fibres and is less flexible. Scar tissue gets stronger over time, especially if it is loaded appropriately during remodelling.</p>` },
      { h: `Healing in different tissues`, p: `<ul><li><b>Bone</b> heals well and with new bone: haematoma, soft callus, hard callus and remodelling. It typically takes weeks to months.</li><li><b>Tendons and ligaments</b> heal slowly because they have a low blood supply. The result is often scar tissue.</li><li><b>Muscle</b> can regenerate from <b>satellite cells</b>, but large injuries also give scar tissue.</li><li><b>Articular cartilage</b> has almost no vessels and heals poorly.</li></ul>` },
      { h: `Primary and secondary healing`, p: `<p>In <b>primary healing</b> the wound edges lie close together, e.g. a sutured incision, and this gives a small scar. In <b>secondary healing</b> the wound is open and fills from below with granulation tissue. This takes longer and gives a larger scar.</p>` },
      { h: `What delays healing`, p: `<p>High age, smoking, diabetes, poor blood supply, poor nutrition (especially protein), infection in the wound and cortisone treatment. You can never ignore these when planning rehabilitation.</p>` }
    ],
    klinik: `<p>Load controls how the tissue is rebuilt. Too little load gives a weak and disorganised tissue, and too much too early can repeat the injury. That is why rehabilitation is built up gradually, and pain is used as a guide.</p>`,
    quiz: [
      { q: `Which phase comes after haemostasis?`, a: [`Remodelling`, `Proliferation`, `Inflammation`, `Apoptosis`], r: 2, x: `The order is haemostasis, inflammation, proliferation and remodelling.` },
      { q: `Which cell type produces collagen in the proliferation phase?`, a: [`Neutrophil granulocytes`, `Fibroblasts`, `Mast cells`, `Platelets`], r: 1, x: `Fibroblasts produce collagen and build the granulation tissue.` },
      { q: `What happens to the collagen in the remodelling phase?`, a: [`Type I is replaced by type III`, `Type III is replaced by type I`, `It is broken down completely`, `It does not change`], r: 1, x: `The quickly formed type III is gradually replaced by the stronger type I.` },
      { q: `Which tissue heals worst because it has almost no blood vessels?`, a: [`Bone`, `Skin`, `Articular cartilage`, `Muscle`], r: 2, x: `Articular cartilage has no blood supply of its own and therefore heals poorly.` },
      { q: `Case: Your patient is 74, smokes and has diabetes. What should you expect about wound healing?`, a: [`It is faster than normal`, `It may be slower`, `Age does not matter`, `Only smoking matters`], r: 1, x: `Age, smoking and diabetes all delay healing, and they can add up.` }
    ]
  },
  {
    titel: `Cell injury and tissue injuries`,
    intro: `Injuries can affect cells, tissues and whole joints. Here you see what happens and what you should look out for.`,
    afsnit: [
      { h: `What damages cells?`, p: `<p>Lack of oxygen (<b>hypoxia</b> or <b>ischaemia</b>), mechanical force, heat and cold, chemicals and infection. The cell membrane and energy production are vulnerable, and when the pumps fail the cell swells.</p>` },
      { h: `Reversible and irreversible injury`, p: `<p>In <b>reversible injury</b> the cell can recover if the cause is removed in time. In <b>irreversible injury</b> the membrane ruptures and the cell dies. What matters is the size and duration of the injury. Heart muscle cells tolerate only short oxygen deprivation.</p>` },
      { h: `Necrosis and apoptosis`, p: `<p><b>Necrosis</b> is unplanned cell death in which the contents leak out and trigger inflammation. <b>Apoptosis</b> is planned, controlled cell death and is a normal part of tissue renewal, without inflammation. An <b>infarct</b> is an area of necrosis because the blood supply has stopped.</p>` },
      { h: `Typical injuries in the musculoskeletal system`, p: `<ul><li><b>Contusion</b>: blunt force causes bleeding in muscle.</li><li><b>Strain</b>: injury to muscle or tendon.</li><li><b>Sprain</b>: injury to a ligament.</li><li><b>Dislocation</b>: the joint is out of place. <b>Subluxation</b>: partly out of place.</li><li><b>Fracture</b>: broken bone.</li></ul><p>Both strains and sprains are often graded as <b>grade 1</b> (few fibres torn), <b>grade 2</b> (partly torn) and <b>grade 3</b> (completely torn).</p>` },
      { h: `Red flags`, p: `<p>Some signs require you to act quickly: severe pain that is out of proportion to the injury, cold and pale skin, missing pulse or sensation in the limb, signs of fracture or marked swelling after a blow. If you suspect <b>compartment syndrome</b> the patient needs urgent assessment. Here the pressure in a muscle compartment rises so that the blood supply is threatened.</p>` }
    ],
    klinik: `<p>With a sprained ankle you examine the stability of the ligaments and assess the grade. If there are signs of fracture, e.g. pain on pressing the malleoli or inability to bear weight on the foot, the patient must be referred for an X-ray. Remember to check sensation and circulation in the foot.</p>`,
    quiz: [
      { q: `What is the difference between a strain and a sprain?`, a: [`A strain affects ligaments, a sprain affects muscle`, `A strain affects muscle or tendon, a sprain affects ligaments`, `Both affect bone`, `There is no difference`], r: 1, x: `A strain is muscle or tendon, a sprain is ligament.` },
      { q: `What characterises necrosis?`, a: [`Planned cell death without inflammation`, `Unplanned cell death that triggers inflammation`, `Cell division`, `Healing with scar tissue`], r: 1, x: `In necrosis the contents of the cell leak out, and this triggers inflammation.` },
      { q: `What is apoptosis?`, a: [`Planned cell death`, `Inflammation`, `A broken bone`, `Oxygen deprivation in the heart`], r: 0, x: `Apoptosis is controlled cell death as part of the normal renewal of tissue.` },
      { q: `What does grade 3 mean in a ligament injury?`, a: [`A few fibres are torn`, `The ligament is partly torn`, `The ligament is completely torn`, `The ligament is undamaged`], r: 2, x: `Grade 3 is a complete rupture.` },
      { q: `Case: After a blow to the lower leg a patient has severe pain out of proportion to the injury, and the leg is hard and tense. What is most important to consider?`, a: [`Ordinary tiredness`, `Compartment syndrome and urgent assessment`, `Heat treatment`, `More exercise today`], r: 1, x: `Pain out of proportion and a tense leg are red flags for compartment syndrome. The patient must be assessed urgently.` }
    ]
  },
  {
    titel: `Infection and hygiene`,
    intro: `You will touch many people every day. That makes hand hygiene one of the most important skills in the profession.`,
    afsnit: [
      { h: `Microorganisms`, p: `<p><b>Bacteria</b>, <b>viruses</b>, <b>fungi</b> and <b>parasites</b> can cause infection. It is important to distinguish bacteria from viruses, because <b>antibiotics work against bacteria, not viruses</b>. Overuse of antibiotics leads to <b>resistance</b>, where bacteria can no longer be fought with the medicine.</p>` },
      { h: `The chain of infection`, p: `<p>For infection to occur, all five links must be present: <b>source</b>, <b>exit</b> from the source, <b>transmission</b>, <b>entry</b> into the recipient and a <b>susceptible person</b>. If one link is broken, the infection stops.</p>` },
      { h: `Routes of transmission`, p: `<ul><li><b>Contact transmission</b>, direct or indirect, e.g. via hands, equipment and surfaces. This is the most important route in healthcare.</li><li><b>Droplet transmission</b> through coughing and sneezing, over short distances.</li><li><b>Airborne transmission</b> via very small particles that stay suspended for a long time.</li><li><b>Faecal-oral transmission</b> from faeces to mouth, e.g. in vomiting illness.</li><li><b>Blood-borne transmission</b>, e.g. from a needle-stick with a contaminated needle.</li></ul>` },
      { h: `The body's defence`, p: `<p>The skin and mucous membranes are the first line of defence. Next come the non-specific defence (inflammation, phagocytes) and the specific defence with lymphocytes and antibodies. Older people, the sick and patients with wounds or reduced immune defence are the most susceptible.</p>` },
      { h: `Hand hygiene`, p: `<p>WHO's <b>five moments</b> tell you when your hands must be clean:</p><ol><li>Before touching the patient.</li><li>Before a clean procedure, e.g. touching a wound.</li><li>After risk of contact with body fluids.</li><li>After touching the patient.</li><li>After touching the patient's surroundings.</li></ol><p>For hands that are not visibly soiled, use <b>hand rub</b> (alcohol-based) for 20–30 seconds until dry. If the hands are visibly soiled, wash them with soap and water. With suspected vomiting illness (norovirus) or <i>Clostridioides difficile</i> you also wash with soap and water. Gloves do not replace hand hygiene, and natural nails should be kept short.</p>` }
    ],
    klinik: `<p>In physiotherapy you touch many patients, training equipment and treatment couches. Hand hygiene before and after each patient and wiping couches and equipment between patients is the foundation. Do not train patients with suspected contagious disease together with others.</p>`,
    quiz: [
      { q: `What do antibiotics work against?`, a: [`Viruses`, `Bacteria`, `Both viruses and bacteria`, `Allergy`], r: 1, x: `Antibiotics work against bacteria, not viruses.` },
      { q: `What is the most important route of transmission in healthcare?`, a: [`Contact transmission via hands`, `Airborne transmission`, `Transmission via water`, `Transmission via animals`], r: 0, x: `Hands are the most important route for transmission between patients and staff.` },
      { q: `How long do you normally rub your hands with hand rub?`, a: [`5 seconds`, `10 seconds`, `20–30 seconds`, `3 minutes`], r: 2, x: `Hand rub is rubbed in until the hands are dry, and this takes 20–30 seconds.` },
      { q: `When should you wash your hands with soap and water instead of using hand rub?`, a: [`Always`, `When the hands are visibly soiled or with e.g. norovirus`, `Never`, `Only after lunch`], r: 1, x: `With visible dirt and with suspected norovirus or C. difficile, soap and water work better.` },
      { q: `Case: You have just taken off gloves after examining a patient's wound. What do you do?`, a: [`Nothing, the gloves protected you`, `Perform hand hygiene once the gloves are off`, `Wait until the end of the day`, `Dry your hands on your coat`], r: 1, x: `Gloves do not replace hand hygiene. You must perform hand hygiene once the gloves are off.` }
    ]
  },
  {
    titel: `General pharmacology`,
    intro: `Your patients take medicine. This affects both how they respond to exercise and what you need to look out for.`,
    afsnit: [
      { h: `Basic concepts`, p: `<p>A <b>medicine</b> contains an <b>active substance</b> that gives the effect. The same active substance can be sold under several brand names. <b>Pharmacokinetics</b> is what the body does to the medicine. <b>Pharmacodynamics</b> is what the medicine does to the body.</p>` },
      { h: `ADME`, p: `<ul><li><b>Absorption</b>: uptake into the blood. Depends on the route of administration.</li><li><b>Distribution</b>: spread in the body.</li><li><b>Metabolism</b>: conversion, especially in the liver.</li><li><b>Excretion</b>: elimination, especially via the kidneys.</li></ul><p>The <b>half-life</b> is the time it takes for the concentration in the blood to halve. It determines how often the medicine must be given. The <b>therapeutic window</b> is the range between the lowest effective and the toxic level.</p>` },
      { h: `Routes of administration`, p: `<p>By mouth (<b>oral</b>), under the tongue (<b>sublingual</b>), inhaled (<b>inhalation</b>), through the skin (<b>transdermal</b>, e.g. a patch), as an <b>injection</b> (into a vein, under the skin or into a muscle) and locally on the skin. Medicine taken by mouth must first pass the gut and liver, and some of the active substance is lost (<b>first pass</b>).</p>` },
      { h: `Effect on the body`, p: `<p>Many medicines work by binding to <b>receptors</b>. An <b>agonist</b> activates the receptor, and an <b>antagonist</b> blocks it. Adverse effects occur when a medicine acts at places other than the intended one, or when the dose is too high.</p>` },
      { h: `Medicines you meet most often`, p: `<ul><li><b>NSAIDs</b> (e.g. ibuprofen) inhibit the production of prostaglandins. This dampens pain and inflammation. Adverse effects are stomach ulcer, reduced kidney function and increased risk of cardiovascular disease and raised blood pressure.</li><li><b>Paracetamol</b> relieves pain and reduces fever. Overdose can cause serious liver damage, so the recommended daily dose must not be exceeded.</li><li><b>Opioids</b> (e.g. morphine) are strong pain relievers. The most common adverse effects are nausea and constipation. The biggest risk in overdose is reduced breathing.</li><li><b>Blood pressure medicines</b>, especially <b>beta blockers</b>, keep the heart rate down and make heart rate a poor guide to exercise intensity.</li><li><b>Blood thinners</b> give an increased tendency to bleeding, and minor bleeding in skin and mucous membranes is common.</li></ul>` },
      { h: `Older people and several medicines`, p: `<p>In older people the kidneys and liver are often reduced, and many take several medicines at the same time (<b>polypharmacy</b>). This increases the risk of adverse effects and interactions.</p>` }
    ],
    klinik: `<p>As a physiotherapist you do not prescribe medicine, but you must know what the patient takes and how it can affect exercise, balance and bleeding. Ask about medicines, and refer to a doctor or pharmacy if you are in doubt.</p>`,
    quiz: [
      { q: `What does "pharmacokinetics" cover?`, a: [`What the medicine does to the body`, `What the body does to the medicine`, `The price of the medicine`, `The colour of the medicine`], r: 1, x: `Pharmacokinetics is about absorption, distribution, metabolism and excretion.` },
      { q: `What does E stand for in ADME?`, a: [`Effect`, `Elimination via the liver`, `Excretion`, `Enzyme`], r: 2, x: `E stands for excretion, i.e. elimination, especially via the kidneys.` },
      { q: `What does an agonist do?`, a: [`Blocks the receptor`, `Activates the receptor`, `Breaks down the receptor`, `Removes the active substance`], r: 1, x: `The agonist activates the receptor, while an antagonist blocks it.` },
      { q: `Why is heart rate a poor guide for a patient on beta blockers?`, a: [`The medicine raises the heart rate`, `The medicine keeps the heart rate down`, `The medicine makes the heart rate irregular`, `The heart rate cannot be measured`], r: 1, x: `Use e.g. the Borg scale instead to control intensity.` },
      { q: `Which risk is greatest with NSAIDs?`, a: [`Stomach ulcer and reduced kidney function`, `Hair loss`, `Constipation as the main problem`, `No risks`], r: 0, x: `NSAIDs can cause stomach ulcer, kidney effects and increase the risk of cardiovascular disease.` },
      { q: `Case: Your patient is 80 and takes six different medicines. She feels dizzy when she stands up. What is reasonable to consider?`, a: [`It is only due to age`, `An adverse effect or interaction between medicines`, `She should exercise harder`, `Nothing can be done`], r: 1, x: `Polypharmacy increases the risk of adverse effects and interactions, and blood pressure medicines can cause dizziness. Inform the patient's doctor.` }
    ]
  },
  {
    titel: `Cardiopulmonary resuscitation`,
    intro: `Cardiac arrest can strike anyone, even in a gym. The first minutes decide a great deal, and you must be able to act.`,
    afsnit: [
      { h: `What is a cardiac arrest?`, p: `<p>In <b>cardiac arrest</b> the heart stops pumping blood around, and the person loses consciousness. Without help the brain dies within a few minutes. Quick cardiopulmonary resuscitation (<b>CPR</b>) and a <b>defibrillator</b> (AED) markedly increase survival.</p>` },
      { h: `Four actions`, p: `<ol><li><b>Look and shake</b>: if the person does not respond to speech and a shake of the shoulders, there is cause for concern.</li><li><b>Call 112</b> and put the phone on speaker, if the person is not breathing normally.</li><li><b>Give chest compressions</b>: lower half of the breastbone, <b>5–6 cm deep</b>, <b>100–120 compressions per minute</b>. Let the chest rise fully between compressions.</li><li><b>Fetch a defibrillator</b>, switch it on and follow the voice. Anyone can use it.</li></ol>` },
      { h: `Rescue breaths`, p: `<p>If you have learned it and are able to, give <b>2 rescue breaths</b> after every <b>30 compressions</b>. The ratio is 30:2, and interruptions in the chest compressions must be as short as possible. If you are unsure, or have not learned it, you give only chest compressions without pause.</p>` },
      { h: `Who can help`, p: `<p>Chest compressions are hard work, so take turns every two minutes if there are several of you. Do not spend time moving the person unnecessarily. Continue until help takes over or the person starts to respond.</p>` },
      { h: `Prevention`, p: `<p>Many cardiac arrests happen suddenly, but there are warning signs: chest pain, breathlessness, dizziness or fainting during exertion. Stop the exercise and call for help if you see such signs.</p>` }
    ],
    klinik: `<p>If you work in a clinic or a fitness centre, you must know where the nearest defibrillator is and how to call 112. Patients with cardiovascular disease often train with you. Practise CPR on a manikin, and take the course if it is offered.</p><p class="mut small">The guidelines are updated regularly. Check the current guidance from the Danish Resuscitation Council.</p>`,
    quiz: [
      { q: `What is the ratio of compressions to rescue breaths in basic CPR for adults?`, a: [`15:2`, `30:2`, `5:1`, `60:4`], r: 1, x: `The ratio is 30 compressions to 2 rescue breaths.` },
      { q: `How deep should the compressions be in an adult?`, a: [`2–3 cm`, `5–6 cm`, `8–9 cm`, `10 cm`], r: 1, x: `Press 5–6 cm deep, but no deeper.` },
      { q: `How fast should you give chest compressions?`, a: [`60–80 per minute`, `100–120 per minute`, `150–180 per minute`, `As fast as possible`], r: 1, x: `The rate is 100–120 compressions per minute.` },
      { q: `What should you do if a defibrillator is nearby?`, a: [`Wait for the ambulance`, `Fetch it, switch it on and follow the voice`, `Only use it if you are a doctor`, `Switch it off again`], r: 1, x: `Anyone can use a defibrillator. It assesses by itself whether a shock should be given.` },
      { q: `Case: A patient faints during exercise and does not respond when spoken to. What do you do first?`, a: [`Wait and see if he wakes up`, `Shake his shoulders, call for help and call 112`, `Give water`, `Lift his legs and leave`], r: 1, x: `If the person does not respond, you call 112, start chest compressions and have a defibrillator fetched.` }
    ]
  }
];

OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { patologi: {
  titel: 'Pathology and pharmacology',
  intro: 'What happens when tissue is injured and heals, and how do you protect patients and yourself? You will also find basic pharmacology and cardiopulmonary resuscitation here.'
} });
