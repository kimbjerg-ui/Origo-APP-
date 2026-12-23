// Origo · Hyppige skader: læs situationen, gæt strukturen, og se, hvad der sker, hvad man finder, og hvornår man skal passe på. Data: data/skader.js.
export function skader(c, arg) {
  const { app, L, OMR, S, esc, shuf, en } = c, T = (da, e) => en ? e : da, [a0, a1] = String(arg || '').split('/'), omr = a0 === 'omr' && OMR.some(o => o[0] === a1) ? a1 : '', x = L.find(y => y.id === a0);
  const navnO = k => (OMR.find(o => o[0] === k) || [])[1] || '';
  if (!x) return liste();
  c.track('lektion_start', 'skader');
  const A = shuf(x.a.map((t, j) => ({ t, j })));
  app.innerHTML = `<div class="sam skd" data-no-t><div class="kvtop"><a class="kvx" href="#skader/omr/${x.omr}" aria-label="${T('Luk', 'Close')}">✕</a><span class="mut small">${esc(navnO(x.omr))}</span></div>
    <h1>${T('Hvad er mest sandsynligt skadet?', 'What is most likely injured?')}</h1><p class="lead">${esc(x.sag)}</p>
    <div class="opts" style="grid-template-columns:1fr" role="group">${A.map(o => `<button class="opt" data-j="${o.j}">${esc(o.t)}</button>`).join('')}</div><div id="skS" aria-live="polite"></div></div>`;
  window.scrollTo(0, 0);
  const O = app.querySelector('.opts'), ud = app.querySelector('#skS');
  O.onclick = e => {
    const b = e.target.closest('[data-j]'); if (!b || ud.innerHTML) return; const ok = b.dataset.j === '0', ny = S.skade[x.id] === undefined;
    O.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (o.dataset.j === '0') o.classList.add('right'); else if (o === b) o.classList.add('wrongo'); });
    S.skade[x.id] = ok ? 1 : 0; c.touch(ok && ny ? 10 : 0); c.save(); c.track('lektion_faerdig', 'skader');
    const samme = L.filter(y => y.omr === x.omr && y.id !== x.id), n = samme.find(y => S.skade[y.id] === undefined) || L.find(y => S.skade[y.id] === undefined) || L.find(y => !S.skade[y.id] && y.id !== x.id);
    const R = [[T('Sådan sker det', 'How it happens'), x.mek], [T('Det ser og hører du', 'What you see and hear'), x.tegn], [T('Sådan undersøges det', 'How it is examined'), x.test]];
    ud.innerHTML = `<p class="skr"><b>${ok ? T('Rigtigt.', 'Correct.') : T('Ikke helt.', 'Not quite.')}</b> ${esc(x.a[0])}</p><h2>${esc(x.navn)}</h2>
      ${x.bil ? `<img class="skb" src="img/${x.bil}.webp" alt="${T('Tegning af området', 'Drawing of the area')}" loading="lazy">` : ''}${x.tre && c.har3d ? `<a class="btn line" href="#kroppen/${x.tre}">${T('Se det i 3D', 'See it in 3D')}</a>` : ''}
      <dl class="skd">${R.map(([h, t]) => `<dt>${h}</dt><dd>${esc(t)}</dd>`).join('')}</dl><div class="lomn"><b>${T('Vær obs på', 'Watch out for')}</b><p>${esc(x.obs)}</p></div>
      <div class="kvvalg">${n ? `<a class="btn acc" href="#skader/${n.id}">${T('Næste skade', 'Next injury')}</a>` : ''}<a class="btn ${n ? 'ghost' : 'acc'}" href="#skader">${T('Alle skader', 'All injuries')}</a></div>
      <p class="note">${T('Personen er opdigtet. Det her er undervisning og kan ikke bruges til at stille en diagnose.', 'The person is made up. This is teaching material and cannot be used to make a diagnosis.')} <button class="kvmeld" id="skF">${T('Er der en fejl?', 'Is there a mistake?')}</button></p>`;
    ud.querySelector('#skF').onclick = () => c.meld(1, x.navn);
    ud.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  function liste() {
    const kort = y => `<a class="lom${S.skade[y.id] ? ' ok' : ''}" href="#skader/${y.id}"><b>${esc(y.navn)}</b><span>${S.skade[y.id] === undefined ? esc(y.sag.split('. ')[0].replace(/\.$/, '') + '.') : S.skade[y.id] ? T('Den kunne du', 'You knew this one') : T('Prøv den igen', 'Try it again')}</span></a>`;
    const vis = OMR.filter(o => !omr || o[0] === omr), foerst = L.find(y => (!omr || y.omr === omr) && S.skade[y.id] === undefined) || L.find(y => (!omr || y.omr === omr) && !S.skade[y.id]);
    app.innerHTML = `<div class="skl" data-no-t><div class="kick">${T('Klinisk relevans', 'Clinical relevance')}</div><h1>${T('Hyppige skader', 'Common injuries')}</h1><p class="lead">${T('Læs, hvad der skete, og gæt, hvad der er skadet. Så hænger anatomien sammen med det, du møder i praksis.', 'Read what happened and guess what is injured. That ties the anatomy to what you meet in practice.')}</p>
      ${foerst ? `<a class="btn acc" href="#skader/${foerst.id}">${T('Start med en skade', 'Start with an injury')}</a>` : ''}
      <div class="chips skc">${[['', T('Alle', 'All')], ...OMR].map(([k, t]) => `<a class="chip${k === omr ? ' on' : ''}" href="#skader${k ? '/omr/' + k : ''}"${k === omr ? ' aria-current="true"' : ''}>${esc(t)}</a>`).join('')}</div>
      ${vis.map(([k, t]) => `<h2 class="lagh">${esc(t)}</h2><div class="lomg">${L.filter(y => y.omr === k).map(kort).join('')}</div>`).join('')}
      <p class="note" style="margin-top:20px">${T('Personerne er opdigtede. Teksterne er til undervisning. Er du selv kommet til skade, så kontakt din læge, og ring 112, hvis det er akut.', 'The people are made up. The texts are for teaching. If you are injured yourself, contact your doctor, and call 112 in an emergency.')}</p></div>`;
    window.scrollTo(0, 0);
  }
}
