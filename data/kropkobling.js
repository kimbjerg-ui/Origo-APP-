// Origo · Kroppen: hvilke øvelser og hyppige skader hører til hvilken muskel. Nøglerne er de samme som i OB.MUSKLER.
// Øvelsesbiblioteket er lektion 1-4 i kapitlet 'oevelser'. Skader er id'er fra data/skader.js.
(function () {
  const OEV = {
    1: 'vasti rf gmax gmed bf st sm gas sol',
    2: 'pecmaj delt tri serr lat rhomb trap bic',
    3: 'ra obe obi tabd es multi gmax ilio',
    4: 'gmed bf st sm'
  };
  const SKA = {
    achilles: 'gas sol', sidehofte: 'gmed', supra: 'supra infra tmin subsc',
    tennis: 'ecrb ecrl ed', laendprolaps: 'es multi ql'
  };
  const H = {};
  const put = (tab, felt) => Object.entries(tab).forEach(([id, ks]) => ks.split(' ').forEach(k => { (H[k] = H[k] || { oev: [], ska: [] })[felt].push(+id || id); }));
  put(OEV, 'oev'); put(SKA, 'ska');
  OB.KROP = OB.KROP || {}; OB.KROP.hang = H;
})();
