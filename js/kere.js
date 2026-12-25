// Růže, dýňové šlahouny a rajčata na zahradách sousedů.
import * as THREE from 'three';
import { T, PLODINY, material } from './rpg/tvar.js';
import { KERE } from './sousedi.js';
export function postavKere(scena) {
  const D = { dyne: t => { for (let i = 0; i < 8; i++) t.list(i % 2 ? '#3f7a2a' : '#2f5f24', .32, .28, i * .8, .5, .7, .02, .06, '#79a83f'); t.tyc('#3f7a2a', [-.2, .02, 0], [.3, .03, .2], .011); }, raj: t => PLODINY['rajčata'].zrala(t) };
  ['#c21f33', '#e58aa6', '#f6f1e6'].forEach((c, n) => D['ruze' + n] = t => { for (let i = 0; i < 5; i++) t.tyc('#4a5a2c', [0, 0, 0], [Math.cos(i * 1.26) * .2, .42, Math.sin(i * 1.26) * .2], .009, .006); for (let i = 0; i < 46; i++) { const a = i * 2.4, h = .1 + (i % 23) * .024, r = .08 + .14 * Math.sin(Math.min(1, h * 1.7) * 2.6); for (const g of [t.list(i % 3 ? '#35662a' : '#2a5222', .13, .085, a, .3, .5, h, r, '#5b8f3a')]) void g; } for (let i = 0; i < 9; i++) { const a = i * 2.4 + 1, h = .34 + (i % 4) * .09, x = Math.cos(a) * (.25 - (i % 4) * .04), z = Math.sin(a) * (.25 - (i % 4) * .04); t.koule(c, .036, x, h, z, [1, .85, 1], 9); for (let k = 0; k < 5; k++) t.koule(c, .026, x + Math.cos(k * 1.26) * .026, h - .008, z + Math.sin(k * 1.26) * .026, [1, .7, 1], 7); } });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0); for (const d in D) { const L = KERE.filter(k => k[0] == d); if (!L.length) continue; const t = T(); D[d](t); const im = new THREE.InstancedMesh(t.spoj(), material(), L.length); L.forEach(([, x, y, z, a, s], i) => im.setMatrixAt(i, M.compose(new THREE.Vector3(x, y, z), Q.setFromAxisAngle(Y, a), new THREE.Vector3(s, s, s)))); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); scena.add(im); }
}
