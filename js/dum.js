// Dům podle půdorysů: x 0–7,38 (zleva doprava), z 0–8,38 (terasa -> vchod), y = 0 podlaha přízemí.
import * as THREE from 'three';
import { V } from './stavba.js';
export const P2 = 2.85, STROP = 2.55, L = 7.38, H = 8.38;
const zz = z => Math.min(z, H - z);
export const podhled = z => 3.5 + .9 * zz(z);       // spodní líc šikminy
const bedneni = z => 3.66 + .9 * zz(z);             // spodní líc bednění / horní líc zdí
const K = Math.sqrt(1 + .81);

export function postavDum(S) {
  /* ---------- PŘÍZEMÍ ---------- */
  S.patro = 0;
  const T0 = -.18;
  // základová deska a podlahy
  S.deska('beton', [[.05, .05], [L - .05, .05], [L - .05, 2.55], [8.08, 2.55], [8.08, 5.83], [L - .05, 5.83], [L - .05, H - .05], [.05, H - .05]], -.3, -.012);
  const obrys = [[0, 0], [L, 0], [L, 2.5], [8.13, 2.5], [8.13, 5.88], [L, 5.88], [L, H], [0, H]];
  S.deska('podlaha', [[.3, .3], [7.2, .3], [7.2, 2.8], [7.9, 2.8], [7.9, 5.6], [4.5, 5.6], [4.5, 8.2], [.3, 8.2]], -.012, 0);
  S.deska('obklad', [[4.5, 5.6], [7.1, 5.6], [7.1, 8.1], [4.5, 8.1]], -.012, .002);
  S.plochy.push({ poly: obrys, y: 0 });
  const vnejsi = (a, b, otv, top = 2.7, o = {}) => { // vnější omítka + vnitřní vrstva
    const m = S.zed('omitka', a, b, .30, T0, 2.7, otv, { posun: .15, kolize: false, ...o }); S.patro = 1; S.zed('omitka', a, b, .30, 2.7, top, [], { posun: .15, kolize: false }); S.patro = 0;
    return m;
  };
  const eav = 3.71, ot = (s0, s1, y0, y1) => ({ s0, s1, y0, y1 });
  // Směr stěn volen tak, aby lokální +z mířilo dovnitř domu.
  // terasa: z=0, směr -x→... osa: X=(1,0,0) => Z=(0,0,1) dovnitř
  const teras = [ot(1.18, 2.04, .06, 2.3), ot(2.96, 4.44, T0, 2.3), ot(5.32, 6.18, .06, 2.3)];
  let m = vnejsi([0, 0], [L, 0], teras, eav);
  const terI = teras.map(h => ({ s0: h.s0 - .46, s1: h.s1 - .46, y0: h.y0 < 0 ? 0 : h.y0, y1: h.y1 }));
  S.zed('malba', [.46, .30], [6.92, .30], .16, 0, STROP, terI, { posun: .08, lista: 1, kt: .5 });
  S.kolize.push({ ax: 0, az: .2, bx: 2.96, bz: .2, r: .2, y0: 0, y1: 2.6 }, { ax: 4.44, az: .2, bx: L, bz: .2, r: .2, y0: 0, y1: 2.6 });
  S.okno(m, 1.18, 2.04, .06, 2.3, .16); S.okno(m, 5.32, 6.18, .06, 2.3, .16);
  S.lok('dlazba', m, 2.96, 4.44, T0, 0, 0, .3); S.lok('okno', m, 2.96, 4.44, 2.24, 2.3, .12, .2);
  // cihelné obklady u terasy
  const cih = [ot(1.18, 2.04, .06, 2.3), ot(2.96, 4.44, T0 - .01, 2.3), ot(5.32, 6.18, .06, 2.3)].map(h => ({ ...h, s0: h.s0 - .5, s1: h.s1 - .5 }));
  S.zed('cihla', [.5, 0], [6.7, 0], .03, T0, 2.36, cih, { posun: -.015, kolize: false });
  // vchodová stěna: z=H, směr (-x) => Z=(0,0,-1) dovnitř
  const fx = x => L - x, front = [ot(fx(1.92), fx(.95), .95, 2.2), ot(fx(4.44), fx(2.96), T0, 2.2), ot(fx(6.44), fx(5.44), .95, 2.2)];
  m = vnejsi([L, H], [0, H], front, eav);
  S.zed('malba', [6.92, H - .3], [.46, H - .3], .16, 0, STROP, front.map(h => ({ ...h, s0: h.s0 - .46, s1: h.s1 - .46, y0: Math.max(0, h.y0) })), { posun: .08, lista: 1, kt: .5 });
  S.kolize.push({ ax: 0, az: H - .2, bx: 2.96, bz: H - .2, r: .2, y0: 0, y1: 2.6 }, { ax: 3.96, az: H - .2, bx: L, bz: H - .2, r: .2, y0: 0, y1: 2.6 });
  S.okno(m, fx(1.92), fx(.95), .95, 2.2, .16); S.okno(m, fx(6.44), fx(5.44), .95, 2.2, .16);
  for (const [a, b] of [[.95, 1.92], [5.44, 6.44]]) { S.box('okno', a - .04, b + .04, .91, .95, H - .14, H + .06); S.box('bila', a, b, .95, .975, H - .52, H - .2); }
  // vchodové dveře: pevná dřevěná část + zárubeň
  S.lok('okno', m, fx(4.44), fx(3.96), 0, 2.2, .13, .21); S.lok('okno', m, fx(4.44), fx(2.96), 2.13, 2.2, .1, .24); S.lok('okno', m, fx(3.03), fx(2.96), 0, 2.13, .1, .24);
  for (let i = 0; i < 3; i++) S.lok('dvereV', m, fx(4.38), fx(4.02), .12 + i * .68, .72 + i * .68, .115, .13);
  S.lok('dlazba', m, fx(4.44), fx(2.96), T0, -.002, 0, .3);
  S.zed('cihla', [1.92, H], [.95, H], .03, T0, .91, [], { posun: -.015, kolize: false });
  S.zed('cihla', [6.62, H], [4.44, H], .03, T0, 2.2, [ot(.18, 1.18, .91, 2.21 - .011)], { posun: -.015, kolize: false });
  // štíty
  const lomG = [H / 2 - .3];
  const klev = { posun: .15, kolize: false, lomy: lomG }, stit = (x, z) => bedneni(z);
  // levý štít x=0: směr +(-z)? X=(0,0,-1) => Z = X×Y = (1,0,0) dovnitř
  const gz = z => H - .3 - z;
  const lOk = [ot(gz(3.80), gz(2.81), 3.85, 5.0), ot(gz(5.55), gz(4.58), 3.85, 5.0)];
  S.zed('omitka', [0, H - .3], [0, .3], .30, T0, 2.7, [], klev);
  S.patro = 1;
  let ml = S.zed('omitka', [0, H - .3], [0, .3], .30, 2.7, stit, lOk, klev);
  for (const h of lOk) { S.okno(ml, h.s0, h.s1, h.y0, h.y1, .16); }
  for (const [a, b] of [[2.81, 3.80], [4.58, 5.55]]) { S.box('okno', -.06, .14, 3.81, 3.85, a - .04, b + .04); S.box('bila', .2, .52, 3.85, 3.875, a, b); }
  // pravý štít x=L: směr +z => Z=(-1,0,0) dovnitř
  const bz = z => z - .3, bal = [ot(bz(2.46), bz(3.40), 2.86, 5.05), ot(bz(4.97), bz(5.91), 2.86, 5.05)];
  let mr = S.zed('omitka', [L, .3], [L, H - .3], .30, 2.7, stit, bal, klev);
  S.patro = 0;
  // přízemí vpravo: zeď s arkýřem kuchyně
  S.zed('omitka', [L, .3], [L, 2.5], .30, T0, 2.7, [], klev); S.zed('omitka', [L, 5.88], [L, H - .3], .30, T0, 2.7, [], klev);
  S.kolize.push({ ax: 7.2, az: 0, bx: 7.2, bz: 2.6, r: .24, y0: 0, y1: 2.6 }, { ax: 7.2, az: 5.75, bx: 7.2, bz: H, r: .24, y0: 0, y1: 2.6 }, { ax: 7.95, az: 2.5, bx: 7.95, bz: 5.9, r: .24, y0: 0, y1: 2.6 }, { ax: 7, az: 2.73, bx: 8.1, bz: 2.73, r: .22, y0: 0, y1: 2.6 }, { ax: 7, az: 5.65, bx: 8.1, bz: 5.65, r: .22, y0: 0, y1: 2.6 }, { ax: .2, az: 0, bx: .2, bz: H, r: .25, y0: 0, y1: 2.6 });
  const ark = [ot(.95, 2.45, 1.0, 2.2)];
  m = S.zed('omitka', [8.13, 2.5], [8.13, 5.88], .30, T0, 2.56, ark, { posun: .15, kolize: false });
  S.okno(m, .95, 2.45, 1.0, 2.2, .16, 'okno', { stred: 1 }); S.box('okno', 7.99, 8.19, .96, 1.0, 3.41, 4.99);
  S.zed('omitka', [L - .3, 2.5], [7.83, 2.5], .30, T0, 2.56, [], { posun: .15, kolize: false }); S.zed('omitka', [7.83, 5.88], [L - .3, 5.88], .30, T0, 2.56, [], { posun: .15, kolize: false });
  S.zed('malba', [7.83, 2.96], [7.83, 5.42], .15, 0, STROP, [ot(.49, 1.99, 1.0, 2.2)], { posun: .075, kolize: false });
  S.box('bila', 7.62, 7.98, 1.0, 1.02, 3.45, 4.95);
  S.zed('malba', [7.08, 2.8], [7.68, 2.8], .16, 0, STROP, [], { posun: .08, kolize: false }); S.zed('malba', [7.68, 5.58], [6.92, 5.58], .16, 0, STROP, [], { posun: .08, kolize: false });
  S.zed('malba', [7.08, .46], [7.08, 2.96], .16, 0, STROP, [], { posun: .08, lista: 1, kolize: false }); S.zed('malba', [7.08, 5.42], [7.08, 7.92], .16, 0, STROP, [], { posun: .08, kolize: false });
  S.zed('malba', [.3, 7.92], [.3, .46], .16, 0, STROP, [], { posun: .08, lista: 1, kolize: false });
  // sokl
  for (const [a, b] of [[[0, H], [0, 0]], [[L, 0], [L, 2.5]], [[L, 5.88], [L, H]], [[8.13, 2.5], [8.13, 5.88]], [[L, 2.5], [8.13, 2.5]], [[8.13, 5.88], [L, 5.88]]]) S.zed('cihla', a, b, .02, T0 - .1, .04, [], { posun: -.01, kolize: false });

  // vnitřní zdi přízemí
  const vn = (a, b, t, otv = [], o = {}) => { const mm = S.zed('malba', a, b, t, o.y0 || 0, o.top || STROP, otv, { lista: 1, ...o }); return mm; };
  vn([.46, 4.32], [2.99, 4.32], .26);
  vn([2.86, 4.45], [2.86, 5.70], .26);
  vn([.46, 5.56], [1.43, 5.56], .26, [], { top: 1.48, lista: 0 });
  const D = (id, a, b, t, s0, s1, y, h, o = {}) => { // dveře ve zdi
    const mm = S.osa(a, b, 0); S.zarubne(mm, s0, s1, y, y + h, t, o.zar);
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l, s = o.vpravo ? s1 - .02 : s0 + .02, sm = o.vpravo ? -1 : 1;
    S.dvere.push({ id, x: a[0] + ux * s, z: a[1] + uz * s, y, w: (s1 - s0) - .04, h: h - .02, dx: ux * sm, dz: uz * sm, smer: o.smer || 1, typ: o.typ || 'vnitrni', patro: S.patro, otevreno: o.otevreno || 0 });
  };
  vn([1.43, 5.56], [2.73, 5.56], .26, [ot(.61, 1.19, 0, 2.02)]); D('komora pod schody', [1.43, 5.56], [2.73, 5.56], .26, .61, 1.19, 0, 2.02, { smer: -1 });
  const ob = ot(0, 1.32, 0, 2.06);
  vn([2.99, 5.56], [6.92, 5.56], .26, [ob, ot(1.82, 2.41, 0, 2.02)], { lista: 0 });
  { const a = [2.99, 5.56], b = [6.92, 5.56], mm = S.osa(a, b, 0); S.zarubne(mm, 0.02, 1.32, 0, 2.06, .26);
    S.dvere.push({ id: 'obývák', x: 3.03, z: 5.56, y: 0, w: .86, h: 2.03, dx: 1, dz: 0, smer: 1, typ: 'prosklene', patro: 0, otevreno: 1 }, { id: 'obývák', x: 4.29, z: 5.56, y: 0, w: .385, h: 2.03, dx: -1, dz: 0, smer: -1, typ: 'prosklene', patro: 0, otevreno: 0 }); }
  D('spíž', [2.99, 5.56], [6.92, 5.56], .26, 1.82, 2.41, 0, 2.02, { smer: 1 });
  vn([1.50, 5.69], [1.50, 6.80], .14);
  vn([4.50, 5.69], [4.50, 7.92], .13, [ot(1.09, 1.78, 0, 2.02)]); D('koupelna', [4.50, 5.69], [4.50, 7.92], .13, 1.09, 1.78, 0, 2.02, { smer: -1 });
  vn([4.56, 6.63], [5.58, 6.63], .12); vn([5.51, 5.69], [5.51, 6.57], .13);
  // vchodové a terasové dveře
  S.dvere.push({ id: 'vchod', x: 3.03, z: H - .17, y: 0, w: .93, h: 2.12, dx: 1, dz: 0, smer: 1, typ: 'vchod', patro: 0, otevreno: 0 });
  S.dvere.push({ id: 'terasa', x: 2.98, z: .16, y: 0, w: .72, h: 2.23, dx: 1, dz: 0, smer: -1, typ: 'balkon', patro: 0, otevreno: 1 }, { id: 'terasa', x: 4.42, z: .16, y: 0, w: .72, h: 2.23, dx: -1, dz: 0, smer: 1, typ: 'balkon', patro: 0, otevreno: 1 });
  // obklad koupelny a kuchyně
  const obk = (a, b, t0, h, o = []) => S.zed('obkladB', a, b, .012, t0, h, o, { kolize: false });
  obk([6.914, 5.69], [6.914, 7.92], 0, 2.1); obk([6.92, 7.914], [4.565, 7.914], 0, 2.1, [ot(.48, 1.48, .95, 2.11 - .02)]); obk([5.58, 5.696], [6.92, 5.696], 0, 2.1); obk([4.571, 6.70], [5.58, 6.70], 0, 2.1);
  obk([7.1, 5.415], [5.47, 5.415], .92, 1.45);

  // schodiště 17 × 168 mm
  const r = P2 / 17, st = (i, poly) => { S.deska('schod', poly, i * r - .045, i * r); S.plochy.push({ poly, y: i * r, schod: 1 });
    const c = poly; S.deska('malba', c.map(p => p), i * r - r - .03, i * r - .045); };
  const x0 = .46, x1 = 1.42;
  st(1, [[x1, 6.95], [1.69, 6.95], [1.69, 7.92], [x1, 7.92]]);
  const q = Math.tan(Math.PI / 6) * .96;
  st(2, [[x1, 6.95], [x1, 7.92], [x1 - q, 7.92]]); st(3, [[x1, 6.95], [x1 - q, 7.92], [x0, 7.92], [x0, 6.95 + q]]); st(4, [[x1, 6.95], [x0, 6.95 + q], [x0, 6.95]]);
  for (let i = 0; i < 6; i++) { const z = 6.95 - i * .255; st(5 + i, [[x0, z], [x1, z], [x1, z - .255], [x0, z - .255]]); }
  st(11, [[x1, 5.42], [x0, 5.42], [x0, 5.42 - q]]); st(12, [[x1, 5.42], [x0, 5.42 - q], [x0, 4.46], [x1 - q, 4.46]]); st(13, [[x1, 5.42], [x1 - q, 4.46], [x1, 4.46]]);
  for (let i = 0; i < 3; i++) { const x = x1 + i * .287; st(14 + i, [[x, 5.42], [x, 4.46], [x + .287, 4.46], [x + .287, 5.42]]); }
  // madlo na zdi
  const mad = (p, q2) => { const d = V().subVectors(q2, p), g = new THREE.CylinderGeometry(.022, .022, d.length(), 10); const mm = new THREE.Matrix4().compose(p.clone().add(q2).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), V(1, 1, 1)); S.add('schod', g, mm); };
  mad(V(.53, 1.62, 6.95), V(.53, 2.62, 5.42)); for (const z of [6.7, 5.7]) S.cyl('kov', .008, .008, .07, .495, 1.6 + (6.95 - z) * .655, z, { rot: [0, 0, Math.PI / 2] });

  /* ---------- STROP + PATRO ---------- */
  S.patro = 1;
  const dira = [[.46, 4.46], [2.28, 4.46], [2.28, 5.42], [1.43, 5.42], [1.43, 7.92], [.46, 7.92]];
  S.deska('malba', [[.3, .3], [7.08, .3], [7.08, 8.08], [.3, 8.08]], STROP, P2 - .014, [dira]);
  S.deska('malba', [[7.08, 2.8], [7.83, 2.8], [7.83, 5.58], [7.08, 5.58]], STROP, 2.62);
  S.deska('podlaha', [[.3, .3], [7.2, .3], [7.2, 8.1], [.3, 8.1]], P2 - .014, P2 - .004, [dira]);
  S.plochy.push({ poly: [[.3, .3], [7.38, .3], [7.38, 8.1], [.3, 8.1]], diry: [dira], y: P2 });
  const pk1 = [[4.0, .3], [7.08, .3], [7.08, 4.18], [5.16, 4.18], [4.35, 3.35], [4.0, 3.02]], pk2 = [[5.16, 4.19], [7.08, 4.19], [7.08, 8.08], [4.0, 8.08], [4.0, 5.35], [4.35, 5.02]];
  S.deska('kobRuz', pk1, P2 - .004, P2 + .004); S.deska('kobMod', pk2, P2 - .004, P2 + .004);
  S.deska('obklad', [[1.5, 5.49], [4.0, 5.49], [4.0, 8.08], [1.5, 8.08]], P2 - .004, P2 + .003);
  // vnitřní vrstvy obvodových zdí
  const sik = (x, z) => podhled(z) + .06;
  S.zed('malba', [.3, H - .3], [.3, .3], .16, P2, sik, lOk, { posun: .08, lomy: lomG, lista: 1, kolize: false });
  S.zed('malba', [L - .3, .3], [L - .3, H - .3], .16, P2, sik, bal.map(h => ({ ...h, y0: P2 })), { posun: .08, lomy: lomG, lista: 1, kolize: false });
  S.zed('malba', [.3, .3], [7.08, .3], .16, P2, podhled(.38), [], { posun: .08, lista: 1, kolize: false }); S.zed('malba', [7.08, H - .3], [.3, H - .3], .16, P2, podhled(.38), [], { posun: .08, lista: 1, kolize: false });
  S.kolize.push({ ax: .2, az: 0, bx: .2, bz: H, r: .26, y0: P2, y1: 8 }, { ax: 7.15, az: 0, bx: 7.15, bz: 2.46, r: .23, y0: P2, y1: 8 }, { ax: 7.15, az: 3.4, bx: 7.15, bz: 4.97, r: .23, y0: P2, y1: 8 }, { ax: 7.15, az: 5.91, bx: 7.15, bz: H, r: .23, y0: P2, y1: 8 }, { ax: 0, az: .45, bx: 7.2, bz: .45, r: .4, y0: P2, y1: 8 }, { ax: 0, az: H - .45, bx: 7.2, bz: H - .45, r: .4, y0: P2, y1: 8 });
  // příčky patra
  const top2 = (x, z) => Math.min(5.44, podhled(z) + .05), Lm = z => (5.39 - 3.5) / .9;
  const vp = (a, b, t, otv = [], o = {}) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), lom = []; for (const zt of [Lm(), H - Lm()]) { const d = b[1] - a[1]; if (Math.abs(d) > .01) lom.push((zt - a[1]) / d * l); } return S.zed('malba', a, b, t, P2, top2, otv, { lista: 1, lomy: lom, ...o }); };
  vp([.46, 4.385], [2.68, 4.385], .15);
  const dvD = ot(0, 0, P2, P2 + 2.0);
  const diag = (id, a, b, s0, s1, o) => { vp(a, b, .12, [{ ...dvD, s0, s1 }]); D(id, a, b, .12, s0, s1, P2, 2.0, o); };
  diag('ložnice', [2.64, 4.42], [4.0, 3.04], .74, 1.52, { smer: 1, otevreno: 1 });
  diag('dětský pokoj', [4.0, 3.04], [5.16, 4.185], .46, 1.17, { smer: 1, otevreno: 1 });
  diag('dětský pokoj 2', [5.16, 4.185], [4.0, 5.37], .46, 1.20, { smer: 1, vpravo: 0, otevreno: 0 });
  vp([5.12, 4.185], [6.92, 4.185], .15);
  vp([4.0, .46], [4.0, 3.08], .14); vp([4.0, 5.33], [4.0, 7.92], .14);
  vp([1.43, 5.485], [4.0, 5.485], .13, [{ ...dvD, s0: 1.37, s1: 2.07 }]); D('koupelna', [1.43, 5.485], [4.0, 5.485], .13, 1.37, 2.07, P2, 2.0, { smer: 1, otevreno: 1 });
  vp([1.50, 5.42], [1.50, 7.92], .15);
  obkP([1.571, 7.914], [1.571, 5.55]); obkP([3.924, 5.55], [3.924, 7.914]); obkP([1.575, 5.555], [2.76, 5.555]);
  function obkP(a, b) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = b[1] - a[1]; S.zed('obkladB', a, b, .012, P2, (x, z) => Math.min(P2 + 2.0, podhled(z)), [], { kolize: false, lomy: Math.abs(d) > .01 ? [((H - (4.85 - 3.5) / .9) - a[1]) / d * l] : [] }); }
  S.zed('obkladB', [3.93, 7.914], [1.575, 7.914], .012, P2, podhled(.47), [], { kolize: false });
  // rovný podhled (patří ke střeše, aby šel odkrýt)
  S.patro = 2; S.deska('malba', [[.3, 2.02], [7.08, 2.02], [7.08, H - 2.02], [.3, H - 2.02]], 5.4, 5.46);
  S.patro = 1; // balkon
  const vyrez = [[7.3, 2.23], [8.38, 2.23], [8.38, 6.16], [7.3, 6.16]];
  S.deska('omitka', vyrez, 2.55, 2.79); S.deska('dlazba', vyrez, 2.79, 2.82, [], true);
  for (const h of [[2.46, 3.40], [4.97, 5.91]]) S.box('dlazba', 7.08, L + .02, 2.80, 2.855, h[0], h[1]);
  const zab = (a, b) => { const mm = S.osa(a, b, 0), l = Math.hypot(b[0] - a[0], b[1] - a[1]); S.lok('sedy', mm, 0, l, 3.76, 3.81, -.035, .035); S.lok('sedy', mm, 0, l, 2.92, 2.96, -.02, .02); const n = Math.round(l / .135); for (let i = 0; i <= n; i++) { const s = .03 + i * (l - .06) / n; S.lok('sedy', mm, s - .035, s + .035, 2.72, 3.77, .02, .042); } S.kolize.push({ ax: a[0], az: a[1], bx: b[0], bz: b[1], r: .05, y0: 2.8, y1: 3.8 }); };
  zab([8.36, 2.25], [8.36, 6.14]); zab([7.4, 2.25], [8.36, 2.25]); zab([8.36, 6.14], [7.4, 6.14]);
  for (const z of [2.9, 4.2, 5.5]) { S.box('truhlik', 8.42, 8.62, 3.58, 3.76, z - .42, z + .42); }
  S.box('kov', L + .0, L + .1, 4.55, 4.85, 4.12, 4.26);
  bal.forEach((h, i) => S.dvere.push({ id: 'balkon', x: L - .16, z: h.s0 + .3 + (i ? .94 - .02 : .02), y: P2, w: .9, h: 2.17, dx: 0, dz: i ? -1 : 1, smer: i ? 1 : -1, typ: 'balkon', patro: 1, otevreno: i ? 0 : 1 }));

  /* ---------- STŘECHA ---------- */
  S.patro = 2;
  const pres = .4, okna = [[1.76, 2.52], [4.85, 5.61]], w0 = .52 * K, w1 = 1.74 * K, hreb = H / 2 * K;
  for (const zad of [1, 0]) {
    const X = V(zad ? 1 : -1, 0, 0), U = V(0, .9, zad ? 1 : -1).normalize(), N = V().crossVectors(X, U); // N míří dolů
    const mm = y => new THREE.Matrix4().makeBasis(X, U, N).setPosition(zad ? 0 : L, y, zad ? 0 : H);
    const ox = okna.map(o => zad ? o : [L - o[1], L - o[0]]);
    const cast = (mat, y, a0, a1, s0, s1, d) => { const s = new THREE.Shape([[a0, s0], [a1, s0], [a1, s1], [a0, s1]].map(p => new THREE.Vector2(...p)));
      for (const o of ox) s.holes.push(new THREE.Path([[o[0], w0], [o[0], w1], [o[1], w1], [o[1], w0]].map(p => new THREE.Vector2(...p))));
      const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d); S.add(mat, g, mm(y)); };
    cast('malba', 3.5, .3, 7.08, .3 * K, hreb, .115);
    cast('sedySvetly', 3.66, -pres, L + pres, -pres * K, hreb, .17);
    // střešní okna
    const mk = mm(3.5);
    for (const o of ox) for (const [a, b] of [[w0, (w0 + w1) / 2], [(w0 + w1) / 2, w1]]) {
      const f = .06, z0 = -.40, z1 = -.27, B = (mat, x0, x1, y0, y1, q0, q1, bk = true) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, q1 - q0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (q0 + q1) / 2); S.add(mat, g, mk, bk); };
      B('bila', o[0], o[0] + f, a, b, z0, z1); B('bila', o[1] - f, o[1], a, b, z0, z1); B('bila', o[0] + f, o[1] - f, a, a + f, z0, z1); B('bila', o[0] + f, o[1] - f, b - f, b, z0, z1);
      B('sklo', o[0] + f, o[1] - f, a + f, b - f, -.35, -.335, false);
      B('oplech', o[0] - .09, o[0] + .035, a - .03, b + .03, -.43, -.3, false); B('oplech', o[1] - .035, o[1] + .09, a - .03, b + .03, -.43, -.3, false); B('oplech', o[0] - .09, o[1] + .09, a - .1, a + .03, -.43, -.3, false); B('oplech', o[0] - .09, o[1] + .09, b - .03, b + .1, -.43, -.3, false);
    }
    for (const o of ox) { const g = new THREE.BoxGeometry(o[1] - o[0], .03, .3); }
    // tašky jako skutečná geometrie
    tasky(S, mm(3.66), -pres - .02, L + pres + .02, -pres * K - .05, hreb, ox.map(o => [o[0] - .02, o[1] + .02, w0 - .02, w1 + .02]).concat(zad ? [[3.78, 4.2, 3.7 * K - .28, 3.7 * K + .28]] : []));
    if (zad) { const g = new THREE.BoxGeometry(.46, .6, .16); g.translate(3.99, 3.7 * K, -.24); S.add('oplech', g, mm(3.66), false); const g2 = new THREE.BoxGeometry(.32, .46, .02); g2.translate(3.99, 3.7 * K, -.325); S.add('sklo', g2, mm(3.66), false); }
    // závětrné lišty, okap
    for (const x of [-pres - .02, L + pres - .01]) { const g = new THREE.BoxGeometry(.03, hreb + pres * K, .26); g.translate(x + .015, (hreb - pres * K) / 2, -.12); S.add('sedySvetly', g, mm(3.66)); }
    const ze = zad ? -pres - .1 : H + pres + .1, ye = 3.66 - .9 * pres + .06;
    const o1 = new THREE.CylinderGeometry(.075, .075, L + 2 * pres, 16, 1, true, Math.PI, Math.PI); o1.rotateZ(Math.PI / 2); o1.rotateX(zad ? -Math.PI / 2 : -Math.PI / 2);
    S.add('okap', o1, new THREE.Matrix4().makeTranslation(L / 2, ye, ze));
    const sv = zad ? -.09 : H + .09, xs = L - .12;
    S.cyl('okap', .045, .045, ye - .35 + .1, xs, (ye - .35 - .1) / 2, sv); const p = V(xs, ye - .06, ze), k = V(xs, ye - .36, sv), d = V().subVectors(k, p), g = new THREE.CylinderGeometry(.045, .045, d.length() + .04, 14);
    S.add('okap', g, new THREE.Matrix4().compose(p.add(k).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)));
    // pozednice / krokve v přesahu štítů
    for (const zq of [.5, 2.4]) for (const x of [-pres, L]) { const z = zad ? zq : H - zq; S.box('sedySvetly', x, x + pres, bedneni(z) - .2, bedneni(z) - .02, z - .08, z + .08); }
  }
  // hřebenáče
  const yh = 3.66 + .9 * H / 2 + .17 * K; for (let i = 0; i < 24; i++) { const g = new THREE.CylinderGeometry(.115, .125, .37, 12, 1, true, -Math.PI / 2, Math.PI); g.rotateZ(Math.PI / 2); g.scale(1, .8, 1); g.rotateX(0); const x = -pres + .16 + i * .343; S.add('taska', g, new THREE.Matrix4().makeTranslation(x, yh - .02, H / 2), false); }
}

