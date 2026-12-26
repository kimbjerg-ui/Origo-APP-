// Origo · Kroppen: hele kroppen i 3D. Træk i skyderen, og musklerne løfter sig af lag for lag ned til skelettet.
// Model: 3d/krop3.glb (BodyParts3D, Open3DModel, Z-Anatomy, CC BY-SA 4.0). Får modellen nyt indhold, skal filen have et nyt navn, så ingen telefon viser en gemt kopi. Den er, bygget med gen/krop.mjs. Kun højre side ligger i filen; venstre spejles.
import * as KB from './bevaeg.js?v=12';
const { roller, VISER, OMVENDT, DYBDE, PRO, ANTAL, PLAN, LED, VIS, ENKELT, udfoer, vaegt } = KB;
let LIB = null; const MODEL = {};
const hentLib = () => LIB ||= Promise.all([import('three'), import('three/addons/controls/OrbitControls.js'), import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js'), import('three/addons/environments/RoomEnvironment.js')]).then(([T, o, g, m, r]) => ({ T, Orbit: o.OrbitControls, GLTF: g.GLTFLoader, MO: m.MeshoptDecoder, Room: r.RoomEnvironment }));
const hentModel = fil => MODEL[fil] ||= hentLib().then(L => new L.GLTF().setMeshoptDecoder(L.MO).loadAsync(fil)).catch(e => { delete MODEL[fil]; LIB = null; throw e; });
const F = { ben: 0xe6dcc6, brusk: 0xb8cfd4, mus: [0x96382f, 0xa64a3e, 0xb86152], sene: 0xeadfca, valgt: 0xc6f432, brugt: 0xe2623c, forkert: 0xe0a030 };
export const rolig = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

// Muskelfibre: vifteformede muskler samler sig mod et punkt, de andre løber på langs. Punkterne er på højre side.
const VIFTE = { pecmaj: [-.19, 1.33, .01], lat: [-.18, 1.32, -.01], delt: [-.2, 1.2, -.02], trap: [-.17, 1.42, -.06], gmax: [-.13, .78, -.03], gmed: [-.125, .845, -.02], gmin: [-.125, .845, -.01], infra: [-.18, 1.38, -.04], supra: [-.17, 1.41, -.03], subsc: [-.16, 1.38, -.01], tfl: [-.12, .6, .02], pecmin: [-.14, 1.4, .02], addm: [-.03, .87, -.02], serr: [-.09, 1.3, -.1], obe: [.5, .6, .3], obi: [.5, 1.7, .3] };
const STOEJ = `float kH(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float kN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(kH(i),kH(i+vec3(1,0,0)),f.x),mix(kH(i+vec3(0,1,0)),kH(i+vec3(1,1,0)),f.x),f.y),mix(mix(kH(i+vec3(0,0,1)),kH(i+vec3(1,0,1)),f.x),mix(kH(i+vec3(0,1,1)),kH(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
// Fælles tegneprogram: led og bevægelse i toppen, fibre, små skygger i kanten og markering af én del i bunden.
function program(mat, F1, F2) {
  mat.onBeforeCompile = q => {
    Object.assign(q.uniforms, F1, F2);
    q.vertexShader = q.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 aLed; attribute vec4 aV; attribute float aDrej; attribute float _part; attribute float _ao; varying float vAo; uniform vec4 uJ[${ANTAL * 3}]; uniform float uGaar, uAand, uAkt; uniform vec2 uPro; uniform vec3 uPa, uPb; uniform float uDia, uBrugt; varying vec3 vK; varying float vPart;`)
      .replace('#include <project_vertex>', `vec4 wP = modelMatrix * vec4(transformed, 1.); float kS = determinant(mat3(modelMatrix)) < 0. ? -1. : 1.; vec3 q = vec3(wP.x * kS, wP.yz); vK = q; vPart = _part; vAo = _ao;
      if (uGaar > .5) {
        vec3 n = normalize(transpose(mat3(viewMatrix)) * transformedNormal); n.x *= kS;
        q += n * uBrugt * uAkt * .0028;
        float br = (aLed.x < 2.5 ? aV.x : 0.) + (aLed.y < 2.5 ? aV.y : 0.); br = min(br, 1.) * smoothstep(1.0, 1.16, q.y) * (1. - smoothstep(1.3, 1.46, q.y)) * uAand;
        if (uDia > .5) { float k = 1. - smoothstep(.02, .13, length(q.xz - vec2(0., .02))); q.y -= uAand * (.012 + .026 * k); }
        q.x *= 1. + .07 * br; q.z += (q.z + .06) * .13 * br; q.y += .010 * br * smoothstep(-.06, .08, q.z);
        q.z += uAand * .012 * smoothstep(.02, .09, q.z) * smoothstep(.92, 1.02, q.y) * (1. - smoothstep(1.08, 1.16, q.y));
        float v = aDrej * (kS > 0. ? uPro.x : uPro.y);
        if (v != 0.) { vec3 a = normalize(uPb - uPa), d = q - uPa; float c = cos(v), si = sin(v); q = uPa + d * c + cross(a, d) * si + a * dot(a, d) * (1. - c); n = n * c + cross(a, n) * si + a * dot(a, n) * (1. - c); }
        q.x *= kS; n.x *= kS; vec4 r0 = vec4(0.), r1 = r0, r2 = r0;
        for (int i = 0; i < 4; i++) { if (aV[i] > 0.) { int j = int(aLed[i] + .5); if (j > 2 && kS < 0.) j += 24; r0 += uJ[j * 3] * aV[i]; r1 += uJ[j * 3 + 1] * aV[i]; r2 += uJ[j * 3 + 2] * aV[i]; } }
        vec4 h = vec4(q, 1.); wP = vec4(dot(r0, h), dot(r1, h), dot(r2, h), 1.); vNormal = normalize(mat3(viewMatrix) * vec3(dot(r0.xyz, n), dot(r1.xyz, n), dot(r2.xyz, n)));
      }
      vec4 mvPosition = viewMatrix * wP; gl_Position = projectionMatrix * mvPosition;`);
    q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>
      uniform vec4 uFib; uniform float uBen, uDel; uniform vec3 uDelF; uniform float uAkt, uBrugt; varying vec3 vK; varying float vPart, vAo; ${STOEJ}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 kd = vK - uFib.xyz; float kL = length(kd), px = length(fwidth(vK)), kn = .5;
      if (uBen < .5) { vec3 u = kd / kL * uFib.w; float a = 1. - smoothstep(.0004, .0016, px), b = 1. - smoothstep(.0016, .0055, px); float f1 = kN(u * vec3(820.) + vec3(7.)), f2 = kN(u * vec3(250.)); kn = .5 + (f1 - .5) * a * .75 + (f2 - .5) * b * .75; diffuseColor.rgb *= 1. + (kn - .5) * .62; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .74, .66), smoothstep(.72, 1., kn) * .22); }
      else { kn = kN(vK * 210.) * .6 + kN(vK * 620.) * .4; diffuseColor.rgb *= 1. + (kn - .5) * .13 * (1. - smoothstep(.001, .005, px)); }
      if (uDel > -.5) diffuseColor.rgb = abs(vPart - uDel) < .5 ? uDelF : mix(diffuseColor.rgb, uDelF, .16);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .5, .2), uBrugt * uAkt * .35);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float h = kn * (uBen < .5 ? .00055 : .00022); vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1); vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); normal = normalize(abs(det) * normal + g * (1. - smoothstep(.0008, .003, px))); }`)
      .replace('#include <opaque_fragment>', `outgoingLight *= 1. - .42 * pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.5);
      if (uBen > .5) outgoingLight *= mix(vec3(.2, .15, .11), vec3(1.), smoothstep(.12, .95, vAo)); // skygge i fordybningerne
      #include <opaque_fragment>`);
  }; mat.customProgramCacheKey = () => 'krop4';
}

