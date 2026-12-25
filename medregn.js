// Origo · Medicinregning: find din fejltype, træn den, regn et patientforløb, og tag en øveprøve. Opgaver og fejltyper: data/medregn.js. Forløb: data/medforloeb.js.
const RUNDE = 5, PROEVE = 10, MINUTTER = 20, BESTAA = 8; // øveprøven følger de 80 %, som flere uddannelser kræver
const REGNSELV = false; // den frie beregner er skjult, til en jurist har vurderet, om den er medicinsk udstyr
const GENOPFRISK = 7 * 864e5; // en type, der sidder fast, kommer igen efter en uge uden øvelse
let ur = 0;
const andel = r => r && r[1] ? r[0] / r[1] : 0;
export const medSikre = (S, L) => L.filter(t => (S.medr.t?.[t.id] || [])[2] >= 3).length;
export function medregn(c, del) {
  const { app, S, esc, en } = c, L = window.OB.MEDREGN, FL = window.OB.MEDFORLOEB || [], FEJL = window.OB.MEDFEJL; clearInterval(ur);
  const T = (da, e) => en ? e : da, p2 = s => s.split('|')[en ? 1 : 0];
  const f = x => (Math.round(x * 1e4) / 1e4).toLocaleString(en ? 'en-GB' : 'da-DK', { maximumFractionDigits: 4 });
  const M = S.medr; M.t ||= {}; M.f ||= {}; M.q ||= {};
  const type = id => L.find(t => t.id === id), sikker = t => (M.t[t.id] || [])[2] >= 3;
  const svageste = () => [...L].sort((a, b) => andel(M.t[a.id]) - andel(M.t[b.id]) || !M.t[a.id] - !M.t[b.id]);
  const traenger = t => sikker(t) && M.t[t.id][3] && Date.now() - M.t[t.id][3] > GENOPFRISK;
  const note = `<p class="note mdnote">${T('Kun til undervisning. Resultater er vejledende skøn og må ikke bruges til at dosere medicin til en patient. Tjek altid ordinationen, lokale retningslinjer og en kollega.', 'For teaching only. Results are rough estimates and must not be used to dose medicine for a patient. Always check the prescription, local guidelines and a colleague.')}</p>`;
  const adv = `<div class="mdadv" role="note"><b>${T('Undervisning og skøn', 'Teaching and estimates')}</b><p>${T('Medicinregningen er et øveværktøj, og tallene er skøn. Den er endnu ikke gennemgået og godkendt af fagpersoner. Brug den aldrig til at regne en dosis ud til en patient.', 'Medication calculation is a practice tool and the numbers are estimates. It has not yet been reviewed and approved by professionals. Never use it to work out a dose for a patient.')}</p></div>`;
  const lav = (t, svaer) => ({ t, o: window.OB.MEDNY(t, svaer ? 1 : 0, T, f, M.q) });
  const husk = (t, ok) => { const r = M.t[t.id] ||= [0, 0, 0]; r[1]++; r[3] = Date.now(); if (ok) { r[0]++; r[2]++; } else r[2] = 0; };
  // ---- tegninger ud fra opgavens egne tal ----
  const tegn = o => {
    const g = o.fig; if (!g) return '';
    if (g.k === 'tab' && g.n <= 6) { const n = Math.ceil(g.n); return `<svg class="mdfig" viewBox="0 0 ${n * 74} 94" style="max-width:${n * 74}px" role="img" aria-label="${f(g.n)} ${o.enh[0]}">${Array.from({ length: n }, (_, i) => { const halv = i === n - 1 && g.n % 1; return `<g transform="translate(${i * 74 + 37} 36)"><path d="${halv ? 'M0-30A30 30 0 0 0 0 30Z' : 'M0-30A30 30 0 1 0 0 30A30 30 0 1 0 0-30Z'}" fill="var(--acc)"/>${halv ? '<path d="M0-30A30 30 0 0 1 0 30" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="4 5"/>' : '<path d="M0-24V24" stroke="var(--on-acc)" stroke-width="2" opacity=".45"/>'}<text y="48" text-anchor="middle">${esc(g.l)}</text></g>`; }).join('')}</svg>`; }
    if (g.k === 'sproejte') { const m = g.n <= 1 ? 1 : g.n <= 5 ? 5 : 10, w = 240 * g.n / m; return `<svg class="mdfig" viewBox="0 0 330 84" style="max-width:330px" role="img" aria-label="${f(g.n)} ml"><rect x="40" y="16" width="${w}" height="34" fill="var(--acc)"/><rect x="40" y="16" width="240" height="34" rx="4" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M40 33H14M${40 + w} 16V50M${40 + w} 33H312M312 20V46" stroke="var(--ink)" stroke-width="3"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${40 + i * 48} 50v8" stroke="var(--mut)" stroke-width="2"/><text x="${40 + i * 48}" y="75" text-anchor="middle">${f(m / 5 * i)}</text>`).join('')}</svg>`; }
    const B = 'fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"', tx = (x, y, s, e = '') => `<text x="${x}" y="${y}" text-anchor="middle" ${e}>${esc(s)}</text>`, F = 'style="font-weight:600;fill:var(--ink)"';
    if (g.k === 'trappe') { const n = g.trin.length, w = 330 / n, X = e => g.trin.indexOf(e) * w + w / 2, Y = e => 76 + g.trin.indexOf(e) * 24, a = g.fra, b = g.til, ned = X(b) > X(a), k = ned ? 1 : -1, my = Math.min(Y(a), Y(b)) - 62; return `<svg class="mdfig" viewBox="0 0 330 178" style="max-width:360px" role="img" aria-label="${esc(g.a)} = ${esc(g.b)}">${g.trin.map((e, i) => `<path d="M${i * w + 4} 170V${Y(e) + 10}q0-10 10-10H${(i + 1) * w - 14}q10 0 10 10V170Z" fill="${e === b ? 'var(--acc)' : 'color-mix(in srgb,var(--acc) 20%,var(--s1))'}"/>${tx(X(e), 158, e, e === b ? 'style="font-weight:600;fill:var(--on-acc)"' : '')}`).join('')}${tx(X(a), Y(a) - 10, g.a, F)}${tx(X(b), Y(b) - 10, g.b, F)}<path d="M${X(a) + k * 6} ${Y(a) - 28}Q${(X(a) + X(b)) / 2} ${my} ${X(b) - k * 6} ${Y(b) - 30}" ${B}/><path d="M${X(b) - k * 17} ${Y(b) - 35}L${X(b) - k * 6} ${Y(b) - 30}L${X(b) - k * 9} ${Y(b) - 42}" ${B}/><g>${tx((X(a) + X(b)) / 2, 12, ned ? `× ${f(1000)}` : `÷ ${f(1000)}`, F)}</g></svg>`; }
    // Et glas set fra siden: h er væskens højde, prikker er lægemidlet
    const glas = (x, h, bred, n) => { const y = 122 - h, P = Array.from({ length: n }, (_, i) => { const u = (i * 0.618 + .21) % 1, v2 = (i + .5) / n; return `<circle cx="${(x + 9 + u * (bred - 18)).toFixed(1)}" cy="${(y + 7 + v2 * Math.max(4, h - 14)).toFixed(1)}" r="3.2" fill="var(--on-acc)" opacity=".75"/>`; }).join(''); return `<path d="M${x + 1} ${y}q${bred / 4}-5 ${bred / 2} 0t${bred / 2 - 1} 0V112q0 10-10 10H${x + 11}q-10 0-10-10Z" fill="var(--acc)"/>${P}<path d="M${x - 4} 18q4 2 4 8V112q0 11 11 11H${x + bred - 11}q11 0 11-11V26q0-6 4-8" ${B}/>`; };
    if (g.k === 'glas') return `<svg class="mdfig" viewBox="0 0 330 176" style="max-width:360px" role="img" aria-label="${esc(g.a)} ${esc(g.i)} = ${esc(g.en)} ${esc(g.t)}">${glas(48, 82, 92, 16)}${tx(94, 146, g.a, F)}${tx(94, 166, g.i)}<path d="M168 78H206M197 69L206 78L197 87" ${B}/><path d="M258 34C272 56 284 70 284 88a26 26 0 0 1-52 0C232 70 244 56 258 34Z" fill="var(--acc)" stroke="var(--ink)" stroke-width="2.5"/><circle cx="251" cy="84" r="3.2" fill="var(--on-acc)" opacity=".75"/><circle cx="264" cy="96" r="3.2" fill="var(--on-acc)" opacity=".75"/>${tx(258, 146, g.en, F)}${tx(258, 166, g.t)}</svg>`;
    if (g.k === 'to') { const m = Math.max(g.a, g.b), h = x => Math.max(22, 90 * x / m); return `<svg class="mdfig" viewBox="0 0 330 176" style="max-width:360px" role="img" aria-label="${esc(g.la.join(', '))} → ${esc(g.lb.join(', '))}">${glas(40, h(g.a), 84, 9)}${glas(206, h(g.b), 84, 9)}<path d="M146 78H184M175 69L184 78L175 87" ${B}/>${tx(82, 146, g.la[0], F)}${tx(82, 166, g.la[1])}${tx(248, 146, g.lb[0], F)}${tx(248, 166, g.lb[1])}</svg><p class="mut small" style="margin:0 0 10px">${T('Der er lige så mange prikker i begge glas. Det er den samme mængde lægemiddel.', 'There are just as many dots in both glasses. It is the same amount of medicine.')}</p>`; }
    if (g.k === 'drop') return `<svg class="mdfig" viewBox="0 0 330 176" style="max-width:360px" role="img" aria-label="${esc(g.L.join(', '))}"><path d="M62 14V6M34 60q28-9 56 0V88q0 16-14 18H48q-14-2-14-18Z" fill="var(--acc)" stroke="none"/><path d="M62 4v8M42 12H82q10 0 10 11V88q0 17-16 18H48q-16-1-16-18V23q0-11 10-11Z" ${B}/><path d="M62 106v10M54 116H70V140q0 6-8 6t-8-6ZM62 146v8q0 14 16 14H128" ${B}/><path d="M62 121q5 7 5 10a5 5 0 0 1-10 0q0-3 5-10Z" fill="var(--acc)"/>${g.L.map((l, i) => `<g transform="translate(122 ${24 + i * 44})">${i === 2 ? '<rect x="-4" y="-16" width="208" height="34" rx="17" fill="var(--acc)"/>' : ''}<text x="12" y="6" style="font-size:16px;font-weight:600;fill:${i === 2 ? 'var(--on-acc)' : 'var(--ink)'}">${esc(l)}</text></g>`).join('')}</svg>`;
    if (g.k === 'blok') return `<div class="mdblok"${g.n > 6 ? ' style="display:grid;grid-template-columns:repeat(6,1fr)"' : ''} role="img" aria-label="${g.n} × ${esc(g.l)}">${Array.from({ length: g.n }, () => `<span>${esc(g.l)}</span>`).join('')}</div>`;
    return '';
  };
  const udregning = o => `<div class="mdud"><b>${T('Sådan regnes den', 'How to solve it')}</b><ol>${o.trin.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${tegn(o)}<p><b>${T('Kan det passe?', 'Can it be right?')}</b> ${esc(o.tjek)}</p></div>`;
  const ved = o => `<dl class="mdved">${o.ved.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  const felt = (o, u) => `<form id="mdF" novalidate><label class="mdl" for="mdI">${T('Dit svar', 'Your answer')}</label><div class="mdsvar"><input id="mdI" class="anin" type="text" inputmode="decimal" autocomplete="off" aria-describedby="mdE"><div class="mdenh" role="group" aria-label="${T('Vælg enhed', 'Choose unit')}">${u.map(e => `<button type="button" data-e="${esc(e)}" aria-pressed="false">${esc(e)}</button>`).join('')}</div></div><p class="mdfejl" id="mdE" aria-live="polite"></p>`;
  // Læser tal og enhed. Giver null og en besked, hvis noget mangler.
  const laes = enh => { const E = app.querySelector('#mdE'), I = app.querySelector('#mdI'), tal = window.OB.MEDTAL(I.value, en); if (tal === null) { E.textContent = T('Skriv et tal, for eksempel 2 eller 0,5.', 'Enter a number, for example 2 or 0.5.'); I.focus(); return null; } if (!enh) { E.textContent = T('Vælg også en enhed.', 'Choose a unit too.'); return null; } return tal; };
  const enhKlik = cb => { app.querySelector('.mdenh').onclick = e => { const b = e.target.closest('[data-e]'); if (!b) return; app.querySelectorAll('[data-e]').forEach(x => x.setAttribute('aria-pressed', x === b)); app.querySelector('#mdE').textContent = ''; cb(b.dataset.e); }; app.querySelector('#mdI').oninput = () => { app.querySelector('#mdE').textContent = ''; }; };
  const ramme = (i, n, html, hoejre = '') => { app.innerHTML = `<div class="sam md" data-no-t><div class="kvtop"><a class="kvx" href="#medregn" aria-label="${T('Luk øvelsen', 'Close the exercise')}">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${i / n * 100}%"></i></div><span class="mut small">${hoejre || `${i + 1} ${T('af', 'of')} ${n}`}</span></div>${html}${note}</div>`; app.querySelector('.kvx').onclick = e => { if (location.hash === '#medregn') { e.preventDefault(); menu(); } }; window.scrollTo(0, 0); };
  const fejlkort = k => `<b>${p2(FEJL[k][0])}</b><br><span>${p2(FEJL[k][1])}</span>`;

  // ---------- et gennemregnet eksempel, ét trin ad gangen ----------
  function laer(t) {
    const o = window.OB.MEDLAV(t, 0, T, f), n = o.trin.length; let i = 0;
    app.innerHTML = `<div class="sam md" data-no-t><div class="kvtop"><a class="kvx" href="#medregn" aria-label="${T('Luk', 'Close')}">✕</a><span class="mut small" style="margin-left:auto">${T('Eksempel', 'Example')}</span></div><div class="kick">${p2(t.navn)}</div><h1 class="mdq">${T('Sådan gør du', 'How to do it')}</h1><p class="mdmet">${p2(t.metode)}</p><div class="card mdeks"><p><b>${esc(o.q)}</b></p>${ved(o)}<ol id="mdL" aria-live="polite"></ol><div id="mdG"></div></div><div class="kvbund" id="mdK"></div>${note}</div>`;
    const K = app.querySelector('#mdK');
    const vis = () => {
      if (i < n) K.innerHTML = `<button class="btn acc" id="mdX">${i ? T('Næste trin', 'Next step') : T('Vis første trin', 'Show the first step')}</button><button class="btn line" id="mdP">${T('Prøv selv', 'Try it yourself')}</button>`;
      else { app.querySelector('#mdG').innerHTML = `${tegn(o)}<p><b>${T('Kan det passe?', 'Can it be right?')}</b> ${esc(o.tjek)}</p>`; K.innerHTML = `<button class="btn acc" id="mdP">${T('Prøv selv', 'Try it yourself')}</button><button class="btn line" id="mdY">${T('Et eksempel mere', 'One more example')}</button>`; }
      const x = app.querySelector('#mdX'), y = app.querySelector('#mdY');
      if (x) x.onclick = () => { app.querySelector('#mdL').insertAdjacentHTML('beforeend', `<li>${esc(o.trin[i++])}</li>`); vis(); K.querySelector('button').focus({ preventScroll: true }); K.scrollIntoView({ block: 'nearest' }); };
      if (y) y.onclick = () => laer(t);
      app.querySelector('#mdP').onclick = () => traen(() => t);
    };
    vis(); app.querySelector('.kvx').onclick = e => { if (location.hash === '#medregn') { e.preventDefault(); menu(); } }; window.scrollTo(0, 0);
  }
  // ---------- passer det? find fejlen i et færdigt svar ----------
  function passer() {
    c.track('lektion_start', 'medregn'); let i = 0, ok = 0; const O = c.shuf(L).slice(0, RUNDE), forkert = c.shuf([1, 1, 1, 0, 0]);
    (function naeste() {
      if (i >= RUNDE) {
        M.v = Math.max(M.v || 0, ok); c.touch(10); c.save(); c.track('lektion_faerdig', 'medregn');
        slutside(T('Passer det?', 'Is it right?'), ok, RUNDE, ok === RUNDE ? T('Du fangede det hele', 'You caught everything') : ok >= 3 ? T('Du har et godt øje', 'You have a good eye') : T('Godt, du øvede dig', 'Good that you practised'), [], `<button class="btn acc" id="mdI2">${T('Fem nye', 'Five new ones')}</button>`, T('Et roligt blik på tallet, før du går videre, kan fange en fejl.', 'A calm look at the number before you move on can catch a mistake.'));
        app.querySelector('#mdI2').onclick = passer; return;
      }
      const t = O[i], o = lav(t, false).o, P = window.OB.MEDPASSER(o, forkert[i], f, t.id), slut = (r, aarsag) => { if (r) ok++; c.touch(r ? 10 : 0); c.save(); c.track(r ? 'quiz_ok' : 'quiz_fejl', 'medregn'); app.querySelector('#mdA').innerHTML = `<div class="samx ${r ? 'p2' : 'p0'}">${P.k ? `<b>${!r ? T('Der er en fejl her', 'There is a mistake here') : aarsag ? T('Godt set, og rigtig årsag', 'Well spotted, and the right cause') : T('Godt set. Årsagen var en anden', 'Well spotted. The cause was different')}</b><br>${fejlkort(P.k)}` : `<b>${r ? T('Ja, det passer', 'Yes, it is right') : T('Det var faktisk rigtigt', 'It was actually right')}</b>`}</div>${udregning(o)}<div class="kvbund"><button class="btn acc" id="mdN">${i + 1 < RUNDE ? T('Næste', 'Next') : T('Se resultatet', 'See the result')}</button></div>`; app.querySelector('#mdN').onclick = () => { i++; naeste(); }; app.querySelector('#mdN').focus({ preventScroll: true }); };
      ramme(i, RUNDE, `<div class="kick">${p2(t.navn)}</div><h1 class="mdq">${esc(o.q)}</h1>${ved(o)}<div class="mdbud"><span>${T('En medstuderende har regnet sig frem til', 'A fellow student worked it out as')}</span><b>${f(P.tal)} ${esc(o.enh[0])}</b></div><div id="mdA"><div class="kvbund"><button class="btn acc" data-j="1">${T('Det passer', 'It is right')}</button><button class="btn line" data-j="0">${T('Der er en fejl', 'There is a mistake')}</button></div></div>`);
      app.querySelectorAll('[data-j]').forEach(b => { b.onclick = () => {
        const ja = b.dataset.j === '1'; if (ja || !P.k) return slut(ja && !P.k);
        app.querySelector('#mdA').innerHTML = `<h2 class="mdhv">${T('Hvad er gået galt?', 'What went wrong?')}</h2><div class="kvvalg">${c.shuf(P.valg).map(k => `<button class="btn line" data-k="${k}">${p2(FEJL[k][0]).replace(/^Du har /, 'Har ').replace(/^Du /, '').replace(/^You /, '').replace(/^./, x => x.toUpperCase())}</button>`).join('')}</div>`;
        app.querySelectorAll('[data-k]').forEach(x => { x.onclick = () => slut(true, x.dataset.k === P.k); }); app.querySelector('[data-k]').focus({ preventScroll: true }); app.querySelector('#mdA').scrollIntoView({ block: 'nearest' });
      }; });
    })();
  }
  // ---------- træning med svar med det samme ----------
  function traen(vaelg) {
    c.track('lektion_start', 'medregn'); let i = 0; const res = [];
    (function naeste() {
      if (i >= RUNDE) return faerdig();
      const t = vaelg(i); const x = lav(t, (M.t[t.id] || [])[2] >= 2);
      const o = x.o, u = c.shuf(o.enh); let enh = '', forsoeg = 0;
      ramme(i, RUNDE, `<div class="kick">${p2(t.navn)}</div><h1 class="mdq">${esc(o.q)}</h1>${ved(o)}<details class="mdhj"><summary>${T('Hjælp til metoden', 'Help with the method')}</summary><p>${p2(t.metode)}</p><button type="button" class="btn line" id="mdZ" style="margin-bottom:14px">${T('Vis et eksempel', 'Show an example')}</button><div id="mdQ"></div></details>${felt(o, u)}<div class="kvbund"><button class="btn acc" id="mdT">${T('Tjek svar', 'Check answer')}</button></div></form><div id="mdS" aria-live="polite"></div>`);
      enhKlik(e => { enh = e; });
      app.querySelector('#mdZ').onclick = e => { const y = window.OB.MEDLAV(t, 0, T, f); app.querySelector('#mdQ').innerHTML = `<p><b>${esc(y.q)}</b></p>${udregning(y)}`; e.target.textContent = T('Vis et andet eksempel', 'Show another example'); };
      app.querySelector('#mdF').onsubmit = e => {
        e.preventDefault(); const tal = laes(enh); if (tal === null) return; forsoeg++;
        const k = window.OB.MEDTJEK(o, tal, enh), S1 = app.querySelector('#mdS');
        if (forsoeg === 1) { husk(t, !k); if (k) M.f[k] = (M.f[k] || 0) + 1; res.push([t, k]); c.touch(k ? 0 : 10); c.save(); c.track(k ? 'quiz_fejl' : 'quiz_ok', 'medregn'); }
        const slut = !k || forsoeg > 1;
        S1.innerHTML = `<div class="samx ${k ? 'p0' : 'p2'}">${k ? fejlkort(k) : `<b>${T('Rigtigt', 'Correct')}</b>`}</div>${slut ? udregning(o) + `<div class="kvbund"><button class="btn acc" id="mdN">${i + 1 < RUNDE ? T('Næste opgave', 'Next question') : T('Se resultatet', 'See the result')}</button></div>` : `<div class="kvbund"><button class="btn line" id="mdV">${T('Vis udregningen', 'Show the solution')}</button></div>`}`;
        const videre = () => { app.querySelector('#mdN').onclick = () => { i++; naeste(); }; app.querySelector('#mdN').focus({ preventScroll: true }); };
        if (slut) { laas(); videre(); } else app.querySelector('#mdV').onclick = () => { laas(); S1.innerHTML = udregning(o) + `<div class="kvbund"><button class="btn acc" id="mdN">${i + 1 < RUNDE ? T('Næste opgave', 'Next question') : T('Se resultatet', 'See the result')}</button></div>`; videre(); };
        if (!slut) app.querySelector('#mdT').textContent = T('Tjek igen', 'Check again');
        S1.scrollIntoView({ block: 'nearest' });
      };
    })();
    function laas() { app.querySelector('#mdT').parentNode.remove(); app.querySelector('#mdI').disabled = true; app.querySelectorAll('[data-e]').forEach(b => { b.disabled = true; }); }
    function faerdig() {
      const ok = res.filter(r => !r[1]).length; c.touch(10); c.save(); c.track('lektion_faerdig', 'medregn');
      slutside(T('Træning', 'Practice'), ok, RUNDE, ok === RUNDE ? T('Alle rigtige i første forsøg', 'All correct at the first try') : ok >= 3 ? T('Du er på vej', 'You are getting there') : T('Godt, du øvede dig', 'Good that you practised'), res.map(([t, k]) => ({ t, k })), `<button class="btn acc" id="mdI2">${T('Tag fem mere', 'Do five more')}</button>`);
      app.querySelector('#mdI2').onclick = () => traen(vaelg);
    }
  }
  // ---------- patientforløb: find tallene på papirerne, og regn trin for trin ----------
  // Etiketten tegnes som det, den sidder på: hætteglas, flaske, æske eller pose.
  const etiket = e => {
    const S2 = 'fill="var(--s2)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"', K = { glas: `<rect x="58" y="6" width="54" height="18" rx="6" fill="var(--acc)"/><path d="M64 24V36q0 8-14 14t-14 20V148q0 14 14 14H120q14 0 14-14V70q0-14-14-20t-14-14V24Z" ${S2}/>`, flaske: `<rect x="62" y="4" width="46" height="26" rx="6" fill="var(--acc)"/><path d="M68 30V40q0 6-16 14t-16 22V148q0 14 14 14H120q14 0 14-14V76q0-14-16-22t-16-14V30Z" ${S2}/>`, aeske: `<path d="M20 50L40 30H156L136 50Z" fill="var(--acc)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><path d="M136 50L156 30V142L136 162Z" ${S2}/><path d="M20 50H136V162H20Z" ${S2}/>`, pose: `<path d="M85 4v12" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><path d="M42 16H128q12 0 12 14V138q0 20-22 22H52q-22-2-22-22V30q0-14 12-14Z" ${S2}/><path d="M72 160v10M98 160v10" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>` }[e.k], x = e.k === 'aeske' ? 78 : 85, L2 = e.l.filter(Boolean);
    return `<svg class="mdet" viewBox="14 0 146 176" role="img" aria-label="${esc(L2.join(', '))}">${K}<rect x="${x - 52}" y="74" width="104" height="${L2.length * 20 + 12}" rx="6" fill="#fffdf6"/>${L2.map((l, i) => `<text x="${x}" y="${94 + i * 20}" text-anchor="middle" style="font:${i ? 600 : 500} ${i ? 15 : 13}px var(--sans);fill:#1b1813">${esc(l)}</text>`).join('')}</svg>`;
  };
  const papir = o => `<div class="mdpap"><div class="mdord"><h2>${T('Ordination', 'Prescription')}</h2><dl>${o.ord.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></div><figure>${etiket(o.etiket)}<figcaption>${esc(o.etiket.u)}</figcaption></figure></div>`;
  function forloeb(x) {
    c.track('lektion_start', 'medregn'); const o = window.OB.MEDFORLAV(x, T, f), n = o.trin.length, ved2 = []; let i = 0, ok = 0;
    (function naeste() {
      if (i >= n) {
        M.c ||= {}; M.c[x.id] = Math.max(M.c[x.id] || 0, ok); c.touch(20); c.save(); c.track('lektion_faerdig', 'medregn'); const nx = FL.find(y => M.c[y.id] === undefined);
        slutside(p2(x.titel), ok, n, ok === n ? T('Hele vejen uden fejl', 'All the way without a mistake') : T('Du kom hele vejen igennem', 'You made it all the way through'), [], nx ? `<a class="btn acc" href="#medregn/f-${nx.id}">${T('Næste patient', 'Next patient')}: ${p2(nx.navn).split(',')[0]}</a>` : `<button class="btn acc" id="mdI2">${T('Samme patient, nye tal', 'Same patient, new numbers')}</button>`, esc(o.husk));
        const b = app.querySelector('#mdI2'); if (b) b.onclick = () => forloeb(x); return;
      }
      const s = o.trin[i], u = c.shuf(s.enh); let enh = '', fors = 0;
      ramme(i, n, `${i ? `<div class="kick">${p2(x.navn).split(',')[0]} · ${p2(x.titel)}</div>` : `<div class="samp">${c.ansigtImg ? c.ansigtImg(x.ansigt) : ''}<p class="samh"><b>${p2(x.navn)}</b><br>${esc(o.sag)}</p></div>`}${papir(o)}${ved2.length ? `<ul class="mdvid">${ved2.map(y => `<li>${esc(y)}</li>`).join('')}</ul>` : ''}<h1 class="mdq">${esc(s.q)}</h1>${felt(s, u)}<div class="kvbund"><button class="btn acc" id="mdT">${T('Tjek svar', 'Check answer')}</button></div></form><div id="mdS" aria-live="polite"></div>`, `${T('Trin', 'Step')} ${i + 1} ${T('af', 'of')} ${n}`);
      if (i) { const luk = app.querySelector('.kvx'); let sp = false; luk.addEventListener('click', e => { if (sp) return; e.preventDefault(); e.stopImmediatePropagation(); sp = true; app.querySelector('#mdE') ? app.querySelector('#mdE').textContent = T('Tryk på krydset igen for at stoppe.', 'Press the cross again to stop.') : 0; }, true); }
      enhKlik(e => { enh = e; });
      app.querySelector('#mdF').onsubmit = e => {
        e.preventDefault(); const tal = laes(enh); if (tal === null) return; fors++; const k = window.OB.MEDTJEK(s, tal, enh), B = app.querySelector('#mdS');
        if (fors === 1) { if (!k) ok++; else M.f[k] = (M.f[k] || 0) + 1; c.touch(k ? 0 : 10); c.save(); c.track(k ? 'quiz_fejl' : 'quiz_ok', 'medregn'); }
        const vis = () => { app.querySelector('#mdT').parentNode.remove(); app.querySelector('#mdI').disabled = true; app.querySelectorAll('[data-e]').forEach(b => { b.disabled = true; }); B.innerHTML = `${k && fors < 2 ? '' : `<div class="samx ${k ? 'p0' : 'p2'}">${k ? fejlkort(k) : `<b>${T('Rigtigt', 'Correct')}</b>`}</div>`}${udregning(s)}<div class="kvbund"><button class="btn acc" id="mdN">${i + 1 < n ? T('Næste trin', 'Next step') : T('Se resultatet', 'See the result')}</button></div>`; ved2.push(`${s.trin[s.trin.length - 1].split('=').pop().trim()}`.replace(/^/, `${T('Trin', 'Step')} ${i + 1}: `)); const N = app.querySelector('#mdN'); N.onclick = () => { i++; naeste(); }; N.focus({ preventScroll: true }); B.scrollIntoView({ block: 'nearest' }); };
        if (!k || fors > 1) return vis();
        B.innerHTML = `<div class="samx p0">${fejlkort(k)}</div><div class="kvbund"><button class="btn line" id="mdV">${T('Vis udregningen', 'Show the solution')}</button></div>`; app.querySelector('#mdV').onclick = vis; app.querySelector('#mdT').textContent = T('Tjek igen', 'Check again'); B.scrollIntoView({ block: 'nearest' });
      };
    })();
  }
  // ---------- hurtige omregninger: tryk på det rigtige tal ----------
  function hurtig() {
    c.track('lektion_start', 'medregn'); let i = 0, ok = 0, sidste = '';
    (function naeste() {
      if (i >= PROEVE) {
        M.h = Math.max(M.h || 0, ok); c.touch(10); c.save(); c.track('lektion_faerdig', 'medregn');
        slutside(T('Hurtige enheder', 'Quick units'), ok, PROEVE, ok === PROEVE ? T('Enhederne sidder', 'You know your units') : ok >= 7 ? T('Det kører', 'Going well') : T('Godt, du øvede dig', 'Good that you practised'), [], `<button class="btn acc" id="mdI2">${T('Ti nye', 'Ten new ones')}</button>`); app.querySelector('#mdI2').onclick = hurtig; return;
      }
      let o; do o = window.OB.MEDHURTIG(T, f); while (o.q + o.til === sidste); sidste = o.q + o.til;
      ramme(i, PROEVE, `<p class="mdhq">${esc(o.q)} <span>=</span> ? ${esc(o.til)}</p><div class="mdhg">${c.shuf(o.valg).map(x => `<button data-x="${x}">${f(x)}</button>`).join('')}</div><div id="mdS" aria-live="polite"></div>`);
      app.querySelectorAll('[data-x]').forEach(b => { b.onclick = () => {
        const r = +b.dataset.x === o.svar; if (r) ok++; c.touch(r ? 5 : 0); app.querySelectorAll('[data-x]').forEach(y => { y.disabled = true; if (+y.dataset.x === o.svar) y.classList.add('ja'); else if (y === b) y.classList.add('nej'); });
        app.querySelector('#mdS').innerHTML = `<div class="samx ${r ? 'p2' : 'p0'}"><b>${r ? T('Rigtigt', 'Correct') : `${esc(o.q)} = ${f(o.svar)} ${esc(o.til)}`}</b><br>${esc(o.hvor)}</div>${r ? '' : tegn({ fig: o.fig, enh: [''] })}<div class="kvbund"><button class="btn acc" id="mdN">${i + 1 < PROEVE ? T('Næste', 'Next') : T('Se resultatet', 'See the result')}</button></div>`;
        const N = app.querySelector('#mdN'); N.onclick = () => { i++; naeste(); }; N.focus({ preventScroll: true });
      }; });
    })();
  }
  // ---------- hvad er hvad: enheden afslører, hvad tallet er ----------
  function hvad() {
    c.track('lektion_start', 'medregn'); let i = 0, ok = 0, sidste = '';
    (function naeste() {
      if (i >= PROEVE) {
        M.u = Math.max(M.u || 0, ok); c.touch(10); c.save(); c.track('lektion_faerdig', 'medregn');
        slutside(T('Hvad er hvad?', 'What is what?'), ok, PROEVE, ok === PROEVE ? T('Du læser enhederne rigtigt', 'You read the units correctly') : ok >= 7 ? T('Det kører', 'Going well') : T('Godt, du øvede dig', 'Good that you practised'), [], `<button class="btn acc" id="mdI2">${T('Ti nye', 'Ten new ones')}</button>`); app.querySelector('#mdI2').onclick = hvad; return;
      }
      let o; do o = window.OB.MEDHVAD(T, f); while (o.tal === sidste); sidste = o.tal; const N2 = Object.fromEntries(window.OB.MEDSLAGS.map(x => [x[0], p2(x[1])]));
      ramme(i, PROEVE, `<h1 class="mdhq">${esc(o.tal)}</h1><p class="mut" style="text-align:center">${T('Hvad fortæller tallet?', 'What does the number tell you?')}</p><div class="mdhg">${window.OB.MEDSLAGS.map(x => `<button data-x="${x[0]}">${N2[x[0]]}</button>`).join('')}</div><div id="mdS" aria-live="polite"></div>`);
      app.querySelectorAll('[data-x]').forEach(b => { b.onclick = () => {
        const r = b.dataset.x === o.svar; if (r) ok++; c.touch(r ? 5 : 0); app.querySelectorAll('[data-x]').forEach(y => { y.disabled = true; if (y.dataset.x === o.svar) y.classList.add('ja'); else if (y === b) y.classList.add('nej'); });
        app.querySelector('#mdS').innerHTML = `<div class="samx ${r ? 'p2' : 'p0'}"><b>${r ? T('Rigtigt', 'Correct') : `${esc(o.tal)}: ${N2[o.svar]}`}</b><br>${esc(p2(o.hvor))}</div><div class="kvbund"><button class="btn acc" id="mdN">${i + 1 < PROEVE ? T('Næste', 'Next') : T('Se resultatet', 'See the result')}</button></div>`;
        const N = app.querySelector('#mdN'); N.onclick = () => { i++; naeste(); }; N.focus({ preventScroll: true });
      }; });
    })();
  }
  // ---------- formlerne som to trekanter: tryk på det, du mangler ----------
  const TRE = [[['D', T('Dosis', 'Dose')], ['S', T('Styrke', 'Strength')], ['V', T('Mængde', 'Volume')], ['mg', 'mg/ml', 'ml']], [['V', T('Mængde', 'Volume')], ['H', T('Hastighed', 'Rate')], ['T', T('Tid', 'Time')], ['ml', T('ml/time', 'ml/hour'), T('timer', 'hours')]]];
  const trekanter = () => `<section class="card" id="mdTre"><b>${T('To trekanter, der løser det meste', 'Two triangles that solve most questions')}</b><p class="mut small">${T('Tryk på det, du skal finde. Så ser du regnestykket.', 'Tap what you need to find to see the calculation.')}</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px">${TRE.map((A, n) => `<div><svg viewBox="0 0 260 196" style="width:100%;max-width:300px;display:block;margin:auto" role="group" aria-label="${T('Formeltrekant', 'Formula triangle')}">${[['M130 8L185 98H75Z', 130, 70], ['M72 103H128V188H20Z', 88, 150], ['M132 103H188L240 188H132Z', 172, 150]].map(([d, x, y], i) => `<g role="button" tabindex="0" data-t="${n}${i}" aria-label="${A[i][1]}" style="cursor:pointer;outline:none"><path d="${d}" fill="color-mix(in srgb,var(--acc) 20%,var(--s1))" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><text x="${x}" y="${y}" text-anchor="middle" style="font:600 14px var(--sans);fill:var(--ink)">${A[i][1]}</text><text x="${x}" y="${y + 18}" text-anchor="middle" style="font:500 12px var(--sans);fill:var(--ink)">${A[3][i]}</text></g>`).join('')}</svg><p data-f="${n}" aria-live="polite" style="text-align:center;min-height:3em;margin:6px 0 0"></p></div>`).join('')}</div></section>`;
  const trekantKlik = () => app.querySelectorAll('[data-t]').forEach(g => { const vis = () => { const [n, i] = [...g.dataset.t].map(Number), A = TRE[n], N = A.map(x => x[1]), E = A[3]; app.querySelectorAll(`[data-t^="${n}"]`).forEach(y => { const paa = y === g; y.querySelector('path').style.fill = paa ? 'var(--acc)' : ''; y.querySelectorAll('text').forEach(t => { t.style.fill = paa ? 'var(--on-acc)' : 'var(--ink)'; }); }); const j = 3 - i; app.querySelector(`[data-f="${n}"]`).innerHTML = i ? `<b>${N[i]} = ${N[0]} ÷ ${N[j]}</b><br><span class="mut">${E[i]} = ${E[0]} ÷ ${E[j]}</span>` : `<b>${N[0]} = ${N[1]} × ${N[2]}</b><br><span class="mut">${E[0]} = ${E[1]} × ${E[2]}</span>`; }; g.onclick = vis; const kant = b => { g.querySelector('path').style.strokeWidth = b; }; g.onfocus = () => kant(5); g.onblur = () => kant(''); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vis(); } }; });
  // ---------- prøve: svarene vises først til sidst ----------
  function proeve(tid) {
    c.track('lektion_start', 'medregn'); const O = c.shuf(tid ? L : c.shuf(L).sort((a, b) => !!M.t[a.id] - !!M.t[b.id]).slice(0, PROEVE)).slice(0, PROEVE).map(t => { const x = lav(t, tid && Math.random() < .5); return { ...x, u: c.shuf(x.o.enh), raa: '', enh: '', k: 'tom' }; }), til = Date.now() + MINUTTER * 6e4; let i = 0, slut = false;
    const gem = () => { const x = O[i]; x.raa = app.querySelector('#mdI').value; };
    const vis = () => {
      const x = O[i];
      ramme(i, PROEVE, `<div class="kick">${p2(x.t.navn)}</div><h1 class="mdq">${esc(x.o.q)}</h1>${ved(x.o)}${felt(x.o, x.u)}<div class="kvbund">${i ? `<button type="button" class="btn line" id="mdB">${T('Tilbage', 'Back')}</button>` : ''}<button class="btn acc" id="mdT">${i + 1 < PROEVE ? T('Gem og fortsæt', 'Save and continue') : T('Aflever', 'Hand in')}</button></div></form><button class="kvmeld" id="mdO">${i + 1 < PROEVE ? T('Spring over', 'Skip') : T('Aflever uden svar her', 'Hand in without this answer')}</button>`, `${i + 1} ${T('af', 'of')} ${PROEVE}${tid ? ' · <span id="mdU" role="timer"></span>' : ''}`);
      if (i) { const luk = app.querySelector('.kvx'); let spurgt = false; luk.onclick = e => { e.preventDefault(); if (!spurgt) { spurgt = true; app.querySelector('#mdE').textContent = T('Tryk på krydset igen for at stoppe. Dine svar bliver ikke gemt.', 'Press the cross again to stop. Your answers will not be saved.'); return; } slut = true; if (location.hash === '#medregn') menu(); else location.hash = '#medregn'; }; }
      app.querySelector('#mdI').value = x.raa; if (x.enh) app.querySelector(`[data-e="${x.enh}"]`)?.setAttribute('aria-pressed', 'true');
      enhKlik(e => { x.enh = e; });
      const frem = () => { if (++i < PROEVE) vis(); else ret(); };
      app.querySelector('#mdF').onsubmit = e => { e.preventDefault(); if (laes(x.enh) === null) return; gem(); frem(); };
      app.querySelector('#mdO').onclick = () => { x.raa = ''; x.enh = ''; frem(); };
      app.querySelector('#mdB') && (app.querySelector('#mdB').onclick = () => { gem(); i--; vis(); });
      if (tid) { clearInterval(ur); const tik = () => { const U = app.querySelector('#mdU'); if (!U) return clearInterval(ur); const r = Math.max(0, Math.round((til - Date.now()) / 1000)); U.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; if (!r) { gem(); ret(); } }; tik(); ur = setInterval(tik, 500); }
    };
    function ret() {
      if (slut) return; slut = true; clearInterval(ur);
      for (const x of O) { const tal = window.OB.MEDTAL(x.raa, en); x.k = tal === null || !x.enh ? 'tom' : window.OB.MEDTJEK(x.o, tal, x.enh); if (x.k !== 'tom') { husk(x.t, !x.k); if (x.k) M.f[x.k] = (M.f[x.k] || 0) + 1; } } // ubesvarede tæller ikke imod det, man allerede kan
      const ok = O.filter(x => !x.k).length; if (tid) M.p = Math.max(M.p || 0, ok); M.s = 1; c.touch(10 + ok * 5); c.save(); c.track('lektion_faerdig', 'medregn');
      const D = [...new Set(O.filter(x => x.k).map(x => x.t))];
      slutside(tid ? T('Øveprøve', 'Practice exam') : T('Dine svage punkter', 'Your weak points'), ok, PROEVE, tid ? (ok >= BESTAA ? T('Over grænsen i dag', 'Above the limit today') : T('Ikke over grænsen endnu', 'Not above the limit yet')) : D.length ? T('Nu ved du, hvad du skal øve', 'Now you know what to practise') : T('Alt var rigtigt', 'Everything was correct'), O,
        D.length ? `<button class="btn acc" id="mdD">${T('Træn det, der drillede', 'Practise what was hard')}</button>` : `<a class="btn acc" href="#medregn">${T('Videre', 'Continue')}</a>`, tid ? T('Flere uddannelser kræver 80 % rigtige. Tjek kravet på din egen.', 'Several programmes require 80% correct. Check the requirement at your own.') : '');
      app.querySelector('#mdD') && (app.querySelector('#mdD').onclick = () => traen(n => D[n % D.length]));
    }
    vis();
  }
  // ---------- resultat med fejlmønster ----------
  function slutside(kick, ok, n, titel, O, knap, ekstra = '') {
    const G = {}; O.filter(x => x.k && x.k !== 'tom' && x.k !== 'andet').forEach(x => (G[x.k] ||= []).push(p2(x.t.navn))); const top = Object.entries(G).sort((a, b) => b[1].length - a[1].length);
    app.innerHTML = `<div class="samslut md" data-no-t><div class="kick">${kick}</div><div class="kvtal">${ok}/${n}</div><h1>${titel}</h1>${ekstra ? `<p class="mut">${ekstra}</p>` : ''}
      ${top.length ? `<h2>${T('Det gik galt her', 'This is where it went wrong')}</h2>${top.map(([k, A]) => `<div class="samx p0 mdf">${fejlkort(k)}<p class="mut">${A.length > 1 ? A.length + ' ' + T('gange', 'times') + ': ' : ''}${[...new Set(A)].join(', ')}</p></div>`).join('')}` : ''}
      ${O[0]?.o ? `<h2>${T('Alle svar', 'All answers')}</h2>${O.map((x, i) => `<details class="mdalle"><summary><span>${x.k ? '✗' : '✓'}</span> ${i + 1}. ${p2(x.t.navn)}<small>${x.k === 'tom' ? T('Ikke besvaret', 'Not answered') : `${T('Dit svar', 'Your answer')}: ${esc(x.raa)} ${esc(x.enh)}`}</small></summary><p>${esc(x.o.q)}</p>${udregning(x.o)}</details>`).join('')}` : ''}
      <div class="kvvalg">${knap}<a class="btn ghost" href="#medregn">${T('Alle opgavetyper', 'All question types')}</a></div>${note}</div>`;
    app.querySelectorAll('.kvvalg a').forEach(a => { a.onclick = e => { if (location.hash === '#medregn') { e.preventDefault(); menu(); } }; });
    window.scrollTo(0, 0);
  }
  // ---------- forside ----------
  // ---------- regn selv: en fri beregner med udregningen vist trin for trin ----------
  function selv() {
    c.track('lektion_start', 'medregn');
    const mg = T('mg', 'mg'), S = [
      { id: 'tab', n: T('Tabletter', 'Tablets'), F: [['d', T('Ordineret dosis (mg)', 'Prescribed dose (mg)')], ['s', T('Mængde i hver tablet (mg)', 'Amount in each tablet (mg)')]], r: ([d, s]) => { const x = d / s; return { x, e: T('tabletter', 'tablets'), t: [`${f(d)} mg ÷ ${f(s)} mg = ${f(x)}`], w: x > 4 ? T('Mere end fire tabletter ad gangen er usædvanligt. Tjek dosis og styrke.', 'More than four tablets at once is unusual. Check the dose and strength.') : x < 0.25 ? T('Mindre end en kvart tablet. Tjek tallene.', 'Less than a quarter of a tablet. Check the numbers.') : Math.abs(x * 2 - Math.round(x * 2)) > 1e-6 ? T('Kan tabletten deles så præcist? Tjek, om den har delekærv.', 'Can the tablet be split that precisely? Check whether it is scored.') : '' }; } },
      { id: 'vae', n: T('Flydende medicin', 'Liquid medicine'), F: [['d', T('Ordineret dosis (mg)', 'Prescribed dose (mg)')], ['s', T('Styrke (mg/ml)', 'Strength (mg/ml)')]], r: ([d, s]) => { const x = d / s; return { x, e: 'ml', t: [`${f(d)} mg ÷ ${f(s)} mg/ml = ${f(x)} ml`], w: x > 20 ? T('Over 20 ml er meget til én dosis. Tjek, om kommaet står rigtigt.', 'Over 20 ml is a lot for one dose. Check the decimal point.') : x < 0.1 ? T('Under 0,1 ml kan ikke måles sikkert. Tjek tallene, eller spørg om en anden styrke.', 'Under 0.1 ml cannot be measured safely. Check the numbers or ask about another strength.') : '' }; } },
      { id: 'kg', n: T('Dosis efter vægt', 'Dose by weight'), F: [['d', T('Ordination (mg pr. kg pr. døgn)', 'Prescription (mg per kg per day)')], ['w', T('Vægt (kg)', 'Weight (kg)')], ['n', T('Antal doser pr. døgn', 'Number of doses per day')], ['s', T('Styrke (mg/ml)', 'Strength (mg/ml)')]], r: ([d, w, n, s]) => { const a = d * w, b = a / n, x = b / s; return { x, e: T('ml pr. dosis', 'ml per dose'), t: [`${f(d)} × ${f(w)} = ${f(a)} mg ${T('pr. døgn', 'per day')}`, `${f(a)} ÷ ${f(n)} = ${f(b)} mg ${T('pr. dosis', 'per dose')}`, `${f(b)} ÷ ${f(s)} = ${f(x)} ml`], w: x > 15 ? T('Det er meget til én dosis. Er vægten i kg, og er dosis pr. døgn?', 'That is a lot for one dose. Is the weight in kg, and is the dose per day?') : '' }; } },
      { id: 'inf', n: T('Infusion i ml pr. time', 'Infusion in ml per hour'), F: [['v', T('Mængde (ml)', 'Volume (ml)')], ['h', T('Tid (timer)', 'Time (hours)')]], r: ([v, h]) => { const x = v / h; return { x, e: T('ml/time', 'ml/hour'), t: [`${f(v)} ml ÷ ${f(h)} ${T('timer', 'hours')} = ${f(x)} ml/${T('time', 'hour')}`], w: x > 500 ? T('Over 500 ml pr. time er hurtigt. Tjek, om tiden er i timer og ikke minutter.', 'Over 500 ml per hour is fast. Check that the time is in hours, not minutes.') : '' }; } },
      { id: 'dr', n: T('Dråber pr. minut', 'Drops per minute'), F: [['v', T('Hastighed (ml/time)', 'Rate (ml/hour)')], ['k', T('Dråber pr. ml (fx 20)', 'Drops per ml (e.g. 20)')]], r: ([v, k]) => { const x = v * k / 60; return { x, e: T('dråber/min', 'drops/min'), t: [`${f(v)} ml/${T('time', 'hour')} × ${f(k)} = ${f(v * k)} ${T('dråber pr. time', 'drops per hour')}`, `${f(v * k)} ÷ 60 = ${f(x)} ${T('dråber pr. minut', 'drops per minute')}`], w: x > 120 ? T('Det er meget hurtigt at tælle. Tjek tallene.', 'That is very fast to count. Check the numbers.') : '' }; } },
      { id: 'bl', n: T('Pulver og væske', 'Powder and liquid'), F: [['p', T('Pulver i hætteglas (mg)', 'Powder in vial (mg)')], ['m', T('Mængde i alt efter opløsning (ml)', 'Total volume after mixing (ml)')], ['d', T('Ordineret dosis (mg)', 'Prescribed dose (mg)')]], r: ([p, m, d]) => { const st = p / m, x = d / st; return { x, e: 'ml', t: [`${f(p)} mg ÷ ${f(m)} ml = ${f(st)} mg/ml`, `${f(d)} mg ÷ ${f(st)} mg/ml = ${f(x)} ml`], w: d > p ? T('Dosis er større end hele hætteglasset. Tjek tallene.', 'The dose is larger than the whole vial. Check the numbers.') : '' }; } }
    ];
    app.innerHTML = `<div class="sam md" data-no-t><div class="kvtop"><a class="kvx" href="#medregn" aria-label="${T('Luk', 'Close')}">✕</a><span class="mut small" style="margin-left:auto">${T('Regn selv', 'Calculate yourself')}</span></div><div class="kick">${T('Regn selv', 'Calculate yourself')}</div>${adv}<h1>${T('Se udregningen, ikke kun svaret', 'See the calculation, not just the answer')}</h1><label class="mdl" for="sT">${T('Hvad skal du regne?', 'What do you need to calculate?')}</label><select id="sT" class="anin">${S.map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select><div id="sF" class="mdsel"></div><div id="sR" aria-live="polite"></div>${note}</div>`;
    const sel = app.querySelector('#sT'), F = app.querySelector('#sF'), R = app.querySelector('#sR'), vis = () => { const x = S.find(y => y.id === sel.value); F.innerHTML = x.F.map(([k, l]) => `<label class="mdl" for="s_${k}">${esc(l)}</label><input id="s_${k}" class="anin" type="text" inputmode="decimal" autocomplete="off">`).join(''); R.innerHTML = ''; F.querySelectorAll('input').forEach(i => i.oninput = reg); }, reg = () => {
      const x = S.find(y => y.id === sel.value), v = x.F.map(([k]) => window.OB.MEDTAL(F.querySelector('#s_' + k).value, en));
      if (v.some(y => y === null)) { R.innerHTML = ''; return; }
      if (v.some(y => y <= 0)) { R.innerHTML = `<p class="mdfejl">${T('Alle tal skal være større end nul.', 'All numbers must be greater than zero.')}</p>`; return; }
      const o = x.r(v); R.innerHTML = `<div class="mdud"><b>${f(o.x >= 1 ? Math.round(o.x * 100) / 100 : o.x)} ${esc(o.e)}</b><ol>${o.t.map(y => `<li>${esc(y)}</li>`).join('')}</ol><p><b>${T('Sikkerhedstjek', 'Safety check')}</b> ${o.w ? esc(o.w) : T('Origo kan ikke se, om en dosis er rigtig for en patient. Gå selv enhederne igennem, og regn baglæns.', 'Origo cannot tell whether a dose is right for a patient. Go through the units yourself and calculate backwards.')}</p></div>`;
    };
    sel.onchange = vis; vis(); window.scrollTo(0, 0);
  }
  function menu() {
    clearInterval(ur); const n = L.filter(sikker).length, gl = L.filter(traenger), sv = [...gl.slice(0, 2), ...svageste().filter(t => !sikker(t))].slice(0, 3), topf = Object.entries(M.f).filter(([k]) => k !== 'andet').sort((a, b) => b[1] - a[1])[0];
    app.innerHTML = `<div class="md" data-no-t><div class="kick">${T('Medicinregning', 'Medication calculation')}</div>${adv}<h1>${T('Find ud af, hvor det går galt', 'Find out where it goes wrong')}</h1><p class="lead" style="margin-bottom:18px">${T('Origo ser, hvilken slags fejl du laver, og giver dig flere opgaver af samme type.', 'Origo sees what kind of mistake you make and gives you more questions of the same type.')}</p>
      <div class="mdstart">${M.s ? `<button class="btn acc" data-g="svag">${T('Træn det, du har sværest ved', 'Practise what you find hardest')}</button><button class="btn line" data-g="tid">${T('Øveprøve på tid', 'Timed practice exam')}</button>` : `<button class="btn acc" data-g="find">${T('Find mine svage punkter', 'Find my weak points')}</button>`}</div>
      <p class="mut small">${M.s ? T(`Øveprøven har ${PROEVE} opgaver og varer ${MINUTTER} minutter.${M.p !== undefined ? ` Dit bedste: ${M.p}/${PROEVE}.` : ''}`, `The practice exam has ${PROEVE} questions and lasts ${MINUTTER} minutes.${M.p !== undefined ? ` Your best: ${M.p}/${PROEVE}.` : ''}`) : T('10 opgaver uden tid. Du ser svarene til sidst.', '10 questions without a time limit. You see the answers at the end.')}</p>
      ${trekanter()}
      ${FL.length ? `<h2 class="lagh" style="margin-top:26px">${T('Regn et patientforløb', 'Work through a patient')}</h2><p class="mut small">${T('Læs ordinationen og etiketten, find selv tallene, og regn trin for trin.', 'Read the prescription and the label, find the numbers yourself and calculate step by step.')}</p><div class="mdpat">${FL.map(x => `<a class="lom" href="#medregn/f-${x.id}">${c.ansigtImg ? c.ansigtImg(x.ansigt) : ''}<span class="mdpt"><b>${p2(x.titel)}</b><span>${p2(x.navn)}${M.c?.[x.id] !== undefined ? ` · ${M.c[x.id] >= x.n ? '✓ ' : ''}${M.c[x.id]} ${T('af', 'of')} ${x.n} ${T('rigtige', 'correct')}` : ''}</span></span></a>`).join('')}</div>` : ''}
      <h2 class="lagh" style="margin-top:26px">${T('Korte øvelser', 'Short exercises')}</h2>
      <button class="card mdpas" data-g="hvad"><span><b>${T('Hvad er hvad?', 'What is what?')}</b><span>${T('Er tallet en dosis, en styrke eller en mængde? Se på enheden.', 'Is the number a dose, a strength or a volume? Look at the unit.')}</span></span><i aria-hidden="true">${M.u !== undefined ? `${M.u}/${PROEVE}` : '›'}</i></button>
      <button class="card mdpas" data-g="hurtig"><span><b>${T('Hurtige enheder', 'Quick units')}</b><span>${T('Ti omregninger. Tryk på det rigtige tal.', 'Ten conversions. Tap the right number.')}</span></span><i aria-hidden="true">${M.h !== undefined ? `${M.h}/${PROEVE}` : '›'}</i></button>
      ${REGNSELV ? `<button class="card mdpas" data-g="selv"><span><b>${T('Regn selv', 'Calculate yourself')}</b><span>${T('Skriv dine egne tal og se udregningen trin for trin med et sikkerhedstjek.', 'Enter your own numbers and see the calculation step by step with a safety check.')}</span></span><i aria-hidden="true">›</i></button>` : ''}
      <button class="card mdpas" data-g="passer"><span><b>${T('Passer det?', 'Is it right?')}</b><span>${T('En medstuderende har regnet. Kan du fange fejlen?', 'A fellow student did the maths. Can you catch the mistake?')}</span></span><i aria-hidden="true">${M.v !== undefined ? `${M.v}/${RUNDE}` : '›'}</i></button>
      ${topf ? `<div class="card samo"><b>${T('Din hyppigste fejl', 'Your most frequent mistake')}</b><p>${p2(FEJL[topf[0]][0])}. ${p2(FEJL[topf[0]][1])}</p></div>` : ''}
      <h2 class="lagh" style="margin-top:26px">${T('Opgavetyper', 'Question types')}</h2><p class="mut small">${n} ${T('af', 'of')} ${L.length} ${T('sidder fast. Det kræver tre rigtige i træk.', 'mastered. That takes three correct in a row.')}${gl.length ? ' ' + T(`${gl.length} trænger til genopfriskning og kommer med i din træning.`, `${gl.length} could do with a refresh and will be part of your practice.`) : ''}</p>
      <div class="lomg">${L.map(t => { const r = M.t[t.id]; return `<a class="lom" href="#medregn/${t.id}"><b>${traenger(t) ? '↻ ' : sikker(t) ? '✓ ' : ''}${p2(t.navn)}</b><span>${r ? `${r[0]} ${T('af', 'of')} ${r[1]} ${T('rigtige', 'correct')}` : p2(t.kort)}</span></a>`; }).join('')}</div>
      <details class="mdhj" style="margin-top:22px"><summary>${T('Fem vaner, der fanger fejl', 'Five habits that catch mistakes')}</summary><ol class="mdvan">${[T('Find ud af, hvad der bliver spurgt om, og hvilken enhed svaret skal have.', 'Work out what is being asked and which unit the answer needs.'), T('Skriv de tal ned, du skal bruge. Lad resten ligge.', 'Write down the numbers you need. Leave the rest.'), T('Lav alle enheder ens, før du regner.', 'Make all units the same before you calculate.'), T('Gæt først: Bliver svaret stort eller lille?', 'Guess first: will the answer be large or small?'), T('Regn baglæns bagefter, og få en kollega til at regne efter uden at se dit tal.', 'Calculate backwards afterwards, and have a colleague do it independently without seeing your number.')].map(y => `<li>${y}</li>`).join('')}</ol></details>
      ${M.s ? `<p style="margin-top:22px"><button class="btn ghost" data-g="find">${T('Find mine svage punkter igen', 'Find my weak points again')}</button></p>` : ''}${note}<button class="kvmeld" id="mdM">${T('Er der en fejl i en opgave?', 'Is there a mistake in a question?')}</button></div>`;
    app.querySelectorAll('[data-g]').forEach(b => { b.onclick = () => b.dataset.g === 'hvad' ? hvad() : b.dataset.g === 'hurtig' ? hurtig() : b.dataset.g === 'selv' ? selv() : b.dataset.g === 'passer' ? passer() : b.dataset.g === 'svag' ? traen(k => (sv.length ? sv : L)[k % (sv.length || L.length)]) : proeve(b.dataset.g === 'tid'); });
    trekantKlik();
    app.querySelector('#mdM').onclick = () => c.meld(1, T('Medicinregning', 'Medication calculation'));
  }
  if (del === 'selv' && REGNSELV) return selv();
  const fl = del && del.startsWith('f-') && FL.find(y => 'f-' + y.id === del); if (fl) return forloeb(fl);
  const t = type(del); t ? (M.t[t.id] ? traen(() => t) : laer(t)) : menu(); // første gang vises et eksempel
}
