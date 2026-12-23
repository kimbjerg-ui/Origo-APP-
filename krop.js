// Origo · Kroppen: hele kroppen i 3D. Træk i skyderen, og musklerne løfter sig af lag for lag ned til skelettet.
// Model: 3d/krop.glb (Open3DModel, Z-Anatomy, CC BY-SA 4.0), bygget med gen/krop.mjs. Kun højre side ligger i filen; venstre spejles.
let LIB = null, MODEL = null;
const hentLib = () => LIB ||= Promise.all([import('three'), import('three/addons/controls/OrbitControls.js'), import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js'), import('three/addons/environments/RoomEnvironment.js')]).then(([T, o, g, m, r]) => ({ T, Orbit: o.OrbitControls, GLTF: g.GLTFLoader, MO: m.MeshoptDecoder, Room: r.RoomEnvironment }));
const hentModel = () => MODEL ||= hentLib().then(L => new L.GLTF().setMeshoptDecoder(L.MO).loadAsync('3d/krop.glb')).catch(e => { MODEL = LIB = null; throw e; });
const F = { ben: 0xe6dcc6, brusk: 0xb8cfd4, mus: [0x96382f, 0xa64a3e, 0xb86152], sene: 0xeadfca, valgt: 0xc6f432, brugt: 0xff7a4d, forkert: 0xe0a030 };
const rolig = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

// Scenen. Tegner kun, når noget ændrer sig, så telefonen ikke bliver varm.
export async function kropScene(el, opts = {}) {
  const [{ T, Orbit, Room }, gltf] = await Promise.all([hentLib(), hentModel()]), K = OB.KROP;
  const canvas = document.createElement('canvas'); canvas.className = 'v3c'; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', opts.label || ''); el.replaceChildren(canvas);
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.foto }); let pr = Math.min(devicePixelRatio, 2); R.setPixelRatio(pr);
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.05;
  const S = new T.Scene(), C = new T.PerspectiveCamera(28, 1, .05, 20), O = new Orbit(C, canvas);
  O.enableDamping = true; O.dampingFactor = .08; O.minDistance = .35; O.maxDistance = 5.5; O.enablePan = false; O.autoRotateSpeed = 1.6; O.autoRotate = !rolig() && !opts.foto;
  const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(new Room(), .04).texture; S.environmentIntensity = .55;
  S.add(new T.HemisphereLight(0xfff6e8, 0x3a3128, .8)); for (const [c, i, p] of [[0xffffff, 1.5, [-2, 3, 4]], [0xffe9d6, 2.1, [2, 2.5, -4]], [0xcfe0ff, .5, [2, 0, 3]]]) { const l = new T.DirectionalLight(c, i); l.position.set(...p); S.add(l); }
  const lagAf = {}; K.lag.forEach((l, i) => l.split(' ').forEach(k => lagAf[k] = i)); for (const k in K.ekstra) lagAf[k] = K.ekstra[k][2];
  // hver muskel får sin egen lille nuance, så man kan se, hvor den ene slutter, og den næste begynder
  const tone = (h, k) => { let n = 7; for (const c of k) n = (n * 31 + c.charCodeAt(0)) % 997; const q = new T.Color(h), a = {}; q.getHSL(a); return q.setHSL(a.h + (n % 5) * .003, a.s * .82, a.l * (.82 + (n % 11) * .038)).getHex(); };
  const D = {}, hits = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(o => {
    if (!o.isMesh) return; let n = o; while (n && !n.userData?.t) n = n.parent; if (!n) return;
    const x = n.userData, key = x.k || `${x.t}:${x.l}`, ben = x.t === 'b', brusk = x.t === 'c' || /cartilago/.test(key), lag = ben || brusk ? 3 : lagAf[key] ?? (/coccygeus/.test(key) ? 2 : 1);
    const d = D[key] ||= { key, lag, ben: ben || brusk, m: [], mat: [], box: new T.Box3() };
    const mat = new T.MeshStandardMaterial({ roughness: ben ? .72 : .5, side: T.DoubleSide }); mat.userData.f = brusk ? F.brusk : ben ? F.ben : x.s ? F.sene : tone(F.mus[lag], key); mat.color.setHex(mat.userData.f); d.mat.push(mat);
    const base = o.matrixWorld.clone(), g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere();
    for (const s of x.r ? [1, -1] : [1]) { const m = new T.Mesh(g, mat); m.matrixAutoUpdate = false; m.userData = { key, s, base: s < 0 ? new T.Matrix4().makeScale(-1, 1, 1).multiply(base) : base }; m.matrix.copy(m.userData.base); S.add(m); d.m.push(m); hits.push(m); if (s > 0) d.box.expandByObject(m); }
  });
  // Retningen, en muskel løfter sig i: væk fra midten af armen, benet eller kroppen.
  for (const d of Object.values(D)) {
    const c = d.box.getCenter(new T.Vector3()), arm = c.x < -.165 && c.y > .7 && c.y < 1.45, ben = c.y < .84;
    const r = arm ? [-.17 - (1.4 - c.y) * .16, -.03] : ben ? [-.09, -.02] : [0, -.02]; d.c = c; d.ud = new T.Vector3(c.x - r[0], 0, c.z - r[1]); d.ud.lengthSq() < 1e-6 ? d.ud.set(0, 0, 1) : d.ud.normalize();
  }
  const st = { dybde: 0, valgt: null, forkert: null, brug: null, dirty: true }, tmp = new T.Matrix4();
  const paa = d => st.brug || d.ben ? 0 : Math.max(0, Math.min(1, st.dybde - d.lag));
  function mal() {
    for (const d of Object.values(D)) {
      const p = paa(d), brugt = st.brug && st.brug.has(d.key), v = st.valgt === d.key, u = st.forkert === d.key, a = st.brug && !d.ben && !brugt ? .09 : v ? 1 : 1 - p * p;
      d.synlig = a > .02 && (v || p < 1);
      d.mat.forEach(m => { m.color.setHex(v ? F.valgt : u ? F.forkert : brugt ? F.brugt : m.userData.f); m.emissive.setHex(v ? 0x243200 : brugt ? 0x4a1400 : 0); const t = a < .995; if (m.transparent !== t) { m.transparent = t; m.needsUpdate = true; } m.opacity = a; m.depthWrite = a > .6; });
      const l = v ? 0 : p * (rolig() ? 0 : .16);
      d.m.forEach(m => { m.visible = d.synlig; m.matrix.copy(m.userData.base); if (l) m.matrix.premultiply(tmp.makeTranslation(d.ud.x * l * m.userData.s, 0, d.ud.z * l)); m.matrixWorldNeedsUpdate = true; });
    }
    st.dirty = true;
  }
  let tw = null;
  function flyt(maal, afst, ret, ms = 700) { const p1 = maal.clone().addScaledVector(ret.clone().normalize(), afst); if (!ms || rolig()) { C.position.copy(p1); O.target.copy(maal); O.update(); st.dirty = true; return; } tw = { p0: C.position.clone(), t0: O.target.clone(), p1, t1: maal.clone(), s: performance.now(), ms }; }
  const heleAfst = () => { const h = 1.86, b = .78, v = Math.tan(T.MathUtils.degToRad(C.fov / 2)); return Math.max(h / 2 / v, b / 2 / v / C.aspect); };
  const RET = { front: [.0, .04, 1], back: [0, .04, -1], side: [-1, .04, .1] }, MIDT = new T.Vector3(0, .87, 0);
  const hele = (r = 'front', ms) => flyt(MIDT, heleAfst(), new T.Vector3(...RET[r]), ms);
  function fokus(k) { const d = D[k]; if (!d) return; const s = d.box.getSize(new T.Vector3()), r = d.ud.clone(); r.y = .08; if (Math.abs(r.z) < .25) r.z = r.z < 0 ? -.35 : .35; flyt(d.c, Math.max(.85, Math.max(s.y, s.x / C.aspect) * 3.4), r); }
  let foerst = true; const passe = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); if (foerst) { foerst = false; hele('front', 0); } st.dirty = true; }; const ro = new ResizeObserver(passe); ro.observe(el);
  const ray = new T.Raycaster(), pek = new T.Vector2();
  function ram(e) { const r = canvas.getBoundingClientRect(); pek.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pek, C); const h = ray.intersectObjects(hits.filter(m => m.visible && m.material.opacity > .5), false)[0]; return h ? h.object.userData.key : null; }
  let ned = null; const stop = () => { O.autoRotate = false; tw = null; opts.roert && opts.roert(); };
  canvas.addEventListener('pointerdown', e => { ned = [e.clientX, e.clientY]; stop(); });
  canvas.addEventListener('wheel', stop, { passive: true });
  canvas.addEventListener('pointerup', e => { if (ned && Math.hypot(e.clientX - ned[0], e.clientY - ned[1]) < 7) opts.tryk && opts.tryk(ram(e)); ned = null; });
  let levende = true, sidst = 0, langsom = 0;
  const api = {
    dele: D, stop, passe,
    dybde(v) { st.dybde = v; mal(); }, get d() { return st.dybde; },
    vaelg(k, zoom = true) { st.valgt = D[k] ? k : null; st.forkert = null; mal(); if (st.valgt && zoom) fokus(k); },
    forkert(k) { st.forkert = k; mal(); },
    brug(set) { st.brug = set ? new Set(set) : null; mal(); },
    drej(on) { O.autoRotate = on && !rolig(); st.dirty = true; }, hele, fokus,
    billede(delt) { if (delt) hits.forEach(m => { const d = D[m.userData.key]; if (!d.ben && (d.m.length < 2 || m.userData.s < 0)) m.visible = false; }); R.render(S, C); return canvas.toDataURL('image/png'); },
    kamera(p, t) { C.position.set(...p); O.target.set(...t); O.update(); st.dirty = true; },
    slut() { levende = false; ro.disconnect(); hits.forEach(m => m.material.dispose()); S.environment.dispose(); pm.dispose(); R.dispose(); }
  };
  mal();
  (function loop(nu) {
    if (!levende) return; if (!el.isConnected) return api.slut(); requestAnimationFrame(loop); if (opts.foto) return;
    if (tw) { const x = Math.min(1, (nu - tw.s) / tw.ms), e = 1 - Math.pow(1 - x, 3); C.position.lerpVectors(tw.p0, tw.p1, Math.max(0, e)); O.target.lerpVectors(tw.t0, tw.t1, Math.max(0, e)); if (x >= 1) tw = null; st.dirty = true; }
    opts.trin && opts.trin(nu);
    if (O.update() || st.dirty) { st.dirty = false; R.render(S, C); const d = nu - sidst; langsom = d > 42 && d < 400 ? langsom + 1 : Math.max(0, langsom - 1); if (langsom > 25 && pr > 1) { pr = Math.max(1, pr - .5); R.setPixelRatio(pr); R.setSize(el.clientWidth, el.clientHeight, false); langsom = 0; st.dirty = true; } }
    sidst = nu;
  })(performance.now());
  return api;
}