// Scenen. Tegner kun, når noget ændrer sig, så telefonen ikke bliver varm.
export async function kropScene(el, opts = {}) {
  const [{ T, Orbit, Room }, gltf] = await Promise.all([hentLib(), hentModel(opts.fil || '3d/krop3.glb')]), K = OB.KROP, { BEV, VIS, LED, PLAN, fortegn, maal, stil } = opts.bev || KB, hx = opts.hel;
  const canvas = document.createElement('canvas'); canvas.className = 'v3c'; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', opts.label || ''); el.replaceChildren(canvas);
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.foto }); const PH = Math.min(devicePixelRatio, 3); let pr = Math.min(devicePixelRatio, 2.5), nuPr = PH, hurtig = 0, loft = PH; R.setPixelRatio(PH); // skarpt, når kroppen står stille; lettere, mens den drejer
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.05;
  const S = new T.Scene(), C = new T.PerspectiveCamera(28, 1, .02, 20), O = new Orbit(C, canvas);
  O.enableDamping = true; O.dampingFactor = .08; O.minDistance = opts.taet || .1; O.maxDistance = 5.5; O.enablePan = true; O.zoomToCursor = true; O.zoomSpeed = 1.2; O.keyPanSpeed = 30; canvas.tabIndex = 0; O.listenToKeyEvents(canvas); O.autoRotateSpeed = 1.6; O.autoRotate = !rolig() && !opts.foto && !hx;
  const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(new Room(), .04).texture; S.environmentIntensity = .55;
  S.add(new T.HemisphereLight(0xfff6e8, 0x3a3128, .8)); for (const [c, i, p] of [[0xffffff, 1.5, [-2, 3, 4]], [0xffe9d6, 2.1, [2, 2.5, -4]], [0xcfe0ff, .5, [2, 0, 3]]]) { const l = new T.DirectionalLight(c, i); l.position.set(...p); S.add(l); }
  if (hx) { const l = new T.DirectionalLight(0xffffff, 1.1); l.position.set(.3, .5, 1); C.add(l); C.add(l.target); l.target.position.set(0, 0, -1); S.add(C); } // lampe ved kameraet, så fodsålen også er lys
  const lagAf = {}; K.lag.forEach((l, i) => l.split(' ').forEach(k => lagAf[k] = i)); for (const k in K.ekstra) lagAf[k] = K.ekstra[k][2];
  // hver muskel får sin egen lille nuance, så man kan se, hvor den ene slutter, og den næste begynder
  const tone = (h, k) => { let n = 7; for (const c of k) n = (n * 31 + c.charCodeAt(0)) % 997; const q = new T.Color(h), a = {}; q.getHSL(a); return q.setHSL(a.h + (n % 5) * .003, a.s * .82, a.l * (.82 + (n % 11) * .038)).getHex(); };
  const FU = { uJ: { value: new Float32Array(ANTAL * 12) }, uGaar: { value: 0 }, uAand: { value: 0 }, uAkt: { value: 0 }, uPro: { value: new T.Vector2() }, uPa: { value: new T.Vector3(...PRO.a) }, uPb: { value: new T.Vector3(...PRO.b) }, uDelF: { value: new T.Color(F.valgt) } };
  // Fibrenes retning: den længste akse gennem musklen, eller et samlingspunkt for vifteformede muskler
  function fibre(key, g, M) {
    if (VIFTE[key]) return new T.Vector4(...VIFTE[key], .12); const a = g.attributes.position, v = new T.Vector3(), c = new T.Vector3(), P = [], n = Math.max(1, a.count / 400 | 0); for (let i = 0; i < a.count; i += n) { v.fromBufferAttribute(a, i).applyMatrix4(M); P.push(v.clone()); c.add(v); } c.multiplyScalar(1 / P.length);
    let ax = new T.Vector3(.1, 1, .1); for (let k = 0; k < 12; k++) { const u = new T.Vector3(); for (const q of P) { v.copy(q).sub(c); u.addScaledVector(v, v.dot(ax)); } if (u.lengthSq() < 1e-12) break; ax = u.normalize(); } return new T.Vector4(c.x - ax.x * 4, c.y - ax.y * 4, c.z - ax.z * 4, 4);
  }
  const D = {}, hits = [], J = Array.from({ length: ANTAL }, () => new T.Matrix4());
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(o => {
    if (!o.isMesh) return; let n = o; while (n && !n.userData?.t) n = n.parent; if (!n) return;
    const x = n.userData, key = x.k || `${x.t}:${x.l}`, ben = x.t === 'b', brusk = x.t === 'c' || /cartilago/.test(key), lag = ben || brusk ? 3 : lagAf[key] ?? (/coccygeus/.test(key) ? 2 : 1);
    const d = D[key] ||= { key, x, lag, ben: ben || brusk, m: [], mat: [], dele: [], nr: [], box: new T.Box3() };
    const mat = new T.MeshStandardMaterial({ roughness: ben ? .72 : .5, side: T.DoubleSide }); mat.userData.f = opts.farve ? x.t === 'm' || x.t === 'x' ? tone(opts.farve(x, key), key) : opts.farve(x, key) : brusk ? F.brusk : ben ? F.ben : x.s ? F.sene : tone(F.mus[lag], key); mat.color.setHex(mat.userData.f); d.mat.push(mat);
    const base = o.matrixWorld.clone(), g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); if (!g.attributes._part) g.setAttribute('_part', new T.BufferAttribute(new Uint8Array(g.attributes.position.count), 1)); if (!g.attributes._ao) g.setAttribute('_ao', new T.BufferAttribute(new Uint8Array(g.attributes.position.count).fill(255), 1, true));
    mat.userData.u = { uBen: { value: ben || brusk || x.s ? 1 : 0 }, uFib: { value: ben || x.s ? new T.Vector4(0, 0, 0, 1) : fibre(key, g, base) }, uDel: { value: -1 }, uBrugt: { value: 0 }, uDia: { value: /Diaphragma/.test(key) ? 1 : 0 } }; program(mat, FU, mat.userData.u);
    const nr0 = d.dele.length; (x.dele || [{ n: x.l }]).forEach((q, i) => d.dele.push({ n: q.n, b: q.b, mat, i, sene: !!x.s })); d.nr.push(nr0);
    for (const s of x.r ? [1, -1] : [1]) { const m = new T.Mesh(g, mat); m.matrixAutoUpdate = false; m.userData = { key, s, nr0, base: s < 0 ? new T.Matrix4().makeScale(-1, 1, 1).multiply(base) : base }; m.matrix.copy(m.userData.base); S.add(m); d.m.push(m); hits.push(m); if (s > 0) d.box.expandByObject(m); }
  });
  // Retningen, en muskel løfter sig i: væk fra midten af armen, benet eller kroppen.
  for (const d of Object.values(D)) {
    const c = d.box.getCenter(new T.Vector3()), arm = c.x < -.165 && c.y > .7 && c.y < 1.45, ben = c.y < .84;
    const r = arm ? [-.17 - (1.4 - c.y) * .16, -.03] : ben ? [-.09, -.02] : [0, -.02]; d.c = c; d.ud = new T.Vector3(c.x - r[0], 0, c.z - r[1]); d.ud.lengthSq() < 1e-6 ? d.ud.set(0, 0, 1) : d.ud.normalize();
  }
  const st = { dybde: 0, valgt: null, del: -1, alene: 0, forkert: null, brug: null, bev: null, pause: false, dirty: true }, tmp = new T.Matrix4();
  const paa = d => (st.brug && !st.valgt) || d.ben ? 0 : Math.max(0, Math.min(1, st.dybde - d.lag));
  function mal() {
    for (const d of Object.values(D)) {
      const p = paa(d), brugt = st.brug && st.brug.has(d.key), v = st.valgt === d.key, u = st.forkert === d.key, al = st.alene && st.valgt && !v ? (st.alene === 2 || !d.ben ? 0 : 1) : 1, a = opts.synlig && !v ? al && opts.synlig(d) : al && (st.brug && !st.valgt && !d.ben && !brugt ? .07 : v ? 1 : 1 - p * p);
      d.synlig = a > .02 && (v || p < 1);
      const del = v && st.del >= 0 ? d.dele[st.del] : null;
      d.mat.forEach(m => { const vv = v && !del; m.userData.u.uDel.value = del ? (del.mat === m ? del.i : 99) : -1; m.userData.u.uBrugt.value = brugt || (v && st.bev) ? 1 : 0; m.color.setHex(vv ? F.valgt : u ? F.forkert : brugt ? F.brugt : m.userData.f); m.emissive.setHex(vv ? 0x1c2800 : brugt ? 0x4a1400 : 0); const t = a < .995; if (m.transparent !== t) { m.transparent = t; m.needsUpdate = true; } m.opacity = a; m.depthWrite = a > .6; });
      const l = v ? 0 : p * (rolig() ? 0 : .16);
      d.m.forEach(m => { m.visible = d.synlig && !(st.en && m.userData.s < 0); m.matrix.copy(m.userData.base); if (l) m.matrix.premultiply(tmp.makeTranslation(d.ud.x * l * m.userData.s, 0, d.ud.z * l)); m.matrixWorldNeedsUpdate = true; });
    }
    st.dirty = true;
  }
  let tw = null;
  function flyt(maal, afst, ret, ms = 700) { const p1 = maal.clone().addScaledVector(ret.clone().normalize(), afst); if (!ms || rolig()) { C.position.copy(p1); O.target.copy(maal); O.update(); st.dirty = true; return; } tw = { p0: C.position.clone(), t0: O.target.clone(), p1, t1: maal.clone(), s: performance.now(), ms }; }
  const heleAfst = () => { const h = hx ? hx.h : 1.86, b = hx ? hx.b : .78, v = Math.tan(T.MathUtils.degToRad(C.fov / 2)); return Math.max(h / 2 / v, b / 2 / v / C.aspect); };
  const RET = { front: [.0, .04, 1], back: [0, .04, -1], side: [-1, .04, .1] }, MIDT = new T.Vector3(...(hx ? hx.m : [0, .87, 0]));
  const hele = (r = 'front', ms) => flyt(MIDT, heleAfst(), new T.Vector3(...RET[r]), ms);
  function fokus(k, del = -1) { const d = D[k]; if (!d) return; const q = del >= 0 && d.dele[del].b, box = q ? new T.Box3(new T.Vector3(...q.slice(0, 3)), new T.Vector3(...q.slice(3))) : d.box, s = box.getSize(new T.Vector3()), c = box.getCenter(new T.Vector3()), r = d.ud.clone(); if (q && c.y > 1.5) r.set(c.x < -.03 ? -.9 : -.25, 0, c.z > -.03 ? 1 : -.6); r.y = .08; if (Math.abs(r.z) < .25) r.z = r.z < 0 ? -.35 : .35; flyt(c, Math.max(.24, Math.hypot(Math.max(s.y, s.x / C.aspect), s.z * .5) * 3.5), r); }
  // Se en del, eller hele modellen, fra en bestemt side
  function fraSide(m, k, r) { const A = (Array.isArray(k) ? k : [k]).map(x => D[x]).filter(Boolean); if (!A.length) return flyt(new T.Vector3(...m), heleAfst() * 1.02, new T.Vector3(...r)); const bx = new T.Box3(); A.forEach(d => bx.union(d.box)); const s = bx.getSize(new T.Vector3()); flyt(bx.getCenter(new T.Vector3()), Math.max(hx.n || hx.h * .85, Math.min(heleAfst(), s.length() * 3.4 / Math.min(1, C.aspect))), new T.Vector3(...r)); }
  function zoom(f) { const v = C.position.clone().sub(O.target), l = Math.max(O.minDistance, Math.min(O.maxDistance, v.length() * f)); flyt(O.target.clone(), l, v, 260); }
  let foerst = true; const passe = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); if (foerst) { foerst = false; hx ? flyt(MIDT, heleAfst() * 1.02, new T.Vector3(...hx.r), 0) : hele('front', 0); } st.dirty = true; }; const ro = new ResizeObserver(passe); ro.observe(el);
  const ray = new T.Raycaster(), pek = new T.Vector2();
  function ram(e) { const r = canvas.getBoundingClientRect(); pek.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pek, C); const h = ray.intersectObjects(hits.filter(m => m.visible && m.material.opacity > .5), false)[0]; if (!h) return null; const u = h.object.userData, pa = h.object.geometry.attributes._part; return { k: u.key, del: D[u.key].dele.length > 1 ? u.nr0 + Math.round(pa.getX(h.face.a)) : -1, p: h.point }; }
  let ned = null, tap = 0; const stop = () => { O.autoRotate = false; tw = null; opts.roert && opts.roert(); };
  canvas.addEventListener('pointerdown', e => { ned = [e.clientX, e.clientY]; stop(); });
  canvas.addEventListener('wheel', stop, { passive: true }); canvas.addEventListener('keydown', e => { if (/^Arrow/.test(e.key)) { stop(); st.dirty = true; } });
  canvas.addEventListener('pointerup', e => { if (ned && Math.hypot(e.clientX - ned[0], e.clientY - ned[1]) < 7) { if (st.bev) opts.pause && opts.pause(); else { const h = ram(e), nu = performance.now(); if (h && nu - tap < 330) { const v = C.position.clone().sub(O.target); flyt(h.p, Math.max(hx ? .08 : .16, v.length() * .5), v, 350); } else opts.tryk && opts.tryk(h ? h.k : null, h ? h.del : -1); tap = nu; } } ned = null; }); // to hurtige tryk zoomer ind
  let levende = true, sidst = 0, langsom = 0, roer = 0;
  // Flyt: et træk flytter billedet i stedet for at dreje det. Uden knappen kan man altid bruge højre musetast, piletaster eller to fingre.
  const greb = on => { O.mouseButtons.LEFT = on ? T.MOUSE.PAN : T.MOUSE.ROTATE; O.touches.ONE = on ? T.TOUCH.PAN : T.TOUCH.ROTATE; canvas.style.cursor = on ? 'move' : ''; };
  // Man kan ikke flytte sig væk fra modellen, så den forsvinder
  const inden = () => { const m = hx ? new T.Vector3(...hx.m) : MIDT, x = hx ? [hx.b, hx.h * .75, hx.b] : [.75, 1.05, .6], d = new T.Vector3(); ['x', 'y', 'z'].forEach((a, i) => { const g = Math.max(m[a] - x[i], Math.min(m[a] + x[i], O.target[a])); d[a] = g - O.target[a]; }); if (!tw && d.lengthSq() > 1e-10) { O.target.add(d); C.position.add(d); return true; } return false; };
  // En prik med tekst på en muskel: s er højden (0 nederst, 1 øverst), ret er den side, man ser fra. Punktet er det sted på overfladen, der vender mest ud mod den side.
  let pk = null; const pv = new T.Vector3();
  // side: 0 yderst, 1 inderst mod midten, hvis prikken ikke skal sidde midt på. Ses benet eller armen indefra, skjules den venstre side, så den ikke står i vejen.
  function prik(k, s, ret, tekst, side0) {
    pk?.el.remove(); pk = null; const d = k && D[k]; st.en = !!d && ret[0] > .5; mal(); if (!d) return; const n = new T.Vector3(...ret).normalize(), y = d.box.min.y + (d.box.max.y - d.box.min.y) * s, h = Math.max(.008, (d.box.max.y - d.box.min.y) * .035), A = [], q = new T.Vector3();
    for (const m of d.m) { if (m.userData.s < 0) continue; const a = m.geometry.attributes.position; for (let i = 0; i < a.count; i++) { q.fromBufferAttribute(a, i).applyMatrix4(m.userData.base); if (Math.abs(q.y - y) < h && q.x < .01) A.push(q.clone()); } }
    if (!A.length) return; const c = A.reduce((a, b) => a.add(b), new T.Vector3()).multiplyScalar(1 / A.length), side = new T.Vector3(0, 1, 0).cross(n).normalize(); let bedst = A[0], bp = -9;
    if (side0 !== undefined) { const X = A.map(p => p.x), lo = Math.min(...X), hi = Math.max(...X), x0 = lo + (hi - lo) * side0; c.x = x0; }
    for (const p of A) { const u = p.clone().sub(c), w = u.dot(n) - Math.abs(u.dot(side)) * 1.4; if (w > bp) { bp = w; bedst = p; } }
    const e = document.createElement('div'); e.className = 'krprik'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<i></i><b></b>'; e.lastChild.textContent = tekst || ''; el.append(e); pk = { p: bedst, n, el: e };
    const b = d.box.getSize(new T.Vector3()), afst = Math.max(.5, Math.min(1.25, b.length() * 2.1)) / Math.min(1, C.aspect * 1.05); O.autoRotate = false; flyt(bedst.clone().lerp(d.box.getCenter(new T.Vector3()), .3), afst, n);
  }
  const prikSted = () => { if (!pk) return; pv.copy(pk.p).project(C); const w = el.clientWidth, x = (pv.x + 1) / 2 * w; pk.el.style.transform = `translate(${x}px,${(1 - pv.y) / 2 * el.clientHeight}px)`; pk.el.classList.toggle('v', x > w - 130); pk.el.classList.toggle('bag', C.position.clone().sub(pk.p).dot(pk.n) < 0); };
  const api = {
    greb, prik,
    dele: D, stop, passe,
    dybde(v) { st.dybde = v; mal(); }, get d() { return st.dybde; },
    vaelg(k, zoom = true, del = -1) { st.valgt = D[k] ? k : null; st.del = del; st.forkert = null; if (!st.valgt) st.alene = 0; mal(); if (st.valgt && zoom) fokus(k, del); }, zoom,
    alene(n) { st.alene = n; mal(); }, get alen() { return st.alene; },
    tilOmraade(o) { flyt(new T.Vector3(...o[1]), o[2] / Math.min(1, C.aspect * 1.05), new T.Vector3(...o[3])); },
    bevaeg, get igang() { return st.bev; }, pause(on) { st.pause = on; st.dirty = true; }, get staar() { return st.pause; }, fart(x) { st.fart = x; }, ved(t) { if (st.bev) { st.t = t; pose(); st.dirty = true; } },
    forkert(k) { st.forkert = k; mal(); },
    brug(set) { st.brug = set ? new Set(set) : null; mal(); },
    drej(on) { O.autoRotate = on && !rolig(); st.dirty = true; }, hele, fokus,
    billede(delt) { if (delt) hits.forEach(m => { const d = D[m.userData.key]; if (!d.ben && (d.m.length < 2 || m.userData.s < 0)) m.visible = false; }); R.render(S, C); return canvas.toDataURL('image/png'); },
    kamera(p, t) { C.position.set(...p); O.target.set(...t); O.update(); st.dirty = true; },
    slut() { levende = false; ro.disconnect(); hits.forEach(m => m.material.dispose()); S.environment.dispose(); pm.dispose(); R.dispose(); }
  };
  // ---- Bevægelse: leddene får nye vinkler for hvert billede, og grafikkortet flytter musklerne med
  const REK = []; let vejet = false;
  function vej() { if (vejet) return; vejet = true; const v = new T.Vector3(), set = new Set(); for (const m of hits) { const g = m.geometry; if (set.has(g)) continue; set.add(g); if (g.attributes._led) { const n = g.attributes._led.count; g.setAttribute('aLed', g.attributes._led); g.setAttribute('aV', g.attributes._vgt); g.setAttribute('aDrej', new T.BufferAttribute(new Float32Array(n), 1)); continue; } const a = g.attributes.position, pa = g.attributes._part, key = m.userData.key, dl = /^b_(vertebrae|phalangeshnd|ossametacarpi)/.test(key) ? D[key].dele : null, n = a.count, L = new Uint8Array(n * 4), V = new Float32Array(n * 4), Q = new Float32Array(n), M = m.userData.base; for (let i = 0; i < n; i++) { v.fromBufferAttribute(a, i).applyMatrix4(M); const de = dl && dl[m.userData.nr0 + pa.getX(i)]; if (de && de.b && /^b_vert/.test(key)) v.set(0, (de.b[1] + de.b[4]) / 2, -.03); const w = vaegt(key, [v.x, v.y, v.z], de ? de.n : ''); w.v.forEach(([l, x], j) => { L[i * 4 + j] = l; V[i * 4 + j] = x; }); Q[i] = w.dreje; } g.setAttribute('aLed', new T.BufferAttribute(L, 4)); g.setAttribute('aV', new T.BufferAttribute(V, 4)); g.setAttribute('aDrej', new T.BufferAttribute(Q, 1)); } }
  const kasseMat = new T.MeshStandardMaterial({ color: 0x5d4a35, roughness: .8 }), trinMat = new T.MeshStandardMaterial({ color: 0x3a332b, roughness: .9, transparent: true, opacity: .92 });
  const ryd = () => { REK.forEach(m => S.remove(m)); REK.length = 0; }, boks = (w, h, d, m) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); S.add(b); REK.push(b); return b; };
  function bevaeg(id) {
    ryd(); st.bev = id && BEV[id] ? id : null; st.t = 0; st.pause = false; FU.uGaar.value = st.bev ? 1 : 0; hits.forEach(m => m.frustumCulled = !st.bev); rydPlan(); if (!st.bev) { FU.uAkt.value = 0; mal(); return; }
    vej(); const b = BEV[id]; st.fart ||= 1; if (b.trin) for (let i = 0; i < 7; i++) boks(.62, .16, .3, trinMat); if (b.kasse) boks(.47, .24, .3, kasseMat); if (b.stang) { const m = new T.Mesh(new T.CylinderGeometry(.014, .014, 1.3, 20).rotateZ(Math.PI / 2), kasseMat); stil(T, b.f(0), J); const h = new T.Vector3(-.27, .765, .05).applyMatrix4(J[8]); m.position.set(0, h.y, h.z); S.add(m); REK.push(m); } if (b.gulv) boks(1.1, .02, 2.2, trinMat).position.set(0, -.012, .1); if (b.stol) { boks(.46, .05, .44, trinMat).position.set(0, .44, -.41); boks(.46, .5, .04, trinMat).position.set(0, .69, -.62); } if (b.kasse) boks(1, .02, 1.2, trinMat).position.set(0, -.012, 0);
    st.led = VIS[id][0]; byg();
    mal(); O.autoRotate = false; pose(); flyt(new T.Vector3(...b.midt), b.afst * 2.05 / Math.min(1, C.aspect * 1.15), new T.Vector3(...b.syn));
  }
  // ---- Baner, planer og akser. En rund vinkelmåler står i bevægelsens plan, aksen går vinkelret igennem, og en linje viser vejen, delen følger.
  const PG = new T.Group(); PG.renderOrder = 5; S.add(PG); const lag = document.createElement('div'); lag.className = 'krla'; lag.setAttribute('aria-hidden', 'true'); el.append(lag);
  let pl = null; const vist = { bane: true, plan: true }, Z0 = new T.Vector3(0, 0, 1), skilt = (t, f, k = '') => { const e = document.createElement('span'); e.className = k; e.textContent = t; e.style.setProperty('--f', f); lag.append(e); return e; };
  function skive(f) { const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'), h = new T.Color(f).getStyle(); x.translate(512, 512); x.fillStyle = h; x.strokeStyle = h; x.globalAlpha = .17; x.beginPath(); x.arc(0, 0, 500, 0, 7); x.fill(); x.globalAlpha = .95; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 505, 0, 7); x.stroke(); for (let i = 0; i < 72; i++) { const l = i % 18 ? i % 2 ? 14 : 30 : 58; x.globalAlpha = i % 2 ? .45 : .85; x.lineWidth = i % 18 ? 4 : 7; x.save(); x.rotate(i * Math.PI / 36); x.beginPath(); x.moveTo(500, 0); x.lineTo(500 - l, 0); x.stroke(); x.restore(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
  const flad = (f, o, x = {}) => new T.MeshBasicMaterial({ color: f, transparent: true, opacity: o, depthWrite: false, side: T.DoubleSide, toneMapped: false, ...x });
  const med = (g, m, ro) => { const q = new T.Mesh(g, m); q.renderOrder = ro; q.frustumCulled = false; return q; };
  const slip = o => o.traverse(m => { if (m.isMesh) { m.geometry.dispose(); m.material.map?.dispose(); m.material.dispose(); } });
  function rydPlan() { enderVaek(); PG.children.slice().forEach(x => { PG.remove(x); slip(x); }); lag.replaceChildren(); pl = null; }
  const etiket = s => opts.sprog ? s.split('|')[1] : s.split('|')[0];
  function planen(f, r, a) { // plan + akse, ens for et enkelt led og for hele kroppen
    const g = new T.Group(), sk = med(new T.CircleGeometry(r, 72), new T.MeshBasicMaterial({ map: skive(f), transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false }), 6); g.add(sk);
    if (a) for (const [o, dt, ro] of [[1, true, 7], [.42, false, 8]]) { const m = flad(f, o, { depthTest: dt }), t = Math.min(.0055, a * .011 + .0008); const l = med(new T.CylinderGeometry(t, t, a * 2, 12).rotateX(Math.PI / 2), m, ro); g.add(l); for (const e of [1, -1]) g.add(med(new T.ConeGeometry(t * 3.4, t * 10, 16).rotateX(e * Math.PI / 2).translate(0, 0, e * a), m.clone(), ro)); }
    return g;
  }
  // Banen findes ved at spole hele bevægelsen igennem og gemme, hvor punktet er
  function bane(id) { const b = BEV[st.bev], n = b.halv ? 40 : 80, P = [], q0 = J.map(m => m.clone()); for (let i = 0; i <= n; i++) { const t = i / n * (b.halv ? .5 : 1), q = b.f(t % 1); stil(T, q, J); P.push(maal(T, id, q, J).p); } J.forEach((m, i) => m.copy(q0[i])); return P; }
  function byg() {
    rydPlan(); if (!st.bev) return; const b = BEV[st.bev], l = LED[st.led], f = l.p ? PLAN[l.p].f : '#ffd166', gr = b.afst; pl = { f, prik: null };
    if (vist.bane) for (const id of VIS[st.bev]) { if (id !== st.led && LED[id].m[0] === l.m[0]) continue; const P = bane(id), valgt = id === st.led, c = new T.CatmullRomCurve3(P), len = c.getLength(); if (len < .006) continue; const lf = LED[id].p ? PLAN[LED[id].p].f : '#ffd166', tyk = gr * (valgt ? .0042 : .002);
      PG.add(med(new T.TubeGeometry(c, 160, tyk, 8), flad(lf, valgt ? 1 : .45, { depthTest: false }), valgt ? 11 : 9));
      if (valgt) { const n = Math.max(3, Math.min(b.halv ? 12 : 24, Math.floor(len / tyk / 6))), k = new T.InstancedMesh(new T.SphereGeometry(tyk * 1.9, 12, 8), flad('#ffffff', .85, { depthTest: false }), n + 1), m4 = new T.Matrix4(); for (let i = 0; i <= n; i++) { const p = P[Math.round(i / n * (P.length - 1))]; k.setMatrixAt(i, m4.makeTranslation(p.x, p.y, p.z)); } k.renderOrder = 12; k.frustumCulled = false; PG.add(k); } }
    if (vist.bane) { pl.prik = med(new T.SphereGeometry(gr * .0125, 24, 16), flad('#ffffff', 1, { depthTest: false }), 14); pl.ring = med(new T.SphereGeometry(gr * .019, 24, 16), flad(f, .5, { depthTest: false }), 13); PG.add(pl.ring, pl.prik); }
    if (vist.plan && l.p) { stil(T, b.f(st.t), J); const u = maal(T, st.led, b.f(st.t), J); let r = l.glid ? gr * .16 : u.e.clone().sub(u.o).addScaledVector(u.a, -u.e.clone().sub(u.o).dot(u.a)).length() * 1.12; r = Math.max(gr * .11, Math.min(gr * .3, r)); pl.r = r; pl.g = planen(f, r, l.glid ? 0 : r * .95); PG.add(pl.g);
      if (!l.glid) { pl.vif = med(new T.BufferGeometry(), flad(f, .5, { depthTest: false }), 10); pl.vif.geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(39 * 3), 3)); pl.vif.geometry.setIndex(Array.from({ length: 37 }, (_, i) => [0, i + 1, i + 2]).flat()); PG.add(pl.vif); pl.vis = skilt('', f, 'v'); pl.aks = skilt(etiket(PLAN[l.p].a), f); }
      pl.pla = skilt(etiket(PLAN[l.p].n), f, 'p'); }
  }
  const tv = new T.Vector3();
  function tegnPlan(q) {
    if (!pl || !st.bev) return; const u = maal(T, st.led, q, J); if (pl.prik) { pl.prik.position.copy(u.p); pl.ring.position.copy(u.p); }
    if (pl.g) { pl.g.position.copy(u.o); pl.g.quaternion.setFromUnitVectors(Z0, u.a); pl.o = u.o; pl.a = u.a;
      if (pl.vif) { const d = u.e.clone().sub(u.o); d.addScaledVector(u.a, -d.dot(u.a)).normalize(); const p = pl.vif.geometry.attributes.position, v = u.v * fortegn(st.led) * Math.PI / 180; p.setXYZ(0, u.o.x, u.o.y, u.o.z); for (let i = 0; i <= 37; i++) { tv.copy(d).applyAxisAngle(u.a, -v * (1 - i / 37)).multiplyScalar(pl.r * .62).add(u.o); p.setXYZ(i + 1, tv.x, tv.y, tv.z); } p.needsUpdate = true; pl.ma = d.clone().applyAxisAngle(u.a, -v / 2).multiplyScalar(pl.r * .8).add(u.o); pl.vis.textContent = Math.abs(Math.round(u.v)) + '°'; } }
  }
  // Skiltene er almindelig tekst oven på billedet, så de altid er skarpe. De holder sig inden for kanten og væk fra hinanden.
  function skilte() {
    const g = pl && pl.o ? pl : hel || (en0 ? {} : null); if (!g || (!g.o && !en0)) return; const w = el.clientWidth, h = el.clientHeight, op = [], saet = (e, p, dx = 0, dy = 0) => { if (!e) return; tv.copy(p).project(C); const b = e.offsetWidth || 60, k = e.offsetHeight || 22; let x = (tv.x + 1) / 2 * w + dx - b / 2, y = (1 - tv.y) / 2 * h + dy - k / 2; x = Math.max(8, Math.min(w - b - 8, x)); y = Math.max(8, Math.min(h - k - 8, y)); for (let n = 0; n < 6; n++) { const o = op.find(o => x < o[0] + o[2] + 4 && x + b + 4 > o[0] && y < o[1] + o[3] + 4 && y + k + 4 > o[1]); if (!o) break; y = y + k / 2 < o[1] + o[3] / 2 && o[1] - k - 5 > 4 ? o[1] - k - 5 : o[1] + o[3] + 5; } op.push([x, y, b, k]); e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; };
    for (const k of w < 700 ? [[w - 78, 0, 78, 108], [w - 62, h - 116, 62, 116]] : []) op.push(k);
    if (en0) en0.skilt.forEach((e, i) => saet(e, en0.p[i], 0, -20)); if (!g.o) return;
    saet(g.vis, g.ma || g.o); if (g.aks) { const e1 = g.o.clone().addScaledVector(g.a, g.r * 1.12), e2 = g.o.clone().addScaledVector(g.a, -g.r * 1.12); saet(g.aks, e1.distanceTo(C.position) < e2.distanceTo(C.position) ? e1 : e2, 0, 18); }
    const paa = Math.abs(g.a.y) > .8 || Math.abs(g.a.dot(C.getWorldDirection(tv))) < .3, op1 = (paa && Math.abs(g.a.y) > .8 ? new T.Vector3().crossVectors(g.a, C.getWorldDirection(new T.Vector3())) : new T.Vector3().crossVectors(g.a, new T.Vector3(0, 1, 0)).cross(g.a)).normalize().multiplyScalar(-(g.rp || g.r) * 1.02); saet(g.pla, g.o.clone().add(op1), 0, Math.abs(op1.y) < .02 ? 0 : 14);
  }
  // Ét af de tre planer gennem hele kroppen
  let hel = null;
  function helPlan(p) { if (hel) { S.remove(hel.g); slip(hel.g); hel = null; lag.replaceChildren(); } if (!p) { st.dirty = true; return; } const P = PLAN[p], a = new T.Vector3(...{ s: [1, 0, 0], f: [0, 0, 1], t: [0, 1, 0] }[p]), r = p === 't' ? .5 : .97, o = new T.Vector3(0, p === 't' ? .98 : .86, p === 't' ? 0 : -.03), g = planen(P.f, r, p === 't' ? 1.02 : .5); g.position.copy(o); g.quaternion.setFromUnitVectors(Z0, a); S.add(g); hel = { g, o, a, rp: p === 't' ? .42 : .9, r: p === 't' ? .9 : .5, aks: skilt(etiket(P.a), P.f), pla: skilt(etiket(P.n), P.f, 'p') }; if (p !== 't') hel.r = .5; O.autoRotate = false; flyt(new T.Vector3(0, .87, 0), heleAfst() * 1.12, new T.Vector3(...{ s: [-.8, .16, .75], f: [-.85, .16, .6], t: [-.45, .3, 1] }[p])); st.dirty = true; }
  // Musklens to ender: den, der er tættest på kroppens midte, og den, der er længst ude
  const ENDER = {};
  function enderAf(k) {
    if (ENDER[k]) return ENDER[k]; const V = [], v3 = new T.Vector3(); for (const m of D[k].m) { if (m.userData.s < 0) continue; const a = m.geometry.attributes.position, n = Math.max(1, a.count / 900 | 0); for (let i = 0; i < a.count; i += n) { v3.fromBufferAttribute(a, i).applyMatrix4(m.userData.base); if (v3.x < .012) V.push(v3.toArray()); } }
    const W = V.map(p => vaegt(k, p).v), dy = W.map(w => w.reduce((s, [j, x]) => s + DYBDE(j) * x, 0)), lo = Math.min(...dy), hi = Math.max(...dy), c = [0, 1, 2].map(i => V.reduce((s, p) => s + p[i], 0) / V.length);
    // først enden ved kroppen, og så det sted, der er længst væk fra den
    const ende = (far, fra) => { const I = V.map((p, i) => i).filter(i => far ? dy[i] > hi - (hi - lo) * .2 : dy[i] < lo + (hi - lo) * .2).sort((a, b) => Math.hypot(...V[b].map((x, i) => x - fra[i])) - Math.hypot(...V[a].map((x, i) => x - fra[i]))), n = Math.max(3, I.length * .12 | 0), T0 = V[I[0]], N = I.filter(i => Math.hypot(...V[i].map((x, q) => x - T0[q])) < .035).slice(0, n), p = [0, 1, 2].map(q => N.reduce((s, i) => s + V[i][q], 0) / N.length); return { p, w: vaegt(k, p).v }; };
    const naer = ende(false, c); return ENDER[k] = [naer, ende(true, naer.p)];
  }
  const EG = []; let en0 = null; const enderVaek = () => { EG.forEach(m => { S.remove(m); slip(m); }); EG.length = 0; en0?.skilt.forEach(e => e.remove()); en0 = null; };
  // fast: 0 = enden tættest på kroppen står fast, 1 = den yderste ende står fast
  function ender(k, fast = 0) { enderVaek(); if (!k || !D[k] || !st.bev) return; const E = enderAf(k), r = BEV[st.bev].afst * .012; en0 = { E, fast, p: [], skilt: [] }; E.forEach((e, i) => { const f = i === fast ? '#ffffff' : '#ff8a4c', m = med(i === fast ? new T.BoxGeometry(r * 1.9, r * 1.9, r * 1.9) : new T.SphereGeometry(r * 1.15, 24, 16), flad(f, 1, { depthTest: false }), 15); S.add(m); EG.push(m); en0.skilt.push(skilt(i === fast ? 'P. fixum' : 'P. mobile', f)); }); flytEnder(); st.dirty = true; }
  function flytEnder() { if (!en0) return; en0.E.forEach((e, i) => { const a = new T.Vector3(...e.p), u = new T.Vector3(); e.w.forEach(([j, x]) => u.addScaledVector(a.clone().applyMatrix4(J[j]), x)); en0.p[i] = u; EG[i].position.copy(u); }); }
  const setLed = id => { const e = en0; st.led = id; byg(); pose(); if (e) ender(st.valgt, e.fast); st.dirty = true; }, vend = () => { if (!pl) return; const l = LED[st.led], b = BEV[st.bev], u = maal(T, st.led, b.f(st.t), J); if (!u.a) return; const a = u.a.clone(); if (a.dot(C.position.clone().sub(O.target)) < 0) a.negate(); if (Math.abs(a.y) > .8) a.add(new T.Vector3(-.1, 0, .35)); else a.y += .04; flyt(l.glid ? u.o : u.o.clone().lerp(u.e || u.p, .3), pl.r ? Math.max(.34, pl.r * 6.4 / Math.min(1, C.aspect * 1.1)) : b.afst * 1.6, a); };
  Object.assign(api, { ender, stil: fraSide, helPlan, setLed, vend, led: () => st.led, vist, visLag(k, on) { const e = en0; vist[k] = on; if (st.bev) { byg(); pose(); if (e) ender(st.valgt, e.fast); st.dirty = true; } }, tal() { return maal(T, st.led, BEV[st.bev].f(st.t), J).v; } });
  function pose() { const b = BEV[st.bev], q = b.f(st.t), u = stil(T, q, J), U = FU.uJ.value; J.forEach((m, i) => { const e = m.elements; for (let k = 0; k < 3; k++) for (let c = 0; c < 4; c++) U[i * 12 + k * 4 + c] = e[c * 4 + k]; }); FU.uAand.value = u.aand; FU.uPro.value.set(...u.pro); FU.uAkt.value = u.akt; if (b.trin) REK.forEach((m, i) => { const n = i - 3, f = st.t * 2 % 1; m.position.set(0, .16 * (n - f + .6 * 2) - .08 + .0, .17 + .28 * (n - f)); }); if (b.kasse) REK[0].position.set(...q.kasse); tegnPlan(q); flytEnder(); opts.tid && opts.tid(st.t); }
  mal();
  (function loop(nu) {
    if (!levende) return; if (!el.isConnected) return api.slut(); requestAnimationFrame(loop); if (opts.foto) return;
    if (tw) { const x = Math.min(1, (nu - tw.s) / tw.ms), e = 1 - Math.pow(1 - x, 3); C.position.lerpVectors(tw.p0, tw.p1, Math.max(0, e)); O.target.lerpVectors(tw.t0, tw.t1, Math.max(0, e)); if (x >= 1) tw = null; st.dirty = true; }
    opts.trin && opts.trin(nu);
    if (st.bev && !st.pause && sidst) { st.t = (st.t + Math.min(.1, (nu - sidst) / 1000) * st.fart / BEV[st.bev].sek) % 1; pose(); st.dirty = true; }
    const rykker = O.update() | inden(), d = nu - sidst; if (rykker || tw || (st.bev && !st.pause)) roer = nu;
    const vil = nu - roer > 160 ? PH : pr; // fuld skarphed, så snart billedet står stille
    if (vil !== nuPr) { nuPr = vil; R.setPixelRatio(vil); R.setSize(el.clientWidth, el.clientHeight, false); st.dirty = true; }
    if (rykker || st.dirty) { st.dirty = false; R.render(S, C); skilte(); prikSted(); if (nuPr === pr) { langsom = d > 30 && d < 400 ? langsom + 1 : Math.max(0, langsom - 1); hurtig = d < 20 ? hurtig + 1 : 0; if (langsom > 18 && pr > 1) { pr = Math.max(1, pr - .5); loft = pr; langsom = 0; } else if (hurtig > 150 && pr < loft) { pr = Math.min(loft, pr + .5); hurtig = 0; } } }
    sidst = nu;
  })(performance.now());
  return api;
}

