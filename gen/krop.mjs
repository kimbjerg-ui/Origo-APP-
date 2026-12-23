// Bygger 3d/krop.glb af arm.json, ben.json, ryg.glb og skelet.json. Kør: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer, og så node gen/krop.mjs 0.35
import { NodeIO, Document, getBounds } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { quantize, reorder, weld } from '@gltf-transform/functions';
import fs from 'fs';
const R = new URL('../3d/', import.meta.url).pathname;
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const out = new Document(), scene = out.createScene('krop'), buf = out.createBuffer(), mat = out.createMaterial('m');
const RYG = new Set('es multi ql rot splen scal scm obe obi ra tabd longcol subocc'.split(' '));
const src = { skelet: x => x.t === 'b' || /costal/i.test(x.k || x.l), arm: x => x.t === 'm', ben: x => x.t === 'm' || x.t === 'x', ryg: x => (x.t === 'm' && RYG.has(x.k)) || (x.t === 'x' && /Diaphragma|intercostales/.test(x.l)) };
const G = new Map(); let ind = 0, ud = 0;
for (const [n, ok] of Object.entries(src)) {
  const f = R + n + (n === 'ryg' ? '.glb' : '.json');
  const doc = n === 'ryg' ? await io.read(f) : await io.readJSON((() => { const j = JSON.parse(fs.readFileSync(f, 'utf8')); const res = {}; j.buffers.forEach((b, i) => { if (b.uri?.startsWith('data:')) { res['b' + i] = new Uint8Array(Buffer.from(b.uri.split(',')[1], 'base64')); b.uri = 'b' + i; } }); return { json: j, resources: res }; })());
  for (const node of doc.getRoot().listNodes()) {
    const m = node.getMesh(); if (!m) continue;
    let p = node; while (p && !p.getExtras()?.t) p = p.getParentNode();
    const x = p ? p.getExtras() : { t: 'c', l: node.getName() }; if (!ok(x)) continue;
    const M = node.getWorldMatrix(), key = [x.k || `${x.t}:${x.l}`, x.s ? 1 : 0].join('|');
    for (const pr of m.listPrimitives()) {
      const pos = pr.getAttribute('POSITION'), ix = pr.getIndices(), o = G.get(key) || G.set(key, { x, P: [], I: [] }).get(key), base = o.P.length / 3, v = [0, 0, 0];
      for (let i = 0; i < pos.getCount(); i++) { pos.getElement(i, v); for (let r = 0; r < 3; r++) o.P.push(M[r] * v[0] + M[4 + r] * v[1] + M[8 + r] * v[2] + M[12 + r]); }
      const c = ix ? ix.getCount() : pos.getCount(); for (let i = 0; i < c; i++) o.I.push(base + (ix ? ix.getScalar(i) : i));
    }
  }
}
const rat = +process.argv[2] || 0.35;
for (const [key, o] of G) {
  // svejs ens punkter sammen
  const map = new Map(), P = [], re = []; for (let i = 0; i < o.P.length; i += 3) { const k = [0, 1, 2].map(j => Math.round(o.P[i + j] * 2e4)).join(); let q = map.get(k); if (q === undefined) { q = P.length / 3; map.set(k, q); P.push(o.P[i], o.P[i + 1], o.P[i + 2]); } re.push(q); }
  let I = new Uint32Array(o.I.map(i => re[i])).filter(() => true); const T = []; for (let i = 0; i < I.length; i += 3) if (I[i] !== I[i + 1] && I[i + 1] !== I[i + 2] && I[i] !== I[i + 2]) T.push(I[i], I[i + 1], I[i + 2]); I = new Uint32Array(T);
  const F = new Float32Array(P); ind += I.length / 3;
  const bone = o.x.t === 'b', maal = Math.max(300, Math.min(I.length / 3 * (bone ? rat : rat * 1.5), bone ? 9000 : 5000)) * 3 | 0;
  const [S] = MeshoptSimplifier.simplify(I, F, 3, Math.min(Math.floor(maal / 3) * 3, I.length), 0.02); I = S;
  const [rm, uniq] = MeshoptSimplifier.compactMesh(I); const Q = new Float32Array(uniq * 3); rm.forEach((n, i) => { if (n !== 0xffffffff) Q.set(F.subarray(i * 3, i * 3 + 3), n * 3); });
  // bløde normaler
  const N = new Float32Array(Q.length); for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i] * 3, I[i + 1] * 3, I[i + 2] * 3]; const u = [0, 1, 2].map(j => Q[b + j] - Q[a + j]), w = [0, 1, 2].map(j => Q[c + j] - Q[a + j]); const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; for (const q of [a, b, c]) for (let j = 0; j < 3; j++) N[q + j] += n[j]; }
  for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; }
  ud += I.length / 3;
  const prim = out.createPrimitive().setMaterial(mat).setIndices(out.createAccessor().setType('SCALAR').setBuffer(buf).setArray(uniq > 65535 ? I : new Uint16Array(I))).setAttribute('POSITION', out.createAccessor().setType('VEC3').setBuffer(buf).setArray(Q)).setAttribute('NORMAL', out.createAccessor().setType('VEC3').setBuffer(buf).setArray(N));
  scene.addChild(out.createNode(key).setMesh(out.createMesh(key).addPrimitive(prim)).setExtras(o.x));
}
await out.transform(reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 8 }));
out.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
await io.write(R + 'krop.glb', out);
console.log('dele', G.size, 'trekanter før', ind | 0, 'efter', ud | 0, 'MB', (fs.statSync(R + 'krop.glb').size / 1e6).toFixed(2));
console.log([...G].map(([k, o]) => k + (o.x.r ? '*' : '') ).join(' '));
