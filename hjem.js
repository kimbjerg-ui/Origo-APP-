// Origo · Gør hjemmet klar: gå rundt i rummet, tryk på det, du vil tale med borgeren om, og find en løsning. Rummet ændrer sig, når man vælger. Data: data/hjem.js og data/hjemscener.js.
export const hjemNaeste = (L, S) => L.find(x => S.hjem[x.id] === undefined) || [...L].sort((a, b) => S.hjem[a.id] - S.hjem[b.id])[0];
export function hjem(c, id) {
  const { app, L, S, esc, shuf, en } = c, x = L.find(y => y.id === id), T = (da, e) => en ? e : da, W = 720, H = 680, TRYK = 5;
  const lag = (sc, ny) => { const s = window.OB.HJEMSCENE[sc]; return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${s.b}${Object.entries(s.t).map(([k, v]) => `<g data-l="${k}">${v[ny.has(k) ? 1 : 0]}</g>`).join('')}</svg>`; };
  if (!x) return liste();
  c.track('lektion_start', 'hjem');
  const navn = x.navn.split(',')[0], V = x.ting.filter(t => t.vigtig), set = new Map(), ny = new Set();
  const top = `<div class="kvtop"><a class="kvx" href="#hjemmet" aria-label="${T('Luk øvelsen', 'Close the exercise')}">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i id="hjB" style="width:0"></i></div><span class="mut small" id="hjT"></span></div>`;
  (function person() {
    app.innerHTML = `<div class="sam prv und" data-no-t>${top}<h1>${esc(x.titel)}</h1><div class="samp">${c.ansigt(x.id)}<p class="samh"><b>${esc(x.navn)}</b><br>${esc(x.sag)}</p></div><div class="samc"><div class="bob de">${esc(x.maal)}</div></div><div class="hjr">${lag(x.scene, ny)}</div><p>${T(`Du er på hjemmebesøg. Der er tid til at tale om fem ting i rummet. Vælg dem, der betyder mest for ${navn}.`, `You are on a home visit. There is time to talk about five things in the room. Choose the ones that matter most to ${navn}.`)}</p><div class="kvbund"><button class="btn acc" id="hjN">${T('Gå ind i rummet', 'Enter the room')}</button></div><button class="kvmeld" id="hjF">${T('Er der en fejl i casen?', 'Is there a mistake in the case?')}</button></div>`;
    app.querySelector('#hjN').onclick = rum; app.querySelector('#hjF').onclick = () => c.meld(1, x.titel); app.querySelector('#hjT').textContent = ''; window.scrollTo(0, 0);
  })();
  function rum() {
    app.innerHTML = `<div class="sam prv und" data-no-t>${top}<h1 class="hjh">${T('Hvad vil du tale om?', 'What do you want to talk about?')}</h1><p class="mut small hjm">${T('Mål', 'Goal')}: ${esc(x.maal)}</p><div class="hjr" id="hjR">${lag(x.scene, ny)}${x.ting.map(t => { const [a, b, w, h] = t.f; return `<button class="hjs" data-t="${t.id}" style="left:${a / W * 100}%;top:${b / H * 100}%;width:${w / W * 100}%;height:${h / H * 100}%" aria-label="${esc(t.n)}"><i aria-hidden="true">+</i></button>`; }).join('')}</div><div id="hjK" aria-live="polite"><p class="mut">${T('Tryk på en ting i rummet.', 'Tap something in the room.')}</p></div></div>`;
    tael(); app.querySelector('#hjR').onclick = e => { const b = e.target.closest('[data-t]'); if (b && !b.disabled) aabn(x.ting.find(t => t.id === b.dataset.t), b); }; window.scrollTo(0, 0);
  }
  const tael = () => { app.querySelector('#hjB').style.width = `${set.size / TRYK * 100}%`; app.querySelector('#hjT').textContent = `${set.size} ${T('af', 'of')} ${TRYK}`; };
  const slutnu = () => set.size >= TRYK || V.every(t => set.has(t.id));
  function laas(paa) { app.querySelectorAll('.hjs').forEach(b => { b.disabled = paa || set.has(b.dataset.t); }); }
  function aabn(t, b) {
    set.set(t.id, 0); tael(); laas(true); b.classList.add('nu'); const K = app.querySelector('#hjK');
    const videre = () => { const n = K.querySelector('#hjN'); n.onclick = () => { b.classList.remove('nu'); b.classList.add(t.vigtig ? 'ok' : 'nej'); b.querySelector('i').textContent = t.vigtig ? '✓' : '·'; if (slutnu()) return slut(); laas(false); K.innerHTML = `<p class="mut">${T(`Du har tid til ${TRYK - set.size} mere.`, `You have time for ${TRYK - set.size} more.`)}</p>`; app.querySelector('#hjR').scrollIntoView({ block: 'nearest' }); }; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); }, knap = `<div class="kvbund"><button class="btn acc" id="hjN">${T('Videre', 'Continue')}</button></div>`;
    if (!t.vigtig) { c.touch(0); K.innerHTML = `<div class="samx p1"><b>${esc(t.n)}: ${T('Den kan blive.', 'It can stay.')}</b> <span>${esc(t.h)}</span></div>${knap}`; return videre(); }
    K.innerHTML = `<div class="hjt"><b>${esc(t.n)}</b><p>${esc(t.h)}</p></div><h2 class="mdhv">${T('Hvad foreslår du?', 'What do you suggest?')}</h2><div class="opts" style="grid-template-columns:1fr" role="group">${shuf(t.valg.map((a, j) => ({ a, j }))).map(({ a, j }) => `<button class="opt" data-j="${j}">${esc(a.t)}</button>`).join('')}</div><div id="hjS"></div>`;
    K.scrollIntoView({ block: 'nearest' }); let valgt = false;
    K.querySelector('.opts').onclick = e => {
      const o = e.target.closest('[data-j]'); if (!o || valgt) return; valgt = true; const a = t.valg[+o.dataset.j], bedst = t.valg.find(y => y.p === 2); set.set(t.id, 1 + a.p); c.touch(a.p * 3);
      K.querySelectorAll('.opt').forEach(y => { y.disabled = true; if (y === o) y.classList.add('valgt'); });
      ny.add(t.id); const g = app.querySelector(`[data-l="${t.id}"]`); g.innerHTML = window.OB.HJEMSCENE[x.scene].t[t.id][1]; g.classList.add('hjny');
      K.innerHTML = `<div class="samx p${a.p}"><b>${[T('Ikke en god idé.', 'Not a good idea.'), T('Kan bruges.', 'Can be used.'), T('Godt valg.', 'Good choice.')][a.p]}</b> <span>${esc(a.t)}. ${esc(a.h)}</span></div>${a.p === 2 ? '' : `<p class="mut" style="margin-top:10px"><b>${T('I gør det sådan', 'You do it like this')}:</b> ${esc(bedst.t)}. ${esc(bedst.h)}</p>`}${knap}`; videre(); app.querySelector('#hjR').scrollIntoView({ block: 'nearest' });
    };
  }
  function slut() {
    const glemt = V.filter(t => !set.has(t.id)), pt = V.reduce((s, t) => s + (set.get(t.id) || 0), 0), max = V.length * 3, p = Math.round(pt / max * 100), foer = S.hjem[x.id]; V.forEach(t => ny.add(t.id));
    S.hjem[x.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 30 : 10); c.save(); c.track('lektion_faerdig', 'hjem'); const n = hjemNaeste(L.filter(y => y.id !== x.id), S);
    app.innerHTML = `<div class="samslut" data-no-t><div class="kick">${esc(x.titel)}</div><div class="kvtal">${pt}/${max}</div><h1>${p >= 85 ? T('Hjemmet er klar', 'The home is ready') : p >= 55 ? T('Du er godt på vej', 'You are well on your way') : T('Prøv et besøg mere', 'Try one more visit')}</h1><div class="hjr" id="hjR">${lag(x.scene, ny)}</div><button class="btn line hjf" id="hjG" aria-pressed="false">${T('Se, hvordan der så ud før', 'See how it looked before')}</button><p class="mut small" style="margin:0 0 8px">${T('En måned senere, da alt var på plads', 'A month later, when everything was in place')}</p><div class="samp">${c.ansigt(x.id)}<div class="bob de">${esc(x.slut)}</div></div>
      ${glemt.length ? `<h2 class="lagh">${T('Det nåede I ikke at tale om', 'What you did not get to')}</h2>${glemt.map(t => `<div class="unf"><b>${esc(t.n)}</b><p>${esc(t.h)} ${esc(t.valg.find(a => a.p === 2).t)}.</p></div>`).join('')}` : ''}<div class="lomn"><b>${T('Husk', 'Remember')}</b><p>${esc(x.husk)}</p></div>
      <div class="kvvalg">${n ? `<a class="btn acc" href="#hjemmet/${n.id}">${T('Næste hjem', 'Next home')}: ${esc(n.navn)}</a>` : ''}<button class="btn line" id="hjI">${T('Besøg igen', 'Visit again')}</button>${x.les.map(c.laes).join('')}<a class="btn ghost" href="#hjemmet">${T('Alle hjem', 'All homes')}</a></div><p class="note" style="margin-top:20px">${T('Personerne er opdigtede. I virkeligheden prøver I løsningerne sammen, og borgeren bestemmer.', 'The people are made up. In real life you try the solutions together, and the person decides.')}</p></div>`;
    let vis = false; const G = app.querySelector('#hjG'); G.onclick = () => { vis = !vis; app.querySelector('#hjR').innerHTML = lag(x.scene, vis ? new Set() : ny); G.setAttribute('aria-pressed', vis); G.textContent = vis ? T('Se, hvordan der ser ud nu', 'See how it looks now') : T('Se, hvordan der så ud før', 'See how it looked before'); };
    app.querySelector('#hjI').onclick = () => hjem(c, id); window.scrollTo(0, 0);
  }
  function liste() {
    app.innerHTML = `<div data-no-t><div class="kick">${T('Ergoterapi', 'Occupational therapy')}</div><h1>${T('Gør hjemmet klar', 'Get the home ready')}</h1><p class="lead" style="margin-bottom:18px">${T('Tag på hjemmebesøg. Find det, der spænder ben, og lad det blive, der betyder noget.', 'Go on a home visit. Find what gets in the way, and keep what matters.')}</p>
      <a class="btn acc" href="#hjemmet/${hjemNaeste(L, S).id}">${T('Tag på besøg', 'Go on a visit')}</a><h2 class="lagh" style="margin-top:28px">${T('Hjem', 'Homes')}</h2>
      <div class="btg hjg">${L.map(y => `<a class="btk${S.hjem[y.id] !== undefined ? ' ok' : ''}" href="#hjemmet/${y.id}">${lag(y.scene, S.hjem[y.id] !== undefined ? new Set(Object.keys(window.OB.HJEMSCENE[y.scene].t)) : new Set())}<b>${esc(y.titel)}</b><span>${esc(y.navn)}${S.hjem[y.id] !== undefined ? ` · ${S.hjem[y.id]} %` : ''}</span></a>`).join('')}</div>
      <details class="mdhj" style="margin-top:22px"><summary>${T('Hvorfor hjælper det?', 'Why does it help?')}</summary><p>${T('Mange fald sker hjemme. Når en fagperson finder og fjerner farerne sammen med den ældre, falder folk med høj risiko over en tredjedel sjældnere.', 'Many falls happen at home. When a professional finds and removes the hazards together with the older person, people at high risk fall over a third less often.')} <a href="https://www.cochrane.org/CD013258" target="_blank" rel="noopener">Cochrane 2023</a></p></details>
      <p class="note" style="margin-top:20px">${T('Personerne er opdigtede, og øvelsen er ikke fagligt godkendt endnu. Hvad man kan få bevilget, afgøres af kommunen.', 'The people are made up, and the exercise has not been professionally approved yet. What can be granted is decided by the municipality.')}</p></div>`;
  }
}
