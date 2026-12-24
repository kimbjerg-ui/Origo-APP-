// Origo · Ekstra øvelsesspørgsmål til kapitlet om strålebehandling. Egne spørgsmål, bygget på kapitlernes tekster.
// Køres efter kapitlerne og lægger spørgsmål til hver lektions quiz på dansk og engelsk.
(function () {
  const T = (a) => ({ __t: a });
  const M = (q, o, x) => ({ q: q, a: o, r: 0, x: x });
  const S = (q, r, x) => ({ t: 'sf', q: q, r: r, x: x });
  const P = (q, p, x) => ({ t: 'par', q: q, p: p, x: x });
  const R = (q, a, x) => ({ t: 'raek', q: q, a: a, x: x });
  const X = {
    'straalebehandling:0': [
      M(['Hvem placerer patienten og giver behandlingen?', 'Who positions the patient and gives the treatment?'], [['Radiografen', 'The radiographer'], ['Fysikeren', 'The physicist'], ['Onkologen alene', 'The oncologist alone'], ['Receptionisten', 'The receptionist']], ['Fysikeren laver planen og tjekker maskinen.', 'The physicist makes the plan and checks the machine.']),
      M(['Hvem beslutter målet og tegner volumenerne?', 'Who decides the goal and draws the volumes?'], [['Onkologen', 'The oncologist'], ['Radiografen', 'The radiographer'], ['Sygeplejersken', 'The nurse'], ['Patienten', 'The patient']], ['Alle har en rolle i sikkerheden.', 'Everyone has a role in safety.']),
      S(['Små afvigelser i patientens stilling rettes, før strålerne tændes.', 'Small deviations in the patient’s position are corrected before the beam is turned on.'], true, ['Ofte kontrolleres et billede først.', 'Often an image is checked first.']),
      R(['Sæt forløbet i rækkefølge.', 'Put the course in order.'], [['Planlægnings-CT', 'Planning CT'], ['Målvolumener tegnes', 'Target volumes are drawn'], ['Dosisplan', 'Dose plan'], ['Kvalitetssikring', 'Quality assurance'], ['Behandling og opfølgning', 'Treatment and follow-up']], ['Hver behandling kontrolleres igen.', 'Every treatment is checked again.'])
    ],
    'straalebehandling:1': [
      M(['Hvad er CTV?', 'What is CTV?'], [['GTV plus et område, hvor der kan være usynlige kræftceller', 'GTV plus an area where invisible cancer cells may be'], ['Kun den synlige tumor', 'Only the visible tumour'], ['Kun risikoorganerne', 'Only the organs at risk'], ['Maskinens lameller', 'The machine’s leaves']], ['PTV lægger en margen oveni.', 'PTV adds a margin on top.']),
      M(['Hvad er et risikoorgan?', 'What is an organ at risk?'], [['Et rask organ tæt på tumor, der skal skånes', 'A healthy organ close to the tumour that should be spared'], ['Selve tumor', 'The tumour itself'], ['Strålemaskinen', 'The radiation machine'], ['Dosisplanen', 'The dose plan']], ['Fx rygmarv, øjenlinse eller hjerte.', 'For example spinal cord, lens or heart.']),
      S(['Strålerne kommer fra flere retninger, så vævet på vejen ind og ud skånes.', 'The beams come from several directions so the tissue on the way in and out is spared.'], true, ['Virkningen er størst, hvor strålerne krydser.', 'The effect is greatest where the beams cross.']),
      R(['Sæt målvolumenerne fra mindst til størst.', 'Put the target volumes from smallest to largest.'], [['GTV', 'GTV'], ['CTV', 'CTV'], ['PTV', 'PTV']], ['Hver omslutter den forrige.', 'Each encloses the previous one.'])
    ],
    'straalebehandling:2': [
      M(['Hvorfor får raskt væv tid til at komme sig ved opdelt behandling?', 'Why does healthy tissue get time to recover with split treatment?'], [['Raske celler er som regel bedre til at reparere sig mellem behandlingerne', 'Healthy cells are usually better at repairing between treatments'], ['Raske celler tåler ikke stråling', 'Healthy cells tolerate no radiation'], ['Kræftceller dør af sig selv', 'Cancer cells die on their own'], ['Maskinen skal køle af', 'The machine must cool down']], ['Kræften rammes gang på gang.', 'The cancer is hit again and again.']),
      M(['Hvad er årsagen til, at iltrige celler er interessante?', 'Why are oxygen-rich cells of interest?'], [['De er mere følsomme for stråling', 'They are more sensitive to radiation'], ['De er mere resistente', 'They are more resistant'], ['De dør straks', 'They die at once'], ['De deler sig ikke', 'They do not divide']], ['Tumor får bedre ilt mellem behandlingerne.', 'The tumour gets better oxygen between treatments.']),
      S(['Lange pauser mellem behandlinger kan lade kræftceller vokse igen.', 'Long pauses between treatments can let cancer cells grow again.'], true, ['Derfor planlægges pauserne.', 'This is why pauses are planned.']),
      S(['Få store behandlinger bruges aldrig.', 'A few large treatments are never used.'], false, ['I nogle tilfælde er det planlagt og begrundet.', 'In some cases it is planned and justified.'])
    ]
  };
    const conv = (v, i) => Array.isArray(v) ? (v.length === 2 && typeof v[0] === 'string' && typeof v[1] === 'string' ? v[i] : v.map(x => conv(x, i))) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'r' || k === 't' ? x : conv(x, i)])) : v;
  for (const [key, list] of Object.entries(X)) {
    const [id, n] = key.split(':');
    [[OB.LEKTIONER, 0], [OB.LEKTIONER_EN, 1]].forEach(([store, i]) => {
      const les = store[id] && store[id][+n];
      if (!les) return;
      list.forEach(q => les.quiz.push(conv(JSON.parse(JSON.stringify(q)), i)));
    });
  }
})();
