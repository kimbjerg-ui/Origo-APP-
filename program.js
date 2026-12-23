// Origo · Byg et program: mød en person, vælg mål, tre øvelser og dosis, og juster en uge senere. Data: data/program.js.
export const progNaeste = (L, S) => L.find(x => S.prog[x.id] === undefined) || [...L].sort((a, b) => S.prog[a.id] - S.prog[b.id])[0];
const DOM = ['Passer ikke lige nu.', 'Kan bruges.', 'Godt valg.'];
export function program(c, id) {
  const { app, L, S, esc, shuf, src } = c, x = L.find(y => y.id === id);
  if (!x) return liste();
  c.track('lektion_start', 'program');
  const valgt = { maal: null, oev: [], dosis: null, just: null }, navn = x.navn.split(',')[0];
  const ramme = (trin, html) => { app.innerHTML = `<div class="sam prv"><div class="kvtop"><a class="kvx" href="#program" aria-label="Luk programmet">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${trin * 20}%"></i></div><span class="mut small">Trin ${trin} af 5</span></div>${html}</div>`; window.scrollTo(0, 0); };
  function person() {
    ramme(1, `<h1>${esc(x.titel)}</h1><div class="samp">${c.ansigt('program', x.id)}<p class="samh"><b>${esc(x.navn)}</b><br>${esc(x.sag)}</p></div><div class="samc"><div class="bob de">${esc(x.siger)}</div></div><div class="lomn fare"><b>Tjek først</b><p>${esc(x.tjek)}</p></div><div class="kvbund"><button class="btn acc" id="pgN">Byg et program</button></div><button class="kvmeld" id="pgF">Er der en fejl i casen?</button>`);
    app.querySelector('#pgN').onclick = maal; app.querySelector('#pgF').onclick = () => c.meld(1, x.titel);
  }
  // Ét valg ud af tre med svar med det samme.
  function et(trin, kick, h, A, felt, videre, top = '') {
    ramme(trin, `<div class="kick">${kick}</div><h1>${h}</h1>${top}<div class="opts" role="group">${shuf(A.map((a, j) => ({ a, j }))).map(({ a, j }) => `<button class="opt" data-j="${j}">${esc(a.t)}</button>`).join('')}</div><div id="pgS"></div>`);
    const O = app.querySelector('.opts');
    O.onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || valgt[felt]) return; const a = valgt[felt] = A[+b.dataset.j];
      O.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (o === b) o.classList.add('valgt'); });
      app.querySelector('#pgS').innerHTML = `<div class="samx p${a.p}" role="status"><b>${DOM[a.p]}</b> <span>${esc(a.h)}</span></div>${a.p < 2 ? `<p class="mut">Endnu bedre: ${esc(A.find(y => y.p === 2).t)}</p>` : ''}<div class="kvbund"><button class="btn acc" id="pgN">Videre</button></div>`;
      const n = app.querySelector('#pgN'); n.onclick = videre; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
    };
  }
  const maal = () => et(2, esc(navn), 'Hvilket mål vælger I?', x.maal, 'maal', oevelser);
  function oevelser() {
    ramme(3, `<div class="kick">${esc(navn)}</div><h1>Vælg tre øvelser</h1><p class="mut">Mål: ${esc(x.maal.find(m => m.p === 2).t)}</p><div class="pgo" role="group">${shuf(x.oev).map(o => `<button data-o="${o.o}" aria-pressed="false"><img src="${src(o.img)}" alt=""><b>${esc(o.t)}</b></button>`).join('')}</div><div class="kvbund"><button class="btn acc" id="pgN" disabled>Vælg tre</button></div>`);
    const N = app.querySelector('#pgN');
    app.querySelector('.pgo').onclick = e => {
      const b = e.target.closest('[data-o]'); if (!b) return; const i = valgt.oev.indexOf(b.dataset.o);
      if (i >= 0) valgt.oev.splice(i, 1); else if (valgt.oev.length < 3) valgt.oev.push(b.dataset.o); else return;
      b.setAttribute('aria-pressed', i < 0); N.disabled = valgt.oev.length !== 3; N.textContent = valgt.oev.length === 3 ? 'Se, hvad der passer' : 'Vælg tre';
    };
    N.onclick = () => {
      const R = [...x.oev].sort((a, b) => (valgt.oev.includes(b.o) - valgt.oev.includes(a.o)) || b.p - a.p);
      const kort = o => `<div class="pgr p${o.p}${/cykel|trappe/.test(o.o) ? ' en' : ''}"><img src="${src(o.img)}" alt=""><div><b>${esc(o.t)}</b><span class="pgd">${o.p === 2 && !valgt.oev.includes(o.o) ? 'Ville også passe godt.' : DOM[o.p]}</span><p>${esc(o.h)}</p></div></div>`;
      ramme(3, `<div class="kick">${esc(navn)}</div><h1>Dine tre øvelser</h1>${R.slice(0, 3).map(kort).join('')}<h2 class="lagh" style="margin-top:22px">Dem, du ikke valgte</h2>${R.slice(3).map(kort).join('')}<div class="kvbund"><button class="btn acc" id="pgN">Videre</button></div>`);
      app.querySelector('#pgN').onclick = dosis;
    };
  }
  const dosis = () => et(4, esc(navn), 'Hvor meget og hvor tit?', x.dosis, 'dosis', uge);
  const uge = () => et(5, 'Lidt senere', 'Hvad gør du nu?', x.just, 'just', slut, `<p class="samh pgu">${esc(x.uge)}</p>`);
  function slut() {
    const O = valgt.oev.map(k => x.oev.find(o => o.o === k)), pt = valgt.maal.p + valgt.dosis.p + valgt.just.p + O.reduce((s, o) => s + o.p, 0), p = Math.round(pt / 12 * 100), foer = S.prog[x.id];
    S.prog[x.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 30 : 10); c.save(); c.track('lektion_faerdig', 'program');
    const n = progNaeste(L.filter(y => y.id !== x.id), S), bedst = x.oev.filter(o => o.p === 2).slice(0, 3);
    app.innerHTML = `<div class="samslut"><div class="kick">${esc(x.titel)}</div><div class="kvtal">${pt}/12</div><h1>${p >= 80 ? 'Et stærkt program' : p >= 50 ? 'Et godt udgangspunkt' : 'Prøv at bygge det igen'}</h1><div class="lomn"><b>Husk</b><p>${esc(x.husk)}</p></div>
      <h2>Et program, der passer til ${esc(navn)}</h2><div class="card samo pgp"><p><b>Mål</b><br>${esc(x.maal.find(m => m.p === 2).t)}</p><div class="pgm">${bedst.map(o => `<figure><img src="${src(o.img)}" alt=""><figcaption>${esc(o.t)}</figcaption></figure>`).join('')}</div><p><b>Hvor meget</b><br>${esc(x.dosis.find(m => m.p === 2).t)}</p><p><b>Tjek først</b><br>${esc(x.tjek)}</p></div>
      <p class="mut small">${esc(navn)} er opdigtet. Der findes flere gode programmer end dette, og en rigtig person skal undersøges først.</p>
      <div class="kvvalg">${n ? `<a class="btn acc" href="#program/${n.id}">Næste person: ${esc(n.navn)}</a>` : ''}<button class="btn line" id="pgI">Byg det igen</button>${x.les.map(c.laes).join('')}<a class="btn ghost" href="#program">Alle personer</a></div></div>`;
    app.querySelector('#pgI').onclick = () => program(c, id); window.scrollTo(0, 0);
  }
  person();
  function liste() {
    app.innerHTML = `<div class="kick">Træning</div><h1>Byg et program</h1><p class="lead" style="margin-bottom:18px">Mød en person. Vælg mål, øvelser og mængde, og se, om det holder ugen efter.</p>
      <div class="lomg">${L.map(y => `<a class="lom lomr${S.prog[y.id] !== undefined ? ' ok' : ''}" href="#program/${y.id}">${c.ansigt('program', y.id)}<b>${esc(y.titel)}</b><span>${esc(y.navn)}${S.prog[y.id] !== undefined ? ` · ${S.prog[y.id]} %` : ''}</span></a>`).join('')}</div>
      <p style="margin-top:22px"><a class="btn line" href="#traeningslaere">Læs om træningslære</a></p><p class="note">Personerne er opdigtede. Det er undervisning og ikke et træningsprogram til dig eller en patient.</p>`;
  }
}
