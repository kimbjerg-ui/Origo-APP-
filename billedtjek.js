// Origo · Er billedet godt nok? Læs henvisningen, vurder røntgenbilledet, find årsagen, og vælg, hvad der skal ske. Data: data/billedtjek.js. Billeder: gen/roentgen.py.
export const btNaeste = (L, S) => L.find(x => S.bt[x.id] === undefined) || [...L].sort((a, b) => S.bt[a.id] - S.bt[b.id])[0];
export function billedtjek(c, id) {
  const { app, L, S, esc, shuf, en } = c, x = L.find(y => y.id === id), T = (da, e) => en ? e : da;
  if (!x) return liste();
  c.track('lektion_start', 'billedtjek');
  const navn = x.navn.split(',')[0], valgt = {};
  const billede = (ringe, god) => `<figure class="btf"><div class="btb"><img src="img/roe-${god ? x.god : x.b}.webp" alt="${esc(T(`Røntgenbillede. ${x.spm}`, `X-ray image. ${x.spm}`))}">${god ? '' : `<b class="btm" style="left:${x.m[1]}%;top:${x.m[2]}%">${x.m[0]}</b>`}${ringe && !god ? x.ringe.map((r, i) => `<i class="btr" style="left:${r.x}%;top:${r.y}%;width:${r.r * 2}%"><span>${i + 1}</span></i>`).join('') : ''}</div></figure>`;
  const forklar = () => `<ol class="btl">${x.ringe.map(r => `<li>${esc(r.t)}</li>`).join('')}</ol>`;
  const henv = `<div class="mdord bth"><h2>${T('Henvisning', 'Referral')}</h2><dl><div><dt>${T('Lægen spørger', 'The doctor asks')}</dt><dd>${esc(x.spm)}</dd></div><div><dt>${T('Det skal man kunne se', 'What must be visible')}</dt><dd>${esc(x.se)}</dd></div></dl></div>`;
  const knap = t => `<div class="kvbund"><button class="btn acc" id="btN">${t}</button></div>`, videre = f => { const n = app.querySelector('#btN'); n.onclick = f; return n; };
  const ramme = (trin, html) => { app.innerHTML = `<div class="sam prv und" data-no-t><div class="kvtop"><a class="kvx" href="#billedtjek" aria-label="${T('Luk øvelsen', 'Close the exercise')}">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${trin / 3 * 100}%"></i></div><span class="mut small">${T('Trin', 'Step')} ${trin} ${T('af', 'of')} 3</span></div>${html}</div>`; window.scrollTo(0, 0); };
  // Ét valg. Svaret vises under knapperne, og ringene lægges på billedet, når årsagen er fundet.
  function et(trin, V, felt, svar, frem) {
    const O = app.querySelector('.opts');
    O.onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || valgt[felt]) return; const a = valgt[felt] = V[+b.dataset.j], bedst = V.find(y => y.p === 2);
      O.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (o === b) o.classList.add('valgt'); });
      app.querySelector('#btS').innerHTML = `${svar(a, bedst)}${knap(T('Videre', 'Continue'))}`; const n = videre(frem); n.focus({ preventScroll: true }); app.querySelector('#btS').scrollIntoView({ block: 'nearest' });
    };
  }
  const valg = V => `<div class="opts" style="grid-template-columns:1fr" role="group">${V.map(({ a, j }) => `<button class="opt" data-j="${j}">${esc(a.t)}</button>`).join('')}</div><div id="btS" style="margin-top:12px" aria-live="polite"></div>`, nr = V => V.map((a, j) => ({ a, j }));
  (function doem() {
    ramme(1, `<h1>${esc(x.titel)}</h1><div class="samp">${c.ansigt(x.id)}<p class="samh"><b>${esc(x.navn)}</b><br>${esc(x.sag)}</p></div>${henv}${billede()}<h2 class="mdhv">${T('Er billedet godt nok?', 'Is the image good enough?')}</h2>${valg(nr(x.dom))}<button class="kvmeld" id="btF">${T('Er der en fejl i casen?', 'Is there a mistake in the case?')}</button>`);
    app.querySelector('#btF').onclick = () => c.meld(1, x.titel);
    et(1, x.dom, 'dom', (a, bedst) => `<div class="samx p${a.p}"><b>${a.p ? T('Enig.', 'Agreed.') : `${T('Bedre', 'Better')}: ${esc(bedst.t)}.`}</b> <span>${esc(x.hvorfor)}</span></div>`, aarsag);
  })();
  function aarsag() {
    ramme(2, `<div class="kick">${esc(navn)}</div><h1>${T('Hvad ser du?', 'What do you see?')}</h1><p class="mut">${esc(x.spm)}</p><div id="btB">${billede()}</div>${valg(shuf(nr(x.aarsag)))}`);
    et(2, x.aarsag, 'aarsag', (a, bedst) => { app.querySelector('#btB').innerHTML = billede(true); return `<div class="samx p${a.p}"><b>${a.p ? T('Rigtigt.', 'Correct.') : T('Det passer ikke her.', 'That does not fit here.')}</b> <span>${esc(a.h)}</span></div>${a.p ? '' : `<p class="mut" style="margin-top:10px"><b>${T('Det kan du se', 'What you can see')}:</b> ${esc(bedst.t)}. ${esc(bedst.h)}</p>`}${forklar()}`; }, goer);
  }
  function goer() {
    ramme(3, `<div class="kick">${esc(navn)}</div><h1>${T('Hvad gør du nu?', 'What do you do now?')}</h1><div id="btB">${billede(true)}</div>${x.god ? `<button class="btn line" id="btG" aria-pressed="false" style="margin-bottom:16px">${T('Sammenlign med et mere lige billede', 'Compare with a straighter image')}</button>` : ''}${valg(shuf(nr(x.gor)))}`);
    const G = app.querySelector('#btG'), gt = { 'thorax-drejet': 1, 'knae-drejet': 1, 'knae-lidt': 1, 'baekken-drejet': 1 }[x.b] ? T('Sammenlign med et helt lige billede', 'Compare with a perfectly straight image') : T('Sammenlign med et billede uden fejlen', 'Compare with an image without the error'); let vis = false;
    if (G) { G.textContent = gt; G.onclick = () => { vis = !vis; app.querySelector('#btB').innerHTML = billede(true, vis); G.setAttribute('aria-pressed', vis); G.textContent = vis ? T('Tilbage til billedet', 'Back to the image') : gt; }; }
    et(3, x.gor, 'gor', (a, bedst) => `<div class="samx p${a.p}"><b>${[T('Ikke en god idé.', 'Not a good idea.'), T('Kan bruges.', 'Can be used.'), T('Godt valg.', 'Good choice.')][a.p]}</b> <span>${esc(a.h)}</span></div>${a.p === 2 ? '' : `<p class="mut" style="margin-top:10px"><b>${T('Bedre valg', 'Better choice')}:</b> ${esc(bedst.t)}. ${esc(bedst.h)}</p>`}`, slut);
  }
  function slut() {
    const pt = valgt.dom.p + valgt.aarsag.p + valgt.gor.p, p = Math.round(pt / 6 * 100), foer = S.bt[x.id];
    S.bt[x.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 30 : 10); c.save(); c.track('lektion_faerdig', 'billedtjek'); const n = btNaeste(L.filter(y => y.id !== x.id), S);
    app.innerHTML = `<div class="samslut" data-no-t><div class="kick">${esc(x.titel)}</div><div class="kvtal">${pt}/6</div><h1>${p >= 85 ? T('Skarpt set', 'Sharp eye') : p >= 50 ? T('Du er godt på vej', 'You are well on your way') : T('Prøv det igen', 'Try it again')}</h1><div class="lomn"><b>${T('Husk', 'Remember')}</b><p>${esc(x.husk)}</p></div>
      <div class="kvvalg">${n ? `<a class="btn acc" href="#billedtjek/${n.id}">${T('Næste billede', 'Next image')}: ${esc(n.navn)}</a>` : ''}<button class="btn line" id="btI">${T('Prøv igen', 'Try again')}</button>${x.les.map(c.laes).join('')}<a class="btn ghost" href="#billedtjek">${T('Alle billeder', 'All images')}</a></div><p class="note" style="margin-top:20px">${T('Billedet er beregnet ud fra Origos 3D-krop og viser ingen rigtig patient. På en røntgenafdeling gælder altid stedets egne regler.', 'The image is computed from Origo’s 3D body and shows no real patient. In an imaging department, the local rules always apply.')}</p></div>`;
    app.querySelector('#btI').onclick = () => billedtjek(c, id); window.scrollTo(0, 0);
  }
  function liste() {
    app.innerHTML = `<div data-no-t><div class="kick">${T('Radiografi', 'Radiography')}</div><h1>${T('Er billedet godt nok?', 'Is the image good enough?')}</h1><p class="lead" style="margin-bottom:18px">${T('Skal det godkendes, rettes eller tages om? Et billede for meget er stråling uden grund. Et billede for lidt kan skjule svaret.', 'Accept it, fix it or repeat it? One image too many is radiation for no reason. One too few can hide the answer.')}</p>
      <a class="btn acc" href="#billedtjek/${btNaeste(L, S).id}">${T('Se et billede', 'See an image')}</a><h2 class="lagh" style="margin-top:28px">${T('Billeder', 'Images')}</h2>
      <div class="btg">${L.map(y => `<a class="btk${S.bt[y.id] !== undefined ? ' ok' : ''}" href="#billedtjek/${y.id}"><img src="img/roe-${y.b}.webp" alt="" loading="lazy"><b>${esc(y.titel)}</b><span>${esc(y.navn)}${S.bt[y.id] !== undefined ? ` · ${S.bt[y.id]} %` : ''}</span></a>`).join('')}</div>
      <details class="mdhj" style="margin-top:22px"><summary>${T('Fem ting, du ser efter hver gang', 'Five things to check every time')}</summary><ol class="mdvan">${[T('Hvad spørger lægen om?', 'What is the doctor asking?'), T('Er det rigtige navn, den rigtige side og det rigtige mærke?', 'Is it the right name, the right side and the right marker?'), T('Er hele området med?', 'Is the whole area included?'), T('Ligger patienten rigtigt, og er kanterne skarpe?', 'Is the patient positioned correctly, and are the edges sharp?'), T('Ville et nyt billede ændre svaret?', 'Would a new image change the answer?')].map(y => `<li>${y}</li>`).join('')}</ol></details>
      <p class="note" style="margin-top:20px">${T('Billederne er beregnet ud fra Origos 3D-krop og viser ingen rigtige patienter. De er lavet til øvelse og er ikke fagligt godkendt endnu.', 'The images are computed from Origo’s 3D body and show no real patients. They are made for practice and have not been professionally approved yet.')} <a href="#kreditering">${T('Kilder til 3D-kroppen', 'Sources for the 3D body')}</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p></div>`;
  }
}
