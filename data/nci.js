// Origo · Plancher fra National Cancer Institute (NCI Visuals Online): tre tegninger af normale og kræftceller.
// Tegner: Pat Kenny (NCI, 1989-1990). NCI-siderne mærker billederne "Public Domain" (Reuse Restrictions: None); Wikimedia Commons har kopier mærket public domain. Se RETTIGHEDER.md.
// Titler og beskrivelser er Origos egne. Billederne har engelsk tekst. Tegningerne viser principper, ikke en diagnose.
(function () {
  const N = (nr, t, d) => ({ t, d, src: `img/nci-${nr}.webp`, nci: nr, cr: 'Pat Kenny', omr: 'Celler og kræft (NCI)' });
  Object.assign(OB.PLANCHER, {
    'nci-2512': N('2512', 'Normale og kræftceller: opbygning', 'Normale celler til venstre og kræftceller til højre: størrelse af cytoplasma, antal kerner og nukleoler og kromatinets udseende.'),
    'nci-2493': N('2493', 'Normale og kræftceller med forklaringer', 'Normale og kræftceller side om side, med pile til forskellene, fx flere store nukleoler og flerkernede celler.'),
    'nci-2513': N('2513', 'Normal og unormal celledeling', 'Normal mitose sammenlignet med tre unormale former: efterslæbende kromosom, standset mitose og mitose med flere poler.')
  });
})();
