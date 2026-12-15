// Origo · Kapitel VIII: Hjerte, lunger og kredsløb. Plancher: Gray's Anatomy (1918), offentligt domæne. Diagrammer: Origo.
Object.assign(OB.PLANCHER, {
  g490: { t: 'Hjertet og lungerne forfra', d: 'Hjertesækken er åbnet. Hjertet ligger i mediastinum mellem lungerne.' },
  g491: { t: 'Hjertet bagfra', d: 'Venstre atrium og lungevenerne ligger bagerst.' },
  g493: { t: 'Hjertets højre side åbnet', d: 'Trikuspidalklappen med chordae tendineae og papillærmuskler.' },
  g496: { t: 'Hjertets venstre side åbnet', d: 'Mitralklappen og den tykke væg i venstre ventrikel.' },
  g495: { t: 'Hjerteklapperne set ovenfra', d: 'De fire klapper ligger i samme plan.' },
  g970: { t: 'Hjerte og lunger forfra', d: 'De store kar: aorta, truncus pulmonalis og v. cava superior.' },
  g965: { t: 'Lungerne og pleura i brystkassen', d: 'Pleura når et par ribben længere ned end lungerne.' },
  g961: { t: 'Larynx, trachea og bronchier', d: 'Trachea deler sig i højre og venstre hovedbronchus.' },
  g962: { t: 'Bronchietræet i lungerne', d: 'Højre lunge har tre lapper, venstre to.' },
  g975: { t: 'En lungelobulus', d: 'Alveolerne omgives af kapillærer fra a. pulmonalis.' },
  g599: { t: 'Ductus thoracicus', d: 'Kroppens største lymfekar munder ud i venevinklen på venstre side.' },
  g806: { t: 'N. phrenicus til diaphragma', d: 'Nerven løber ned over hjertesækken på hver side.' },
  g1034: { t: 'Bryst- og bughulens organer forfra', d: 'Lungerne, hjertet og diaphragma over bugens organer.' },
  'd-kredslob': { t: 'Det lille og det store kredsløb', d: 'Højre side pumper til lungerne, venstre side til resten af kroppen.', src: 'img/d-kredslob.svg' },
  'd-ledning': { t: 'Hjertets ledningssystem og EKG', d: 'Impulsen går fra SA-knuden gennem AV-knuden og His’ bundt ud i ventriklerne.', src: 'img/d-ledning.svg' }
});

