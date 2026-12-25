// Dřevodomek podle fotek: srub 4,2 × 3,4 m, dvojité dveře vlevo, okno vpravo, zámková dlažba, lavice, IBC nádrž.
// Místní osy: u = zleva doprava při pohledu zvenku na průčelí, v = hloubka dovnitř. Průčelí míří na +x.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V } from './stavba.js';
import { modely } from './vybaveni.js';
import { trapez } from './zahrada.js';
export const CX = -.5, CZ = -13, SW = 4.2, HL = 3.4;
const R = .138, Y0 = .138, RAD = 15, EAV = Y0 + RAD * R, HR = EAV + .72, T = .07;
const str = u => EAV + (HR - EAV) * (1 - Math.abs(u - SW / 2) / (SW / 2)); // spodní líc střechy

export function postavChatu(S) {
  S.patro = 3;
  const m = new THREE.Matrix4().makeBasis(V(0, 0, -1), V(0, 1, 0), V(1, 0, 0)).setPosition(CX, 0, CZ); // (u, y, ven)
  const g = (mat, u0, u1, y0, y1, v0, v1, o = {}) => { const q = o.r ? new RoundedBoxGeometry(u1 - u0, y1 - y0, v1 - v0, 3, o.r) : new THREE.BoxGeometry(u1 - u0, y1 - y0, v1 - v0); q.translate((u0 + u1) / 2, (y0 + y1) / 2, -(v0 + v1) / 2); S.add(mat, q, m, o.bake !== false); if (o.k) S.kvadry.push({ x0: CX - v1, x1: CX - v0, z0: CZ - u1, z1: CZ - u0, y0, y1 }); };
  const Z = u => CZ - u, X = v => CX - v; let sd = 3; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const ram = i => { S.uv = { du: i * 1.37 + rn() * 3, dv: Math.floor(rn() * 6) * R }; };
  // štítové stěny (průčelí a zadní): prkna oříznutá střechou, zvlášť venkovní a vnitřní líc
  const dv0 = .33, dv1 = 1.85, dvH = Y0 + 1.93, ok = [2.62, 3.5, Y0 + .80, Y0 + 1.76];
  const stit = (v0, predek) => {
    for (let r = 0; ; r++) {
      const y = Y0 + r * R, y1 = y + R - .0015; if (y > HR - .03) break;
      const lim = yy => yy <= EAV ? 0 : (yy - EAV) / (HR - EAV) * SW / 2, a = lim(y), b = lim(Math.min(y1, HR)); let iv = [[0, SW]];
      if (predek) for (const [p, q, ya, yb] of [[dv0, dv1, 0, dvH], ok]) if (y1 > ya + .02 && y < yb - .02) iv = iv.flatMap(([s, e]) => [[s, Math.min(e, p)], [Math.max(s, q), e]].filter(k => k[1] - k[0] > .01));
      for (const [s, e] of iv) for (const [mat, d0] of [['srubVen', v0 + (predek ? 0 : T / 2)], ['srubIn', v0 + (predek ? T / 2 : 0)]]) {
        const ps = a > 0 || b > 0 ? [[a, y], [SW - a, y], [SW - b, Math.min(y1, HR)], [b, Math.min(y1, HR)]] : [[s, y], [e, y], [e, y1], [s, y1]];
        const sh = new THREE.Shape(ps.map(p => new THREE.Vector2(...p))), q = new THREE.ExtrudeGeometry(sh, { depth: T / 2, bevelEnabled: false }); q.translate(0, 0, -d0 - T / 2); ram(r); S.add(mat, q, m);
      }
      if (r < RAD) for (const [s, e] of [[-.14, 0], [SW, SW + .14]]) { ram(r); g('srubVen', s, e, y, y1 - .002, v0, v0 + T); }
    }
  };
  stit(0, true); stit(HL - T, false);
  for (const u of [0, SW - T]) for (let r = 0; r < RAD; r++) { const y = Y0 + r * R + R / 2 - R * .5; const ven = u ? T / 2 : 0; ram(r + 5); g('srubVen', u + ven, u + ven + T / 2, y, y + R - .0015, T, HL - T); ram(r + 9); g('srubIn', u + T / 2 - ven, u + T - ven, y, y + R - .0015, T, HL - T); for (const [a, b] of [[-.14, 0], [HL, HL + .14]]) { ram(r); g('srubVen', u, u + T, y - .03, y + R - .037, a, b); } }
  S.uv = null;
  // tmavé jádro v drážkách, základ
  for (const u of [T / 2 - .012, SW - T / 2 - .012]) g('srubTma', u, u + .024, Y0, EAV, T, HL - T); g('srubTma', 0, SW, Y0, EAV, HL - T / 2 - .012, HL - T / 2 + .012);
  g('srubTma', 0, dv0, Y0, EAV, T / 2 - .012, T / 2 + .012); g('srubTma', dv1, ok[0], Y0, EAV, T / 2 - .012, T / 2 + .012); g('srubTma', ok[1], SW, Y0, EAV, T / 2 - .012, T / 2 + .012); g('srubTma', ok[0], ok[1], Y0, ok[2], T / 2 - .012, T / 2 + .012); g('srubTma', dv0, SW, ok[3] + .2, EAV, T / 2 - .012, T / 2 + .012);
  g('lino', T, SW - T, Y0 - .03, Y0 + .002, T, HL - T); g('cerna', .02, SW - .02, 0, Y0 - .03, .03, HL - .02);
  for (const [a, b, c, d] of [[-.03, SW + .03, -.03, 0], [-.03, SW + .03, HL, HL + .03], [-.03, 0, 0, HL], [SW, SW + .03, 0, HL]]) g('bila', a, b, -.005, .13, c, d);
  for (const u of [.1, 1.45, 2.8, 3.75]) for (const v of [.04, 1.5, 2.95]) g('klink2', u, u + .4, -.35, -.005, v, v + .3);
  S.plochy.push({ poly: [[X(-.05), Z(0)], [X(HL), Z(0)], [X(HL), Z(SW)], [X(-.05), Z(SW)]], y: Y0 });
  const kz = (u0, v0, u1, v1) => S.kolize.push({ ax: X(v0), az: Z(u0), bx: X(v1), bz: Z(u1), r: .06, y0: -.3, y1: 3 }); kz(-.1, .035, dv0, .035); kz(dv1, .035, SW + .1, .035); kz(0, 0, 0, HL); kz(SW, 0, SW, HL); kz(0, HL, SW, HL);
  // zárubně dveří a okna (uvnitř i venku)
  for (const [v0, v1] of [[-.025, .0], [T, T + .022]]) {
    g('srubLem', dv0 - .09, dv0 + .012, Y0, dvH + .09, v0, v1); g('srubLem', dv1 - .012, dv1 + .09, Y0, dvH + .09, v0, v1); g('srubLem', dv0 - .09, dv1 + .09, dvH - .012, dvH + .1, v0 - .004, v1);
    g('srubLem', ok[0] - .08, ok[0] + .02, ok[2] - .08, ok[3] + .08, v0, v1); g('srubLem', ok[1] - .02, ok[1] + .08, ok[2] - .08, ok[3] + .08, v0, v1); g('srubLem', ok[0] - .08, ok[1] + .08, ok[3] - .02, ok[3] + .09, v0 - .003, v1); g('srubLem', ok[0] - .08, ok[1] + .08, ok[2] - .09, ok[2] + .02, v0 - .003, v1);
  }
  g('srubLem', dv0, dv1, Y0 - .01, Y0 + .02, -.02, T + .01); g('srubLem', ok[0], ok[0] + .03, ok[2], ok[3], 0, T); g('srubLem', ok[1] - .03, ok[1], ok[2], ok[3], 0, T); g('srubLem', ok[0], ok[1], ok[2], ok[2] + .03, 0, T); g('srubLem', ok[0], ok[1], ok[3] - .03, ok[3], 0, T);
  g('sklo', ok[0] + .03, ok[1] - .03, ok[2] + .03, ok[3] - .03, .03, .036, { bake: false });
  for (const v of [-.03, .045]) { const c = (ok[0] + ok[1]) / 2; g('srubLem', c - .016, c + .016, ok[2] - .03, ok[3] + .05, v, v + .018); for (const t of [1, 2]) { const y = ok[2] + (ok[3] - ok[2]) * t / 3; g('srubLem', ok[0] - .04, ok[1] + .04, y - .014, y + .014, v - .001, v + .019); } }
  const w = (dv1 - dv0) / 2 - .006;
  S.dvere.push({ id: 'chata', x: X(.03), z: Z(dv0 + .004), y: Y0 + .02, w, h: dvH - Y0 - .035, dx: 0, dz: -1, smer: -1, typ: 'chata', patro: 3, otevreno: 0 }, { id: 'chata', x: X(.03), z: Z(dv1 - .004), y: Y0 + .02, w, h: dvH - Y0 - .035, dx: 0, dz: 1, smer: 1, typ: 'chata', patro: 3, otevreno: 1 });
  // střecha: palubky zdola, šindel shora, štítové lemy, okapy
  const sk = Math.atan2(HR - EAV, SW / 2), pres = .32, L = (SW / 2 + pres) / Math.cos(sk), vp = .38;
  for (const s of [-1, 1]) {
    const M = new THREE.Matrix4().makeTranslation(SW / 2, HR, 0).multiply(new THREE.Matrix4().makeRotationZ(-s * sk)), W = m.clone().multiply(M), n = Math.round((HL + 2 * vp) / R);
    const B = (mat, a, b, y0, y1, v0, v1) => { const x0 = s > 0 ? a : -b, x1 = s > 0 ? b : -a, q = new THREE.BoxGeometry(x1 - x0, y1 - y0, v1 - v0); q.translate((x0 + x1) / 2, (y0 + y1) / 2, -(v0 + v1) / 2); S.add(mat, q, W); };
    for (let i = 0; i < n; i++) { const v = -vp + i * (HL + 2 * vp) / n; S.uv = { du: rn() * 5, dv: v + (HL + 2 * vp) / n + Math.floor(rn() * 6) * R }; B(v > -.1 && v < HL ? 'srubStrop' : 'srubVen', 0, L, 0, .02, v, v + (HL + 2 * vp) / n); }
    S.uv = null; B('srubTma', 0, L, .02, .026, -vp, HL + vp);
    trapez(S, 'plechChata', W.clone().multiply(new THREE.Matrix4().makeTranslation(0, .026, 0)), L + .03, -HL - vp - .02, vp + .02, s); B('plechChata', -.01, .13, .045, .053, -vp - .03, HL + vp + .03);
    S.uv = { du: s * 2, dv: .02 }; for (const v of [-vp - .035, HL + vp + .01]) B('srubLem', -.01, L + .01, -.1, .045, v, v + .025); S.uv = null;
    B('srubLem', L - .02, L, -.07, .02, -vp, HL + vp);
    const u = s < 0 ? -pres - .07 : SW + pres + .07, ye = HR - Math.tan(sk) * (SW / 2 + pres) - .02, ok1 = new THREE.CylinderGeometry(.06, .06, HL + 2 * vp, 14, 1, true, 0, Math.PI); ok1.rotateX(Math.PI / 2); ok1.rotateZ(Math.PI + Math.PI / 2 * 0); ok1.rotateZ(-Math.PI / 2); ok1.translate(u, ye, -HL / 2); S.add('okapC', ok1, m);
    for (const v of [-vp, HL + vp]) { const e = new THREE.CylinderGeometry(.06, .06, .008, 16); e.rotateX(Math.PI / 2); e.translate(u, ye, -v); S.add('cernyPlast', e, m); }
    const sv = new THREE.CylinderGeometry(.03, .03, ye + .1, 10); sv.translate(u - s * .02, (ye - .1) / 2 - .05, -HL + .2); S.add('cernyPlast', sv, m);
  }
  S.uv = { du: .4, dv: .1 }; g('srubLem', SW / 2 - .045, SW / 2 + .045, HR - .19, HR - .015, -.3, HL + .3); S.uv = null;
  for (const v of [T, HL - T - .025]) for (const d of [-.075, .05]) g('srubLem', SW / 2 + d, SW / 2 + d + .025, HR - .5, HR - .1, v, v + .025);
  g('srubLem', SW / 2 - .02, SW / 2 + .02, Y0, HR - .19, HL - T - .02, HL - T); g('srubLem', .75, .79, Y0, str(.75) - .02, HL - T - .02, HL - T);

  /* ---- uvnitř ---- */
  // postel z palet v pravém zadním rohu, podél zadní stěny
  const bu0 = SW - T - 2.05, bu1 = SW - T - .02, bv0 = HL - T - .95, bv1 = HL - T - .02, by = Y0;
  for (const u of [bu0 + .03, (bu0 + bu1) / 2 - .05, bu1 - .13]) for (const v of [bv0, (bv0 + bv1) / 2 - .05, bv1 - .1]) g('borovice', u, u + .1, by + .02, by + .12, v, v + .1);
  for (const v of [bv0, (bv0 + bv1) / 2 - .05, bv1 - .1]) { g('borovice', bu0, bu1, by, by + .02, v, v + .1); g('borovice', bu0, bu1, by + .12, by + .14, v, v + .1); } for (let i = 0; i < 9; i++) g('borovice', bu0 + i * .228, bu0 + i * .228 + .1, by + .14, by + .16, bv0, bv1);
  g('latkaB', bu0, bu1, by + .16, by + .38, bv0, bv1, { r: .045 }); S.kvadry.push({ x0: X(bv1), x1: X(bv0), z0: Z(bu1), z1: Z(bu0), y0: Y0, y1: Y0 + .45 });
  { const q = new THREE.BoxGeometry(1.35, .03, 1.0, 50, 1, 40), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); let y = p.getY(i) + .008 * Math.sin(x * 11 + Math.sin(z * 7) * 2) + .006 * Math.sin(z * 17 + x * 4); if (z > .44) y -= (z - .44) * 5.2; p.setY(i, y); if (z > .44) p.setZ(i, .475 + .012 * Math.sin(x * 14)); } q.computeVertexNormals(); q.translate(bu0 + .82, by + .398, -(bv0 + bv1) / 2 + .0); S.add('deka', q, m); }
  { const q = new RoundedBoxGeometry(.42, .15, .7, 5, .07); q.translate(bu1 - .26, by + .47, -(bv0 + bv1) / 2); S.add('latkaB', q, m); const q2 = new RoundedBoxGeometry(.2, .16, .6, 5, .075); q2.translate(bu1 - .58, by + .46, -(bv0 + bv1) / 2); S.add('koberecT', q2, m); }
  { const q = new THREE.BoxGeometry(.75, .16, .7, 26, 4, 26), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / .375, z = p.getZ(i) / .35, e = Math.max(0, 1 - Math.pow(Math.abs(x), 2.6)) * Math.max(0, 1 - Math.pow(Math.abs(z), 2.6)); if (p.getY(i) > 0) p.setY(i, .02 + .1 * Math.sqrt(e) + .022 * Math.sin(x * 5 + z * 4) * e + .015 * Math.sin(z * 9 - x * 3) * e); else p.setY(i, -.01); } q.computeVertexNormals(); q.translate(bu0 + .62, by + .42, -(bv0 + bv1) / 2 + .02); S.add('vinova', q, m); }
  // police na pravé stěně, nástěnné světlo
  const pu = SW - T; g('sediDub', pu - .25, pu, Y0 + 1.5, Y0 + 1.522, 1.15, HL - T - .02); g('sediDub', pu - .02, pu, Y0 + 1.5, Y0 + 1.8, 1.15, HL - T - .02); for (const v of [1.13, HL - T - .04]) g('sediDub', pu - .25, pu, Y0 + 1.5, Y0 + 1.8, v, v + .02);
  { const q = new THREE.CylinderGeometry(.09, .1, .06, 28); q.rotateX(Math.PI / 2); q.translate(SW - .42, Y0 + 1.36, -HL + T + .03); S.add('svetlo', q, m, false); }
  // pracovní stůl pod oknem
  g('borovice', 2.62, 2.64, Y0, Y0 + .84, .1, .75); g('borovice', 2.62, pu - .02, Y0, Y0 + .84, .73, .75); for (let i = 1; i < 6; i++) g('srubTma', 2.625, pu - .02, Y0 + i * .14, Y0 + i * .14 + .003, .7495, .7515); g('sediDub', 2.5, pu - .005, Y0 + .84, Y0 + .88, .075, .82, { k: 1 }); S.kvadry.push({ x0: X(.78), x1: X(.05), z0: Z(pu), z1: Z(2.55), y0: Y0, y1: Y0 + .9 });
  g('cernyPlast', 3.0, 3.36, Y0 + .88, Y0 + 1.05, .16, .36, { r: .02 }); g('zavar', 2.98, 3.02, Y0 + .9, Y0 + 1.03, .17, .35); g('zavar', 3.34, 3.38, Y0 + .9, Y0 + 1.03, .17, .35); g('kov', 3.06, 3.3, Y0 + .93, Y0 + 1.02, .355, .362);
  g('cernyPlast', 2.9, 3.3, Y0, Y0 + .4, .95, 1.22, { r: .02, k: 1 });
  // stůl u levé stěny + bílá židle
  const tu0 = T + .01, tu1 = .82, tv0 = .42, tv1 = 1.72; g('sediDub', tu0, tu1, Y0 + .74, Y0 + .78, tv0, tv1, { r: .006 }); for (const u of [tu0 + .03, tu1 - .12]) for (const v of [tv0 + .04, tv1 - .13]) g('borovice', u, u + .09, Y0, Y0 + .74, v, v + .09); g('borovice', tu1 - .09, tu1 - .06, Y0 + .64, Y0 + .74, tv0 + .13, tv1 - .13); g('borovice', tu0 + .12, tu1 - .12, Y0 + .64, Y0 + .74, tv0 + .06, tv0 + .09); g('borovice', tu0 + .12, tu1 - .12, Y0 + .64, Y0 + .74, tv1 - .1, tv1 - .07); S.kvadry.push({ x0: X(tv1), x1: X(tv0), z0: Z(tu1), z1: Z(tu0), y0: Y0, y1: Y0 + .8 });
  zidle(1.02, 1.12); function zidle(u, v) { const Q = m.clone().multiply(new THREE.Matrix4().makeTranslation(u, Y0, -v)).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2 + .25)), A = (mat, q) => S.add(mat, q, Q), ty = (a, b, r = .014) => { const d = V().subVectors(b, a), q = new THREE.CylinderGeometry(r, r, d.length(), 10); q.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))); A('keram', q); };
    ty(V(-.17, 0, -.19), V(-.16, .44, -.15)); ty(V(.17, 0, -.19), V(.16, .44, -.15)); for (const s of [-1, 1]) { ty(V(s * .18, 0, .22), V(s * .17, .45, .17)); ty(V(s * .17, .45, .17), V(s * .185, .86, .27)); } for (let i = 0; i < 4; i++) { const y = .56 + i * .085, c = new THREE.TorusGeometry(.42, .012, 8, 16, .88); c.rotateZ(Math.PI / 2 - .44 + 0); c.rotateX(Math.PI / 2); c.scale(1, 1, 1); c.translate(0, y, .19 + (y - .45) * .244 - .38); A('keram', c); } for (const y of [.2]) { ty(V(-.17, y, -.17), V(-.175, y, .2), .009); ty(V(.17, y, -.17), V(.175, y, .2), .009); } const s = new RoundedBoxGeometry(.38, .05, .38, 4, .024); s.translate(0, .46, 0); A('vzor', s); S.kvadry.push({ x0: X(v + .2), x1: X(v - .2), z0: Z(u + .2), z1: Z(u - .2), y0: Y0, y1: Y0 + .5 }); }
  { const u = .33, v = 2.05; for (const a of [-.18, .15]) for (const b of [-.18, .15]) g('cerna', u + a, u + a + .03, Y0, Y0 + .42, v + b, v + b + .03); g('cerna', u - .18, u + .18, Y0 + .1, Y0 + .13, v - .015, v + .015); g('vzor', u - .2, u + .2, Y0 + .42, Y0 + .49, v - .2, v + .2, { r: .03, k: 1 }); }
  g('koberecT', .7, 1.5, Y0 + .003, Y0 + .014, .14, .6);
  modely.push({ m: 'potted_plant_04', x: X(.62), y: Y0 + .78, z: Z(.3), ry: 1, s: 1, patro: 3, vnitrni: true }, { m: 'wine_bottles', skip: 1 }); modely.pop();

  /* ---- venku ---- */
  // zámková dlažba kus po kuse, obrubníky
  const du0 = -.15, du1 = SW + .35, dvA = -2.75, dvB = -.42; S.box('pisek', X(dvB), X(dvA), -.4, -.118, Z(du1), Z(du0));
  const a = .2, bb = .1; for (let j = 0; ; j++) { const v = dvA + j * bb; if (v > dvB - .02) break; for (let i = -1; ; i++) { let p = du0 + i * a + (j % 2) * a / 2, q = p + a; p = Math.max(p, du0); q = Math.min(q, du1); if (p >= du1) break; if (q - p < .02) continue; const t = rn(), h = -.1 + (rn() - .5) * .004; S.uv = { du: rn() * 4, dv: rn() * 4 }; g(t < .5 ? 'klink' : t < .85 ? 'klink2' : 'klink3', p + .003, q - .003, -.16, h, v + .003, Math.min(v + bb, dvB) - .003, { bake: false }); } } S.uv = null;
  S.plochy.push({ poly: [[X(dvB), Z(du0)], [X(dvA), Z(du0)], [X(dvA), Z(du1)], [X(dvB), Z(du1)]], y: -.1 });
  for (const [p, q, r1, s1] of [[du0 - .06, du1 + .06, dvA - .06, dvA], [du0 - .06, du1 + .06, dvB, dvB + .06], [du0 - .06, du0, dvA, dvB], [du1, du1 + .06, dvA, dvB]]) g('obrubnik', p, q, -.4, -.085, r1, s1);
  // schůdek
  g('obrubnik', .45, 1.75, -.35, .02, -.36, -.04); S.plochy.push({ poly: [[X(-.36), Z(.45)], [X(-.04), Z(.45)], [X(-.04), Z(1.75)], [X(-.36), Z(1.75)]], y: .02 });
  // dřevěná lavice (stůl) před oknem
  { const u0 = 2.75, u1 = 3.95, v0 = -1.35, v1 = -.6, y = -.1; for (let i = 0; i < 6; i++) { S.uv = { du: rn() * 5, dv: rn() * 5, sw: 0 }; g('srubLem', u0 + i * .2, u0 + i * .2 + .197, y + .66, y + .685, v0 - .02, v1 + .02); } S.uv = null; for (const u of [u0 + .01, u1 - .15]) for (const v of [v0, v1 - .06]) g('srubLem', u, u + .14, y, y + .66, v, v + .06); g('srubLem', u0 + .15, u1 - .15, y + .58, y + .66, v0 + .01, v0 + .04); for (let i = 0; i < 4; i++) for (const u of [u0 + .01, u1 - .03]) { S.uv = { du: rn() * 5, dv: i * R }; g('srubVen', u, u + .02, y + .06 + i * .15, y + .205 + i * .15, v0 + .06, v1 - .06); } S.uv = null; S.kvadry.push({ x0: X(v1), x1: X(v0), z0: Z(u1), z1: Z(u0), y0: -.2, y1: .6 }); }
  // koště
  { const p = V(2.08, .0, .62), q = V(2.2, 1.35, .04), d = V().subVectors(q, p), c = new THREE.CylinderGeometry(.013, .014, d.length(), 10); c.applyMatrix4(new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))); S.add('sediDub', c, m, false); g('srubLem', 1.92, 2.22, -.03, .0, -.66, -.58, { bake: false }); g('pisek', 1.93, 2.21, -.1, -.03, -.665, -.575, { bake: false }); }
  // reflektory, solární panely, cedulka
  g('cernyPlast', 1.86, 2.04, 2.33, 2.36, -.1, 0); g('sedySvetly', 1.85, 2.05, 2.36, 2.54, -.13, -.09); g('svetlo', 1.865, 2.035, 2.375, 2.525, -.134, -.129, { bake: false }); g('cernyPlast', 1.74, 1.88, 2.14, 2.26, -.09, -.05); g('svetlo', 1.755, 1.865, 2.155, 2.245, -.094, -.089, { bake: false }); g('cernyPlast', 1.98, 2.14, 2.15, 2.25, -.06, -.02);
  { const q = new THREE.BoxGeometry(.34, .015, .24); q.rotateX(.5); q.translate(SW + .12, str(SW - .1) + .1, .3); S.add('solar', q, m, false); const q2 = new THREE.BoxGeometry(.24, .015, .2); q2.rotateX(.35); q2.translate(SW / 2 + .1, HR + .085, .22); S.add('solar', q2, m, false); }
  g('cedule', .05, .23, Y0 + 1.1, Y0 + 1.33, -.012, -.002, { bake: false });
  // IBC nádrž, okapový svod do ní
  { const u0 = SW + .55, u1 = u0 + 1.15, v0 = 1.0, v1 = 2.0, y = -.05; g('cernyPlast', u0, u1, -.2, y, v0, v1); g('ibc', u0 + .04, u1 - .04, y, y + .98, v0 + .04, v1 - .04, { r: .07, k: 1 }); for (let i = 0; i < 5; i++) { const h = y + .08 + i * .21; for (const v of [v0, v1 - .018]) g('kov', u0, u1, h, h + .018, v, v + .018, { bake: false }); for (const u of [u0, u1 - .018]) g('kov', u, u + .018, h, h + .018, v0, v1, { bake: false }); } for (let i = 0; i < 6; i++) { const u = u0 + i * (u1 - u0 - .018) / 5, v = v0 + i * (v1 - v0 - .018) / 5; for (const q of [v0, v1 - .018]) g('kov', u, u + .018, y, y + 1.0, q, q + .018, { bake: false }); for (const q of [u0, u1 - .018]) g('kov', q, q + .018, y, y + 1.0, v, v + .018, { bake: false }); } g('kov', u0 + .3, u0 + .75, y + .42, y + .75, v0 - .006, v0 - .001, { bake: false }); }
  S.patro = 0;
}
export const lampyChata = [[CX - HL + T + .22, Y0 + 1.36, CZ - SW + .42, 2.2, 1, .8, .55], [CX + .25, 2.35, CZ - 1.95, 2.6, 1, .9, .75], [CX - 1.7, 2.35, CZ - 2.1, 2.2, 1, .78, .52]];
