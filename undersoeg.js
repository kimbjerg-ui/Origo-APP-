// Origo · Undersøg en patient: vælg tre spørgsmål og tre undersøgelser, se fundene, og begrund din konklusion højt. Data: data/undersoeg.js.
export const undNaeste = (L, S) => L.find(x => S.under[x.id] === undefined) || [...L].sort((a, b) => S.under[a.id] - S.under[b.id])[0];
export function undersoeg(c, id) {
  const { app, L, S, esc, shuf, en } = c, x = L.find(y => y.id === id), T = (da, e) => en ? e : da;
  const DOM = [T('Passer ikke lige nu.', 'Does not fit right now.'), T('Kan bruges.', 'Can be used.'), T('Godt valg.', 'Good choice.')];
  if (!x) return liste();
  c.track('lektion_start', 'undersoeg');
  const navn = x.navn.split(',')[0], valgt = { spm: [], fare: null, test: [], konk: null };
  const ramme = (trin, html) => { app.innerHTML = `<div class="sam prv und" data-no-t><div class="kvtop"><a class="kvx" href="#undersoeg" aria-label="${T('Luk øvelsen', 'Close the exercise')}">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${trin * 20}%"></i></div><span class="mut small">${T('Trin', 'Step')} ${trin} ${T('af', 'of')} 5</span></div>${html}</div>`; window.scrollTo(0, 0); };
  const knap = t => `<div class="kvbund"><button class="btn acc" id="unN">${t}</button></div>`;
  const videre = f => { app.querySelector('#unN').onclick = f; };
  function person() {
    ramme(1, `<h1>${esc(x.titel)}</h1><div class="samp">${c.ansigt('undersoeg', x.id)}<p class="samh"><b>${esc(x.navn)}</b><br>${esc(x.sag)}</p></div><div class="samc"><div class="bob de">${esc(x.siger)}</div></div><p>${T('Du kan stille tre spørgsmål og lave tre undersøgelser. Vælg dem, der hjælper dig mest.', 'You can ask three questions and do three examinations. Choose the ones that help you most.')}</p>${knap(T('Begynd', 'Begin'))}<button class="kvmeld" id="unF">${T('Er der en fejl i casen?', 'Is there a mistake in the case?')}</button>`);
    videre(() => tre(2, T('Hvad vil du spørge om?', 'What do you want to ask?'), x.spm, 'spm', fare)); app.querySelector('#unF').onclick = () => c.meld(1, x.titel);
  }
  // Vælg tre ud af seks. Bagefter ser man, hvad de tre gav, og hvad man gik glip af.
  function tre(trin, h, A, felt, frem) {
    const er = felt === 'spm';
    ramme(trin, `<div class="kick">${esc(navn)}</div><h1>${h}</h1><p class="mut">${T('Vælg tre.', 'Choose three.')}</p><div class="unv" role="group">${shuf(A.map((a, j) => ({ a, j }))).map(({ a, j }) => `<button data-j="${j}" aria-pressed="false">${esc(a.t)}</button>`).join('')}</div><div class="kvbund"><button class="btn acc" id="unN" disabled>${T('Vælg tre', 'Choose three')}</button></div>`);
    const N = app.querySelector('#unN'), V = valgt[felt] = [];
    app.querySelector('.unv').onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b) return; const j = +b.dataset.j, i = V.indexOf(j);
      if (i >= 0) V.splice(i, 1); else if (V.length < 3) V.push(j); else return;
      b.setAttribute('aria-pressed', i < 0); N.disabled = V.length !== 3; N.textContent = V.length === 3 ? (er ? T('Spørg', 'Ask') : T('Undersøg', 'Examine')) : T(`Vælg ${3 - V.length} mere`, `Choose ${3 - V.length} more`);
    };
    N.onclick = () => {
      const kort = a => `<div class="unf p${a.p}"><b>${esc(a.t)}</b>${er ? `<div class="bob de">${esc(a.s)}</div>` : `<p class="uns"><span>${T('Fund', 'Finding')}</span>${esc(a.s)}</p>`}<p><b class="und1">${DOM[a.p]}</b> ${esc(a.h)}</p></div>`;
      const R = A.filter((_, j) => !V.includes(j)), gik = R.filter(a => a.p === 2);
      ramme(trin, `<div class="kick">${esc(navn)}</div><h1>${er ? T('Det svarer patienten', 'The patient answers') : T('Det finder du', 'What you find')}</h1>${V.map(j => kort(A[j])).join('')}${gik.length ? `<h2 class="lagh">${T('Det ville også have hjulpet', 'This would also have helped')}</h2>${gik.map(kort).join('')}` : ''}${knap(T('Videre', 'Continue'))}`);
      videre(frem);
    };
  }
  // Ét valg ud af tre.
  function et(trin, h, A, felt, frem, top = '') {
    ramme(trin, `<div class="kick">${esc(navn)}</div><h1>${h}</h1>${top}<div class="opts" style="grid-template-columns:1fr" role="group">${shuf(A.map((a, j) => ({ a, j }))).map(({ a, j }) => `<button class="opt" data-j="${j}">${esc(a.t)}</button>`).join('')}</div><div id="unS" style="margin-top:12px" aria-live="polite"></div>`);
    const O = app.querySelector('.opts');
    O.onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || valgt[felt]) return; const a = valgt[felt] = A[+b.dataset.j], S1 = app.querySelector('#unS');
      O.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (o === b) o.classList.add('valgt'); });
      const bedst = A.find(y => y.p === 2);
      S1.innerHTML = `<div class="samx p${a.p}"><b>${DOM[a.p]}</b> <span>${esc(a.h)}</span></div>${a.p < 2 ? `<p class="mut" style="margin-top:10px"><b>${T('Bedre svar', 'Better answer')}:</b> ${esc(bedst.t)}. ${esc(bedst.h)}</p>` : ''}${knap(T('Videre', 'Continue'))}`;
      videre(frem); const n = app.querySelector('#unN'); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
    };
  }
  const fare = () => et(3, esc(x.fare.q), x.fare.a, 'fare', () => tre(4, T('Hvad vil du undersøge?', 'What do you want to examine?'), x.test, 'test', konk));
  const noter = () => `<details class="mdhj" open><summary>${T('Det ved du nu', 'What you know now')}</summary><ul class="prvm">${[...x.spm, ...x.test].filter(a => a.p === 2).map(a => `<li><b>${esc(a.t)}</b><br>${esc(a.s)}</li>`).join('')}</ul></details>`;
  const konk = () => et(5, T('Hvad tror du, det er?', 'What do you think it is?'), x.konk, 'konk', sig, noter());
  function sig() {
    ramme(5, `<div class="kick">${esc(navn)}</div><h1>${T('Sig din begrundelse højt', 'Say your reasoning aloud')}</h1><p class="lead">${T('Brug sætningen: "Jeg tror, at ..., fordi ..." Nævn mindst to fund, og sig, hvad du vil gøre nu.', 'Use the sentence: "I think that ..., because ..." Mention at least two findings, and say what you will do now.')}</p>${noter()}<div id="unS"><button class="btn acc" id="unN" style="margin-top:16px">${T('Vis et godt svar', 'Show a good answer')}</button></div>`);
    videre(() => { app.querySelector('#unS').innerHTML = `<div class="samx p2" style="margin-top:16px"><b>${T('Et godt svar', 'A good answer')}</b><br><span>${esc(x.grund)}</span></div><p class="mut" style="margin-top:10px">${T('Dine egne ord kan være lige så gode.', 'Your own words can be just as good.')}</p>${knap(T('Afslut', 'Finish'))}`; videre(slut); });
  }
  function slut() {
    const pt = [...valgt.spm.map(j => x.spm[j].p), ...valgt.test.map(j => x.test[j].p), valgt.fare.p, valgt.konk.p].reduce((s, p) => s + p, 0), p = Math.round(pt / 16 * 100), foer = S.under[x.id];
    S.under[x.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 30 : 10); c.save(); c.track('lektion_faerdig', 'undersoeg');
    const n = undNaeste(L.filter(y => y.id !== x.id), S);
    app.innerHTML = `<div class="samslut" data-no-t><div class="kick">${esc(x.titel)}</div><div class="kvtal">${pt}/16</div><h1>${p >= 85 ? T('Du fandt det vigtigste', 'You found what matters most') : p >= 55 ? T('Du er godt på vej', 'You are well on your way') : T('Prøv ham eller hende igen', 'Try this one again')}</h1><div class="lomn"><b>${T('Husk', 'Remember')}</b><p>${esc(x.husk)}</p></div>
      ${x.proeve ? `<div class="card samo"><b>${T('Næste skridt: som til eksamen', 'Next step: as in the exam')}</b><p>${T('Nu kender du casen. Svar på den højt, med to minutters forberedelse og fem minutter til at svare.', 'Now you know the case. Answer it aloud, with two minutes to prepare and five minutes to answer.')}</p></div>` : ''}
      <div class="kvvalg">${x.proeve ? `<a class="btn acc" href="#proeve/${x.proeve}">${T('Svar højt på tid', 'Answer aloud against the clock')}</a>` : ''}${n ? `<a class="btn ${x.proeve ? 'line' : 'acc'}" href="#undersoeg/${n.id}">${T('Næste patient', 'Next patient')}: ${esc(n.navn)}</a>` : ''}<button class="btn line" id="unI">${T('Undersøg igen', 'Examine again')}</button>${x.les.map(c.laes).join('')}<a class="btn ghost" href="#undersoeg">${T('Alle patienter', 'All patients')}</a></div><p class="note" style="margin-top:20px">${esc(navn)} ${T('er opdigtet. En rigtig patient skal undersøges grundigere end her.', 'is made up. A real patient needs a more thorough examination than this.')}</p></div>`;
    app.querySelector('#unI').onclick = () => undersoeg(c, id); window.scrollTo(0, 0);
  }
  person();
  function liste() {
    app.innerHTML = `<div data-no-t><div class="kick">${T('Fysioterapi', 'Physiotherapy')}</div><h1>${T('Undersøg en patient', 'Examine a patient')}</h1><p class="lead" style="margin-bottom:18px">${T('Vælg, hvad du vil spørge om og teste. Se, hvad du finder, og forklar din konklusion højt.', 'Choose what to ask and test. See what you find, and explain your conclusion aloud.')}</p>
      <a class="btn acc" href="#undersoeg/${undNaeste(L, S).id}">${T('Mød en patient', 'Meet a patient')}</a><h2 class="lagh" style="margin-top:28px">${T('Patienter', 'Patients')}</h2>
      <div class="lomg">${L.map(y => `<a class="lom lomr${S.under[y.id] !== undefined ? ' ok' : ''}" href="#undersoeg/${y.id}">${c.ansigt('undersoeg', y.id)}<b>${esc(y.titel)}</b><span>${esc(y.navn)}${S.under[y.id] !== undefined ? ` · ${S.under[y.id]} %` : ''}</span></a>`).join('')}</div>
      <p class="note" style="margin-top:20px">${T('Patienterne er opdigtede og er ikke pensum. Tjek altid, hvad din egen eksamen kræver.', 'The patients are made up and are not syllabus. Always check what your own exam requires.')}</p></div>`;
  }
}
