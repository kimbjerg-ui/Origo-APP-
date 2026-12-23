// Origo · Bevægelser til Kroppen i 3D. Et enkelt skelet med 17 led: 0 bækken, 1 brystkasse, 2 hoved, højre 3 lår 4 underben 5 fod 6 overarm 7 underarm 8 hånd 9 tæer, venstre 10-16.
// Knogler følger ét led. Muskler, der går over et led, fordeles glidende mellem de to sider. Mål er i meter, og højre side har negativt x.
const H = [-.075, .863, -.004], K = [-.074, .455, -.03], A = [-.075, .07, -.037], S = [-.165, 1.385, -.029], E = [-.216, 1.103, -.041], W = [-.267, .866, .01], T = [0, 1.05, -.03], N = [0, 1.47, -.045], P = [0, .9, -.03], Z = [-.09, .02, .062];
export const PRO = { a: [-.234, 1.085, -.028], b: [-.247, .882, -.002] }; // aksen, underarmen drejer om: fra spolebenets hoved til albuebenets nederste ende
const glat = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], prik = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); };
const OA = norm(sub(E, S)), UA = norm(sub(W, E));
const s = x => new Set(x.split(' '));
const FAST = { b_cranium: 2, b_sternum: 1, b_costae: 1, b_cartilagocostalis: 1, b_scapula: 1, b_clavicula: 1, b_oscoxae: 0, b_ossacrum: 0, b_femur: 3, b_tibia: 4, b_fibula: 4, b_talus: 5, b_calcaneus: 5, b_ossatarsi: 5, b_ossametatarsi: 5, b_phalangesfod: 9, b_humerus: 6, b_radius: 7, b_ulna: 7, b_ossacarpi: 8, b_ossametacarpi: 8, b_phalangeshnd: 8 };
const ARM = s('pecmaj lat tmaj tmin supra infra subsc delt corb bic tri brach brrad anc sup prt prq fcr pl fcu fds fdp fpl ecrl ecrb ed ecu apl epb epl thenar hypo addp lumb inteross');
const KROP = s('trap levsc rhomb serr pecmin subcl es multi rot ql splen subocc ra obe obi tabd scm scal longcol ilio');
// Vægte for ét punkt på højre side eller midt i kroppen: [led, vægt] og hvor meget punktet drejer med underarmen.
export function vaegt(key, p) {
  const ud = [], dreje = key === 'b_radius' || (ARM.has(key) && key !== 'b_humerus') || /^b_(ossacarpi|ossametacarpi|phalangeshnd)$/.test(key) ? glat(PRO.a[1], PRO.b[1], p[1]) * (Math.abs(p[0]) > .19 ? 1 : 0) : 0;
  const krop = w => { const t = glat(.95, 1.2, p[1]), h = glat(1.455, 1.56, p[1]) * (Math.abs(p[0]) < .09 ? 1 : 0); ud.push([0, w * (1 - t)], [1, w * t * (1 - h)], [2, w * t * h]); };
  if (key in FAST) return { v: [[FAST[key], 1]], dreje };
  if (key === 'b_patella') return { v: [[3, .5], [4, .5]], dreje };
  if (ARM.has(key)) {
    const d = sub(p, S), t = prik(d, OA), af = Math.hypot(...sub(d, OA.map(x => x * t))), a = glat(-.02, .05, t) * (1 - glat(.045, .12, af)), f = glat(-.028, .028, prik(sub(p, E), UA)) * (a > 0 || p[0] < -.19 ? 1 : 0), h = glat(-.018, .018, prik(sub(p, W), UA)), aa = Math.max(a, f);
    krop(1 - aa); ud.push([6, aa * (1 - f)], [7, aa * f * (1 - h)], [8, aa * f * h]);
  } else if (KROP.has(key) || /Diaphragma|intercost|costal/.test(key) || key.startsWith('b_vertebrae')) {
    const l = key === 'ilio' ? glat(-.03, .05, H[1] - p[1]) : 0; krop(1 - l); if (l) ud.push([3, l]);
  } else { const l = glat(-.06, .055, H[1] - p[1]), k = glat(-.035, .035, K[1] - p[1]), a = glat(-.02, .02, A[1] - p[1]); ud.push([0, 1 - l], [3, l * (1 - k)], [4, l * k * (1 - a)], [5, l * k * a]); }
  const v = ud.filter(x => x[1] > .002).sort((a, b) => b[1] - a[1]).slice(0, 4), sum = v.reduce((n, x) => n + x[1], 0) || 1; return { v: v.map(x => [x[0], x[1] / sum]), dreje };
}
const G = Math.PI / 180, blid = x => x * x * (3 - 2 * x), frem = t => t < .45 ? blid(t / .45) : t < .55 ? 1 : blid((1 - t) / .45), op = t => t < .45;
// Vinkel i siden set fra højre: 0 = lige ned, positiv = fremad
const ang = v => Math.atan2(v[2], -v[1]), yz = v => [0, v[1], v[2]];
function ik(o, m, e, maal, knaek) { // o→m→e skal nå maal. knaek 1: midterleddet peger frem (knæ), -1: tilbage (albue). Giver rotation om x i de to led.
  const u1 = yz(sub(m, o)), u2 = yz(sub(e, m)), l1 = Math.hypot(...u1), l2 = Math.hypot(...u2); let t = yz(sub(maal, o)); const d = Math.max(Math.abs(l1 - l2) + .01, Math.min(l1 + l2 - .0008, Math.hypot(...t))), a = ang(t), c = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)), f1 = a + knaek * c, m2 = [0, -Math.cos(f1) * l1, Math.sin(f1) * l1], e2 = [0, -Math.cos(a) * d, Math.sin(a) * d], f2 = ang(sub(e2, m2)), r1 = -(f1 - ang(u1)), r2 = -(f2 - ang(u2)) - r1; return [r1 / G, r2 / G];
}

