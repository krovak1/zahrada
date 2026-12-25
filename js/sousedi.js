// Dva sousední domy ve stylu našeho: bílá omítka, cihlové pasy, tmavá taška, hnědá okna. Vymyšlené, jen zvenku.
import * as THREE from 'three';
import { V } from './stavba.js';
export const DOM_A = { x: -47, z: 6, y: .1 }, DOM_B = { x: 31, z: 43, y: .1 }, STANEK = { x: 21.5, z: 30.6 };
// rovné plochy v terénu: x, z, poloměr rovný, poloměr přechodu, výška
export const ROVNO = [[DOM_A.x, DOM_A.z + 1, 13, 24, 0], [DOM_B.x, DOM_B.z - 1, 14, 25, 0], [STANEK.x, STANEK.z, 3.5, 8, -.05]];
export const KERE = []; // keře sázené až ve scéně: druh, x, y, z, otočení, velikost
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

export function postavSousedy(S) {
  S.patro = 3; const add = S.add;
  // místní soustava domu: průčelí míří na +z, u = doprava při pohledu zvenku na průčelí
  const skupina = (D, otoc, f) => { const M = new THREE.Matrix4().makeRotationY(otoc ? Math.PI : 0).setPosition(D.x, D.y, D.z), n = ['kolize', 'kvadry', 'plochy'].map(k => S[k].length), s = otoc ? -1 : 1; S.add = (m, g, w) => add.call(S, m, g, w ? M.clone().multiply(w) : M.clone(), false); f(); delete S.add;
    S.kolize.slice(n[0]).forEach(q => { q.ax = q.ax * s + D.x; q.bx = q.bx * s + D.x; q.az = q.az * s + D.z; q.bz = q.bz * s + D.z; });
    S.kvadry.slice(n[1]).forEach(q => { const a = [q.x0 * s + D.x, q.x1 * s + D.x].sort((p, r) => p - r), b = [q.z0 * s + D.z, q.z1 * s + D.z].sort((p, r) => p - r);[q.x0, q.x1] = a;[q.z0, q.z1] = b; q.y0 += D.y; q.y1 += D.y; });
    S.plochy.slice(n[2]).forEach(q => { q.poly = q.poly.map(([a, b]) => [a * s + D.x, b * s + D.z]); q.y += D.y; }); };
  const b = (m, x0, x1, y0, y1, z0, z1, o) => S.box(m, x0, x1, y0, y1, z0, z1, o);
  // obvodová zeď s okny; okna [střed, šířka, y0, y1, dveře?]
  const zed = (a, c, h, okna, mat = 'omitka', o = {}) => { const m = S.zed(mat, a, c, .3, -.4, h, okna.map(([s, w, y0, y1, d]) => ({ s0: s - w / 2, s1: s + w / 2, y0: d ? -.4 : y0, y1 })), { posun: 0, kolize: !o.bezK, lomy: o.lomy }); for (const [s, w, y0, y1, d, cih] of okna) { if (d) { S.lok('dvereV', m, s - w / 2, s + w / 2, 0, y1, .08, .15); for (let i = 0; i < 5; i++) S.lok('okno', m, s - w / 2 + .1, s + w / 2 - .1, .3 + i * .36, .31 + i * .36, .15, .156); S.lok('kov', m, s + w / 2 - .14, s + w / 2 - .11, .9, 1.25, .16, .2); S.lok('beton', m, s - w / 2 - .3, s + w / 2 + .3, -.4, .0, .15, 1.0); } else { S.okno(m, s - w / 2, s + w / 2, y0, y1, .14, 'okno', { stred: w > 1.1 }); S.lok('cerna', m, s - w / 2 + .05, s + w / 2 - .05, y0 + .05, y1 - .05, .02, .04); S.lok('bilak', m, s - w / 2 + .07, s - w / 2 + w * .24, y0 + .08, y1 - .07, .05, .06); S.lok('bilak', m, s + w / 2 - w * .24, s + w / 2 - .07, y0 + .08, y1 - .07, .05, .06); S.lok('kamen', m, s - w / 2 - .06, s + w / 2 + .06, y0 - .05, y0, .1, .36); if (cih) S.lok('cihla', m, s - w / 2 - .02, s + w / 2 + .02, -.05, y0 - .05, .148, .185); } } return m; };
  // sedlová střecha: hřeben podél x, taška ve stupňovitých řadách
  const strecha = (x0, x1, z0, z1, y, vys, pr = .5) => { const zs = (z0 + z1) / 2, d = (z1 - z0) / 2 + pr, sk = Math.atan2(vys, (z1 - z0) / 2), L = d / Math.cos(sk), n = Math.round(L / .34), hy = y + vys; for (const s of [-1, 1]) { const W = new THREE.Matrix4().makeTranslation(0, hy, zs).multiply(new THREE.Matrix4().makeRotationX(s * sk)); const p = (m, a, c, u0, u1, h0, h1, sikmo = 0) => { const g = new THREE.BoxGeometry(c - a, h1 - h0, u1 - u0); g.translate(0, 0, 0); if (sikmo) g.rotateX(s * -sikmo); g.translate((a + c) / 2, (h0 + h1) / 2, s * (u0 + u1) / 2); S.add(m, g, W); }; p('srubLem', x0 - pr, x1 + pr, 0, L, -.03, 0); for (let i = 0; i < n; i++) p('taska', x0 - pr - .02, x1 + pr + .02, i * L / n - .02, (i + 1) * L / n + .03, .02, .055, -.09); p('okno', x0 - pr - .03, x0 - pr, -.02, L, -.14, .06); p('okno', x1 + pr, x1 + pr + .03, -.02, L, -.14, .06); const e = new THREE.CylinderGeometry(.065, .065, x1 - x0 + 2 * pr, 10, 1, true, 0, Math.PI); e.rotateZ(Math.PI / 2); e.rotateX(Math.PI / 2); e.translate((x0 + x1) / 2, hy - Math.sin(sk) * L - .02, zs + s * (Math.cos(sk) * L + .05)); S.add('okapC', e); } const h = new THREE.CylinderGeometry(.1, .1, x1 - x0 + 2 * pr, 10); h.rotateZ(Math.PI / 2); h.translate((x0 + x1) / 2, hy + .04, zs); S.add('taska', h); };
  const komin = (x, z, y0, y1) => { b('cihla', x - .28, x + .28, y0, y1, z - .28, z + .28); b('beton', x - .34, x + .34, y1, y1 + .08, z - .34, z + .34); };
  const plot = (body, lat = 'srubLem') => { for (let i = 1; i < body.length; i++) { const [ax, az] = body[i - 1], [bx, bz] = body[i], l = Math.hypot(bx - ax, bz - az), m = S.osa([ax, az], [bx, bz], 0), n = Math.round(l / .16); for (let k = 0; k < n; k++) S.lok(lat, m, k * l / n + .02, k * l / n + .115, .02, .98 + .06 * Math.sin(k * 2.1), .02, .042); for (const y of [.28, .72]) S.lok(lat, m, 0, l, y, y + .07, -.03, .02); for (let k = 0; k <= Math.round(l / 2.2); k++) { const s = k * l / Math.round(l / 2.2); S.lok('okno', m, s - .045, s + .045, -.3, 1.05, -.12, -.03); } S.kolize.push({ ax, az, bx, bz, r: .05, y0: -.5, y1: 1.1 }); } };
  const cesta = (x0, x1, z0, z1) => { b('dlazba', x0, x1, -.3, .02, z0, z1); S.plochy.push({ poly: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y: .02 }); };
  const r = rng(91);

  /* ---- A: Vomáčkovi. Delší přízemní dům s podkrovím, dřevěné štíty, kůlna, hromada dříví ---- */
  skupina(DOM_A, false, () => {
    const x0 = -5.2, x1 = 5.2, z0 = -3.8, z1 = 3.8, h = 2.75, v = 3.5; b('beton', x0 - .22, x1 + .22, -.9, 0, z0 - .22, z1 + .22);
    zed([x0, z1], [x1, z1], h, [[1.6, 1.3, .85, 2.2, 0, 1], [3.6, 1.3, .85, 2.2, 0, 1], [5.6, 1.05, 0, 2.15, 1], [8.0, 1.6, .85, 2.2, 0, 1]]); zed([x1, z0], [x0, z0], h, [[2, 1.2, .9, 2.2], [5.2, 1.2, .9, 2.2], [8.4, 1.2, .9, 2.2]]);
    const st = (x, z) => h + v * (1 - Math.abs(z) / 3.8), lom = { lomy: [3.8] };
    zed([x1, z1], [x1, z0], st, [[2.2, 1.1, .9, 2.2, 0, 1], [5.6, 1.1, .9, 2.2, 0, 1], [3.8, 1.1, 3.3, 4.5]], 'omitka', lom); zed([x0, z0], [x0, z1], st, [[3.8, 1.1, 3.3, 4.5]], 'omitka', lom);
    for (const [x, s] of [[x1, 1], [x0, -1]]) for (let i = 0; i < 38; i++) { const z = -3.6 + i * .195, t = st(0, z) - .1; if (t - 2.95 < .1) continue; if (Math.abs(z) < .75) { b('srubVen', Math.min(x + s * .15, x + s * .18), Math.max(x + s * .15, x + s * .18), 4.55, t, z - .09, z + .09); b('srubVen', Math.min(x + s * .15, x + s * .18), Math.max(x + s * .15, x + s * .18), 2.9, 3.2, z - .09, z + .09); } else b('srubVen', Math.min(x + s * .15, x + s * .18), Math.max(x + s * .15, x + s * .18), 2.9, t, z - .09, z + .09); }
    strecha(x0, x1, z0, z1, h, v); komin(-2.6, -.8, 4.6, 7.1);
    // závětří nad vchodem, lavička, dvorek
    for (const x of [-.6, 1.4]) b('okno', x, x + .12, 0, 2.35, 5.2, 5.32); b('okno', -.7, 1.62, 2.35, 2.47, 3.9, 5.4); b('taska', -.85, 1.77, 2.47, 2.53, 3.85, 5.55); cesta(-.5, 1.4, 3.95, 12.6); cesta(3.4, 6.6, 4.6, 12.6);
    b('srubLem', -4.2, -2.4, .42, .47, 4.15, 4.6); for (const x of [-4.1, -2.6]) b('srubLem', x, x + .1, 0, .42, 4.2, 4.55);
    // kůlna s dřívím
    b('beton', 7.4, 10.8, -.5, .02, -3.6, -.4); for (const [a, c, p, q] of [[7.5, 10.7, -3.5, -3.44], [7.5, 7.56, -3.5, -.6], [10.64, 10.7, -3.5, -.6]]) b('srubVen', a, c, 0, 2.3, p, q, { k: 1 }); { const g = new THREE.BoxGeometry(3.7, .05, 3.6); g.rotateX(.12); S.add('plechM', g, new THREE.Matrix4().makeTranslation(9.1, 2.42, -2)); } for (let i = 0; i < 16; i++) for (let j = 0; j < 9; j++) { const g = new THREE.CylinderGeometry(.075 + r() * .025, .08, .45, 8); g.rotateX(Math.PI / 2); S.add('kulatina', g, new THREE.Matrix4().makeTranslation(7.75 + i * .18 + (j % 2) * .09, .1 + j * .155, -3.15)); }
    // záhon s dýněmi a strašák
    b('puda', -9.8, -6.6, -.1, .06, -2.6, 3.4); for (let i = 0; i < 16; i++) KERE.push(['dyne', DOM_A.x - 9.4 + r() * 2.5, DOM_A.y + .05, DOM_A.z - 2.2 + r() * 5.2, r() * 6, .9 + r() * .5]); for (const [x, z, s] of [[-9, -1.6, .8], [-7.6, -.6, 1], [-8.6, 1.2, .9], [-7.2, 2.4, .7]]) dyne(x, z, s);
    b('kulatina', -8.24, -8.16, 0, 1.8, .26, .34); b('kulatina', -8.9, -7.5, 1.35, 1.42, .27, .33); b('zavar', -8.5, -7.9, .75, 1.45, .2, .42, { r: .06 }); S.cyl('platnoS', .17, .15, .26, -8.2, 1.64, .3, { n: 14 }); S.cyl('cernak', .3, .3, .02, -8.2, 1.78, .3, { n: 18 }); S.cyl('cernak', .15, .17, .18, -8.2, 1.87, .3, { n: 18 });
    plot([[-.7, 12.6], [-10.6, 12.6], [-10.6, -6], [11.6, -6], [11.6, 12.6], [6.7, 12.6]]); plot([[1.6, 12.6], [3.3, 12.6]]);
    S.kvadry.push({ x0: x0 - .15, x1: x1 + .15, y0: -1, y1: 6, z0: z0 - .15, z1: z1 + .15 });
  });
  function dyne(x, z, s) { for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9, g = new THREE.SphereGeometry(.13 * s, 8, 7); g.scale(1, 1.45, 1.05); S.add('dyneM', g, new THREE.Matrix4().makeTranslation(x + Math.cos(a) * .13 * s, .06 + .18 * s, z + Math.sin(a) * .13 * s)); } S.cyl('kulatina', .015, .025, .1, x, .06 + .4 * s, z); }

  /* ---- B: paní Růžičková. Menší dům s hřebenem kolmo na silnici, růže, skleník, starý úl ---- */
  skupina(DOM_B, true, () => {
    const x0 = -4, x1 = 4, z0 = -4.4, z1 = 4.4, h = 2.65, v = 3.2; b('beton', x0 - .22, x1 + .22, -.9, 0, z0 - .22, z1 + .22);
    zed([x0, z1], [x1, z1], h, [[1.5, 1.3, .85, 2.15, 0, 1], [4.1, 1.05, 0, 2.15, 1], [6.5, 1.3, .85, 2.15, 0, 1]]); zed([x1, z0], [x0, z0], h, [[2, 1.2, .9, 2.15], [6, 1.2, .9, 2.15]]);
    const st = (x, z) => h + v * (1 - Math.abs(z) / 4.4); zed([x1, z1], [x1, z0], st, [[2, 1.1, .85, 2.15, 0, 1], [6.8, 1.1, .85, 2.15, 0, 1], [4.4, 1.2, 3.1, 4.3]], 'omitka', { lomy: [4.4] }); zed([x0, z0], [x0, z1], st, [[4.4, 1.2, 3.1, 4.3], [2, 1.1, .85, 2.15, 0, 1]], 'omitka', { lomy: [4.4] });
    strecha(x0, x1, z0, z1, h, v); komin(1.6, -1, 4.6, 6.8);
    // vikýř nad vchodem
    { const m = S.osa([-1.1, 3.3], [1.1, 3.3], 0); S.zed('omitka', [-1.1, 3.3], [1.1, 3.3], .2, 3.0, 4.55, [{ s0: .55, s1: 1.65, y0: 3.35, y1: 4.35 }], { kolize: false }); S.okno(m, .55, 1.65, 3.35, 4.35, .06, 'okno', { stred: 1 }); S.lok('cerna', m, .6, 1.6, 3.4, 4.3, -.05, -.03); for (const x of [-1.1, 1.0]) b('omitka', x, x + .1, 3.0, 4.55, 1.2, 3.3); { const g = new THREE.BoxGeometry(2.7, .07, 2.7); g.rotateX(.14); S.add('taska', g, new THREE.Matrix4().makeTranslation(0, 4.72, 2.35)); } }
    cesta(-.4, .75, 4.6, 13); b('taska', -.95, 1.25, 2.5, 2.56, 4.5, 5.7); for (const x of [-.8, 1.02]) b('okno', x, x + .08, 1.9, 2.5, 4.55, 5.5);
    // růžové záhony
    for (const [a, c] of [[-3.9, -.8], [1.2, 3.9]]) { b('puda', a, c, -.1, .05, 4.75, 5.6); for (let i = 0; i < 9; i++) { const x = a + .25 + (c - a - .5) * i / 8; KERE.push(['ruze' + i % 3, DOM_B.x - x, DOM_B.y + .04, DOM_B.z - 5.15 - (i % 2) * .15, r() * 6, .9 + r() * .3]); } }
    // skleník
    { const a = 6, c = 9, p = -3.4, q = .6; b('beton', a - .1, c + .1, -.3, .1, p - .1, q + .1); for (const x of [a, (a + c) / 2, c]) for (const z of [p, q]) b('bilak', x - .03, x + .03, .1, 2.0, z - .03, z + .03); for (const [m, X0, X1, Z0, Z1] of [['sklo', a, c, p - .01, p + .01], ['sklo', a, c, q - .01, q + .01], ['sklo', a - .01, a + .01, p, q], ['sklo', c - .01, c + .01, p, q]]) b(m, X0, X1, .1, 2.0, Z0, Z1); for (const s of [-1, 1]) { const g = new THREE.BoxGeometry(1.75, .02, q - p + .1); g.rotateZ(-s * .5); S.add('sklo', g, new THREE.Matrix4().makeTranslation((a + c) / 2 + s * .77, 2.4, (p + q) / 2)); } b('bilak', (a + c) / 2 - .03, (a + c) / 2 + .03, 2.78, 2.84, p, q); for (let i = 0; i < 6; i++) { KERE.push(['raj', DOM_B.x - (a + .5 + (i % 3)), DOM_B.y + .1, DOM_B.z - (p + .9 + Math.floor(i / 3) * 2), r() * 6, 1.4]); } S.kvadry.push({ x0: a, x1: c, y0: -.3, y1: 2.4, z0: p, z1: q }); }
    // starý prázdný úl po dědovi
    b('srubVen', -7.2, -6.6, .3, .85, 1.2, 1.75); b('plechS', -7.26, -6.54, .85, .9, 1.14, 1.81); b('klink2', -7.1, -6.7, -.1, .3, 1.3, 1.65);
    plot([[-.6, 13], [-8.8, 13], [-8.8, -6.4], [10.2, -6.4], [10.2, 13], [.95, 13]], 'bilak');
    S.kvadry.push({ x0: x0 - .15, x1: x1 + .15, y0: -1, y1: 6, z0: z0 - .15, z1: z1 + .15 });
  });

  /* ---- stánek u cesty ---- */
  S.add = (m, g, w) => add.call(S, m, g, w, false);
  { const { x, z } = STANEK, y = -.05; b('srubLem', x - 1.6, x + 1.6, y - .3, y + .06, z - .9, z + .9); b('srubVen', x - 1.5, x + 1.5, y + .06, y + .95, z - .75, z - .68); b('srubLem', x - 1.6, x + 1.6, y + .95, y + 1.0, z - .95, z - .3); for (const X of [x - 1.5, x + 1.42]) for (const Z of [z - .75, z + .72]) b('okno', X, X + .08, y, y + 2.3, Z, Z + .08); b('srubVen', x - 1.5, x + 1.5, y + .06, y + 2.2, z + .74, z + .8); for (let i = 0; i < 10; i++) { const g = new THREE.BoxGeometry(.35, .03, 2.4); g.rotateX(-.22); S.add(i % 2 ? 'skluz' : 'bilak', g, new THREE.Matrix4().makeTranslation(x - 1.575 + i * .35, y + 2.42, z - .1)); }
    const B = ['skluz', 'oranz', 'zelenak', 'zlutak']; for (let i = 0; i < 4; i++) { const X = x - 1.15 + i * .75; b('borovice', X - .3, X + .3, y + 1.0, y + 1.12, z - .88, z - .42); for (let k = 0; k < 14; k++) { const g = new THREE.IcosahedronGeometry(.05, 1); S.add(B[i], g, new THREE.Matrix4().makeTranslation(X - .22 + (k % 5) * .11, y + 1.13 + (k > 9 ? .06 : 0), z - .8 + Math.floor(k / 5) * .13)); } } for (let i = 0; i < 6; i++) { S.cyl('med', .045, .045, .11, x - 1.2 + i * .16, y + 1.66, z + .6); S.cyl('zlutak', .047, .047, .02, x - 1.2 + i * .16, y + 1.725, z + .6); } b('srubLem', x - 1.4, x + 1.4, y + 1.58, y + 1.61, z + .5, z + .74);
    b('srubLem', x - 1.0, x + 1.0, y + .06, y + .28, z - .1, z + .7); S.plochy.push({ poly: [[x - 1, z - .1], [x + 1, z - .1], [x + 1, z + .7], [x - 1, z + .7]], y: y + .28 });
    S.kvadry.push({ x0: x - 1.6, x1: x + 1.6, y0: -.5, y1: 1.1, z0: z - .95, z1: z - .3 }, { x0: x - 1.6, x1: x + 1.6, y0: -.5, y1: 2.2, z0: z + .7, z1: z + .85 }); }
  delete S.add; S.patro = 0;
}