export async function krop(c, arg) {
  const { app, S, esc, shuf, en, navn, dansk, funktion, nerve, lektion, quizFor, titel, touch, save, track } = c, K = OB.KROP, P = s => { const p = s.split('|'); return p[en ? 1 : 0] || p[0]; }, D = (d, e) => en ? e : d;
  const LAG = [D('Yderst', 'Outer'), D('Under', 'Beneath'), D('Dybest', 'Deepest'), D('Knogler', 'Bones')];
  app.innerHTML = `<div class="kro"><div class="krs"><div class="krc" id="krS"><div class="krl"><i></i>${D('Henter kroppen …', 'Loading the body …')}</div></div>
      <div class="krh"><h1>${D('Kroppen', 'The body')}</h1><div class="krv" role="group" aria-label="${D('Drej', 'Turn')}"><button class="pill" data-v="front">${D('Forfra', 'Front')}</button><button class="pill" data-v="back">${D('Bagfra', 'Back')}</button></div></div>
      <div class="krd"><label class="sr" for="krR">${D('Skræl muskler af', 'Peel off muscles')}</label><input id="krR" type="range" min="0" max="3" step="0.01" value="0" aria-valuetext="${LAG[0]}"><div class="krt" aria-hidden="true">${LAG.map((l, i) => `<button type="button" tabindex="-1" data-d="${i}">${l}</button>`).join('')}</div></div></div>
    <div class="kri" id="krP" aria-live="polite"></div></div>`;
  const $ = s => app.querySelector(s), inf = $('#krP'), rng = $('#krR'); let v = null, intro = null, spil = null, valgt = null;
  const nv = k => K.ekstra[k] ? P(K.ekstra[k][0]) : navn(k);
  const saet = x => { rng.value = x; const i = Math.round(x); rng.setAttribute('aria-valuetext', LAG[i]); rng.style.setProperty('--p', x / 3 * 100 + '%'); app.querySelectorAll('[data-d]').forEach((b, j) => b.classList.toggle('on', j === i)); v && v.dybde(+x); };
  const glid = (til, ms = 700) => { const fra = +rng.value, s = performance.now(); if (rolig()) return saet(til); intro = nu => { const x = Math.min(1, Math.max(0, (nu - s) / ms)), e = x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; saet(+(fra + (til - fra) * e).toFixed(3)); if (x >= 1) intro = null; }; };
  function start() {
    valgt = null; spil = null; v && (v.brug(null), v.vaelg(null), op(false));
    inf.innerHTML = `<p class="krx">${D('Træk i skyderen, og se musklerne løfte sig. Tryk på kroppen for at se, hvad noget hedder.', 'Drag the slider and watch the muscles lift off. Tap the body to see what something is called.')}</p>
      <h2 class="krq">${D('Hvad bruger du, når du …', 'What do you use when you …')}</h2><div class="krg">${K.goer.map(g => `<button class="chip" type="button" data-g="${g[0]}">${esc(P(g[1]).toLowerCase())}</button>`).join('')}</div>
      <div class="krb"><button class="btn acc" type="button" id="krF">${D('Kan du finde fem?', 'Can you find five?')}</button>${v ? `<label class="sr" for="krN">${D('Søg en muskel eller knogle', 'Search for a muscle or bone')}</label><input id="krN" class="anin" list="krL" autocomplete="off" placeholder="${D('Søg, fx biceps', 'Search, e.g. biceps')}"><datalist id="krL">${Object.keys(v.dele).filter(k => !/^c:/.test(k)).map(k => `<option value="${esc(nv(k))}">`).join('')}</datalist>` : ''}</div>`;
    inf.querySelectorAll('[data-g]').forEach(b => b.onclick = () => goer(b.dataset.g)); $('#krF').onclick = finds;
    const n = $('#krN'); if (n) n.onchange = () => { const q = n.value.trim().toLowerCase(), A = Object.keys(v.dele), k = A.find(k => nv(k).toLowerCase() === q) || (q.length > 2 && A.find(k => (nv(k) + ' ' + dansk(k)).toLowerCase().includes(q))); if (k) vis(k); };
  }
  const X = `<button class="krz" type="button" id="krZ" aria-label="${D('Luk', 'Close')}">✕</button>`;
  // På telefonen bliver kroppen lidt mindre og holder sig øverst, når der er tekst at læse.
  const op = on => { app.querySelector('.kro').classList.toggle('aaben', on); v.passe(); if (on && innerWidth < 900) scrollTo(0, app.querySelector('.kro').getBoundingClientRect().top + scrollY - 18); };
  const luk = () => { start(); v.hele('front'); };
  function vis(k) {
    if (!v || !k || /^c:/.test(k)) { if (valgt) luk(); return; }
    const d = v.dele[k]; if (!d) return; valgt = k; v.brug(null); intro = null; if (Math.abs(v.d - d.lag) > .3 && (d.ben ? v.d < 2.5 : true)) glid(d.lag); // skræl ned til det lag, den ligger i
    op(true); v.vaelg(k); track('lektion_start', 'kroppen');
    const da = dansk(k), f = K.ekstra[k] ? P(K.ekstra[k][1]) : funktion(k), ne = nerve(k), l = lektion(k), q = quizFor(k), pt = K.patient.filter(p => p[1].split(' ').includes(k)).map(p => [p[0], titel(p[0])]).filter(p => p[1]);
    inf.innerHTML = `<div class="krk">${X}<div class="eyebrow">${d.ben ? D('Knogle', 'Bone') : `${D('Muskel', 'Muscle')} · ${[D('yderst', 'outer layer'), D('under de yderste', 'below the outer layer'), D('dybest', 'deepest layer')][d.lag]}`}</div><h2>${esc(nv(k))}</h2>${da && da !== nv(k) ? `<p class="mut">${esc(da)}</p>` : ''}${f ? `<p>${esc(f)}</p>` : ''}${ne ? `<p class="small"><b>${D('Nerve', 'Nerve')}:</b> ${esc(ne)}</p>` : ''}
      ${pt.map(p => `<a class="krpt" href="#${p[0]}"><span>${D('Mød en patient', 'Meet a patient')}</span><b>${esc(p[1])}</b></a>`).join('')}
      <div class="krb">${l ? `<a class="btn line" href="#${l}">${D('Læs om den', 'Read about it')}</a>` : ''}${q ? `<button class="btn line" type="button" id="krO">${D('Øv området', 'Practise the region')}</button>` : ''}</div></div>`;
    $('#krZ').onclick = luk; const o = $('#krO'); if (o) o.onclick = () => { S.scope3d = q; save(); location.hash = '#oev/anat'; };
  }
  function goer(id) {
    const g = K.goer.find(x => x[0] === id), M = g[3].split(' ').map(k => k.replaceAll('_', k.startsWith('x:') ? ' ' : '_')); intro = null; op(true); saet(0); v.vaelg(null); v.brug(M); v.hele(g[2]); valgt = null; track('lektion_start', 'kroppen');
    inf.innerHTML = `<div class="krk">${X}<div class="eyebrow">${D('Når du', 'When you')}</div><h2>${esc(P(g[1]).toLowerCase())}</h2><p>${esc(P(g[4]))}</p><div class="krg">${M.map(k => `<button class="chip" type="button" data-k="${esc(k)}">${esc(nv(k))}</button>`).join('')}</div></div>`;
    inf.querySelectorAll('[data-k]').forEach(b => b.onclick = () => vis(b.dataset.k)); $('#krZ').onclick = luk;
  }
  // Kan du finde fem? Muskler og knogler, der kan rammes med en finger.
  const LET = ['trap', 'delt', 'pecmaj', 'lat', 'bic', 'tri', 'gmax', 'rf', 'vasti', 'gas', 'ta', 'scm', 'ra', 'obe', 'sart', 'bf', 'infra', 'b_femur', 'b_tibia', 'b_humerus', 'b_scapula', 'b_clavicula', 'b_patella', 'b_sternum', 'b_oscoxae', 'b_cranium', 'b_radius', 'b_ulna', 'b_fibula', 'gmed', 'serr', 'rhomb', 'brach'];
  function finds() { const F = shuf(LET.filter(k => v.dele[k])).slice(0, 5).sort((a, b) => v.dele[a].lag - v.dele[b].lag); spil = { F, i: 0, ok: 0, klar: false }; v.stop(); naeste(); }
  function naeste() {
    const s = spil; if (s.i >= 5) { v.vaelg(null); v.hele('front'); touch(s.ok * 4); track('lektion_faerdig', 'kroppen'); const igen = s.fejl || []; spil = null;
      inf.innerHTML = `<div class="krk">${X}<div class="kvtal">${s.ok}/5</div><h2>${s.ok === 5 ? D('Du kender din krop. Flot!', 'You know your body. Well done!') : D('Godt gået', 'Nice work')}</h2>${igen.length ? `<p class="mut">${D('Se på dem her igen:', 'Look at these again:')}</p><div class="krg">${igen.map(k => `<button class="chip" type="button" data-k="${k}">${esc(nv(k))}</button>`).join('')}</div>` : ''}<div class="krb"><button class="btn acc" type="button" id="krF">${D('Fem nye', 'Five new ones')}</button></div></div>`;
      inf.querySelectorAll('[data-k]').forEach(b => b.onclick = () => vis(b.dataset.k)); $('#krF').onclick = finds; $('#krZ').onclick = start; return; }
    const k = s.F[s.i], d = v.dele[k]; s.klar = false; op(true); v.vaelg(null); v.hele(d.ud.z < -.35 ? 'back' : 'front'); glid(d.lag);
    inf.innerHTML = `<div class="krk">${X}<div class="eyebrow">${s.i + 1} ${D('af', 'of')} 5</div><h2>${D('Tryk på', 'Tap')} ${esc(nv(k))}</h2>${dansk(k) && dansk(k) !== nv(k) ? `<p class="mut">${esc(dansk(k))}</p>` : ''}<p id="krM" class="mut">${D('Drej kroppen, hvis du skal om på den anden side.', 'Turn the body if you need the other side.')}</p><div class="krb"><button class="btn line" type="button" id="krV">${D('Vis mig den', 'Show me')}</button></div></div>`;
    $('#krV').onclick = () => svar(null); $('#krZ').onclick = luk;
  }
  function svar(k) {
    const s = spil, r = s.F[s.i]; if (s.klar) return; s.klar = true; const ok = k === r; if (ok) s.ok++; else (s.fejl ||= []).push(r);
    v.vaelg(r); if (!ok && k) v.forkert(k); const m = $('#krM'); m.className = ok ? 'krok' : 'krno'; const f = K.ekstra[r] ? P(K.ekstra[r][1]) : funktion(r);
    m.innerHTML = `<b>${ok ? D('Rigtigt.', 'Correct.') : k && !/^c:/.test(k) ? D('Det var ', 'That was ') + esc(nv(k)) + '.' : D('Her er den.', 'Here it is.')}</b> ${f ? `<span>${esc(f)}</span>` : ''}`; const b = $('#krV'); b.className = 'btn acc'; b.textContent = s.i < 4 ? D('Næste', 'Next') : D('Se resultat', 'See result'); b.onclick = () => { s.i++; naeste(); };
  }
  rng.oninput = () => { intro = null; v && v.stop(); if (valgt && +rng.value > (v.dele[valgt].ben ? 9 : v.dele[valgt].lag + .6)) start(); saet(+rng.value); };
  app.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { v && glid(+b.dataset.d); });
  app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { if (!v) return; v.stop(); v.hele(b.dataset.v); });
  try {
    v = await kropScene($('#krS'), { label: D('Kroppen i 3D. Træk for at dreje, knib for at zoome, tryk på en muskel.', 'The body in 3D. Drag to turn, pinch to zoom, tap a muscle.'), tryk: k => spil ? k && svar(k) : vis(k), roert: () => { if (!spil) intro = null; }, trin: nu => intro && intro(nu) });
  } catch (e) { console.error(e); const b = $('#krS'); if (b) b.innerHTML = `<div class="krl">${D('Kroppen kunne ikke hentes. Tjek din forbindelse, og prøv igen.', 'The body could not be loaded. Check your connection and try again.')}</div>`; return; }
  if (!$('#krS')) return; start(); saet(0);
  if (arg && v.dele[decodeURIComponent(arg)]) return vis(decodeURIComponent(arg));
  // Første indtryk: kroppen åbner sig selv én gang, mens den drejer.
  if (!rolig()) { const s = performance.now() + 500; intro = nu => { const x = (nu - s) / 5200; if (x < 0) return; if (x >= 1) { saet(0); intro = null; return; } const y = x < .55 ? x / .55 : x < .68 ? 1 : 1 - (x - .68) / .32; saet(+(3 * (y * y * (3 - 2 * y))).toFixed(3)); }; }
}