OB.LEKTIONER.kredslob = [
  {
    nr: 'I', titel: 'Hjertets opbygning', min: 10,
    intro: 'Hjertet er to pumper side om side. Den højre sender blodet til lungerne, den venstre ud i resten af kroppen.',
    plancher: ['g490', 'd-kredslob', 'g493', 'g496', 'g495', 'g491'],
    afsnit: [
      { h: 'Hvor ligger hjertet?', p: '<p>I <b>mediastinum</b>, midt i brystkassen mellem lungerne, med omkring to tredjedele til venstre for midtlinjen. Spidsen, <b>apex</b>, peger nedad, fremad og til venstre og ligger cirka ud for 5. interkostalrum. Hjertet er omgivet af hjertesækken, <b>pericardium</b>.</p>' },
      { h: 'Fire kamre', p: '<p><b>Atrierne</b> modtager blodet, <b>ventriklerne</b> pumper det ud. Højre atrium modtager iltfattigt blod fra kroppen gennem v. cava superior og inferior. Højre ventrikel pumper det til lungerne gennem truncus pulmonalis. Venstre atrium modtager iltrigt blod fra lungevenerne, og venstre ventrikel pumper det ud i aorta. Væggen i <b>venstre ventrikel</b> er cirka tre gange så tyk som i højre, fordi den skal pumpe mod et meget højere tryk.</p>' },
      { h: 'Fire klapper', p: '<table class="rom"><thead><tr><th>Klap</th><th>Mellem</th></tr></thead><tbody><tr><td>Trikuspidalklappen</td><td>Højre atrium og højre ventrikel</td></tr><tr><td>Pulmonalklappen</td><td>Højre ventrikel og truncus pulmonalis</td></tr><tr><td>Mitralklappen</td><td>Venstre atrium og venstre ventrikel</td></tr><tr><td>Aortaklappen</td><td>Venstre ventrikel og aorta</td></tr></tbody></table><p>Klapperne mellem atrier og ventrikler holdes af <b>chordae tendineae</b> og <b>papillærmusklerne</b>, så de ikke slår tilbage, når ventriklen trækker sig sammen.</p>' },
      { h: 'Hjertets egen blodforsyning', p: '<p>Hjertemusklen får blod fra <b>kranspulsårerne</b>, der udgår lige over aortaklappen. <b>A. coronaria sinistra</b> deler sig i en forreste gren ned mellem ventriklerne og en gren rundt om til venstre. <b>A. coronaria dextra</b> løber rundt om til højre og bagud.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved en <b>blodprop i hjertet</b> lukker en kranspulsåre, og den del af hjertemusklen, den forsyner, dør, hvis blodet ikke kommer igen. Hjerterehabilitering med træning er en vigtig fysioterapeutisk opgave bagefter. Træningen tilrettelægges ud fra patientens symptomer og undersøgelser.</p>',
    quiz: [
      { q: 'Hvilken klap sidder mellem venstre atrium og venstre ventrikel?', a: ['Trikuspidalklappen', 'Mitralklappen', 'Aortaklappen', 'Pulmonalklappen'], r: 1, x: 'Mitralklappen (bicuspidalklappen) har to flige.' },
      { q: 'Hvorfor er væggen i venstre ventrikel tykkest?', a: ['Den modtager mest blod fra hele kroppen', 'Den pumper mod det høje tryk i det store kredsløb', 'Den pumper blodet til lungerne på lavt tryk', 'Den indeholder SA-knuden, som skal beskyttes'], r: 1, x: 'Det store kredsløb har et meget højere tryk end lungekredsløbet.' },
      { q: 'Hvor modtager højre atrium blodet fra?', a: ['Lungevenerne fra begge lunger', 'Aorta fra venstre ventrikel', 'V. cava superior og inferior', 'Truncus pulmonalis fra højre ventrikel'], r: 2, x: 'Det iltfattige blod fra kroppen kommer gennem de to hulvener.' },
      { q: 'Hvad forhindrer AV-klapperne i at slå tilbage?', a: ['Pericardium og kranspulsårerne', 'Chordae tendineae og papillærmusklerne', 'His’ bundt og grenbundterne', 'Aortaklappen og pulmonalklappen'], r: 1, x: 'Papillærmusklerne trækker sig sammen og holder fligene via chordae tendineae.' },
      { t: 'sf', q: 'Hjertets spids (apex) peger nedad, fremad og mod venstre.', r: true, x: 'Omkring to tredjedele af hjertet ligger til venstre for midtlinjen, og spidsen ligger cirka ud for 5. interkostalrum.' },
      { t: 'sf', q: 'Trikuspidalklappen sidder mellem venstre atrium og venstre ventrikel.', r: false, x: 'Det er mitralklappen. Trikuspidalklappen sidder på højre side, mellem højre atrium og højre ventrikel.' },
      { t: 'raek', q: 'Sæt vejen for iltfattigt blod i rækkefølge, fra kroppen til lungerne.', a: ['V. cava superior og inferior', 'Højre atrium', 'Trikuspidalklappen', 'Højre ventrikel', 'Pulmonalklappen', 'Truncus pulmonalis'], x: 'Blodet løber gennem hjertets højre side og ud til lungerne, og klapperne sørger for, at det kun går én vej.' },
      { t: 'par', q: 'Match hver klap med det sted, den sidder.', p: [['Trikuspidalklappen', 'Højre atrium og højre ventrikel'], ['Pulmonalklappen', 'Højre ventrikel og truncus pulmonalis'], ['Mitralklappen', 'Venstre atrium og venstre ventrikel'], ['Aortaklappen', 'Venstre ventrikel og aorta']], x: 'Klapperne mellem atrie og ventrikel holdes af chordae tendineae. De to andre sidder ved udløbet fra ventriklerne.' },
      { q: 'Hvilken af disse er IKKE en af hjertets fire klapper?', a: ['Trikuspidalklappen', 'Pulmonalklappen', 'Pericardium', 'Mitralklappen'], r: 2, x: 'Pericardium er hjertesækken, ikke en klap.' },
      { q: 'Hvilken kranspulsåre løber rundt om til højre og bagud?', a: ['A. coronaria dextra', 'A. coronaria sinistra', 'Truncus pulmonalis', 'Aorta'], r: 0, x: 'A. coronaria sinistra deler sig i en forreste gren og en gren rundt til venstre. Dextra går mod højre og bagud.' },
      { q: 'Hvilket hjertekammer er markeret med D?', fig: 'hjerte', a: ['Venstre ventrikel', 'Højre ventrikel', 'Venstre atrium', 'Højre atrium'], r: 0, x: 'Venstre ventrikel har den tykkeste væg, fordi den pumper blodet ud i det store kredsløb.' },
      { q: 'Hvad hedder kammeret markeret med A?', fig: 'hjerte', a: ['Højre atrium', 'Højre ventrikel', 'Venstre atrium', 'Venstre ventrikel'], r: 0, x: 'Højre atrium modtager iltfattigt blod fra v. cava superior og inferior. Tegningen er set forfra, så patientens højre side ligger til venstre i billedet.' },
      { q: 'Hvilket kar er markeret med E?', fig: 'hjerte', a: ['V. cava superior', 'Aorta', 'Truncus pulmonalis', 'V. pulmonalis'], r: 0, x: 'V. cava superior fører blod fra hoved, hals og arme til højre atrium.' },
      { q: 'Hvilket kar er markeret med F og udgår fra venstre ventrikel?', fig: 'hjerte', a: ['Aorta', 'Truncus pulmonalis', 'V. cava inferior', 'A. coronaria dextra'], r: 0, x: 'Aorta fører iltet blod ud til kroppen.' }
    ]
  },
  {
    nr: 'II', titel: 'Hjertets pumpe og el-system', min: 10,
    intro: 'Hvert hjerteslag starter med en elektrisk impuls i højre atrium. Det er den, du ser på et EKG.',
    anim: 'hjerte',
    plancher: ['d-ledning', 'd-kredslob', 'g970', 'g495'],
    afsnit: [
      { h: 'Ledningssystemet', p: '<ol><li><b>SA-knuden</b> i højre atrium er hjertets pacemaker. Den sender impulser af sig selv, normalt 60–100 gange i minuttet i hvile.</li><li>Impulsen spreder sig over atrierne til <b>AV-knuden</b>, der forsinker den lidt, så atrierne når at tømme sig.</li><li>Gennem <b>His’ bundt</b> og de to <b>grenbundter</b> i skillevæggen.</li><li>Ud i ventriklerne gennem <b>Purkinjefibrene</b>, så ventriklerne trækker sig sammen nedefra og op.</li></ol>' },
      { h: 'EKG’et', p: '<p><b>P-takken</b> er atriernes depolarisering. <b>QRS-komplekset</b> er ventriklernes depolarisering, lige før de trækker sig sammen. <b>T-takken</b> er ventriklernes repolarisering.</p>' },
      { h: 'Hjertets cyklus og hjertelyde', p: '<p><b>Systole</b> er sammentrækningen, <b>diastole</b> er afslapningen, hvor ventriklerne fyldes. Den første hjertelyd er AV-klapperne, der lukker i starten af systolen. Den anden er aorta- og pulmonalklappen, der lukker i starten af diastolen.</p>' },
      { h: 'Minutvolumen', p: '<p><b>Minutvolumen = slagvolumen × puls.</b> I hvile er det cirka 70 ml × 70 slag ≈ 5 liter i minuttet, altså omtrent hele blodvolumen én gang i minuttet. Et normalt blodtryk i hvile er omkring 120/80 mmHg: det systoliske tryk over det diastoliske.</p>' }
    ],
    strukturer: [],
    klinik: '<p><b>Atrieflimren</b> er den hyppigste rytmeforstyrrelse. Atrierne trækker sig ikke ordentligt sammen, pulsen bliver uregelmæssig, og der er risiko for blodpropper. Mærk altid pulsen i et helt minut, hvis den føles uregelmæssig.</p>',
    quiz: [
      { q: 'Hvor sidder hjertets pacemaker?', a: ['AV-knuden', 'SA-knuden i højre atrium', 'His’ bundt', 'Venstre ventrikel'], r: 1, x: 'SA-knuden i højre atrium sætter normalt rytmen.' },
      { q: 'Hvad viser QRS-komplekset?', a: ['Atriernes depolarisering', 'Ventriklernes depolarisering', 'Ventriklernes repolarisering', 'At klapperne lukker'], r: 1, x: 'QRS er den elektriske impuls gennem ventriklerne.' },
      { q: 'Slagvolumen er 70 ml og pulsen 70. Hvad er minutvolumen ca.?', a: ['0,5 l/min', '2 l/min', '5 l/min', '10 l/min'], r: 2, x: '70 ml × 70 = 4.900 ml, altså cirka 5 liter i minuttet.' },
      { q: 'Hvad skaber den anden hjertelyd?', a: ['AV-klapperne, der lukker', 'Aorta- og pulmonalklappen, der lukker', 'Atrierne, der trækker sig sammen', 'Blodet i kranspulsårerne'], r: 1, x: 'Den anden hjertelyd markerer starten af diastolen.' },
      { t: 'sf', q: 'SA-knuden sender impulser af sig selv, normalt 60–100 gange i minuttet i hvile.', r: true, x: 'Derfor kaldes den hjertets pacemaker.' },
      { t: 'sf', q: 'T-takken på et EKG viser atriernes depolarisering.', r: false, x: 'Atrierne er P-takken. T-takken er ventriklernes repolarisering.' },
      { t: 'raek', q: 'Sæt impulsens vej gennem hjertet i rækkefølge.', a: ['SA-knuden', 'Atrierne', 'AV-knuden', 'His’ bundt', 'Grenbundterne', 'Purkinjefibrene'], x: 'AV-knuden forsinker impulsen lidt, så atrierne når at tømme sig, før ventriklerne trækker sig sammen.' },
      { t: 'par', q: 'Match EKG-udsnittet med det, det viser.', p: [['P-takken', 'Atriernes depolarisering'], ['QRS-komplekset', 'Ventriklernes depolarisering'], ['T-takken', 'Ventriklernes repolarisering']], x: 'P-takken kommer først, så QRS, så T.' },
      { q: 'Hvad sker der i diastolen?', a: ['Ventriklerne fyldes', 'Ventriklerne trækker sig sammen', 'Aortaklappen åbner', 'AV-klapperne lukker'], r: 0, x: 'Diastole er afslapningen, hvor ventriklerne fyldes. Sammentrækningen kaldes systole.' },
      { q: 'En patient har en uregelmæssig puls. Hvordan mærker du den bedst?', a: ['I et helt minut', 'I ti sekunder og ganger med seks', 'Kun ved at måle blodtrykket', 'Ved at lytte efter første hjertelyd'], r: 0, x: 'Er pulsen uregelmæssig, kan en kort måling snyde. Mærk den derfor et helt minut.' },
      { q: 'Hvad viser udsvinget B på EKG\'et?', fig: 'ekg', a: ['Ventriklernes depolarisering', 'Atriernes depolarisering', 'Ventriklernes repolarisering', 'Impulsen i AV-knuden'], r: 0, x: 'QRS-komplekset viser, at ventriklerne depolariseres lige før sammentrækningen.' },
      { q: 'Hvad viser P-takken, markeret med A?', fig: 'ekg', a: ['Atriernes depolarisering', 'Ventriklernes depolarisering', 'Ventriklernes repolarisering', 'Impulsen i His\' bundt'], r: 0, x: 'P-takken kommer først, så QRS, så T.' },
      { q: 'Hvad viser T-takken, markeret med C?', fig: 'ekg', a: ['Ventriklernes repolarisering', 'Atriernes depolarisering', 'Ventriklernes depolarisering', 'Impulsen i AV-knuden'], r: 0, x: 'Efter T-takken er hjertet klar til næste slag.' }
    ]
  },
  {
    nr: 'III', titel: 'Kar, blodtryk og lymfe', min: 8,
    intro: 'Arterierne fører blodet ud under højt tryk, kapillærerne udveksler stoffer, og venerne fører blodet tilbage, hjulpet af musklerne.',
    plancher: ['d-kredslob', 'g599', 'g606', 'g610'],
    afsnit: [
      { h: 'Karrenes opgaver', p: '<table class="rom"><thead><tr><th>Kar</th><th>Opgave</th></tr></thead><tbody><tr><td>Store arterier</td><td>Elastiske. Udjævner trykket fra hvert hjerteslag.</td></tr><tr><td>Arterioler</td><td>Glat muskulatur. Styrer modstanden og dermed blodtrykket og hvor blodet går hen.</td></tr><tr><td>Kapillærer</td><td>Tynde vægge. Her udveksles ilt, næring og affald med vævet.</td></tr><tr><td>Vener</td><td>Tynde vægge og klapper. Rummer omkring to tredjedele af blodet.</td></tr></tbody></table>' },
      { h: 'Muskelpumpen', p: '<p>I benene skal blodet tilbage op mod tyngdekraften. Når læggens muskler trækker sig sammen, presses de dybe vener, og klapperne sørger for, at blodet kun kan løbe mod hjertet. Derfor kan aktive ankelbevægelser forebygge hævelse og blodpropper efter operationer.</p>' },
      { h: 'Lymfesystemet', p: '<p>En lille del af væsken fra kapillærerne går ikke tilbage i venerne. Den samles i <b>lymfekar</b> og filtreres i <b>lymfeknuder</b>. Lymfen fra det meste af kroppen samles i <b>ductus thoracicus</b> og løber ud i venevinklen på venstre side af halsen. Højre side af hoved, hals og bryst samt højre arm drænes til højre venevinkel.</p>' }
    ],
    strukturer: [],
    klinik: '<p><b>Lymfødem</b> opstår, når lymfen ikke kan løbe væk, fx efter fjernelse af lymfeknuder. Behandlingen er kompression, manuel lymfedrænage, aktive øvelser og elevation. <b>Dyb venetrombose</b> giver et hævet, varmt og ømt ben. Det kræver lægevurdering, før du træner patienten.</p>',
    quiz: [
      { q: 'Hvor sker udvekslingen af ilt og næring med vævet?', a: ['I arteriolerne', 'I kapillærerne', 'I venerne', 'I lymfeknuderne'], r: 1, x: 'Kapillærernes tynde vægge tillader udveksling.' },
      { q: 'Hvilke kar styrer især modstanden og blodtrykket?', a: ['Aorta', 'Arteriolerne', 'Kapillærerne', 'Venerne'], r: 1, x: 'Arteriolernes glatte muskulatur kan trække sig sammen eller slappe af.' },
      { q: 'Hvor løber ductus thoracicus ud?', a: ['I højre atrium', 'I venevinklen på venstre side', 'I v. cava inferior', 'I venevinklen på højre side'], r: 1, x: 'Ductus thoracicus munder ud i venstre venevinkel.' },
      { q: 'Hvad hjælper blodet tilbage op fra benene?', a: ['Arteriolernes pulserende sammentrækninger', 'Muskelpumpen og veneklapperne', 'Lymfeknuderne i lysken', 'Tyngdekraften, der hjælper væsken opad'], r: 1, x: 'Læggens muskler presser venerne, og klapperne styrer retningen.' },
      { t: 'sf', q: 'Venerne rummer omkring to tredjedele af blodet.', r: true, x: 'Venerne har tynde vægge og rummer det meste af blodet.' },
      { t: 'sf', q: 'Lymfen fra højre arm løber ud i venstre venevinkel.', r: false, x: 'Højre arm og højre side af hoved, hals og bryst drænes til højre venevinkel. Resten af kroppen løber via ductus thoracicus til venstre.' },
      { t: 'par', q: 'Match karret med dets opgave.', p: [['Store arterier', 'Udjævner trykket fra hvert hjerteslag'], ['Arterioler', 'Styrer modstanden og blodtrykket'], ['Kapillærer', 'Udveksler ilt, næring og affald'], ['Vener', 'Fører blodet tilbage, hjulpet af muskler og klapper']], x: 'Hver karttype har sit eget byggeprincip: elastisk, muskuløs, tynd og klapforsynet.' },
      { t: 'raek', q: 'Sæt muskelpumpen i benet i rækkefølge.', a: ['Læggens muskler trækker sig sammen', 'De dybe vener presses', 'Klapperne lader blodet løbe mod hjertet'], x: 'Derfor kan aktive ankelbevægelser forebygge hævelse og blodpropper efter operationer.' },
      { q: 'En patient har et hævet, varmt og ømt ben efter en operation. Hvad skal ske, før du træner?', a: ['Lægen skal vurdere benet', 'Du masserer læggen kraftigt', 'Du træner, men holder benet højt', 'Du lægger en varm pakning på'], r: 0, x: 'Det kan være dyb venetrombose, og det kræver lægevurdering, før du træner patienten.' }
    ]
  },
  {
    nr: 'IV', titel: 'Lungerne og vejrtrækningen', min: 10,
    intro: 'Luften skal ned gennem et træ af rør til omkring 300 millioner små alveoler. Her er der kun en tynd væg mellem luften og blodet.',
    plancher: ['g961', 'g962', 'g965', 'g975', 'g806', 'g1034'],
    afsnit: [
      { h: 'Luftvejene', p: '<p>Næse og mund, pharynx, larynx og <b>trachea</b>, der deler sig i højre og venstre <b>hovedbronchus</b>. Højre hovedbronchus er kortere, bredere og mere lodret end venstre, så fremmedlegemer havner oftest i højre lunge. Bronchierne deler sig igen og igen til bronchioler og ender i <b>alveolerne</b>.</p>' },
      { h: 'Lungerne og pleura', p: '<p>Højre lunge har <b>tre lapper</b>, venstre har <b>to</b>, fordi hjertet tager plads. Hver lunge er dækket af <b>pleura visceralis</b>, og brystkassens inderside af <b>pleura parietalis</b>. Mellem dem er en tynd væskefilm, der får lungerne til at følge med, når brystkassen udvider sig.</p>' },
      { h: 'Vejrtrækningens muskler', p: '<ul><li><b>Indånding i hvile</b>: diaphragma (n. phrenicus, C3–C5) trækker sig ned, og mm. intercostales externi løfter ribbenene.</li><li><b>Hjælpemuskler ved dyb indånding</b>: sternocleidomastoideus, scaleni og pectoralis minor.</li><li><b>Udånding i hvile</b> er passiv: lungerne trækker sig sammen af sig selv.</li><li><b>Forceret udånding</b>: bugmusklerne og mm. intercostales interni.</li></ul>' },
      { h: 'Volumener', p: '<table class="rom"><thead><tr><th>Mål</th><th>Ca. hos en voksen</th></tr></thead><tbody><tr><td>Tidalvolumen (et almindeligt åndedrag)</td><td>0,5 l</td></tr><tr><td>Vitalkapacitet (største udånding efter største indånding)</td><td>4–5 l</td></tr><tr><td>Residualvolumen (det, der altid bliver tilbage)</td><td>1–1,5 l</td></tr></tbody></table><p class="note">Værdierne afhænger af højde, køn og alder.</p>' }
    ],
    strukturer: [],
    nerver: ['phr', 'ic'],
    klinik: '<p>Hos patienter med <b>KOL</b> er udåndingen besværet, og hjælpemusklerne arbejder ofte også i hvile. Fysioterapeuter bruger <b>vejrtrækningsteknikker</b>, fx læbepust, og <b>lungerehabilitering</b> med træning. Efter operationer i brystet eller maven forebygger dybe vejrtrækninger og tidlig mobilisering, at lungerne falder sammen.</p>',
    quiz: [
      { q: 'Hvor mange lapper har højre lunge?', a: ['To', 'Tre', 'Fire', 'Fem'], r: 1, x: 'Højre lunge har tre lapper, venstre to.' },
      { q: 'Hvilken muskel er den vigtigste ved indånding i hvile?', a: ['M. sternocleidomastoideus', 'Mm. intercostales interni', 'Diaphragma', 'M. rectus abdominis'], r: 2, x: 'Diaphragma står for det meste af indåndingen i hvile.' },
      { q: 'Hvordan foregår udånding i hvile?', a: ['Aktivt med bugmusklerne', 'Passivt', 'Med mm. intercostales externi', 'Med scaleni'], r: 1, x: 'Lungernes elasticitet trækker dem sammen af sig selv.' },
      { q: 'Hvorfor havner fremmedlegemer oftest i højre lunge?', a: ['Højre lunge er størst og får mest luft', 'Højre hovedbronchus er bredere og mere lodret', 'Højre lunge har tre lapper, så de samles dér', 'Venstre bronchus presses sammen af hjertet'], r: 1, x: 'Højre hovedbronchus fortsætter mere lige ned fra trachea.' },
      { t: 'sf', q: 'Højre lunge har to lapper, og venstre lunge har tre.', r: false, x: 'Højre har tre lapper, venstre har to, fordi hjertet tager plads.' },
      { t: 'raek', q: 'Sæt luftens vej ned til alveolerne i rækkefølge.', a: ['Næse og mund', 'Pharynx', 'Larynx', 'Trachea', 'Hovedbronchus', 'Bronchioler', 'Alveoler'], x: 'Bronchierne deler sig igen og igen og ender i omkring 300 millioner alveoler.' },
      { t: 'par', q: 'Match lungevolumen med størrelsen hos en voksen.', p: [['Tidalvolumen (et almindeligt åndedrag)', 'Ca. 0,5 l'], ['Vitalkapacitet', '4–5 l'], ['Residualvolumen', '1–1,5 l']], x: 'Værdierne afhænger af højde, køn og alder.' },
      { q: 'Hvilken af disse er IKKE en hjælpemuskel ved dyb indånding?', a: ['M. sternocleidomastoideus', 'Mm. scaleni', 'M. pectoralis minor', 'M. rectus abdominis'], r: 3, x: 'Bugmusklerne bruges ved forceret udånding, ikke ved indånding.' },
      { q: 'Hvilken teknik bruger fysioterapeuter fx til patienter med KOL?', a: ['Læbepust', 'Hurtig overfladisk vejrtrækning', 'At holde vejret længst muligt', 'Kraftig hyperventilation'], r: 0, x: 'Ved KOL er udåndingen besværet. Læbepust og lungerehabilitering med træning hjælper.' },
      { q: 'Hvor mange lapper har lungen markeret med A, patientens højre lunge?', fig: 'lunger', a: ['Tre', 'To', 'Fire', 'Fem'], r: 0, x: 'Højre lunge har tre lapper. Venstre har to, fordi hjertet tager plads.' },
      { q: 'Hvad hedder røret markeret med C?', fig: 'lunger', a: ['Trachea', 'Oesophagus', 'Larynx', 'Pharynx'], r: 0, x: 'Trachea deler sig i to hovedbronkier, én til hver lunge.' },
      { q: 'Hvor mange lapper har lungen markeret med B?', fig: 'lunger', a: ['To', 'Tre', 'Fire', 'En'], r: 0, x: 'Venstre lunge har to lapper og et indhak, hvor hjertet ligger.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'kredslob'), {
  klar: true,
  intro: 'Hjertet, karrene og lungerne. Det er dem, der leverer ilten til musklerne, og dem, du skal kende, når du træner patienter med hjerte- og lungesygdomme.'
});

// ---------- Tilføjet: blodtryksregulering og gastransport ----------
Object.assign(OB.PLANCHER, {
  'd-baroreflex': { t: 'Baroreceptorrefleksen', d: 'Hvordan kroppen hurtigt holder blodtrykket, fx når du rejser dig.', src: 'img/d-baroreflex.svg' },
  'd-gastransport': { t: 'Transport af ilt og kuldioxid', d: 'Hvor stor en del af gasserne bæres som hvad i blodet, og partialtryk i alveoler og venøst blod.', src: 'img/d-gastransport.svg' }
});
OB.LEKTIONER.kredslob.push({
  nr: 'V', titel: 'Blodtryksregulering og ortostase', min: 9,
  intro: 'Blodtrykket skal være højt nok til, at hjernen og musklerne får blod, men ikke så højt, at karrene tager skade. Kroppen justerer det hele tiden, og det mærker du, når du rejser dig for hurtigt.',
  plancher: ['d-baroreflex'],
  afsnit: [
    { h: 'Hvad blodtrykket afhænger af', p: '<p>Middelblodtrykket (MAP) afhænger af to ting: hvor meget hjertet pumper rundt, og hvor stor modstanden i karrene er.</p><p><b>MAP = minutvolumen × total perifer modstand (TPR)</b>, og minutvolumen = slagvolumen × puls. Alt, der ændrer puls, slagvolumen eller karrenes modstand, ændrer derfor blodtrykket. Den vigtigste modstand sidder i de små arterier og arteriolerne, fordi deres vægge har meget glat muskulatur.</p>' },
    { h: 'Hurtig regulering: baroreceptorrefleksen', p: '<p>I væggen af <b>sinus caroticus</b> (nerven er n. glossopharyngeus, IX) og i <b>aortabuen</b> (n. vagus, X) sidder baroreceptorer, der registrerer, hvor meget karvæggen strækkes. Signalerne går til hjernestammen (medulla). Her styres det autonome nervesystem.</p><ol><li>Falder trykket, sendes der færre signaler fra baroreceptorerne.</li><li>Sympatikus øges og parasympatikus (vagus) dæmpes.</li><li>Pulsen og hjertets kontraktionskraft stiger, så minutvolumen stiger.</li><li>Arterierne trækker sig sammen (vasokonstriktion), så modstanden stiger, og vener trækker sig sammen, så mere blod vender tilbage til hjertet.</li><li>Trykket stiger igen. Stiger trykket for meget, sker det modsatte.</li></ol><p>Refleksen virker inden for få sekunder. Den er et eksempel på <b>negativ feedback</b>.</p>' },
    { h: 'Når du rejser dig: ortostase', p: '<p>Når du går fra liggende til stående, trækker tyngden blod ned i benenes og bækkenets vener. Det er cirka en halv liter. Så vender mindre blod tilbage til hjertet (den venøse retur falder), slagvolumen falder, og blodtrykket falder et øjeblik.</p><p>Baroreceptorrefleksen rykker ind med øget puls og karsammentrækning, så trykket normalt er tilbage efter få hjerteslag. <b>Lægmuskelpumpen</b> og venernes klapper hjælper, hver gang musklerne spænder. Står man helt stille længe, pumper musklerne ikke, og det kan føre til besvimelse.</p>' },
    { h: 'Ortostatisk hypotension', p: '<p>Hvis refleksen er for langsom eller svækket, falder blodtrykket for meget. Definitionen er typisk et fald i systolisk tryk på mindst 20 mmHg eller i diastolisk tryk på mindst 10 mmHg inden for tre minutter efter, at man står op. Det giver svimmelhed, sorte pletter for øjnene og risiko for fald.</p><p>Hyppige årsager er <b>høj alder</b>, <b>væskemangel</b>, <b>lang tids sengeleje</b>, <b>blodtryksmedicin</b> og skader på nerver, der styrer karrene (fx ved diabetes).</p>' },
    { h: 'Langsom regulering', p: '<p>Over timer og dage styrer nyrerne blodtrykket ved at regulere væskevolumenet. Faldende tryk i nyrerne aktiverer <b>renin-angiotensin-aldosteron-systemet</b>, som får karrene til at trække sig sammen og nyrerne til at holde på salt og vand. Hormonet <b>ADH</b> får nyrerne til at spare på vandet.</p>' },
    { h: 'Blodtryk under arbejde', p: '<p>Under dynamisk arbejde (løb, cykling) øges sympatikus, og pulsen og slagvolumen stiger, så minutvolumen kan blive fem gange større end i hvile. De arbejdende muskler udvider deres egne kar, fordi stoffer fra stofskiftet virker udvidende. Derfor falder den samlede modstand. Resultatet er, at det <b>systoliske tryk stiger</b>, mens det <b>diastoliske tryk er næsten uændret</b>. Ved <b>statisk</b> arbejde stiger begge tryk (se lektionen om statisk arbejde).</p>' }
  ],
  strukturer: [],
  klinik: '<p>Efter flere dages sengeleje er ortostase en reel risiko. Træn patienten i trin: først hovedgærde op, så siddende på sengekanten, så stående med støtte. Mål blodtryk og puls undervejs, og spørg efter svimmelhed. Patienter i <b>betablokkere</b> kan ikke øge pulsen normalt, så vurder belastning på anstrengelsesfornemmelse (Borg-skala) og ikke kun puls.</p>',
  quiz: [
    { q: 'Hvad sker der først, når blodtrykket falder, og baroreceptorerne registrerer det?', a: ['Parasympatikus øges, så pulsen falder', 'Sympatikus øges, og pulsen stiger', 'Nyrerne udskiller mere vand med det samme', 'Karrene udvides, så modstanden falder'], r: 1, x: 'Refleksen øger sympatikus og dæmper vagus, så puls, kraft og karmodstand stiger.' },
    { q: 'Hvorfor falder blodtrykket kortvarigt, når du rejser dig?', a: ['Hjertet holder en kort pause i slagene', 'Blod samles i benenes vener, så den venøse retur falder', 'Modstanden i karrene falder pludseligt', 'Blodet bliver tyndere, når man står op'], r: 1, x: 'Tyngden trækker blod ned i venerne, og mindre blod når tilbage til hjertet.' },
    { q: 'Hvad sker der typisk med det diastoliske tryk under dynamisk arbejde?', a: ['Det stiger kraftigt', 'Det er næsten uændret', 'Det falder til nul', 'Det stiger mere end det systoliske'], r: 1, x: 'De arbejdende muskler udvider karrene, så den samlede modstand falder. Systolisk tryk stiger.' },
    { q: 'Hvilken nerve fører signaler fra baroreceptorerne i sinus caroticus?', a: ['N. vagus (X)', 'N. glossopharyngeus (IX)', 'N. phrenicus', 'N. facialis (VII)'], r: 1, x: 'Sinus caroticus bruger n. glossopharyngeus, aortabuen bruger n. vagus.' },
      { t: 'sf', q: 'Baroreceptorrefleksen virker inden for få sekunder.', r: true, x: 'Den er et eksempel på negativ feedback.' },
      { t: 'sf', q: 'Når blodtrykket falder, øges parasympatikus og sympatikus dæmpes.', r: false, x: 'Det er omvendt: sympatikus øges og parasympatikus (vagus) dæmpes.' },
      { t: 'raek', q: 'Sæt baroreceptorrefleksen i rækkefølge, når trykket falder.', a: ['Blodtrykket falder', 'Færre signaler fra baroreceptorerne', 'Sympatikus øges og parasympatikus dæmpes', 'Puls og kraft stiger, og arterierne trækker sig sammen', 'Blodtrykket stiger igen'], x: 'Refleksen virker inden for få sekunder.' },
      { t: 'par', q: 'Match begrebet med forklaringen.', p: [['MAP', 'Minutvolumen × total perifer modstand'], ['Minutvolumen', 'Slagvolumen × puls'], ['Ortostatisk hypotension', 'Fald i systolisk tryk på mindst 20 mmHg inden for tre minutter']], x: 'Definitionen kan også være et fald i diastolisk tryk på mindst 10 mmHg.' },
      { q: 'Du mobiliserer en patient efter flere dages sengeleje. Hvad gør du?', a: ['Træner i trin og spørger til svimmelhed', 'Lader patienten stå helt op med det samme', 'Venter, til patienten selv vil rejse sig', 'Måler kun blodtrykket efter mobiliseringen'], r: 0, x: 'Først hovedgærde op, så siddende på sengekanten, så stående med støtte. Mål blodtryk og puls undervejs.' },
      { q: 'Hvad sker der typisk med blodtrykket under dynamisk arbejde?', a: ['Det systoliske stiger, det diastoliske er næsten uændret', 'Begge tryk stiger lige meget, og pulstrykket er uændret', 'Det diastoliske tryk stiger mest, og det systoliske er uændret', 'Begge tryk falder, fordi karrene udvides'], r: 0, x: 'De arbejdende muskler udvider deres kar, så den samlede modstand falder.' }
  ]
}, {
  nr: 'VI', titel: 'Gastransport og vejrtrækningens regulering', min: 10,
  intro: 'Lungerne henter ilt og slipper af med kuldioxid. Her ser du, hvordan gasserne bevæger sig, hvordan blodet bærer dem, og hvad der styrer, hvor hurtigt du trækker vejret.',
  plancher: ['d-gastransport'],
  afsnit: [
    { h: 'Gasser bevæger sig langs et tryk', p: '<p>Ilt og kuldioxid bevæger sig ved <b>diffusion</b> fra høj til lav <b>partialtryk</b>. I alveolerne er ilttrykket (PO₂) cirka 13 kPa, og i blodet, der kommer fra kroppen, cirka 5 kPa, så ilt diffunderer ind i blodet. Kuldioxidtrykket (PCO₂) er højere i det venøse blod (cirka 6 kPa) end i alveolerne (cirka 5 kPa), så CO₂ diffunderer ud.</p><p>I musklerne er forholdet omvendt: PO₂ er lav, fordi cellerne bruger ilt, så blodet afgiver ilt, og CO₂ går over i blodet.</p>' },
    { h: 'Ilt i blodet', p: '<p>Kun cirka 1,5 % af ilten er opløst i plasma. Resten, cirka 98,5 %, er bundet til <b>hæmoglobin</b> i de røde blodlegemer. Et hæmoglobinmolekyle kan binde fire iltmolekyler. <b>Iltmætningen</b> (SpO₂, målt med pulsoximeter) er normalt 95 til 100 % i arterielt blod.</p><p>Sammenhængen mellem PO₂ og mætning er S-formet (iltdissociationskurven). Kurven er flad ved højt tryk, så mætningen holder sig høj, selv om PO₂ falder lidt. Ved lavt tryk er kurven stejl, så en lille faldende PO₂ giver stor iltafgivelse til vævet.</p>' },
    { h: 'Mere ilt til arbejdende muskler', p: '<p>Hæmoglobin afgiver lettere ilt, når <b>CO₂ stiger, pH falder og temperaturen stiger</b>. Det er netop forholdene i en arbejdende muskel. Kurven forskydes mod højre (Bohr-effekten), og musklerne får mere ilt.</p>' },
    { h: 'Kuldioxid i blodet', p: '<p>CO₂ transporteres på tre måder:</p><ul><li>Cirka <b>70 %</b> som bikarbonat (HCO₃⁻). I de røde blodlegemer omdanner enzymet kulsyreanhydrase CO₂ og vand til kulsyre, som spaltes til bikarbonat og H⁺.</li><li>Cirka <b>23 %</b> bundet til hæmoglobin (carbaminohæmoglobin).</li><li>Cirka <b>7 %</b> opløst i plasma.</li></ul><p>CO₂ er også en syre, så vejrtrækningen er med til at holde pH konstant.</p>' },
    { h: 'Hvad styrer vejrtrækningen', p: '<p>Respirationscentrene sidder i <b>medulla oblongata</b> og <b>pons</b>. De sender rytmiske signaler til mellemgulvet og de ydre interkostalmuskler. Kemoreceptorer justerer rytmen:</p><ul><li><b>Centrale kemoreceptorer</b> i medulla registrerer H⁺ i hjernevæsken, som følger CO₂ i blodet. Det er den vigtigste drivkraft. Stiger PCO₂, stiger ventilationen.</li><li><b>Perifere kemoreceptorer</b> i glomus caroticum og aortalegemerne reagerer på lavt PO₂ (først tydeligt ved cirka 8 kPa), høj PCO₂ og lav pH.</li></ul><p>Under arbejde stiger ventilationen i takt med belastningen. Signaler fra bevægelsescortex og fra led og muskler får den til at stige allerede ved starten, før blodets indhold af ilt og kuldioxid ændres.</p>' },
    { h: 'Hyperventilation', p: '<p>Trækker du vejret hurtigere, end kroppen kræver, falder PCO₂, og pH stiger (respiratorisk alkalose). Det giver snurren i fingre og læber, svimmelhed og uro. Ro og langsom vejrtrækning normaliserer det.</p>' }
  ],
  strukturer: [],
  klinik: '<p>Ved <b>KOL</b> er gasudvekslingen nedsat, og SpO₂ kan være lav i hvile. Mål SpO₂ før og under træning, og stop eller sænk belastningen, hvis mætningen falder markant, eller patienten får åndenød. Patienter med kronisk høj PCO₂ kan have mindre drive fra CO₂, så vurder dem efter instruks fra lægen.</p>',
  quiz: [
    { q: 'Hvor stor en del af ilten i blodet er bundet til hæmoglobin?', a: ['Cirka 10 %', 'Cirka 50 %', 'Cirka 98,5 %', '100 %'], r: 2, x: 'Kun cirka 1,5 % er opløst i plasma.' },
    { q: 'Hvad er den vigtigste drivkraft for vejrtrækningen i hvile?', a: ['Lavt PO₂ i det arterielle blod', 'Stigende PCO₂ (og H⁺ i hjernevæsken)', 'Lav temperatur i hjernen', 'Hjerterytmens hastighed'], r: 1, x: 'De centrale kemoreceptorer i medulla reagerer på H⁺, som følger CO₂.' },
    { q: 'Hvilken hovedform bruger CO₂ til at blive transporteret i blodet?', a: ['Bundet til hæmoglobin', 'Opløst i plasma', 'Som bikarbonat', 'Som kulstof'], r: 2, x: 'Cirka 70 % transporteres som bikarbonat.' },
    { q: 'Hvad sker der med iltdissociationskurven i en arbejdende muskel?', a: ['Den forskydes mod højre, og mere ilt afgives', 'Den forskydes mod venstre, og mere ilt bindes', 'Den bliver helt flad og uden knæk', 'Den ændres ikke ved arbejde'], r: 0, x: 'Mere CO₂, lavere pH og højere temperatur giver Bohr-effekten.' },
      { t: 'sf', q: 'Cirka 70 % af kuldioxiden transporteres som bikarbonat.', r: true, x: 'Resten er cirka 23 % bundet til hæmoglobin og cirka 7 % opløst i plasma.' },
      { t: 'sf', q: 'Bohr-effekten flytter iltdissociationskurven mod venstre i en arbejdende muskel.', r: false, x: 'Kurven flytter mod højre, så hæmoglobin afgiver mere ilt, når CO₂ stiger og pH falder.' },
      { t: 'par', q: 'Match måden, CO₂ transporteres på, med andelen.', p: [['Som bikarbonat', 'Cirka 70 %'], ['Bundet til hæmoglobin', 'Cirka 23 %'], ['Opløst i plasma', 'Cirka 7 %']], x: 'CO₂ er også en syre, så vejrtrækningen er med til at holde pH konstant.' },
      { t: 'raek', q: 'Sæt omdannelsen af CO₂ i de røde blodlegemer i rækkefølge.', a: ['CO₂ og vand', 'Kulsyre', 'Bikarbonat og H⁺'], x: 'Enzymet kulsyreanhydrase fremskynder processen.' },
      { q: 'Hvad sker der ved hyperventilation?', a: ['PCO₂ falder og pH stiger', 'PCO₂ stiger og pH falder', 'PO₂ falder i alveolerne', 'pH og PCO₂ er uændrede'], r: 0, x: 'Det kaldes respiratorisk alkalose og giver snurren i fingre og læber. Ro og langsom vejrtrækning normaliserer det.' },
      { q: 'Under træning falder en KOL-patients SpO₂ markant. Hvad gør du?', a: ['Sænker eller stopper belastningen', 'Øger belastningen for at træne lungerne', 'Ignorerer det, hvis patienten er rolig', 'Giver patienten ilt på eget initiativ'], r: 0, x: 'Mål SpO₂ før og under træning, og sænk eller stop belastningen, hvis mætningen falder markant, eller patienten får åndenød.' }
  ]
});