function tasky(S, m, x0, x1, s0, s1, diry) {
  const TW = .3, TG = .36, n = Math.round((x1 - x0) / TW), tw = (x1 - x0) / n, c = Math.ceil((s1 - s0) / TG), K = 8, pos = [], nor = [], col = [];
  const prof = t => { t = t % 1; return t < .42 ? .034 * Math.pow(Math.sin(t / .42 * Math.PI), .8) : t > .93 ? .006 : 0; }; // vlna + drážka
  const Hh = [], base = -.17; for (let i = 0; i <= n * K; i++) Hh.push(prof(i / K + .0001));
  const tri = (a, b, d) => { const u = V().subVectors(b, a), v = V().subVectors(d, a), q = u.cross(v).normalize(); for (const p of [a, b, d]) { pos.push(p.x, p.y, p.z); nor.push(q.x, q.y, q.z); } };
  for (let r = 0; r < c; r++) {
    const a = s0 + r * TG, b = Math.min(s1, a + TG + .02);
    for (let i = 0; i < n * K; i++) {
      const xa = x0 + i * tw / K, xb = xa + tw / K, xc = (xa + xb) / 2;
      let aa = a, bb = b, skip = false;
      for (const d of diry) if (xc > d[0] && xc < d[1]) { if (a >= d[2] - .02 && b <= d[3] + .02) skip = true; else if (a < d[2] && b > d[2]) bb = d[2]; else if (a < d[3] && b > d[3]) aa = d[3]; }
      if (skip || bb <= aa) continue;
      const lift = s => .034 * (1 - (s - a) / TG) + .012, z = (h, s) => base - h - lift(s), h0 = Hh[i], h1 = Hh[i + 1];
      const A = V(xa, aa, z(h0, aa)), B = V(xb, aa, z(h1, aa)), C = V(xb, bb, z(h1, bb)), D = V(xa, bb, z(h0, bb));
      tri(A, C, B); tri(A, D, C);
      const e = V(xa, aa, base - h0 * .9 - .008), f = V(xb, aa, base - h1 * .9 - .008); tri(A, B, f); tri(A, f, e);
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  S.add('taska', g, m, false);
}
