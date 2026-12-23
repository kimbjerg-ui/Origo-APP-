// Origo · Fælles regning til områderne i dybden: led, vinkler og planer. Bruges af dyb-fod.js, dyb-knae.js, dyb-skulder.js, dyb-albue.js og dyb-haand.js.
import { PLAN } from './bevaeg.js?v=3';
export const G = Math.PI / 180, blid = x => x * x * (3 - 2 * x), frem = t => t < .45 ? blid(t / .45) : t < .55 ? 1 : blid((1 - t) / .45), sv = t => Math.sin(t * 2 * Math.PI), L = s => s.split(' ').filter(Boolean);
// Drejning om et punkt: enten om en akse eller med tre vinkler (samme rækkefølge som i bevaeg.js)
export const om = (T, p, a, v) => new T.Matrix4().makeTranslation(...p).multiply(new T.Matrix4().makeRotationAxis(new T.Vector3(...a).normalize(), v * G)).multiply(new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2]));
export const omE = (T, p, x, y, z) => new T.Matrix4().makeTranslation(...p).multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(x * G, y * G, z * G, 'YZX'))).multiply(new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2]));
// LED: navn n, plan p, fortegn s, retninger r, vinkel v, omdrejningspunkt o, akse a og delens yderste punkt e (hver med det led, de følger), punktet der tegner banen m
export const bev = ({ BEV, LED, VIS, stil, planer = {} }) => ({ BEV, LED, VIS, stil: (T, q, J) => { stil(T, q, J); return { aand: 0, pro: [0, 0], akt: 0 }; }, fortegn: id => LED[id].s || 1, PLAN: { ...PLAN, ...planer },
  maal(T, id, q, J) { const l = LED[id], V = ([p, j]) => new T.Vector3(...p).applyMatrix4(J[j]); return { o: V(l.o), a: l.a ? new T.Vector3(...l.a[0]).transformDirection(J[l.a[1]]) : null, e: l.e ? V(l.e) : null, p: V(l.m), v: l.v(q) }; } });
export const X1 = [1, 0, 0], Y1 = [0, 1, 0], Z1 = [0, 0, 1], FE = ['Fleksion|Flexion', 'Ekstension|Extension'], ROT = ['Indadrotation|Internal rotation', 'Udadrotation|External rotation'], AB = ['Abduktion|Abduction', 'Adduktion|Adduction'];
export const FRA = { l: [-1, .22, .28], m: [1, .2, .3], f: [-.2, .12, 1], b: [-.25, .15, -1], o: [-.25, 1, .35], p: [-.05, -1, .28] };
