// Origo · Kapitel XXXIV: Hæmostase og klinisk biokemi. Tekst og tegninger: Origo, skrevet til dette kapitel. Dansk og engelsk skrives samlet.
// Faglig reference (intet kopieret): Lex (hæmostase, blodkoagulation, nyrefunktionstest, kreatinin-clearance), Sundhed.dk (INR, blødningstendens, kreatinin, eGFR, kronisk nyresygdom med stadier). Ingen tekst fra OpenStax.
// Kapitlet er undervisning, ikke diagnostik eller behandlingsvejledning. Doser og INR-mål fastsættes af læge efter lokale retningslinjer.
(function () {
  const t = (da, en) => ({ __t: [da, en] });
  const pick = (v, i) => Array.isArray(v) ? v.map(x => pick(x, i)) : v && v.__t ? v.__t[i] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, i)])) : v;
  Object.assign(OB.PLANCHER, {
    'd-haemostase': { t: 'Hæmostase: at stoppe en blødning', d: 'Karsammentrækning, blodpladeprop, koagulationskaskade og fibrinolyse.', src: 'img/d-haemostase.svg' },
    'd-koag': { t: 'Koagulationsprøver og blødningstendens', d: 'Trombocyttal, INR, APTT og fibrinogen.', src: 'img/d-koag.svg' },
    'd-nyrekem': { t: 'Nyrefunktion i blodprøver', d: 'Kreatinin, eGFR og stadier af kronisk nyresygdom.', src: 'img/d-nyrekem.svg' }
  });
  const LES = [
    { nr: 'I', min: 10, plancher: ['d-haemostase'],
      titel: t('Hæmostase og koagulationskaskaden', 'Haemostasis and the coagulation cascade'),
      intro: t('Når et blodkar beskadiges, skal blødningen stoppes hurtigt, men proppen må ikke lukke karret. Her ser du, hvordan kroppen balancerer det.', 'When a blood vessel is damaged the bleeding must stop quickly, but the clot must not block the vessel. Here you see how the body balances this.'),
      afsnit: [
        { h: t('Tre trin', 'Three steps'),
          p: t('<p>Hæmostase er de mekanismer, der standser en blødning efter en karskade. Den har tre trin: <b>vasokonstriktion</b> (karret trækker sig sammen), <b>primær hæmostase</b> (blodpladerne sætter sig fast på det blottede væv og danner en midlertidig prop) og <b>sekundær hæmostase</b> (koagulation, der stabiliserer proppen med fibrin). Endotelet i karrene hæmmer normalt blodpropdannelse, så det kun sker, hvor der er skade.</p>',
               '<p>Haemostasis is the set of mechanisms that stop bleeding after vessel injury. It has three steps: <b>vasoconstriction</b> (the vessel contracts), <b>primary haemostasis</b> (platelets stick to the exposed tissue and form a temporary plug) and <b>secondary haemostasis</b> (coagulation, which stabilises the plug with fibrin). The endothelium of the vessels normally inhibits clot formation, so it happens only where there is damage.</p>') },
        { h: t('Koagulationskaskaden', 'The coagulation cascade'),
          p: t('<p>Koagulationsfaktorerne aktiveres trinvist, så aktivering af én faktor aktiverer den næste. De nummereres med romertal (FX læses "faktor ti"). Den <b>eksterne vej</b> starter med vævsfaktor og FVII. Den <b>interne vej</b> består af FXII, FXI, FIX og FVIII og findes alle i blodet. De mødes i den <b>fælles vej</b> (FX, FV og FII), hvor trombin omdanner fibrinogen til <b>fibrin</b>. Fibrintrådene danner et netværk, som holder blodpladerne og de røde blodlegemer fast.</p>',
               '<p>The coagulation factors are activated stepwise, so activation of one factor activates the next. They are numbered with Roman numerals (FX is read "factor ten"). The <b>extrinsic pathway</b> starts with tissue factor and FVII. The <b>intrinsic pathway</b> consists of FXII, FXI, FIX and FVIII and all are found in the blood. They meet in the <b>common pathway</b> (FX, FV and FII), where thrombin converts fibrinogen to <b>fibrin</b>. The fibrin strands form a network that holds platelets and red cells.</p>') },
        { h: t('Fibrinolyse', 'Fibrinolysis'),
          p: t('<p>Når såret er helet, skal proppen fjernes. Endotelet frigiver plasminogenaktivator, som omdanner plasminogen til <b>plasmin</b>. Plasmin klipper fibrintrådene i små stykker. Ubalance mellem koagulation og fibrinolyse kan give enten <b>blødningstendens</b> eller <b>trombose</b> (blodprop).</p>',
               '<p>When the wound has healed the clot must be removed. The endothelium releases plasminogen activator, which converts plasminogen to <b>plasmin</b>. Plasmin cuts the fibrin strands into small pieces. Imbalance between coagulation and fibrinolysis can cause either <b>bleeding tendency</b> or <b>thrombosis</b> (blood clot).</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Hos en patient, der bløder fra stikåbninger eller har uforklarlige blå mærker, skal personalet tænke på hæmostasen og meddele det til lægen.</p>', '<p>In a patient bleeding from puncture sites or with unexplained bruising, staff should think of haemostasis and inform the doctor.</p>'),
      quiz: [
        { q: t('Hvad kaldes dannelsen af blodpladeproppen?', 'What is formation of the platelet plug called?'), a: [t('Primær hæmostase', 'Primary haemostasis'), t('Sekundær hæmostase', 'Secondary haemostasis'), t('Fibrinolyse', 'Fibrinolysis'), t('Vasodilatation', 'Vasodilation')], r: 0, x: t('Blodpladerne sætter sig fast i såret.', 'Platelets stick to the wound.') },
        { q: t('Hvad omdanner trombin fibrinogen til?', 'What does thrombin convert fibrinogen into?'), a: [t('Fibrin', 'Fibrin'), t('Plasmin', 'Plasmin'), t('Albumin', 'Albumin'), t('Hæmoglobin', 'Haemoglobin')], r: 0, x: t('Fibrin stabiliserer proppen.', 'Fibrin stabilises the clot.') },
        { q: t('Hvad gør plasmin?', 'What does plasmin do?'), a: [t('Klipper fibrin i stykker og opløser proppen', 'Cuts fibrin and dissolves the clot'), t('Danner flere blodplader', 'Makes more platelets'), t('Starter koagulationen', 'Starts coagulation'), t('Binder ilt', 'Binds oxygen')], r: 0, x: t('Det kaldes fibrinolyse.', 'This is called fibrinolysis.') },
        { q: t('Hvilken vej starter med vævsfaktor?', 'Which pathway starts with tissue factor?'), a: [t('Den eksterne', 'The extrinsic'), t('Den interne', 'The intrinsic'), t('Ingen af dem', 'Neither'), t('Fibrinolysen', 'Fibrinolysis')], r: 0, x: t('Vævsfaktor findes uden for blodbanen.', 'Tissue factor is found outside the bloodstream.') }
      ] },
    { nr: 'II', min: 10, plancher: ['d-koag'],
      titel: t('Koagulationsprøver og blødningstendens', 'Coagulation tests and bleeding tendency'),
      intro: t('Hvilke blodprøver fortæller noget om hæmostasen, og hvad kan de pege på?', 'Which blood tests tell us something about haemostasis, and what can they point to?'),
      afsnit: [
        { h: t('Blødningstendens', 'Bleeding tendency'),
          p: t('<p>Blødningstendens skyldes defekt hæmostase: i karvæg, blodplader, koagulationsfaktorer eller det fibrinolytiske system. <b>Slimhindeblødninger</b> (næseblod, tandkød, rigelig menstruation, blod i urin eller afføring) og blå mærker tyder på defekt primær hæmostase (blodplader eller von Willebrand-faktor). <b>Spontan blødning i led eller muskler</b> og langvarig blødning efter små indgreb tyder på en koagulationsdefekt, fx hæmofili. Blødning i familien kan pege på arvelig sygdom.</p>',
               '<p>Bleeding tendency is caused by defective haemostasis: in the vessel wall, platelets, coagulation factors or the fibrinolytic system. <b>Mucosal bleeding</b> (nosebleed, gums, heavy periods, blood in urine or stool) and bruising suggest defective primary haemostasis (platelets or von Willebrand factor). <b>Spontaneous bleeding into joints or muscles</b> and prolonged bleeding after small procedures suggest a coagulation defect, for example haemophilia. Bleeding in the family can point to inherited disease.</p>') },
        { h: t('De vigtigste prøver', 'The main tests'),
          p: t('<p><b>Trombocyttal</b> viser antallet af blodplader. <b>INR</b> er en standardiseret måling af effekten af behandling med <b>K-vitamin-antagonister</b> og afspejler faktorerne II, VII og X. <b>APTT</b> afspejler den interne og fælles vej og bruges fx ved mistanke om hæmofili og til at følge heparinbehandling. <b>Fibrinogen</b> er proteinet, der bliver til fibrin. Resultaterne læses sammen og i forhold til klinikken.</p>',
               '<p><b>Platelet count</b> shows the number of platelets. <b>INR</b> is a standardised measurement of the effect of treatment with <b>vitamin K antagonists</b> and reflects factors II, VII and X. <b>APTT</b> reflects the intrinsic and common pathway and is used for example when haemophilia is suspected and to follow heparin treatment. <b>Fibrinogen</b> is the protein that becomes fibrin. Results are read together and in relation to the clinical picture.</p>') },
        { h: t('Prøvetagning og POCT', 'Sampling and POCT'),
          p: t('<p>Koagulationsprøver er særligt følsomme over for præanalytiske fejl: forkert fyldning af glasset, koagulation i prøven eller langsom transport giver forkerte svar. INR kan måles på laboratoriet eller med et lille apparat (<b>POCT</b>) på kapillærblod, og de to metoder kan give lidt forskellige værdier. Mål og dosis fastlægges af lægen.</p>',
               '<p>Coagulation tests are particularly sensitive to pre-analytical errors: wrong filling of the tube, clotting in the sample or slow transport gives wrong results. INR can be measured in the laboratory or with a small device (<b>POCT</b>) on capillary blood, and the two methods can give slightly different values. Targets and doses are decided by the doctor.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Patienter i blodfortyndende behandling har brug for tydelig information: tegn på blødning skal meldes straks, og medicinen må ikke ændres uden aftale med lægen.</p>', '<p>Patients on anticoagulant treatment need clear information: signs of bleeding must be reported at once, and the medication must not be changed without agreement with the doctor.</p>'),
      quiz: [
        { q: t('Hvad tyder næseblod og blå mærker typisk på?', 'What do nosebleeds and bruising typically suggest?'), a: [t('Defekt primær hæmostase', 'Defective primary haemostasis'), t('Højt blodtryk alene', 'High blood pressure alone'), t('For meget D-vitamin', 'Too much vitamin D'), t('Normal tilstand altid', 'Always normal')], r: 0, x: t('Blodplader eller von Willebrand-faktor.', 'Platelets or von Willebrand factor.') },
        { q: t('Hvad følger man med INR?', 'What is followed with INR?'), a: [t('Effekten af K-vitamin-antagonister', 'The effect of vitamin K antagonists'), t('Blodtypen', 'The blood group'), t('Nyrefunktionen', 'Kidney function'), t('Blodsukkeret', 'Blood sugar')], r: 0, x: t('Det er en standardiseret analyse.', 'It is a standardised assay.') },
        { q: t('Hvad kan spontan blødning i led tyde på?', 'What can spontaneous bleeding into joints suggest?'), a: [t('En koagulationsdefekt som hæmofili', 'A coagulation defect such as haemophilia'), t('En allergi', 'An allergy'), t('Dehydrering', 'Dehydration'), t('Hovedpine', 'Headache')], r: 0, x: t('Mangel på en koagulationsfaktor.', 'Lack of a coagulation factor.') },
        { q: t('Hvad kan forvride et koagulationssvar?', 'What can distort a coagulation result?'), a: [t('Forkert fyldt glas eller koageleret prøve', 'A wrongly filled tube or clotted sample'), t('At patienten har sko på', 'That the patient wears shoes'), t('Vejret', 'The weather'), t('Intet', 'Nothing')], r: 0, x: t('Præanalytiske fejl er en hyppig årsag.', 'Pre-analytical errors are a frequent cause.') }
      ] },
    { nr: 'III', min: 10, plancher: ['d-nyrekem'],
      titel: t('Klinisk biokemi: nyrefunktion', 'Clinical biochemistry: kidney function'),
      intro: t('Kreatinin og eGFR hører til de hyppigste blodprøver. Her lærer du, hvad de betyder.', 'Creatinine and eGFR are among the most common blood tests. Here you learn what they mean.'),
      afsnit: [
        { h: t('GFR og kreatinin', 'GFR and creatinine'),
          p: t('<p><b>GFR</b> er den mængde blodvæske, nyrerne filtrerer pr. minut. En normal GFR er cirka 125 mL/min. <b>Kreatinin</b> dannes af musklerne med nogenlunde konstant hastighed og udskilles af nyrerne, så en høj koncentration i blodet tyder på nedsat nyrefunktion. Kreatinin og eGFR er omvendt proportionale. Kreatinin stiger kun langsomt i de tidlige stadier af nedsat nyrefunktion.</p>',
               '<p><b>GFR</b> is the amount of blood fluid the kidneys filter per minute. A normal GFR is about 125 mL/min. <b>Creatinine</b> is made by the muscles at a fairly constant rate and excreted by the kidneys, so a high concentration in the blood suggests reduced kidney function. Creatinine and eGFR are inversely proportional. Creatinine rises only slowly in the early stages of reduced kidney function.</p>') },
        { h: t('eGFR og fejlkilder', 'eGFR and sources of error'),
          p: t('<p><b>eGFR</b> er et skøn beregnet ud fra kreatinin, alder og køn. Den er et bedre mål end kreatinin alene, fordi den korrigerer for noget af forskellen i muskelmasse. Men en stor muskelmasse kan give højere kreatinin uden nyresygdom, og eGFR kan ikke bruges ved <b>akut</b> nyresvigt, hvor kreatinin ikke er i ligevægt. <b>Cystatin C</b> kan bruges som alternativ ved fx børn eller let nedsat GFR.</p>',
               '<p><b>eGFR</b> is an estimate calculated from creatinine, age and sex. It is a better measure than creatinine alone because it corrects for some of the difference in muscle mass. But a large muscle mass can give higher creatinine without kidney disease, and eGFR cannot be used in <b>acute</b> kidney failure, where creatinine is not in a steady state. <b>Cystatin C</b> can be used as an alternative, for example in children or mildly reduced GFR.</p>') },
        { h: t('Stadier af kronisk nyresygdom', 'Stages of chronic kidney disease'),
          p: t('<p>Kronisk nyresygdom er nedsat nyrefunktion i over 3 måneder og inddeles efter eGFR: stadium 1 (≥ 90), stadium 2 (60-89), 3a (45-59), 3b (30-44), 4 (15-29) og 5 (under 15 eller dialyse). Dertil bruges albumin i urinen som markør for nyreskade. Sundhedspersonale kan hjælpe med at opdage tidlige tegn og sikre, at medicin dosis tilpasses nyrefunktionen.</p>',
               '<p>Chronic kidney disease is reduced kidney function for more than 3 months and is classified by eGFR: stage 1 (≥ 90), stage 2 (60-89), 3a (45-59), 3b (30-44), 4 (15-29) and 5 (below 15 or dialysis). In addition albumin in urine is used as a marker of kidney damage. Health professionals can help detect early signs and make sure medication doses are adjusted to kidney function.</p>') }
      ],
      strukturer: [],
      klinik: t('<p>Husk nyrefunktionen, når du læser medicinlister. Mange lægemidler skal doseres lavere ved nedsat eGFR. Spørg læge eller farmaceut.</p>', '<p>Remember kidney function when reading medication lists. Many drugs must be dosed lower at reduced eGFR. Ask the doctor or pharmacist.</p>'),
      quiz: [
        { q: t('Hvad er normal GFR cirka?', 'About what is a normal GFR?'), a: [t('125 mL/min', '125 mL/min'), t('12,5 mL/min', '12.5 mL/min'), t('1250 mL/min', '1250 mL/min'), t('5 mL/min', '5 mL/min')], r: 0, x: t('Nyrerne filtrerer cirka 180 liter blodvæske i døgnet.', 'The kidneys filter about 180 litres of blood fluid per day.') },
        { q: t('Hvad sker der med eGFR, når kreatinin stiger?', 'What happens to eGFR when creatinine rises?'), a: [t('eGFR falder', 'eGFR falls'), t('eGFR stiger', 'eGFR rises'), t('Intet', 'Nothing'), t('Det afhænger af blodtypen', 'It depends on blood group')], r: 0, x: t('De er omvendt proportionale.', 'They are inversely proportional.') },
        { q: t('Hvornår kan eGFR ikke bruges?', 'When can eGFR not be used?'), a: [t('Ved akut nyresvigt', 'In acute kidney failure'), t('Ved kronisk nyresygdom', 'In chronic kidney disease'), t('Hos voksne', 'In adults'), t('Aldrig', 'Never')], r: 0, x: t('Kreatinin er ikke i ligevægt.', 'Creatinine is not in a steady state.') },
        { q: t('Hvilket eGFR-interval svarer til stadium 3b?', 'Which eGFR range corresponds to stage 3b?'), a: [t('30-44', '30-44'), t('60-89', '60-89'), t('15-29', '15-29'), t('Under 15', 'Below 15')], r: 0, x: t('3a er 45-59, 4 er 15-29.', '3a is 45-59, 4 is 15-29.') }
      ] }
  ];
  OB.LEKTIONER = OB.LEKTIONER || {};
  OB.LEKTIONER.haemostase = pick(LES, 0);
  OB.LEKTIONER_EN = OB.LEKTIONER_EN || {};
  OB.LEKTIONER_EN.haemostase = pick(LES, 1);
  OB.KAPITLER.push({ id: 'haemostase', nr: 'XXXIV', titel: 'Hæmostase og klinisk biokemi', klar: true, intro: 'Hæmostase og koagulationskaskaden, koagulationsprøver, og nyrefunktion i blodprøver. Egne tekster og tegninger.' });
  OB.KAPITLER_EN = Object.assign(OB.KAPITLER_EN || {}, { haemostase: { titel: 'Haemostasis and clinical biochemistry', intro: 'Haemostasis and the coagulation cascade, coagulation tests, and kidney function in blood tests. Own texts and drawings.' } });
})();
