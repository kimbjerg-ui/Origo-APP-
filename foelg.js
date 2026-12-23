// Origo · Følg patienten: dine valg gennem en dag bestemmer, hvordan patienten får det. Data: data/foelg.js. Tegning: foelg-scene.js.
import { scene } from './foelg-scene.js?v=1';
const KL = ['8.00', '11.00', '15.00', '19.00'], TIDLIG = 62;
// Hvor godt patienten har det, 0-100. Hun bliver syg kl. 11, uanset hvad man gør: Ellers ville spillet lære fra sig, at sygdom er nogens skyld.
const SKRIDT = [[-14, -5, 4], [-12, 2, 18], [-12, 4, 14], [-6, 0, 8]], SYG = -18;
const forloeb = p => { const u = [TIDLIG]; p.forEach((x, i) => { let t = u[u.length - 1] + SKRIDT[i][x]; if (i === 0) t += SYG; u.push(Math.max(6, Math.min(94, t))); }); return u; };
// 3 (godt tilpas) nås først til sidst: En lungebetændelse går ikke væk på en dag.
const trin = t => t >= 86 ? 3 : t >= 50 ? 2 : t >= 27 ? 1 : 0;
const MAAL = [['Vejrtrækning', ['Meget hurtig', 'Hurtig', 'Lidt hurtig', 'Rolig']], ['Bevidsthed', ['Svær at vække', 'Forvirret', 'Ikke sig selv', 'Klar i hovedet']], ['Varme', ['Brændende varm', 'Varm', 'Lidt varm', 'Normal']]];
export function foelg(c, id) {
  const mit = !!c.L[0].fag[c.S.udd]; if (!id && mit) id = c.S.udd; // har man valgt studie, er man sit eget fag
  const { app, S, esc, shuf } = c, P = c.L[0], F = P.fag[id], FAG = [...new Set([S.udd, ...Object.keys(P.fag)])].filter(f => P.fag[f]), gemt = S.foelg[P.id] || {};
  const godt = forloeb([2, 2, 2, 2]);
  if (!F) return vaelgFag();
  c.track('lektion_start', 'foelg');
  const p = [], log = []; let n = 0;
  const billede = (t, k, drop) => scene(t, k, drop, `${P.navn}: ${MAAL.map(m => m[1][t]).join(', ')}`);
  const maalere = t => `<div class="fom" role="group" aria-label="Sådan har ${P.navn} det">${MAAL.map(([m, o]) => `<div class="t${t}"><span>${m}</span><b>${o[t]}</b><i aria-hidden="true">${[0, 1, 2, 3].map(j => `<u${j <= t ? ' class="f"' : ''}></u>`).join('')}</i></div>`).join('')}</div>`;
  app.innerHTML = `<div class="sam foe"><div class="kvtop"><a class="kvx" href="#foelg" aria-label="Luk">✕</a><div class="kvbar" aria-hidden="true">${KL.map(() => '<i></i>').join('')}</div></div><div id="foB"></div><div id="foI" aria-live="polite"></div><button class="kvmeld" id="foF">Er der en fejl her?</button></div>`;
  const B = app.querySelector('#foB'), I = app.querySelector('#foI'); app.querySelector('#foF').onclick = () => c.meld(n + 1, `${P.navn}, ${c.fag(id)}`);
  const tilstand = () => trin(forloeb(p)[p.length]);
  function top(titel) {
    app.querySelectorAll('.kvbar i').forEach((x, j) => x.className = j < n ? 'f' : j === n ? 'n' : '');
    const t = tilstand(); B.innerHTML = `<div class="fob">${billede(t, n, n > 1)}<span class="fot">Kl. ${KL[n]}</span></div>${maalere(t)}<h1 tabindex="-1">${esc(titel)}</h1>`; window.scrollTo(0, 0); B.querySelector('h1').focus({ preventScroll: true });
  }
  const rul = e => e.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  const videre = (t, f) => { const b = I.querySelector('#foN'); b.textContent = t; b.onclick = f; b.focus({ preventScroll: true }); rul(b); };
  const naeste = (point, valgt, bedst) => { p.push(point); log.push({ valgt, bedst, point }); };
  // Kl. 8: tid til to ting
  function morgen() {
    top(F.hvor); const set = [];
    I.innerHTML = `<p>${esc(P.kl8)}</p><p class="samq">Du har tid til to ting. Hvad gør du?</p><div class="opts fo5">${shuf(F.ting.map((x, j) => [x, j])).map(([x, j]) => `<button class="opt" data-j="${j}">${esc(x[0])}</button>`).join('')}</div><div id="foU"></div>`;
    I.querySelector('.opts').onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || b.disabled || set.length > 1) return; const x = F.ting[+b.dataset.j]; set.push(x); b.disabled = true; b.classList.add('taget');
      b.insertAdjacentHTML('beforeend', `<span class="fof">${esc(x[1])}</span>`);
      if (set.length < 2) { I.querySelector('.samq').textContent = 'Du har tid til én ting mere.'; return; }
      I.querySelectorAll('.opt:not(.taget)').forEach(o => { const y = F.ting[+o.dataset.j]; if (y[2]) { o.disabled = true; o.classList.add('overset'); o.insertAdjacentHTML('beforeend', `<span class="fof"><b>Det nåede du ikke at se:</b> ${esc(y[1])}</span>`); } else o.remove(); });
      const k = set.filter(y => y[2]).length, noegle = F.ting.filter(y => y[2]).map(y => y[0]);
      naeste(k, set.map(y => y[0]).join(' · '), noegle.join(' · '));
      I.querySelector('.samq').textContent = ['Du fik ikke øje på ændringen.', 'Du fandt en vigtig ting.', 'Du så det, der betød noget.'][k];
      I.insertAdjacentHTML('beforeend', '<div class="kvbund"><button class="btn acc" id="foN"></button></div>'); videre('Tre timer senere', () => { n = 1; valg(P.kl11[k], F.s11 || 'Hvad gør du?', F.valg11, () => { n = 2; valg((F.kl15 || P.kl15)[p[1]], F.s15, F.valg15, () => { n = 3; vagt(); }, 'Fire timer senere'); }, 'Fire timer senere'); });
    };
  }
  function valg(hvad, spm, V, efter, knap) {
    top(n === 1 ? 'Der er sket noget' : 'Nu er alle i gang');
    I.innerHTML = `<p>${esc(hvad)}</p><p class="samq">${esc(spm)}</p><div class="opts">${shuf(V.map((x, j) => [x, j])).map(([x, j]) => `<button class="opt" data-j="${j}">${esc(x[0])}</button>`).join('')}</div>`;
    I.querySelector('.opts').onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b) return; const x = V[+b.dataset.j], bedst = V.find(y => y[1] === 2); naeste(x[1], x[0], bedst[0]);
      const t = tilstand(); B.querySelector('.fob').innerHTML = `${billede(t, n, n > 1)}<span class="fot">Kl. ${KL[n]}</span>`; B.querySelector('.fom').outerHTML = maalere(t);
      I.innerHTML = `<p class="mut fod">Du valgte: ${esc(x[0])}</p><p class="fos">${esc(x[2])}</p><div class="samx p${x[1]}"><b>${['Det gjorde det værre.', 'Det hjalp lidt.', 'Godt valg.'][x[1]]}</b> <span>${esc(x[3])}</span></div>${x[1] < 2 ? `<p class="mut">Et bedre valg: ${esc(bedst[0])}</p>` : ''}<div class="kvbund"><button class="btn acc" id="foN"></button></div>`;
      window.scrollTo({ top: 0 }); videre(knap, efter);
    };
  }
  // Kl. 19: overlevering
  function vagt() {
    top('Giv det videre'); const V = shuf(P.vagtvalg.map((x, j) => [x, j])), on = new Set();
    I.innerHTML = `<p>${esc(P.vagt)}</p><div class="opts">${V.map(([x, j]) => `<button class="opt" data-j="${j}" aria-pressed="false">${esc(x[0])}</button>`).join('')}</div><div class="kvbund"><button class="btn acc" id="foN" disabled>Vælg tre</button></div>`;
    const k = I.querySelector('#foN');
    I.querySelector('.opts').onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; const j = +b.dataset.j; if (on.has(j)) on.delete(j); else if (on.size < 3) on.add(j); I.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', on.has(+o.dataset.j))); k.disabled = on.size !== 3; k.textContent = on.size === 3 ? 'Giv det videre' : `${on.size} af 3 valgt`; };
    k.onclick = () => {
      const r = [...on].filter(j => P.vagtvalg[j][1]).length, q = r === 3 ? 2 : r === 2 ? 1 : 0; naeste(q, [...on].map(j => P.vagtvalg[j][0]).join(' · '), P.vagtvalg.filter(x => x[1]).map(x => x[0]).join(' · '));
      I.innerHTML = `<div class="samx p${q}"><b>${r} af 3 vigtige ting kom med.</b> <span>${esc(P.vagtsvar[q])}</span></div><div class="kvbund"><button class="btn acc" id="foN"></button></div>`; videre('Se, hvordan det gik', slut);
    };
  }
  // Kurven: din dag og en god dag
  function kurve(mig) {
    const X = i => 46 + i * 112, Y = v => 172 - v * 1.5, linje = a => a.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v).toFixed(0)}`).join('');
    const ens = mig.every((v, i) => v === godt[i]);
    return `<svg class="fok" viewBox="0 0 520 218" role="img" aria-label="Kurve over, hvordan ${P.navn} havde det i løbet af dagen"><path d="M0 172H520M0 32H520" stroke="var(--line)" stroke-width="1.5"/><text x="0" y="22">Godt</text><text x="0" y="165">Dårligt</text>
      ${ens ? '' : `<path d="${linje(godt)}" class="g"/>`}<path d="${linje(mig)}" class="m"/>${mig.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="6"/>`).join('')}${['Kl. 8', 'Kl. 11', 'Kl. 15', 'Kl. 19', 'Nat'].map((t, i) => `<text x="${X(i)}" y="206" text-anchor="middle">${t}</text>`).join('')}</svg>
      <p class="fol"><span class="m">Din dag</span>${ens ? '' : '<span class="g">En god dag</span>'}</p>`;
  }
  function slut() {
    const f = forloeb(p), t = trin(f[4]), pct = Math.round(p.reduce((a, b) => a + b, 0) / 8 * 100), foer = gemt[id]; S.foelg[P.id] = { ...gemt, [id]: Math.max(foer ?? 0, pct) }; c.touch(foer === undefined ? 30 : 5); c.save(); c.track('lektion_faerdig', 'foelg');
    const andre = FAG.filter(x => x !== id), ny = andre.filter(x => S.foelg[P.id][x] === undefined), [h, tekst] = P.slut[t];
    app.innerHTML = `<div class="sam foe samslut"><div class="fob">${billede(t, 3, true)}</div><h1 tabindex="-1">${esc(h)}</h1><p class="lead">${esc(tekst)}</p>
      <div class="card">${kurve(f)}</div>
      <h2>Dine valg</h2><ol class="fov">${log.map((x, i) => `<li class="p${x.point}"><span>Kl. ${KL[i]}</span><b>${esc(x.valgt)}</b>${x.point < 2 ? `<em>Bedre: ${esc(x.bedst)}</em>` : ''}</li>`).join('')}</ol>
      <h2>Tag det her med</h2><ol class="kvliste">${P.husk.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <details class="card samteo"><summary><b>Imens gjorde de andre det her</b></summary><dl class="foa">${andre.map(x => `<dt>${esc(c.fag(x))}</dt><dd>${esc(P.fag[x].valg11[0][0])}. ${esc(P.fag[x].valg15[0][0])}.</dd>`).join('')}</dl></details>
      <p class="mut small">${P.navn} er opdigtet. I virkeligheden kan en patient blive dårligere, selv om alle gør det rigtige. Følg altid reglerne på din arbejdsplads.</p>
      <div class="kvvalg">${!mit && (ny[0] || andre[0]) ? `<a class="btn acc" href="#foelg/${ny[0] || andre[0]}">Se dagen fra et andet fag: ${esc(c.fag(ny[0] || andre[0]))}</a>` : ''}<button class="btn line" id="foR">Prøv dagen igen</button>${P.lek.map(c.laes).join('')}${mit ? '' : '<a class="btn ghost" href="#foelg">Alle fag</a>'}<a class="btn ghost" href="#hjem">Til forsiden</a></div><button class="kvmeld" id="foF">Er der en fejl her?</button></div>`;
    app.querySelector('#foR').onclick = () => foelg(c, id); app.querySelector('#foF').onclick = () => c.meld(5, `${P.navn}, ${c.fag(id)}`); window.scrollTo(0, 0); app.querySelector('h1').focus({ preventScroll: true });
  }
  morgen();
  function vaelgFag() {
    const k = FAG.filter(f => gemt[f] !== undefined).length;
    app.innerHTML = `<div class="sam foe"><div class="fob">${scene(2, 0, false, P.navn)}<span class="fot">Kl. ${KL[0]}</span></div><h1>${esc(P.titel)}</h1><p class="lead">${esc(P.intro)}</p><p>${esc(P.kort)} Det tager ca. 5 minutter.</p>
      <h2 class="lagh">Hvem er du?</h2>${k ? `<p class="mut">${k} af ${FAG.length} fag prøvet</p>` : ''}<div class="lomg">${FAG.map(f => `<a class="lom${gemt[f] !== undefined ? ' ok' : ''}${f === S.udd ? ' mit' : ''}" href="#foelg/${f}"><b>${esc(c.fag(f))}</b><span>${esc(P.fag[f].job)}</span></a>`).join('')}</div></div>`; window.scrollTo(0, 0);
  }
}