export const FLYT = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>';
export const flytKnap = (b, v) => b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); v()?.greb(on); };
export async function krop(c, arg) {
  const omr = /^(fod|knae|skulder|albue|haand)(?:\/(.*))?$/.exec(arg || ''); if (omr) return (await import('./dyb3d.js?v=6')).dybde(c, omr[1], omr[2] || '');
  const { app, S, esc, shuf, en, navn, dansk, funktion, fakta, lektion, quizFor, kobl, hjaelp, titel, touch, save, track } = c, K = OB.KROP, P = s => { const p = s.split('|'); return p[en ? 1 : 0] || p[0]; }, D = (d, e) => en ? e : d;
  const LAG = [D('Yderst', 'Outer'), D('Under', 'Beneath'), D('Dybest', 'Deepest'), D('Knogler', 'Bones')];
  app.innerHTML = `<div class="kro"><div class="krs"><div class="krc" id="krS"><div class="krl"><i></i>${D('Henter kroppen …', 'Loading the body …')}</div></div>
      <div class="krh"><h1>${D('Kroppen', 'The body')}</h1><div class="krv" role="group" aria-label="${D('Drej', 'Turn')}"><button class="pill" data-v="front">${D('Forfra', 'Front')}</button><button class="pill" data-v="back">${D('Bagfra', 'Back')}</button></div></div>
      <div class="krzo" role="group" aria-label="Zoom"><button type="button" data-z=".72" aria-label="${D('Tættere på', 'Closer')}">+</button><button type="button" data-z="1.4" aria-label="${D('Længere væk', 'Further away')}">−</button><button type="button" id="krGr" aria-pressed="false" title="${D('Flyt billedet', 'Move the view')}" aria-label="${D('Flyt billedet i stedet for at dreje', 'Move the view instead of turning')}">${FLYT}</button></div>
      <div class="krd"><label class="sr" for="krR">${D('Skræl muskler af', 'Peel off muscles')}</label><input id="krR" type="range" min="0" max="3" step="0.01" value="0" aria-valuetext="${LAG[0]}"><div class="krt" aria-hidden="true">${LAG.map((l, i) => `<button type="button" tabindex="-1" data-d="${i}">${l}</button>`).join('')}</div></div></div>
    <div class="kri" id="krP" aria-live="polite"></div></div>`;
  const $ = s => app.querySelector(s), inf = $('#krP'), rng = $('#krR'); let v = null, intro = null, spil = null, valgt = null;
  const nv = k => K.ekstra[k] ? P(K.ekstra[k][0]) : navn(k);
  const saet = x => { rng.value = x; const i = Math.round(x); rng.setAttribute('aria-valuetext', LAG[i]); rng.style.setProperty('--p', x / 3 * 100 + '%'); app.querySelectorAll('[data-d]').forEach((b, j) => b.classList.toggle('on', j === i)); v && v.dybde(+x); };
  const glid = (til, ms = 700) => { const fra = +rng.value, s = performance.now(); if (rolig()) return saet(til); intro = nu => { const x = Math.min(1, Math.max(0, (nu - s) / ms)), e = x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; saet(+(fra + (til - fra) * e).toFixed(3)); if (x >= 1) intro = null; }; };
  // Navnet på en enkelt del, fx båndbensknoglen i Ossa carpi. Uden oversættelse bruges modellens eget navn.
  const delnavn = q => { const n = OB.KROPDEL && OB.KROPDEL(q.n); return n ? [n[0], en ? q.n : n[1]] : [q.n, '']; };
  const stands = () => { v && (v.igang && v.bevaeg(null), v.helPlan(null)); };
  function start() {
    stands(); valgt = null; spil = null; v && (v.brug(null), v.vaelg(null), op(false));
    inf.innerHTML = `<p class="krx">${D('Træk i skyderen, og se musklerne løfte sig. Tryk på kroppen for at se, hvad noget hedder.', 'Drag the slider and watch the muscles lift off. Tap the body to see what something is called.')}</p>${matchMedia('(hover:hover) and (pointer:fine)').matches ? `<p class="small mut">${D('Rul for at zoome ind, hvor musen peger. Hold højre musetast nede og træk for at flytte billedet.', 'Scroll to zoom in where the mouse points. Hold the right mouse button and drag to move the view.')}</p>` : ''}
      <div class="krsog"><label class="sr" for="krN">${D('Søg i modellen', 'Search the model')}</label><input id="krN" type="search" autocomplete="off" placeholder="${D('Søg: muskel, nerve, arterie, ledbånd …', 'Search: muscle, nerve, artery, ligament …')}"><div class="krsf" id="krSf" role="group" aria-label="${D('Vælg type', 'Choose type')}"></div><div class="krsr" id="krSr" aria-live="polite"></div></div>
      <h2 class="krq">${D('Gå tæt på', 'Go closer')}</h2><div class="krg">${K.omraade.map((o, i) => `<button class="chip" type="button" data-o="${i}">${esc(P(o[0]))}</button>`).join('')}</div>
      <h2 class="krq">${D('Gå i dybden', 'Explore in depth')}</h2><p class="krx">${D('Led, ledbånd, sener, slimsække, nerver og kar.', 'Joints, ligaments, tendons, bursae, nerves and vessels.')}</p><div class="krtm">${OMR.map(o => `<a class="krind" href="#kroppen/${o[0]}"><b>${P(o[1])}</b></a>`).join('')}</div>
      <h2 class="krq">${D('Se kroppen, når du …', 'See the body when you …')}</h2><div class="krg">${K.goer.map(g => `<button class="chip" type="button" data-g="${g[0]}">${esc(P(g[1]).toLowerCase())}</button>`).join('')}</div>
      <h2 class="krq">${D('Planer og akser', 'Planes and axes')}</h2><div class="krg">${Object.entries(PLAN).map(([k, p]) => `<button class="chip krpk" type="button" data-pl="${k}" style="--f:${p.f}">${P(p.n)}</button>`).join('')}</div>
      <div class="krb"><button class="btn acc" type="button" id="krE">${D('Eksamenstræning: hvem gør hvad?', 'Exam practice: who does what?')}</button><button class="btn line" type="button" id="krF">${D('Kan du finde fem?', 'Can you find five?')}</button></div>`;
    inf.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => v && plan(b.dataset.pl)); inf.querySelectorAll('[data-g]').forEach(b => b.onclick = () => goer(b.dataset.g)); inf.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const o = K.omraade[b.dataset.o]; if (!v) return; v.stop(); if (o[4] !== undefined) glid(o[4]); v.tilOmraade(o); if (innerWidth < 900) scrollTo(0, app.querySelector('.kro').getBoundingClientRect().top + scrollY - 18); }); $('#krF').onclick = finds; $('#krE').onclick = () => v && eksamen();
    sogning();
  }

  // Søgning på tværs af hele modellen: muskler og knogler i helkroppen samt nerver, arterier, vener, ledbånd, led og slimsække i de fem dybde-visninger.
  const STYP = [['alle', D('Alle', 'All'), ''], ['m', D('Muskler', 'Muscles'), 'm x'], ['b', D('Knogler', 'Bones'), 'b c'], ['l', D('Ledbånd og led', 'Ligaments and joints'), 'l f'], ['n', D('Nerver', 'Nerves'), 'n'], ['a', D('Arterier', 'Arteries'), 'a'], ['v', D('Vener', 'Veins'), 'v']];
  const TNAVN = { m: ['Muskel', 'Muscle', 'muskel muscle musculus'], x: ['Muskel', 'Muscle', 'muskel muscle'], b: ['Knogle', 'Bone', 'knogle bone os ossa'], c: ['Brusk', 'Cartilage', 'brusk cartilage'], l: ['Led og ledbånd', 'Joint and ligament', 'led ledbånd ligament slimsæk bursa sene tendon kapsel capsule ledbrusk brusk cartilage'], n: ['Nerve', 'Nerve', 'nerve nervus nervi'], a: ['Arterie', 'Artery', 'arterie pulsåre artery arteria arteriae'], v: ['Vene', 'Vein', 'vene blodåre vein vena venae'], f: ['Fascie', 'Fascia', 'fascie fascia'] };
  const OVS = [['artery', 'arterie'], ['vein', 'vene'], ['ligament', 'ledbånd'], ['bursa', 'slimsæk'], ['tendon', 'sene'], ['sheath', 'seneskede'], ['capsule', 'ledkapsel'], ['muscle', 'muskel'], ['anterior', 'forreste'], ['posterior', 'bageste'], ['medial', 'indre'], ['lateral', 'ydre'], ['superior', 'øvre'], ['inferior', 'nedre'], ['branch', 'gren'], ['head', 'hoved'], ['cartilage', 'brusk'], ['joint', 'led']];
  let sogIdx = null, sogTyp = 'alle';
  const sogByg = () => {
    const ix = [], hav = new Set(), norm = t => t.toLowerCase();
    for (const k of Object.keys(v.dele)) {
      if (/^c:/.test(k)) continue; const t = v.dele[k].x.t, tn = TNAVN[t] || TNAVN.m, l = v.dele[k].x.l || '', da = dansk(k), n = nv(k); hav.add(k);
      ix.push({ t, n, sub: da || '', h: norm([n, da, l, tn[2]].join(' ')), go: () => vis(k) });
    }
    for (const [reg, k, t, nm, dk] of OB.KROPSOG || []) {
      if (hav.has(k) || OB.MUSKLER[k] || OB.KNOGLER[k]) continue; const key = reg + k; if (hav.has(key)) continue; hav.add(key);
      let dn = OB.KROPDEL && OB.KROPDEL(nm); if (dn && /undefined/.test(dn.join(' '))) dn = null; const tn = TNAVN[t] || TNAVN.l, om = OMR.find(o => o[0] === reg), omn = om ? P(om[1]) : '', gl = OVS.reduce((x, [a, b]) => x.replace(new RegExp(a, 'gi'), b), nm);
      ix.push({ t, n: dn ? (en ? nm : dn[1] || dn[0]) : dk && !en ? dk : nm, sub: [dn && dn[0] !== nm ? dn[0] : dk && !en ? nm : '', omn].filter(Boolean).join(' · '), h: norm([nm, dk || '', dn ? dn.join(' ') : '', gl, tn[2], omn].join(' ')), go: () => { location.hash = `#kroppen/${reg}/${k}`; } });
    }
    return ix;
  };
  const sc = (x, q) => { const n = x.n.toLowerCase(), i = n.indexOf(q); return (i === 0 ? 0 : i > 0 ? 1 : 2) + (x.t === 'm' || x.t === 'x' || x.t === 'b' ? 0 : .5); };
  function sogning() {
    const inp = $('#krN'), res = $('#krSr'), fl = $('#krSf'); if (!inp || !v) return; sogIdx ||= sogByg();
    const tegn = () => {
      fl.innerHTML = STYP.map(([id, n]) => `<button type="button" class="chip semc${sogTyp === id ? ' on' : ''}" data-ty="${id}" aria-pressed="${sogTyp === id}">${n}</button>`).join('');
      fl.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { sogTyp = b.dataset.ty; tegn(); vis_(); });
    };
    const vis_ = () => {
      const q = inp.value.trim().toLowerCase(), tp = (STYP.find(x => x[0] === sogTyp) || [])[2] || '';
      if (q.length < 2 && !tp) { res.innerHTML = ''; return; }
      const ord = q.split(/\s+/).filter(Boolean), hit = sogIdx.filter(x => (!tp || tp.split(' ').includes(x.t)) && ord.every(o => x.h.includes(o))).sort((a, b) => sc(a, q) - sc(b, q) || a.n.localeCompare(b.n, en ? 'en' : 'da')), vist = hit.slice(0, 30);
      res.innerHTML = vist.length ? vist.map((x, i) => `<button type="button" class="krsb" data-i="${i}"><b>${esc(x.n)}</b><span>${esc(((TNAVN[x.t] || TNAVN.l)[en ? 1 : 0]) + (x.sub ? ' · ' + x.sub : ''))}</span></button>`).join('') + (hit.length > 30 ? `<p class="small mut">${D(`${hit.length - 30} flere. Skriv mere for at snævre ind.`, `${hit.length - 30} more. Type more to narrow down.`)}</p>` : '') : `<p class="small mut">${D('Ingen fund. Prøv et andet ord, fx latinsk navn eller blot nerve, arterie eller ledbånd.', 'No results. Try another word, such as a Latin name or just nerve, artery or ligament.')}</p>`;
      res.querySelectorAll('[data-i]').forEach(b => b.onclick = () => vist[+b.dataset.i].go());
    };
    tegn(); inp.oninput = vis_; inp.onkeydown = e => { if (e.key === 'Enter') { const b = res.querySelector('[data-i]'); b && b.click(); } }; vis_();
  }
  // Områder med deres egen side, og hvilke muskler og knogler der fører derhen
  const OMR = [['skulder', 'Skulderen|The shoulder', 'delt supra infra tmin subsc tmaj trap levsc rhomb serr pecmin subcl pecmaj corb lat b_scapula b_clavicula'], ['albue', 'Albuen|The elbow', 'bic tri brach brrad anc sup prt b_humerus b_ulna'], ['haand', 'Hånden|The hand', 'fds fdp fpl fcr fcu pl ecrl ecrb ed ecu apl epb epl thenar hypo addp lumb inteross prq b_radius b_ossacarpi b_ossametacarpi b_phalangeshnd'], ['knae', 'Knæet|The knee', 'rf vasti bf st sm grac sart pop b_femur b_patella b_tibia b_fibula'], ['fod', 'Foden|The foot', 'gas sol ta edl ehl tp fdl fhl perl perb fdb abdhal abddm intp lumbp b_talus b_calcaneus b_ossatarsi b_ossametatarsi b_phalangesfod']];
  const omraade = k => /^x:.*(hallucis|digitorum brevis|tertius|of foot|plantae)/.test(k) ? OMR[4] : OMR.find(o => o[2].split(' ').includes(k));
  const X = `<button class="krz" type="button" id="krZ" aria-label="${D('Luk', 'Close')}">✕</button>`;
  // På telefonen bliver kroppen lidt mindre og holder sig øverst, når der er tekst at læse.
  const op = on => { app.querySelector('.kro').classList.toggle('aaben', on); v.passe(); if (on && innerWidth < 900) scrollTo(0, app.querySelector('.kro').getBoundingClientRect().top + scrollY - 18); };
  const luk = () => { start(); v.hele('front'); };
  // Knapper til at styre en bevægelse. Man kan trække i linjen og se hvert øjeblik.
  const styr = () => `<div class="krm"><button class="btn acc" type="button" id="krPa"></button><button class="btn line" type="button" id="krLa" aria-pressed="false">${D('Langsomt', 'Slow')}</button><button class="btn line" type="button" id="krFo">${D('Gem billede', 'Save image')}</button><label class="sr" for="krT">${D('Sted i bevægelsen', 'Point in the movement')}</label><input id="krT" type="range" min="0" max="0.999" step="0.001" value="0"></div><div class="krpl" id="krPl" aria-live="off"></div><p class="small mut">${D('Bevægelsen er forenklet, så du kan se princippet. Vinklerne er omtrentlige.', 'The movement is simplified to show the principle. The angles are approximate.')}</p>`;
  // Boksen under knapperne: hvilket led, hvilket plan, hvilken akse, og hvad vinklen er lige nu
  let foer = null; const stor = s => s[0].toUpperCase() + s.slice(1);
  function ledboks() { const id = v.led(), l = LED[id], p = PLAN[l.p], A = VIS[v.igang]; foer = null;
    $('#krPl').innerHTML = `<div class="krtg" role="group" aria-label="${D('Vis på kroppen', 'Show on the body')}"><button class="pill" type="button" data-vi="bane" aria-pressed="${v.vist.bane}">${D('Bane', 'Path')}</button><button class="pill" type="button" data-vi="plan" aria-pressed="${v.vist.plan}">${D('Plan og akse', 'Plane and axis')}</button>${p ? `<button class="pill" type="button" id="krVe">${D('Se vinkelret på', 'View side-on')}</button>` : ''}</div>
      ${A.length > 1 ? `<div class="krg">${A.map(x => `<button class="chip krpk" type="button" data-le="${x}" aria-pressed="${x === id}" style="--f:${PLAN[LED[x].p]?.f || '#ffd166'}">${esc(P(LED[x].n))}</button>`).join('')}</div>` : ''}
      <div class="krvi" style="--f:${p ? p.f : '#ffd166'}"><div class="mut">${esc(P(l.n))}</div><div class="krvt"><b id="krV1"></b><span id="krV2"></span></div>${l.glid || !p ? '' : `<div class="mut" id="krV3"></div>`}
      <dl class="facts">${p ? `<dt>${D('Plan', 'Plane')}</dt><dd>${P(p.n)}</dd>${l.glid ? '' : `<dt>${D('Akse', 'Axis')}</dt><dd>${P(p.a)}</dd>`}` : ''}<dt>${D('Banen', 'Path')}</dt><dd>${D('Følger ', 'Follows ')}${esc(P(l.m[3]))}. ${D('Prikkerne sidder tæt, hvor bevægelsen er langsom.', 'The dots are close together where the movement is slow.')}</dd></dl>${l.x ? `<p class="small">${esc(P(l.x))}</p>` : ''}</div>`;
    $('#krPl').querySelectorAll('[data-vi]').forEach(b => b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); v.visLag(b.dataset.vi, on); });
    $('#krPl').querySelectorAll('[data-le]').forEach(b => b.onclick = () => { v.stop(); v.setLed(b.dataset.le); ledboks(); $(`[data-le="${b.dataset.le}"]`)?.focus({ preventScroll: true }); }); const w = $('#krVe'); if (w) w.onclick = () => { v.stop(); v.vend(); }; talt();
  }
  function talt() { const a = $('#krV1'); if (!a || !v || !v.igang) return; const l = LED[v.led()], x = v.tal(), n = Math.round(x), ret = P(l.r[n < 0 ? 1 : 0]), ned = foer === null ? 0 : x - foer; if (foer === null || Math.abs(ned) > .25) { foer = x; if (ned) a.dataset.ret = ned > 0 ? 0 : 1; }
    const mod = a.dataset.ret === undefined ? '' : P(l.r[+a.dataset.ret]), t1 = l.glid || !PLAN[l.p] ? (mod || P(l.r[0])) : Math.abs(n) + '°', t2 = l.glid || !PLAN[l.p] ? '' : n === 0 ? D('neutral', 'neutral') : ret.toLowerCase(); if (a.textContent !== t1) a.textContent = t1; const b = $('#krV2'); if (b.textContent !== t2) b.textContent = t2; const c = $('#krV3'), t3 = mod ? D('Bevæger sig mod ', 'Moving towards ') + mod.toLowerCase() : '\u00a0'; if (c && c.textContent !== t3) c.textContent = t3; }
  const paus = on => { if (!v.igang) return; v.pause(on); const b = $('#krPa'); if (b) b.textContent = on ? D('Afspil', 'Play') : D('Pause', 'Pause'); };
  function styrPaa() { $('#krPa').onclick = () => paus(!v.staar); const l = $('#krLa'); l.onclick = () => { const on = l.getAttribute('aria-pressed') !== 'true'; l.setAttribute('aria-pressed', on); v.fart(on ? .35 : 1); }; v.fart(1); const fo = $('#krFo'); if (fo) fo.onclick = async () => { try { const bl = await (await fetch(v.billede())).blob(), f = new File([bl], 'origo-kroppen.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: 'Origo' }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; a.click(); } } catch (e) { /* afbrudt */ } }; ledboks(); $('#krT').oninput = e => { paus(true); v.ved(+e.target.value); }; paus(rolig()); }
  function vis(k, del = -1) {
    if (!v || !k || /^c:/.test(k)) { if (valgt) luk(); return; }
    const d = v.dele[k]; if (!d) return; const samme = valgt === k; if (!samme) v.alene(0); stands(); valgt = k; v.brug(null); intro = null; if (Math.abs(v.d - d.lag) > .3 && (d.ben ? v.d < 2.5 : true)) glid(d.lag); // skræl ned til det lag, den ligger i
    op(true); v.vaelg(k, true, del); if (!samme) track('lektion_start', 'kroppen');
    const q0 = del >= 0 && d.dele.length > 1 ? delnavn(d.dele[del]) : null, da = dansk(k), f = K.ekstra[k] ? P(K.ekstra[k][1]) : funktion(k), fa = fakta(k), l = lektion(k), q = quizFor(k), be = VISER[k], pt = K.patient.filter(p => p[1].split(' ').includes(k)).map(p => [p[0], titel(p[0])]).filter(p => p[1]);
    const AL = d.ben ? [[0, D('Med resten', 'With the rest')], [2, D('Alene', 'Alone')]] : [[0, D('Med resten', 'With the rest')], [1, D('På skelettet', 'On the skeleton')], [2, D('Alene', 'Alone')]];
    inf.innerHTML = `<div class="krk">${X}<div class="eyebrow">${d.ben ? D('Knogle', 'Bone') : `${D('Muskel', 'Muscle')} · ${[D('yderst', 'outer layer'), D('under de yderste', 'below the outer layer'), D('dybest', 'deepest layer')][d.lag]}`}</div><h2>${esc(q0 ? q0[0] : nv(k))}</h2>${q0 ? `<p class="mut">${q0[1] ? esc(q0[1]) + ' · ' : ''}${D('del af', 'part of')} ${esc(nv(k))}</p>` : da && da !== nv(k) ? `<p class="mut">${esc(da)}</p>` : ''}
      ${(() => { const A = Object.keys(ENKELT).filter(b => udfoer(b).includes(k)), N = Object.keys(ENKELT).filter(b => roller(b).ant.includes(k) && !udfoer(b).includes(k)); const rl = (h, L) => L.length ? `<p class="small"><b>${h}</b> ${L.map(b => esc(P(ENKELT[b]).toLowerCase())).join(', ')}</p>` : ''; return A.length || N.length ? `<div class="krroll">${rl(D('Hjælper til ved:', 'Works in:'), A.slice(0, 4))}${rl(D('Modspiller til:', 'Opposes:'), N.slice(0, 3))}</div>` : ''; })()}
      ${(() => { const nn = nerve(k); if (!nn) return ''; const MM = nervMus(nn.n), sv = Object.keys(ENKELT).filter(b => udfoer(b).some(x => MM.includes(x))); return `<div class="krnerv">${MM.length > 1 ? `<button class="chip" type="button" id="krNv">${D('Vis nervens muskler', 'Show the nerve’s muscles')} (${MM.length})</button>` : ''}${sv.length ? `<p class="small mut">${D('Hvis nerven skades, svækkes bl.a.:', 'If the nerve is damaged, these are weakened:')} ${sv.slice(0, 5).map(b => esc(P(ENKELT[b]).toLowerCase())).join(', ')}</p>` : ''}</div>`; })()}
      ${be ? `<div id="krB"><button class="btn acc" type="button" id="krBe">▶ ${D('Se den arbejde', 'See it work')}</button></div>` : ''}
      <div class="kral" role="group" aria-label="${D('Vis', 'Show')}">${AL.map(([n, t]) => `<button class="pill" type="button" data-al="${n}" aria-pressed="${v.alen === n}">${t}</button>`).join('')}</div>
      ${fa || (f ? `<p>${esc(f)}</p>` : '')}
      ${d.dele.length > 1 ? `<details class="krde"${d.dele.length < 9 || q0 ? ' open' : ''}><summary>${D('Dele', 'Parts')} (${d.dele.length})</summary><div class="krg">${d.dele.map((x, i) => `<button class="chip" type="button" data-de="${i}" aria-pressed="${i === del}">${esc(delnavn(x)[0])}</button>`).join('')}</div></details>` : ''}
      ${pt.map(p => `<a class="krpt" href="#${p[0]}"><span>${D('Mød en patient', 'Meet a patient')}</span><b>${esc(p[1])}</b></a>`).join('')}
      ${(() => { const U = kobl ? kobl(k) : []; return U.length ? `<div class="krhang"><h3 class="krq">${D('Hænger sammen med', 'Connected to')}</h3>${[['oev', D('Øvelser', 'Exercises')], ['ska', D('Hyppige skader', 'Common injuries')]].map(([t, h]) => U.some(u => u.type === t) ? `<p class="krhl">${h}</p><div class="krg">${U.filter(u => u.type === t).map(u => `<a class="chip" href="${u.href}">${esc(u.t)}</a>`).join('')}</div>` : '').join('')}</div>` : ''; })()}
      ${omraade(k) ? `<a class="krind" href="#kroppen/${omraade(k)[0]}"><b>${D('Gå i dybden: ', 'In depth: ')}${esc(P(omraade(k)[1]).toLowerCase())}</b></a>` : ''}<div class="krb">${l ? `<a class="btn line" href="#${l}">${D('Læs om den', 'Read about it')}</a>` : ''}${q ? `<button class="btn line" type="button" id="krO">${D('Øv området', 'Practise the region')}</button>` : ''}</div></div>`;
    const nb = $('#krNv'); if (nb) nb.onclick = () => { v.brug(nervMus(nerve(k).n)); };
    $('#krZ').onclick = luk; const o = $('#krO'); if (o) o.onclick = () => { S.scope3d = q; save(); location.hash = '#oev/anat'; };
    inf.querySelectorAll('[data-de]').forEach(b => b.onclick = () => vis(k, +b.dataset.de === del ? -1 : +b.dataset.de));
    inf.querySelectorAll('[data-al]').forEach(b => b.onclick = () => { v.alene(+b.dataset.al); inf.querySelectorAll('[data-al]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    const bb = $('#krBe'); if (bb) bb.onclick = () => { if (!v.alen) { v.alene(1); inf.querySelectorAll('[data-al]').forEach(x => x.setAttribute('aria-pressed', x.dataset.al === '1')); } punktum(k, be, 0); };
  }
  // Punctum fixum og punctum mobile: hvilken ende af musklen står fast, og hvilken bevæger sig?
  function punktum(k, be, om) {
    const O = OMVENDT[be], m = OB.MUSKLER[k], id = om ? O[0] : be, ud = m ? m.o : '', hf = m ? m.i : ''; $('#krB').innerHTML = styr() + `<div class="krpf"><h3 class="krq">Punctum fixum ${D('og', 'and')} mobile</h3>${O ? `<div class="krtg" role="group" aria-label="${D('Hvilken ende står fast?', 'Which end is fixed?')}"><button class="pill" type="button" data-pf="0" aria-pressed="${!om}">${D('Almindelig', 'Usual')}</button><button class="pill" type="button" data-pf="1" aria-pressed="${!!om}">${D('Byt om', 'Swap')}</button></div>` : ''}
      <dl class="facts"><dt><i class="pfx"></i>${D('Står fast', 'Fixed')}</dt><dd><b>Punctum fixum</b> · ${om ? D('hæftet', 'insertion') : D('udspringet', 'origin')}${(om ? hf : ud) ? `<br>${esc(om ? hf : ud)}` : ''}</dd><dt><i class="pmo"></i>${D('Flytter sig', 'Moves')}</dt><dd><b>Punctum mobile</b> · ${om ? D('udspringet', 'origin') : D('hæftet', 'insertion')}${(om ? ud : hf) ? `<br>${esc(om ? ud : hf)}` : ''}</dd></dl>${om ? `<p>${P(O[1])}</p>` : O ? `<p class="small mut">${D('Musklen trækker lige meget i begge ender. Det er situationen, der afgør, hvad der bevæger sig. Tryk Byt om.', 'The muscle pulls equally at both ends. The situation decides which part moves. Tap Swap.')}</p>` : ''}</div>`;
    v.vaelg(k, false); v.bevaeg(id); styrPaa(); v.ender(k, om ? 1 : 0); inf.querySelectorAll('[data-pf]').forEach(b => b.onclick = () => { punktum(k, be, +b.dataset.pf); $(`[data-pf="${b.dataset.pf}"]`)?.focus({ preventScroll: true }); });
  }
  function goer(id) {
    const g = K.goer.find(x => x[0] === id), M = g[3].split(' ').map(k => k.replaceAll('_', k.startsWith('x:') ? ' ' : '_')); intro = null; op(true); saet(0); v.vaelg(null); v.brug(M); valgt = null; track('lektion_start', 'kroppen');
    inf.innerHTML = `<div class="krk">${X}<div class="eyebrow">${D('Når du', 'When you')}</div><h2>${esc(P(g[1]).toLowerCase())}</h2>${styr()}<p>${esc(P(g[4]))}</p>${(() => { const h = hjaelp ? hjaelp(id) : null; return h ? `<div class="krhang"><p class="krhl">${D('Når det bliver svært: hjælpemidler', 'When it gets hard: aids')}</p><p class="small">${esc(P(h[0]))}</p><a class="chip" href="#${h[1]}">${D('Læs om hjælpemidler', 'Read about aids')}</a></div>` : ''; })()}<div class="krg">${M.map(k => `<button class="chip" type="button" data-k="${esc(k)}">${esc(nv(k))}</button>`).join('')}</div></div>`;
    inf.querySelectorAll('[data-k]').forEach(b => b.onclick = () => vis(b.dataset.k)); $('#krZ').onclick = luk; v.bevaeg(id); styrPaa();
  }
  // Ét plan ad gangen: kroppen med planet igennem og de bevægelser, der hører til
  const iPlan = p => Object.keys(ENKELT).filter(b => LED[VIS[b][0]].p === p);
  function plan(p) {
    const x = PLAN[p]; stands(); intro = null; valgt = null; op(true); saet(0); v.brug(null); v.vaelg(null); v.stop(); v.helPlan(p); track('lektion_start', 'kroppen');
    inf.innerHTML = `<div class="krk">${X}<div class="krtg" role="group" aria-label="${D('Vælg plan', 'Choose plane')}">${Object.entries(PLAN).map(([k, q]) => `<button class="pill krpk" type="button" data-pl="${k}" aria-pressed="${k === p}" style="--f:${q.f}">${P(q.n)}</button>`).join('')}</div><h2>${P(x.n)}</h2><p>${P(x.t)}</p><dl class="facts"><dt>${D('Akse', 'Axis')}</dt><dd>${P(x.a)}. ${D('Den står altid vinkelret på planet.', 'It is always at right angles to the plane.')}</dd></dl>
      <h3 class="krq">${D('Bevægelser i planet', 'Movements in this plane')}</h3><div class="krg">${iPlan(p).map(b => `<button class="chip" type="button" data-en="${b}">${P(ENKELT[b])}</button>`).join('')}</div><p class="small mut">${D('Planerne er sat ud fra den anatomiske grundstilling: stående med håndfladerne fremad.', 'The planes are defined from the anatomical position: standing with palms facing forwards.')}</p></div>`;
    $('#krZ').onclick = luk; inf.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => plan(b.dataset.pl)); inf.querySelectorAll('[data-en]').forEach(b => b.onclick = () => enkelt(b.dataset.en, p));
  }
  function enkelt(b, p) {
    const M = udfoer(b).filter(k => v.dele[k]); stands(); intro = null; op(true); saet(0); v.vaelg(null); v.brug(M); valgt = null;
    inf.innerHTML = `<div class="krk">${X}<button class="krti" type="button" id="krTi">← ${P(PLAN[p].n)}</button><h2>${P(ENKELT[b])}</h2>${styr()}<p class="small mut">${D('På vej op arbejder musklerne koncentrisk (de forkortes), på vej ned excentrisk (de bremser), og holder du stille, er det isometrisk.', 'On the way up the muscles work concentrically (they shorten), on the way down eccentrically (they brake), and holding still is isometric.')}</p>${(() => { const R = roller(b), ch = (L, c) => L.filter(k => v.dele[k]).map(k => `<button class="chip ${c}" type="button" data-k="${esc(k)}">${esc(nv(k))}</button>`).join(''), blok = (h, t, L, c) => L.some(k => v.dele[k]) ? `<h3 class="krq">${h}</h3><p class="small mut">${t}</p><div class="krg">${ch(L, c)}</div>` : ''; return blok(D('Agonister · hovedmusklerne', 'Agonists · the prime movers'), D('Musklerne, der udfører bevægelsen.', 'The muscles that perform the movement.'), R.ag, 'kra') + blok(D('Synergister · hjælperne', 'Synergists · the helpers'), D('Hjælper agonisten eller holder leddet stabilt.', 'They assist the agonist or stabilise the joint.'), R.syn, 'krs') + blok(D('Antagonister · modspillerne', 'Antagonists · the opposing muscles'), D('Udfører den modsatte bevægelse og skal give efter, så bevægelsen kan ske.', 'They perform the opposite movement and must yield so the movement can happen.') + (R.mod ? ' ' + D('Her: ', 'Here: ') + P(ENKELT[R.mod]).toLowerCase() + '.' : ''), R.ant, 'krn'); })()}</div>`;
    inf.querySelectorAll('[data-k]').forEach(x => x.onclick = () => vis(x.dataset.k)); $('#krZ').onclick = luk; $('#krTi').onclick = () => plan(p); v.bevaeg(b); styrPaa();
  }
  // Eksamenstræning: hvilke muskler gør hvad? Bevægelsen kører, og navnene står først, når man har svaret.
  const nerve = k => { const m = OB.MUSKLER[k]; return m && m.inn ? { n: m.inn, rod: m.rod || '' } : null; };
  const nervMus = n => Object.keys(OB.MUSKLER).filter(k => v.dele[k] && OB.MUSKLER[k].inn === n);
  let eks = null;
  function eksamen() {
    const B = Object.keys(ENKELT).filter(b => { const R = roller(b); return R.ag.filter(k => v.dele[k]).length && (R.ant.filter(k => v.dele[k]).length || R.syn.filter(k => v.dele[k]).length); });
    const Q = shuf(B).slice(0, 6).map((b, i) => { const R = roller(b), ok = L => L.filter(k => v.dele[k]);
      if (i % 2 === 0) { const rig = shuf(ok(R.ag)).slice(0, 3), fejl = shuf([...ok(R.ant), ...shuf(Object.keys(ENKELT).filter(x => x !== b && x !== R.mod).flatMap(x => ok(roller(x).ag).filter(k => !R.ag.includes(k)))).slice(0, 6)].filter((k, j, a) => a.indexOf(k) === j && !R.ag.includes(k) && !R.syn.includes(k))).slice(0, 6 - rig.length); return { t: 'multi', b, rig, valg: shuf([...rig, ...fejl]) }; }
      const roll = shuf([['ag', ok(R.ag)], ['syn', ok(R.syn)], ['ant', ok(R.ant)]].filter(r => r[1].length))[0]; return { t: 'rolle', b, k: shuf(roll[1])[0], rig: roll[0] }; });
    const NM = Object.keys(OB.MUSKLER).filter(k => v.dele[k] && OB.MUSKLER[k].inn && Object.keys(ENKELT).some(b => udfoer(b).includes(k))), alle = [...new Set(Object.values(OB.MUSKLER).map(m => m.inn).filter(Boolean))];
    const N2 = shuf(NM).slice(0, 2).map(k => { const n = OB.MUSKLER[k].inn; return { t: 'nerve', b: Object.keys(ENKELT).find(x => udfoer(x).includes(k)), k, rig: n, valg: shuf([n, ...shuf(alle.filter(x => x !== n)).slice(0, 3)]) }; });
    eks = { Q: [...Q, ...N2], i: 0, p: 0, max: 0, fejl: [] }; stands(); v.stop(); eksSp();
  }
  function eksSp() {
    const e = eks; if (e.i >= e.Q.length) { v.vaelg(null); v.brug(null); v.hele('front'); touch(Math.round(e.p * 3)); track('lektion_faerdig', 'kroppen'); eks = null;
      inf.innerHTML = `<div class="krk">${X}<div class="kvtal">${e.p}/${e.max}</div><h2>${e.p === e.max ? D('Fejlfrit. Du kan din funktionelle anatomi!', 'Flawless. You know your functional anatomy!') : D('Godt gået', 'Nice work')}</h2>${e.fejl.length ? `<p class="mut">${D('Se de her igen:', 'Look at these again:')}</p><div class="krg">${e.fejl.map(b => `<button class="chip" type="button" data-en="${b}">${P(ENKELT[b])}</button>`).join('')}</div>` : ''}<div class="krb"><button class="btn acc" type="button" id="krF">${D('Nye spørgsmål', 'New questions')}</button></div></div>`;
      inf.querySelectorAll('[data-en]').forEach(b => b.onclick = () => enkelt(b.dataset.en, LED[VIS[b.dataset.en][0]].p)); $('#krF').onclick = eksamen; $('#krZ').onclick = start; return; }
    const q = e.Q[e.i], nr = `<div class="eyebrow">${e.i + 1} ${D('af', 'of')} ${e.Q.length}</div>`; op(true); v.vaelg(null); v.brug(null); v.bevaeg(q.b);
    const slut = (ok, pt, mx, hvad) => { e.p += pt; e.max += mx; if (!ok) e.fejl.push(q.b); e.i++; const n = $('#krEN'); n.hidden = false; n.focus({ preventScroll: true }); n.onclick = eksSp; if (hvad) v.brug(hvad); };
    if (q.t === 'nerve') {
      inf.innerHTML = `<div class="krk">${X}${nr}<h2>${D('Hvilken nerve innerverer', 'Which nerve supplies')} ${esc(nv(q.k))}?</h2>${styr()}<p class="small mut">${D('Musklen er markeret på kroppen.', 'The muscle is marked on the body.')}</p><div class="krg">${q.valg.map(n => `<button class="chip" type="button" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div><div class="krb"><button class="btn line" type="button" id="krEN" hidden>${D('Næste', 'Next')}</button></div><div id="krRes" aria-live="polite"></div></div>`;
      styrPaa(); v.brug([q.k]); $('#krZ').onclick = () => { eks = null; luk(); };
      inf.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { const ok = b.dataset.n === q.rig; inf.querySelectorAll('[data-n]').forEach(x => { x.disabled = true; if (x.dataset.n === q.rig) x.classList.add('kra'); else if (x === b) x.classList.add('krn'); });
        $('#krRes').innerHTML = `<p><b>${ok ? D('Rigtigt!', 'Correct!') : D('Ikke helt.', 'Not quite.')}</b> ${esc(nv(q.k))} ${D('får nerve fra', 'is supplied by')} ${esc(q.rig)}${OB.MUSKLER[q.k].rod ? ' (' + esc(OB.MUSKLER[q.k].rod) + ')' : ''}.</p>`; slut(ok, ok ? 1 : 0, 1, [q.k]); });
    } else     if (q.t === 'multi') {
      inf.innerHTML = `<div class="krk">${X}${nr}<h2>${D('Hvilke muskler er agonister i', 'Which muscles are agonists in')} ${esc(P(ENKELT[q.b]).toLowerCase())}?</h2>${styr()}<p class="small mut">${D('Vælg alle, der passer. ', 'Choose all that apply. ')}${q.rig.length} ${D('er rigtige.', 'are correct.')}</p><div class="krg" id="krVg">${q.valg.map(k => `<button class="chip" type="button" data-k="${esc(k)}" aria-pressed="false">${esc(nv(k))}</button>`).join('')}</div><div class="krb"><button class="btn acc" type="button" id="krSv">${D('Svar', 'Answer')}</button><button class="btn line" type="button" id="krEN" hidden>${D('Næste', 'Next')}</button></div><div id="krRes" aria-live="polite"></div></div>`;
      styrPaa(); $('#krZ').onclick = () => { eks = null; luk(); };
      inf.querySelectorAll('#krVg [data-k]').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
      $('#krSv').onclick = () => { const val = [...inf.querySelectorAll('#krVg [data-k]')].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.k), r = val.filter(k => q.rig.includes(k)).length, f = val.length - r, pt = Math.max(0, r - f);
        inf.querySelectorAll('#krVg [data-k]').forEach(b => { b.disabled = true; b.classList.add(q.rig.includes(b.dataset.k) ? 'kra' : 'krn'); }); $('#krSv').hidden = true;
        $('#krRes').innerHTML = `<p><b>${pt === q.rig.length ? D('Rigtigt!', 'Correct!') : D('Næsten', 'Almost')}</b> ${D('Agonisterne er', 'The agonists are')} ${q.rig.map(k => esc(nv(k))).join(', ')}.</p>`; slut(pt === q.rig.length, pt, q.rig.length, q.rig); };
    } else {
      const R = { ag: D('Agonist', 'Agonist'), syn: D('Synergist', 'Synergist'), ant: D('Antagonist', 'Antagonist') }, H = { ag: D('udfører bevægelsen', 'performs the movement'), syn: D('hjælper agonisten', 'assists the agonist'), ant: D('udfører den modsatte bevægelse', 'performs the opposite movement') };
      inf.innerHTML = `<div class="krk">${X}${nr}<h2>${esc(nv(q.k))} ${D('i', 'in')} ${esc(P(ENKELT[q.b]).toLowerCase())}</h2>${styr()}<p class="small mut">${D('Hvilken rolle har musklen?', 'What is the muscle’s role?')}</p><div class="krg">${['ag', 'syn', 'ant'].map(r => `<button class="chip" type="button" data-r="${r}">${R[r]}</button>`).join('')}</div><div class="krb"><button class="btn line" type="button" id="krEN" hidden>${D('Næste', 'Next')}</button></div><div id="krRes" aria-live="polite"></div></div>`;
      styrPaa(); $('#krZ').onclick = () => { eks = null; luk(); };
      inf.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const ok = b.dataset.r === q.rig; inf.querySelectorAll('[data-r]').forEach(x => { x.disabled = true; if (x.dataset.r === q.rig) x.classList.add('kra'); else if (x === b) x.classList.add('krn'); });
        $('#krRes').innerHTML = `<p><b>${ok ? D('Rigtigt!', 'Correct!') : D('Ikke helt.', 'Not quite.')}</b> ${esc(nv(q.k))} ${D('er', 'is')} ${R[q.rig].toLowerCase()}: ${D('den', 'it')} ${H[q.rig]}.</p>`; slut(ok, ok ? 1 : 0, 1, [q.k]); });
    }
  }
  // Kan du finde fem? Muskler og knogler, der kan rammes med en finger.
  const LET = ['trap', 'delt', 'pecmaj', 'lat', 'bic', 'tri', 'gmax', 'rf', 'vasti', 'gas', 'ta', 'scm', 'ra', 'obe', 'sart', 'bf', 'infra', 'b_femur', 'b_tibia', 'b_humerus', 'b_scapula', 'b_clavicula', 'b_patella', 'b_sternum', 'b_oscoxae', 'b_cranium', 'b_radius', 'b_ulna', 'b_fibula', 'gmed', 'serr', 'rhomb', 'brach'];
  function finds() { const F = shuf(LET.filter(k => v.dele[k])).slice(0, 5).sort((a, b) => v.dele[a].lag - v.dele[b].lag); spil = { F, i: 0, ok: 0, klar: false }; stands(); v.stop(); naeste(); }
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
  flytKnap($('#krGr'), () => v);
  app.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { if (v) { v.stop(); v.zoom(+b.dataset.z); } });
  try {
    v = await kropScene($('#krS'), { label: D('Kroppen i 3D. Træk for at dreje, knib for at zoome, tryk på en muskel.', 'The body in 3D. Drag to turn, pinch to zoom, tap a muscle.'), tryk: (k, del) => spil ? k && svar(k) : vis(k, del), pause: () => paus(!v.staar), sprog: en, tid: t => { const r = $('#krT'); if (r && document.activeElement !== r) r.value = t; talt(); }, roert: () => { if (!spil) intro = null; }, trin: nu => intro && intro(nu) });
  } catch (e) { console.error(e); const b = $('#krS'); if (b) b.innerHTML = `<div class="krl">${D('Kroppen kunne ikke hentes. Tjek din forbindelse, og prøv igen.', 'The body could not be loaded. Check your connection and try again.')}</div>`; return; }
  if (!$('#krS')) return; start(); saet(0);
  if (arg && v.dele[decodeURIComponent(arg)]) return vis(decodeURIComponent(arg));
  // Første indtryk: kroppen åbner sig selv én gang, mens den drejer.
  if (!rolig()) { const s = performance.now() + 500; intro = nu => { const x = (nu - s) / 5200; if (x < 0) return; if (x >= 1) { saet(0); intro = null; return; } const y = x < .55 ? x / .55 : x < .68 ? 1 : 1 - (x - .68) / .32; saet(+(3 * (y * y * (3 - 2 * y))).toFixed(3)); }; }
}
