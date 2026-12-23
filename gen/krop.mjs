// Bygger 3d/krop.glb: én hel krop af arm.json, ben.json, ryg.glb og skelet.json. Kør i en mappe med pakkerne: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer, og så node <repo>/gen/krop.mjs
// 1) Hver del beholder sit navn (attributten _PART og listen "dele" på knuden). 2) Kurver rundes ved at dele kanterne dér, hvor overfladen bøjer. 3) Dele, der kun findes i højre side af en ellers hel knogle (fx kindbenet), spejles med ind.
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { quantize, reorder } from '@gltf-transform/functions';
import fs from 'fs';
const R = new URL('../3d/', import.meta.url).pathname, UD = process.env.UD || R + 'krop.glb', RAA = !!process.env.RAA;
const VM = +(process.env.VM || 16), VB = +(process.env.VB || 20), MM = +(process.env.MM || .007), MB = +(process.env.MB || .004), RUNDER = 3, KNOGLEFEJL = +(process.env.KF || .0006);
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const out = new Document(), scene = out.createScene('krop'), buf = out.createBuffer(), mat = out.createMaterial('m');
const RYG = new Set('es multi ql rot splen scal scm obe obi ra tabd longcol subocc'.split(' '));
const src = { skelet: x => x.t === 'b' || /costal/i.test(x.k || x.l), arm: x => x.t === 'm', ben: x => x.t === 'm' || x.t === 'x', ryg: x => (x.t === 'm' && RYG.has(x.k)) || (x.t === 'x' && /Diaphragma|intercostales/.test(x.l)) };
const G = new Map(); let foer = 0, efter = 0;
// svejs punkter, der ligger samme sted, og fjern tomme trekanter
function svejs(P0, I0) { const map = new Map(), P = [], re = []; for (let i = 0; i < P0.length; i += 3) { const k = [0, 1, 2].map(j => Math.round(P0[i + j] * 2e4)).join(); let q = map.get(k); if (q === undefined) { q = P.length / 3; map.set(k, q); P.push(P0[i], P0[i + 1], P0[i + 2]); } re.push(q); } const I = []; for (let i = 0; i < I0.length; i += 3) { const [a, b, c] = [re[I0[i]], re[I0[i + 1]], re[I0[i + 2]]]; if (a !== b && b !== c && a !== c) I.push(a, b, c); } return { P, I }; }
function normaler(P, I) { const N = new Float64Array(P.length); for (let i = 0; i < I.length; i += 3) { const t = [I[i] * 3, I[i + 1] * 3, I[i + 2] * 3], e = (a, b) => [0, 1, 2].map(j => P[b + j] - P[a + j]), u = e(t[0], t[1]), w = e(t[0], t[2]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1; for (let s = 0; s < 3; s++) { const a = e(t[s], t[(s + 1) % 3]), b = e(t[s], t[(s + 2) % 3]), v = Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / ((Math.hypot(...a) * Math.hypot(...b)) || 1)))); for (let j = 0; j < 3; j++) N[t[s] + j] += n[j] / l * v; } } for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; } return N; }
// Del de kanter, hvor overfladen bøjer mere end VM (muskler) eller VB (knogler) grader. Det nye punkt lægges på kurven mellem de to gamle, så de gamle punkter ikke flyttes.
function rund(P, I, min, vinkel) {
  for (let r = 0; r < RUNDER; r++) {
    const N = normaler(P, I), M = new Map(), g = Math.cos(vinkel * Math.PI / 180), nyt = [];
    const midt = (a, b) => { const k = a < b ? a * 4194304 + b : b * 4194304 + a; if (M.has(k)) return M.get(k); const A = a * 3, B = b * 3, c = N[A] * N[B] + N[A + 1] * N[B + 1] + N[A + 2] * N[B + 2], d = [P[B] - P[A], P[B + 1] - P[A + 1], P[B + 2] - P[A + 2]]; let v = -1; if (c < g && c > -.3 && Math.hypot(...d) > min) { const m = [0, 1, 2].map(j => (P[A + j] + P[B + j]) / 2), h = q => (m[0] - P[q]) * N[q] + (m[1] - P[q + 1]) * N[q + 1] + (m[2] - P[q + 2]) * N[q + 2], ha = h(A), hb = h(B); v = P.length / 3; for (let j = 0; j < 3; j++) P.push(m[j] - .27 * (ha * N[A + j] + hb * N[B + j])); } M.set(k, v); return v; };
    for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i], I[i + 1], I[i + 2]], x = midt(a, b), y = midt(b, c), z = midt(c, a), n = (x >= 0) + (y >= 0) + (z >= 0);
      if (!n) nyt.push(a, b, c); else if (n === 3) nyt.push(a, x, z, x, b, y, z, y, c, x, y, z);
      else if (n === 1) { if (x >= 0) nyt.push(a, x, c, x, b, c); else if (y >= 0) nyt.push(a, b, y, a, y, c); else nyt.push(a, b, z, z, b, c); }
      else if (x < 0) nyt.push(z, y, c, a, b, y, a, y, z); else if (y < 0) nyt.push(a, x, z, x, b, c, x, c, z); else nyt.push(x, b, y, a, x, y, a, y, c); }
    if (nyt.length === I.length) break; I = nyt;
  } return { P, I };
}
for (const [n, ok] of Object.entries(src)) {
  const doc = n === 'ryg' ? await io.read(R + 'ryg.glb') : await io.readJSON((() => { const j = JSON.parse(fs.readFileSync(R + n + '.json', 'utf8')), res = {}; j.buffers.forEach((b, i) => { if (b.uri?.startsWith('data:')) { res['b' + i] = new Uint8Array(Buffer.from(b.uri.split(',')[1], 'base64')); b.uri = 'b' + i; } }); return { json: j, resources: res }; })());
  for (const node of doc.getRoot().listNodes()) {
    const m = node.getMesh(); if (!m) continue; let p = node; while (p && !p.getExtras()?.t) p = p.getParentNode();
    const x = p ? p.getExtras() : { t: 'c', l: node.getName() }; if (!ok(x)) continue;
    const M = node.getWorldMatrix(), P0 = [], I0 = [];
    for (const pr of m.listPrimitives()) { const pos = pr.getAttribute('POSITION'), ix = pr.getIndices(), base = P0.length / 3, v = [0, 0, 0]; for (let i = 0; i < pos.getCount(); i++) { pos.getElement(i, v); for (let r = 0; r < 3; r++) P0.push(M[r] * v[0] + M[4 + r] * v[1] + M[8 + r] * v[2] + M[12 + r]); } const c = ix ? ix.getCount() : pos.getCount(); for (let i = 0; i < c; i++) I0.push(base + (ix ? ix.getScalar(i) : i)); }
    let { P, I } = svejs(P0, I0); foer += I.length / 3; const ben = x.t === 'b' || x.t === 'c';
    if (ben) { const F = new Float32Array(P), [S] = MeshoptSimplifier.simplify(new Uint32Array(I), F, 3, 3 * Math.max(120, I.length / 3 * .12 | 0), KNOGLEFEJL, ['ErrorAbsolute']); I = [...S]; }
    ({ P, I } = rund(P, I, ben ? MB : MM, ben ? VB : VM));
    const i2 = new Uint32Array(I), [rm, uniq] = MeshoptSimplifier.compactMesh(i2); const Q = new Float64Array(uniq * 3); rm.forEach((q, i) => { if (q !== 0xffffffff) for (let j = 0; j < 3; j++) Q[q * 3 + j] = P[i * 3 + j]; }); I = [...i2]; P = [...Q];
    let mx = -9, mi = 9; for (let i = 0; i < P.length; i += 3) { mx = Math.max(mx, P[i]); mi = Math.min(mi, P[i]); }
    const enside = /\.r\.?$/.test(node.getName()) || mx < 0; // findes kun i højre side
    const key = `${x.k || `${x.t}:${x.l}`}|${x.s ? 1 : 0}`; (G.get(key) || G.set(key, { x, D: [] }).get(key)).D.push({ n: x.l, P, I, N: normaler(P, I), enside });
  }
}
for (const [key, o] of G) {
  const alle = o.D.every(d => d.enside), P = [], N = [], I = [], A = [], dele = []; // alle dele i højre side: spejles i appen. Ellers lægges spejlingen med i filen.
  for (const d of o.D) {
    const nr = dele.length, b = [9, 9, 9, -9, -9, -9]; for (let i = 0; i < d.P.length; i++) { b[i % 3] = Math.min(b[i % 3], d.P[i]); b[3 + i % 3] = Math.max(b[3 + i % 3], d.P[i]); } dele.push({ n: d.n, b: b.map(q => +q.toFixed(4)) });
    for (const s of !alle && d.enside ? [1, -1] : [1]) { const base = P.length / 3; for (let i = 0; i < d.P.length; i += 3) { P.push(d.P[i] * s, d.P[i + 1], d.P[i + 2]); N.push(d.N[i] * s, d.N[i + 1], d.N[i + 2]); A.push(nr); } for (let i = 0; i < d.I.length; i += 3) s > 0 ? I.push(base + d.I[i], base + d.I[i + 1], base + d.I[i + 2]) : I.push(base + d.I[i], base + d.I[i + 2], base + d.I[i + 1]); }
  }
  efter += I.length / 3 * (alle ? 2 : 1); const n = P.length / 3, acc = (t, a) => out.createAccessor().setType(t).setBuffer(buf).setArray(a);
  const prim = out.createPrimitive().setMaterial(mat).setIndices(acc('SCALAR', n > 65535 ? new Uint32Array(I) : new Uint16Array(I))).setAttribute('POSITION', acc('VEC3', new Float32Array(P))).setAttribute('NORMAL', acc('VEC3', new Float32Array(N)));
  if (dele.length > 1) prim.setAttribute('_PART', acc('SCALAR', new Uint16Array(A)));
  const { t, k, l, s } = o.x; scene.addChild(out.createNode(key).setMesh(out.createMesh(key).addPrimitive(prim)).setExtras({ t, k, l, s, r: alle ? 1 : 0, dele }));
}
await out.transform(reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 10, pattern: /^(POSITION|NORMAL)$/ }));
if (!RAA) out.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
await io.write(UD, out);
{ let b = 0, m = 0; for (const o of G.values()) for (const d of o.D) o.x.t === 'b' || o.x.t === 'c' ? b += d.I.length / 3 : m += d.I.length / 3; console.log('knogler', b | 0, 'muskler', m | 0); }
console.log('grupper', G.size, 'dele', [...G.values()].reduce((n, o) => n + o.D.length, 0), 'trekanter i kilden', foer | 0, 'i hele kroppen', efter | 0, 'MB', (fs.statSync(UD).size / 1e6).toFixed(2));
