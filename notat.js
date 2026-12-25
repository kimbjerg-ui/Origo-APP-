// Origo · Byg notatet: læg hver sætning på den rigtige plads, find det, der mangler, og se det færdige notat. Data: data/notat.js.
const PL = [['S', 'Subjektivt', 'Det fortæller personen eller de pårørende.'], ['O', 'Objektivt', 'Det er noget, du ser, mærker eller måler.'], ['V', 'Vurdering', 'Det er det, du tror, det betyder.'], ['M', 'Mål', 'Det er det, I gerne vil nå.'], ['P', 'Plan', 'Det er det, der skal ske.'], ['U', 'Udført', 'Det er det, du gjorde, og hvordan personen reagerede.'], ['E', 'Evaluering', 'Det viser, om det virkede.'], ['X', 'Hører ikke til', 'Det hører ikke til i et notat.']];
// Kun notater fra ens eget studie. Uden valgt studie vises alle.
export const notatMine = (L, S, udd = S.udd) => { const m = L.filter(x => x.fag === udd); return m.length ? m : L; };
export const notatNaeste = (L, S, udd = S.udd) => { const A = notatMine(L, S, udd); return A.find(x => S.notat[x.id] === undefined) || A[0]; };
export function notat(c, id) {
  const { app, L, S, esc, shuf } = c, x = L.find(y => y.id === id);
  if (!x) return liste();
  c.track('lektion_start', 'notat');
  const en = document.documentElement.lang === 'en', EN = { S: 'S', O: 'O', V: 'A', M: 'G', P: 'P', U: 'D', E: 'E' }, R = shuf(x.s), lagt = []; let n = 0, ok = 0;
  const ansigt = `<img class="ans" src="img/a-${x.a}.svg" alt="" width="56" height="56">`;
  app.innerHTML = `<div class="sam not"><div class="kvtop"><a class="kvx" href="#notat" aria-label="Luk">✕</a><div class="kvbar" aria-hidden="true">${[...R, 0].map(() => '<i></i>').join('')}</div></div><div class="samp">${ansigt}<p class="samh"><b>${esc(x.navn)}</b><br>${esc(x.hvem)}</p></div><div id="noI" aria-live="polite"></div><div id="noN"></div><button class="kvmeld" id="noF">Er der en fejl her?</button></div>`;
  const I = app.querySelector('#noI'), N = app.querySelector('#noN'); app.querySelector('#noF').onclick = () => c.meld(n + 1, `Notat: ${x.navn}`);
  const bar = () => app.querySelectorAll('.kvbar i').forEach((e, j) => e.className = j < n ? 'f' : j === n ? 'n' : '');
  const papir = () => `<div class="nop">${PL.slice(0, 7).map(([k, t]) => { const s = x.s.filter(y => y[0] === k && lagt.includes(y)); return `<div class="nor${s.length ? ' f' : ''}"><i aria-hidden="true">${en ? EN[k] : t[0]}</i><div><b>${t}</b>${s.map(y => `<p>${esc(y[1])}</p>`).join('')}</div></div>`; }).join('')}</div>`;
  const naeste = (t, f) => { const b = I.querySelector('#noV'); b.textContent = t; b.onclick = f; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); };
  function saetning() {
    bar(); if (n >= R.length) return mangler(); const s = R[n];
    I.innerHTML = `<p class="samq">Hvor hører sætningen hjemme?</p><blockquote class="noq">${esc(s[1])}</blockquote><div class="nog" role="group" aria-label="Pladser">${PL.map(([k, t]) => `<button class="opt" data-k="${k}">${t}</button>`).join('')}</div>`; N.innerHTML = '';
    I.querySelector('.nog').onclick = e => {
      const b = e.target.closest('[data-k]'); if (!b) return; const r = b.dataset.k === s[0], P = PL.find(p => p[0] === s[0]); if (r) ok++; lagt.push(s);
      I.innerHTML = `<blockquote class="noq">${esc(s[1])}</blockquote><div class="samx p${r ? 2 : 0}"><b>${r ? 'Rigtigt.' : 'Ikke helt.'} ${P[1]}.</b> <span>${esc(s[0] === 'X' ? s[2] : P[2])}</span></div><div class="kvbund"><button class="btn acc" id="noV"></button></div>`;
      N.innerHTML = `<h2 class="lagh">Notatet indtil nu</h2>${papir()}`; window.scrollTo(0, 0); naeste(n < R.length - 1 ? 'Næste sætning' : 'Videre', () => { n++; saetning(); });
    };
    window.scrollTo(0, 0);
  }
  function mangler() {
    I.innerHTML = `<p class="samq">Læs notatet. Hvad mangler der?</p><div class="opts">${shuf(x.m.map((t, j) => [t, j])).map(([t, j]) => `<button class="opt" data-j="${j}">${esc(t)}</button>`).join('')}</div>`; N.innerHTML = papir(); window.scrollTo(0, 0);
    I.querySelector('.opts').onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; const r = b.dataset.j === '0'; if (r) ok++;
      I.innerHTML = `<div class="samx p${r ? 2 : 0}"><b>${r ? 'Rigtigt.' : 'Ikke helt.'} ${esc(x.m[0])}.</b> <span>${esc(x.mx)}</span></div><div class="kvbund"><button class="btn acc" id="noV"></button></div>`; naeste('Se det færdige notat', slut); };
  }
  function slut() {
    const af = R.length + 1, p = Math.round(ok / af * 100), foer = S.notat[x.id]; S.notat[x.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 20 : 5); c.save(); c.track('lektion_faerdig', 'notat');
    const ny = notatNaeste(L, S, c.udd), y = ny.id === x.id ? notatMine(L, S, c.udd).find(z => z !== x) : ny;
    app.innerHTML = `<div class="sam not samslut"><div class="kick">${esc(x.navn)}</div><h1>${ok} af ${af} på plads</h1><p class="lead">Sådan ser det færdige notat ud.</p>${papir()}
      <h2>Fem ting, før du trykker gem</h2><ol class="kvliste"><li><b>Rigtig person?</b> Tjek navn og CPR-nummer.</li><li><b>Tid og navn.</b> Hvornår skete det, og hvem skriver?</li><li><b>Faresignaler.</b> Skriv, hvad du spurgte om og tjekkede, også når alt var normalt.</li><li><b>Samtykke.</b> Hvad fik personen at vide, og hvad sagde personen ja eller nej til?</li><li><b>Må personen læse det?</b> Skriv, så du kan stå ved det.</li></ol>
      <p class="mut small">${esc(x.navn)} er opdigtet. Skriv aldrig om rigtige patienter i Origo. Brug den skabelon, dit sted bruger.</p>
      <div class="kvvalg">${y ? `<a class="btn acc" href="#notat/${y.id}">Byg et notat til: ${esc(y.navn)}${y.fag === x.fag ? '' : ` · ${esc(c.fag(y.fag))}`}</a>` : ''}<button class="btn line" id="noR">Prøv igen</button>${c.laes('journalfoering-4')}<a class="btn ghost" href="#notat">Alle notater</a></div></div>`;
    app.querySelector('#noR').onclick = () => notat(c, id); window.scrollTo(0, 0);
  }
  saetning();
  function liste() {
    const A = notatMine(L, S, c.udd), k = A.filter(y => S.notat[y.id] !== undefined).length;
    app.innerHTML = `<div class="kick">For alle studier</div><h1>Byg et notat</h1><p class="lead" style="margin-bottom:20px">Læg sætningerne på den rigtige plads, og find det, der mangler. Det tager ca. 3 minutter.</p>${k && A.length > 1 ? `<p class="mut">${k} af ${A.length} notater bygget</p>` : ''}
      <div class="lomg">${A.map(y => `<a class="lom lomr${S.notat[y.id] !== undefined ? ' ok' : ''}${y.fag === c.udd ? ' mit' : ''}" href="#notat/${y.id}"><img class="ans" src="img/a-${y.a}.svg" alt="" width="56" height="56" loading="lazy"><b>${esc(A.every(z => z.fag === y.fag) ? y.navn : c.fag(y.fag))}</b><span>${esc(y.hvem)}</span></a>`).join('')}</div><p style="margin-top:22px">${c.laes('journalfoering-4')}</p>`; window.scrollTo(0, 0);
  }
}