// Hver bevægelse: t går 0-1. Giver vinkler i grader. R/L: h hofte [bøj, ud, drej], k knæ, a ankel [op/ned, vip], s skulder [bøj, ud, drej], e albue, w håndled, p drejning af underarmen.
const ben = (h, k, a, t) => ({ h: Array.isArray(h) ? h : [h, 0, 0], k: k || 0, a: Array.isArray(a) ? a : [a || 0, 0], t: t || 0 });
export const BEV = {
  trappe: { sek: 3, syn: [-1, .18, .55], midt: [0, .8, 0], afst: 1.95, trin: true, f: t => {
    const r = .16, d = .28, st = .6, fod = q => { q = q % 1; let y, z, v = 0; if (q < st) { const u = q / st; z = .17 - 2 * d * st * u; y = .07 + 2 * r * st * (1 - u); v = u > .8 ? (u - .8) * 110 : 0; } else { const u = (q - st) / (1 - st), e = blid(u); z = .17 - 2 * d * st * (1 - e); y = .07 + 2 * r * st * glat(0, .75, u) + Math.sin(u * Math.PI) * .07; v = 22 * (1 - glat(0, .5, u)) - 8 * Math.sin(u * Math.PI); } return { y, z: z - .03, v }; };
    const rod = [0, -.045, 0], lav = q => { const f = fod(q), [h, k] = ik(H, K, A, [0, f.y - rod[1], f.z], 1); return ben(h, k, f.v - h - k, -Math.max(0, f.v)); }, sv = Math.sin(t * 2 * Math.PI + .9) * 20;
    return { rod, ryg: [7, sv * .15, 0], hals: [-5, 0, 0], R: { ...lav(t), s: [sv - 4, 4, 0], e: -24, p: 60 }, L: { ...lav(t + .5), s: [-sv - 4, 4, 0], e: -24, p: 60 }, akt: .75 + .25 * Math.sin(t * 4 * Math.PI) }; } },
  kasse: { sek: 4.6, syn: [-1, .12, .6], midt: [0, .8, .05], afst: 1.9, kasse: true, f: t => {
    const q = t < .4 ? blid(t / .4) : t < .5 ? 1 : t < .9 ? blid((.9 - t) / .4) : 0, rod = [0, -.37 * q, -.17 * q], tilt = 40 * q, B = [0, .07 - rod[1], -.037 - rod[2]], tb = drejX(sub(B, P), -tilt).map((x, i) => x + P[i]), [h, k] = ik(H, K, A, tb, 1), be = ben(h, k, -(tilt + h + k)); be.h = [h, 5, 0];
    const ryg = 8 * q, hv = [0, .9 - .57 * q, .31], M = drejX(sub(sub(hv, rod), P), -tilt).map((x, i) => x + P[i]), M2 = drejX(sub(M, T), -ryg).map((x, i) => x + T[i]), [s1, e1] = ik(S, E, W, M2, -1), arm = { s: [s1, 2, 0], e: e1, w: -(tilt + ryg + s1 + e1) - 50, p: 80 };
    return { rod, tilt, ryg: [ryg, 0, 0], hals: [-22 * q, 0, 0], R: { ...be, ...arm }, L: { ...be, ...arm }, kasse: [0, hv[1] - .07, hv[2] + .1], akt: t > .45 && t < .92 ? 1 : .5 }; } },
  arm: { sek: 3.6, syn: [-1, .28, .35], midt: [0, .35, .05], afst: 1.95, gulv: true, f: t => {
    const q = frem(t), h = .53 - .27 * q, fi = Math.asin((h - .125) / 1.315) / G, tilt = 90 - fi, a0 = drejX(sub(A, P), tilt).map((x, i) => x + P[i]), rod = [0,   .115 - a0[1], -.72 - a0[2]], hv = [0, .035, .5], M = drejX(sub(sub(hv, rod), P), -tilt).map((x, i) => x + P[i]), [s1, e1] = ik(S, E, W, M, -1), arm = { s: [s1, 9, 0], e: e1, w: -(tilt + s1 + e1) - 92, p: 165 };
    return { rod, tilt, ryg: [0, 0, 0], hals: [-28, 0, 0], R: { ...ben(0, 0, -20, -62), ...arm }, L: { ...ben(0, 0, -20, -62), ...arm }, akt: op(t) ? .55 : 1 }; } },
  taa: { sek: 3, syn: [-.75, .1, -.75], midt: [0, .42, 0], afst: 1.1, gulv: true, f: t => { const p = 34 * frem(t), B = [0, .012, .065], a = drejX(sub([0, A[1], A[2]], B), p).map((x, i) => x + B[i]), rod = [0, a[1] - A[1], a[2] - A[2] - .0], be = ben(0, 0, p, -p); return { rod, R: be, L: be, akt: op(t) ? 1 : .5 }; } },
  kig: { sek: 5, syn: [0, .12, 1], midt: [0, 1.5, 0], afst: .62, f: t => { const v = Math.sin(t * 2 * Math.PI) * 58; return { ryg: [0, v * .12, 0], hals: [0, v, 0], akt: .9 }; } },
  aande: { sek: 4.4, syn: [-.5, .05, 1], midt: [0, 1.2, 0], afst: .85, f: t => { const u = frem(t); return { aand: u, hals: [-3 * u, 0, 0], akt: op(t) ? 1 : .35 }; } }
};
const enkel = (syn, midt, afst, R, x = {}) => ({ sek: 3.2, syn, midt, afst, f: t => ({ R: R(frem(t)), akt: op(t) ? 1 : .4, ...(x.krop ? x.krop(frem(t)) : {}) }) });
const SIDE = [-1, .08, .45], FOR = [-.2, .06, 1], BAG = [-.3, .08, -1], AM = [-.2, 1.18, .08], BM = [-.06, .52, .08];
Object.assign(BEV, {
  albbuk: enkel(SIDE, AM, .85, q => ({ s: [-6, 3, 0], e: -128 * q })), albstr: enkel(SIDE, AM, .85, q => ({ s: [-6, 3, 0], e: -112 * (1 - q) })),
  pro: enkel(FOR, [-.24, 1, 0], .4, q => ({ e: -80, p: 160 * q })), supi: enkel(FOR, [-.24, 1, 0], .4, q => ({ e: -80, p: 160 * (1 - q) })),
  hbuk: enkel(SIDE, [-.26, .95, .05], .4, q => ({ e: -75, w: -55 * q })), hstr: enkel(SIDE, [-.26, .95, .05], .4, q => ({ e: -75, w: 50 * q })),
  sud: enkel(FOR, [-.32, 1.25, 0], .95, q => ({ s: [0, 82 * q, 0], e: -8 })), sfrem: enkel(SIDE, [-.18, 1.2, .2], .9, q => ({ s: [-85 * q, 3, 0], e: -8 })), sbag: enkel([-1, .08, -.4], [-.2, 1.15, .05], .9, q => ({ s: [-65 + 95 * q, 4, 0], e: -12 })),
  sind: enkel(FOR, [-.2, 1.2, .1], .8, q => ({ s: [0, 6, -45 + 95 * q], e: -90, p: 80 })), sudr: enkel(BAG, [-.22, 1.22, 0], .8, q => ({ s: [0, 6, 45 - 90 * q], e: -90, p: 80 })), sadd: enkel(FOR, [-.3, 1.2, 0], .95, q => ({ s: [-30 * q, 70 * (1 - q), 35 * q], e: -20 })),
  hofop: enkel(SIDE, BM, 1.2, q => ben(-82 * q, 78 * q, 0)), hofbag: enkel([-1, .08, -.55], BM, 1.2, q => ben(-28 + 46 * q, 8, 0), { krop: () => ({ ryg: [4, 0, 0] }) }), hofud: enkel(FOR, BM, 1.2, q => ben([0, 34 * q, 0], 0, 0)), hofind: enkel(FOR, BM, 1.2, q => ben([0, 30 * (1 - q), 0], 0, 0)), hofdrej: enkel(BAG, [-.08, .6, 0], 1, q => ben([0, 0, -34 * q], 75, 0)), 
  knstr: enkel(SIDE, BM, 1.2, q => ben(-70, 88 * (1 - q), 0)), knbuk: enkel([-1, .08, -.5], BM, 1.2, q => ben(-6, 108 * q, 0)),
  fodop: enkel(SIDE, [-.09, .16, 0], .36, q => ben(-4, 6, 22 - 44 * q)), fodind: enkel(FOR, [-.09, .14, 0], .34, q => ben(0, 0, [6, 26 * q])), fodud: enkel(FOR, [-.09, .14, 0], .34, q => ben(0, 0, [6, -22 * q])),
  rygstr: enkel([-1, .08, -.6], [0, 1.2, .1], 1.15, () => ({}), { krop: q => ({ tilt: 0, ryg: [42 * (1 - q), 0, 0] }) }), rygbuk: enkel([-1, .08, .6], [0, 1.2, .1], 1.15, () => ({}), { krop: q => ({ ryg: [40 * q, 0, 0] }) }), rygside: enkel(BAG, [0, 1.2, 0], 1.15, () => ({}), { krop: q => ({ ryg: [0, 0, 24 * q] }) }), rygdrej: enkel([-.4, .15, 1], [0, 1.2, 0], 1.15, () => ({}), { krop: q => ({ ryg: [0, 30 * q, 0] }) }),
  halsbuk: enkel([-1, .08, .5], [0, 1.5, 0], .6, () => ({}), { krop: q => ({ hals: [32 * q, 0, 0] }) }), halsstr: enkel([-1, .08, -.5], [0, 1.5, 0], .6, () => ({}), { krop: q => ({ hals: [28 - 46 * q, 0, 0] }) })
});
// Hvilken bevægelse viser, hvad musklen gør? Muskler uden linje her bevæger skulderbladet, fingrene eller tæerne, og dem kan skelettet ikke vise endnu.
const M = { albbuk: 'bic brach brrad', albstr: 'tri anc', pro: 'prt prq', supi: 'sup', hbuk: 'fcr pl fcu', hstr: 'ecrl ecrb ecu', sud: 'delt supra', sfrem: 'corb', sbag: 'lat tmaj', sind: 'subsc', sudr: 'infra tmin', sadd: 'pecmaj', hofop: 'ilio', hofbag: 'gmax', hofud: 'gmed gmin tfl', hofind: 'addl addb addm grac pect', hofdrej: 'pir gem obtint obtext qf', knstr: 'rf vasti', knbuk: 'bf st sm pop sart', taa: 'gas sol', fodop: 'ta edl ehl', fodind: 'tp', fodud: 'perl perb', rygstr: 'es', rygbuk: 'ra', rygside: 'ql obe obi', rygdrej: 'multi rot', halsbuk: 'longcol', halsstr: 'splen subocc', kig: 'scm', aande: 'x:Diaphragma x:Mm._intercostales_externi scal' };
export const VISER = {}; for (const b in M) for (const k of M[b].split(' ')) VISER[k.startsWith('x:') ? k.replaceAll('_', ' ') : k] = b;
function drejX(v, g) { const c = Math.cos(g * G), q = Math.sin(g * G); return [v[0], v[1] * c - v[2] * q, v[1] * q + v[2] * c]; }
// Vinklerne bliver til 17 matricer (three.Matrix4)
export function stil(T3, pose, J) {
  const om = (m, p, rx, ry, rz) => { const a = new T3.Matrix4().makeTranslation(...p), r = new T3.Matrix4().makeRotationFromEuler(new T3.Euler(rx * G, ry * G, rz * G, 'YZX')), b = new T3.Matrix4().makeTranslation(-p[0], -p[1], -p[2]); return m.clone().multiply(a).multiply(r).multiply(b); };
  const r = pose.rod || [0, 0, 0], m0 = om(new T3.Matrix4().makeTranslation(...r), P, pose.tilt || 0, 0, 0), y = pose.ryg || [0, 0, 0], h = pose.hals || [0, 0, 0]; J[0].copy(m0); J[1].copy(om(m0, T, ...y)); J[2].copy(om(J[1], N, ...h));
  for (const [q, o, sp] of [[pose.R, 3, 1], [pose.L, 10, -1]]) { const l = q || {}, X = p => [p[0] * sp, p[1], p[2]], f = l.h || [0, 0, 0], a = l.a || [0, 0], k = l.s || [0, 0, 0];
    J[o].copy(om(m0, X(H), f[0], f[2] * sp, -f[1] * sp)); J[o + 1].copy(om(J[o], X(K), l.k || 0, 0, 0)); J[o + 2].copy(om(J[o + 1], X(A), a[0], 0, a[1] * sp)); J[o + 3].copy(om(J[1], X(S), k[0], k[2] * sp, -k[1] * sp)); J[o + 4].copy(om(J[o + 3], X(E), l.e || 0, 0, 0)); J[o + 5].copy(om(J[o + 4], X(W), l.w || 0, 0, 0)); J[o + 6].copy(om(J[o + 2], X(Z), l.t || 0, 0, 0)); }
  return { aand: pose.aand || 0, pro: [((pose.R || {}).p || 0) * G, ((pose.L || {}).p || 0) * G], akt: pose.akt ?? 0 };
}
