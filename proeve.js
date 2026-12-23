// Origo · Eksamenstræning: træk en case, forbered dig, svar højt på tid, kryds stikord af, og svar på eksaminators spørgsmål. Data: data/proeve.js.
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const FORB = 120, SVAR = 300; // to minutter til at forberede sig, fem til at svare
let ur = 0;
export const proeveMine = (L, udd) => { const m = L.filter(x => x.fag === udd); return m.length ? m : L; };
export const proeveNaeste = (L, S) => { const m = proeveMine(L, S.udd); return m.find(x => S.proeve[x.id] === undefined) || [...m].sort((a, b) => S.proeve[a.id] - S.proeve[b.id])[0]; };
export function proeve(c, id) {
  const { app, L, S, esc } = c, x = L.find(y => y.id === id); clearInterval(ur);
  if (!x) return liste();
  const maal = new Set(), alle = x.g.flatMap(([, p], i) => p.map((_, j) => `${i}-${j}`)); let sagt = [];
  c.track('lektion_start', 'proeve');
  const ramme = (trin, html) => { clearInterval(ur); app.innerHTML = `<div class="sam prv"><div class="kvtop"><a class="kvx" href="#proeve" aria-label="Luk øvelsen">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${trin * 25}%"></i></div><span class="mut small">Trin ${trin} af 4</span></div>${html}</div>`; window.scrollTo(0, 0); };
  const sag = `<div class="card samo">${c.ansigt('proeve', x.id, 'hj')}<b>${esc(x.titel)}</b><p>${esc(x.sag)}</p><p class="prvo">${esc(x.opg)}</p></div>`;
  // Uret går videre, selv om fanen har været i baggrunden, fordi det regner fra et sluttidspunkt.
  function nedtael(sek, slut) {
    const til = Date.now() + sek * 1000, e = app.querySelector('#prvT'), b = app.querySelector('#prvB');
    const vis = () => { const r = Math.max(0, Math.round((til - Date.now()) / 1000)); if (!e.isConnected) return clearInterval(ur); e.textContent = mmss(r); b.style.width = r / sek * 100 + '%'; if (!r) { clearInterval(ur); slut(); } };
    vis(); ur = setInterval(vis, 250);
  }
  const tid = '<div class="prvt"><span id="prvT" role="timer"></span><div class="bar"><i id="prvB"></i></div></div>';
  const melde = '<button class="kvmeld" id="prvF">Er der en fejl i casen?</button>';
  const meld = () => { app.querySelector('#prvF').onclick = () => c.meld(1, x.titel); };
  function et() {
    ramme(1, `<h1>Forbered dig</h1>${sag}${tid}<p class="mut">Skriv kun stikord. Tre overskrifter er nok.</p><div class="kvbund"><button class="btn acc" id="prvN">Jeg er klar</button></div>${melde}`);
    meld(); app.querySelector('#prvN').onclick = to; nedtael(FORB, () => { app.querySelector('#prvT').textContent = 'Tiden er gået'; });
  }
  function to() {
    ramme(2, `<h1>Svar højt</h1>${sag}${tid}<p class="mut">Rejs dig op, og sig det, som om eksaminator sidder foran dig. Du kan optage dig selv med telefonens egen optager. Undgå rigtige patienters navne.</p><div class="kvbund"><button class="btn acc" id="prvN">Jeg er færdig</button></div>`);
    app.querySelector('#prvN').onclick = tre; nedtael(SVAR, () => { app.querySelector('#prvT').textContent = 'Tiden er gået'; });
  }
  function tre() {
    ramme(3, `<h1>Hvad fik du sagt?</h1><p class="lead">Kryds kun det af, du sagde højt. Andre gode svar kan også være rigtige.</p>${x.g.map(([h, p], i) => `<fieldset class="prvg"><legend>${esc(h)}</legend>${p.map((t, j) => `<label><input type="checkbox" data-m="${i}-${j}"${maal.has(`${i}-${j}`) ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</fieldset>`).join('')}<div class="kvbund"><button class="btn acc" id="prvN">Videre til eksaminator</button></div>`);
    app.querySelectorAll('[data-m]').forEach(i => i.onchange = () => { i.checked ? maal.add(i.dataset.m) : maal.delete(i.dataset.m); });
    app.querySelector('#prvN').onclick = () => fire(0);
  }
  function fire(n) {
    const [q, a] = x.spm[n];
    ramme(4, `<h1>Eksaminator spørger</h1><div class="samc"><div class="bob de">${esc(q)}</div></div><p class="mut" id="prvH">Sig dit svar højt først.</p><div id="prvS"><button class="btn acc" id="prvV">Vis et godt svar</button></div>`);
    app.querySelector('#prvV').onclick = () => {
      app.querySelector('#prvH').remove();
      app.querySelector('#prvS').innerHTML = `<div class="samx p2" role="status"><b>Et godt svar</b><br><span>${esc(a)}</span></div><p class="samq" style="margin-top:16px">Fik du det sagt?</p><div class="kvbund"><button class="btn line" data-j="1">Ja, det meste</button><button class="btn line" data-j="0">Ikke helt</button></div>`;
      app.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { sagt[n] = +b.dataset.j; n + 1 < x.spm.length ? fire(n + 1) : slut(); });
    };
  }
  function slut() {
    clearInterval(ur);
    const ok = maal.size + sagt.reduce((s, v) => s + v, 0), af = alle.length + x.spm.length, p = Math.round(ok / af * 100), foer = S.proeve[x.id];
    S.proeve[x.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 30 : 10); c.save(); c.track('lektion_faerdig', 'proeve');
    const mangler = x.g.map(([h, P], i) => [h, P.filter((_, j) => !maal.has(`${i}-${j}`))]).filter(g => g[1].length), n = proeveNaeste(L.filter(y => y.id !== x.id), S);
    app.innerHTML = `<div class="samslut"><div class="kick">${esc(x.titel)}</div><div class="kvtal">${ok}/${af}</div><h1>${p >= 75 ? 'Stærkt svar' : p >= 45 ? 'Godt grundlag' : 'En god første gang'}</h1>
      <p class="mut">Det er din egen vurdering og ikke en karakter. ${foer !== undefined ? `Bedste før: ${foer} %.` : 'Prøv den samme case igen om et par dage.'}</p>
      ${mangler.length ? `<h2>Få det her med næste gang</h2>${mangler.map(([h, P]) => `<div class="card samo"><b>${esc(h)}</b><ul class="prvm">${P.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}` : ''}
      <div class="card samo"><b>Øv med en ven</b><p>Lad en ven være eksaminator, læse casen op og stille spørgsmålene. Bagefter siger I hver én ting, der var god, og én ting, der kan blive bedre.</p></div>
      <div class="kvvalg">${n ? `<a class="btn acc" href="#proeve/${n.id}">Næste case: ${esc(n.titel)}</a>` : ''}<button class="btn line" id="prvR">Prøv casen igen</button>${x.les.map(c.laes).join('')}<a class="btn ghost" href="#proeve">Alle cases</a></div></div>`;
    app.querySelector('#prvR').onclick = () => proeve(c, id); window.scrollTo(0, 0);
  }
  et();
  function liste() {
    const mine = proeveMine(L, S.udd), rest = L.filter(y => !mine.includes(y));
    const kort = y => `<a class="lom lomr${S.proeve[y.id] !== undefined ? ' ok' : ''}" href="#proeve/${y.id}">${c.ansigt('proeve', y.id)}<b>${esc(y.titel)}</b><span>${esc(c.fag(y.fag))}${S.proeve[y.id] !== undefined ? ` · ${S.proeve[y.id]} %` : ''}</span></a>`;
    app.innerHTML = `<div class="kick">Eksamen</div><h1>Øv dig til mundtlig eksamen</h1><p class="lead" style="margin-bottom:18px">Du får en case, to minutter til at forberede dig og fem til at svare højt. Bagefter ser du stikordene, og eksaminator stiller to spørgsmål.</p>
      <a class="btn acc" href="#proeve/${proeveNaeste(L, S).id}">Træk en case</a>
      <h2 class="lagh" style="margin-top:28px">Dine cases</h2><div class="lomg">${mine.map(kort).join('')}</div>
      ${rest.length ? `<details class="mere" style="margin-top:22px"><summary>Cases fra andre fag</summary><div class="lomg">${rest.map(kort).join('')}</div></details>` : ''}
      ${c.anatomi ? '<p style="margin-top:22px"><a class="btn line" href="#mundtlig">Mundtlig anatomi, region for region</a></p>' : ''}
      <p class="note" style="margin-top:20px">Casene er opdigtede og er ikke pensum. Tjek altid, hvad din egen eksamen kræver.</p>`;
  }
}
