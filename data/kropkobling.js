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
  OB.KROP = OB.KROP || {}; OB.KROP.hjaelp = {
  stol: ['Er musklerne svage, kan højere stol, armlæn eller stolehævere aflaste hofte og knæ.|If the muscles are weak, a higher chair, armrests or a chair raiser can relieve the hip and knee.', 'hjaelpemidler-3'],
  gaa: ['Ved usikker gang kan stok eller rollator give stabilitet, og de skal tilpasses personen og hjemmet.|With unsteady walking, a cane or walker can give stability and must be fitted to the person and the home.', 'hjaelpemidler-3'],
  trappe: ['Ved svage ben kan et ekstra gelænder og god belysning gøre trapper mere sikre.|With weak legs, an extra handrail and good lighting can make stairs safer.', 'hjaelpemidler-3'],
  greb: ['Er grebet svagt, kan tykkere håndtag og antiglidemåtte hjælpe i hverdagen.|If the grip is weak, thicker handles and a non-slip mat can help in daily life.', 'hjaelpemidler-4']
};
OB.KROP.hang = H;
})();
