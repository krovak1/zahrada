// Nábytek, sanita, venkovní prvky. Vlastní geometrie + rozmístění skenovaných modelů Poly Haven.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, Stavba } from './stavba.js';
import { P2 } from './dum.js';
import { skrin } from './funkce.js';

export const modely = []; // {m, x,y,z, ry, s, patro, vnitrni}
const mod = (m, x, y, z, ry = 0, s = 1, patro = 0, vnitrni = true, k = null) => modely.push({ m, x, y, z, ry, s, patro, vnitrni, k });

export function postavVybaveni(S) {
  S.patro = 0; const b = S.box.bind(S), c = S.cyl.bind(S);
  /* obývák */
  const polst = { r: .07, seg: 4 };
  b('latkaB', .56, 2.9, .06, .30, .56, 1.42, { r: .04, k: 0 }); b('latkaB', .56, 1.42, .06, .30, 1.42, 2.2, { r: .04 });
  b('latkaB', .56, 2.9, .28, .74, .54, .78, polst); b('latkaB', .54, .78, .28, .74, .78, 2.2, polst); b('latkaB', 2.74, 2.96, .1, .58, .56, 1.42, polst); b('latkaB', .56, 1.42, .1, .58, 2.12, 2.34, polst);
  b('latkaB', .8, 1.42, .28, .45, .8, 2.12, polst); b('latkaB', 1.44, 2.08, .28, .45, .8, 1.44, polst); b('latkaB', 2.1, 2.73, .28, .45, .8, 1.44, polst);
  const pol = (mat, x, y, z, rx, ry, rz, s = .44) => { const g = new RoundedBoxGeometry(s, s, .15, 5, .07); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / s * 2, v = p.getY(i) / s * 2; p.setZ(i, p.getZ(i) * (1 - .55 * Math.max(u * u, v * v) * Math.max(Math.abs(u), Math.abs(v)))); } g.computeVertexNormals(); S.add(mat, g, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z)); };
  pol('modra', 1.15, .64, .92, -.35, .5, .1); pol('modra', 2.42, .64, .90, -.3, -.1, -.08); pol('modra', .92, .64, 1.85, -.3, 1.5, .05);
  S.kvadry.push({ x0: .5, x1: 2.96, y0: 0, y1: .7, z0: .46, z1: 1.44 }, { x0: .5, x1: 1.44, y0: 0, y1: .7, z0: 1.4, z1: 2.34 });
  b('koberec', 1.25, 3.5, .003, .014, 1.25, 3.35);
  mod('modern_coffee_table_01', 2.25, .014, 2.12, Math.PI / 2, 1, 0, true, [.6, .3]); mod('modern_arm_chair_01', 3.35, .014, 2.45, -2.35, 1, 0, true, [.36, .36]);
  mod('modern_wooden_cabinet', 1.78, 0, 3.93, Math.PI, .92, 0, true, [1.12, .24]);
  b('cerna', 1.05, 2.55, .72, 1.56, 4.10, 4.14, { r: .008 }); b('tv', 1.065, 2.535, .735, 1.545, 4.092, 4.099); b('cerna', 1.6, 2.0, .625, .64, 3.98, 4.18); b('cerna', 1.75, 1.85, .63, .75, 4.12, 4.16);
  mod('ceramic_vase_01', .82, .626, 3.94, 0, .85); mod('pachira_aquatica_01', 6.55, 0, .95, 2.2, 1.0, 0, true, [.15, .15]);
  c('kvetinac', .17, .13, .3, 6.55, .15, .95); c('hlina', .155, .155, .01, 6.55, .285, .95);
  b('dub', .47, .77, .06, .72, 2.55, 3.55, { k: 1 }); for (const z of [3.04, 3.06]) b('cerna', .768, .775, .08, .70, z - .011, z - .008);
  mod('potted_plant_04', .62, .72, 2.8, .6, 1.3); mod('wooden_bowl_01', .62, .72, 3.25, 0, .8);
  mod('wall_clock', .475, 1.85, 3.1, Math.PI / 2, 1.1);
  // jídelna
  b('dub', 5.05, 6.55, .71, .75, 1.75, 2.65, { r: .008 }); for (const x of [5.13, 6.47]) for (const z of [1.83, 2.57]) b('dub', x - .035, x + .035, 0, .71, z - .035, z + .035); b('dub', 5.13, 6.47, .63, .71, 1.82, 1.85); b('dub', 5.13, 6.47, .63, .71, 2.55, 2.58);
  S.kvadry.push({ x0: 5.05, x1: 6.55, y0: 0, y1: .8, z0: 1.75, z1: 2.65 });
  for (const x of [5.42, 6.17]) { mod('dining_chair_02', x, 0, 1.52, 0, 1, 0, true, [.2, .2]); mod('dining_chair_02', x, 0, 2.88, Math.PI, 1, 0, true, [.2, .2]); } mod('dining_chair_02', 4.78, 0, 2.2, Math.PI / 2, 1, 0, true, [.2, .2]);
  mod('tea_set_01', 5.9, .75, 2.2, .4, 1); mod('wooden_bowl_01', 5.45, .75, 2.2, 0, .9); for (const [x, z, a] of [[5.42, 2.17, 0], [5.49, 2.22, 1], [5.43, 2.26, 2]]) mod(a == 1 ? 'lemon' : 'food_apple_01', x, a == 1 ? .82 : .785, z, a * 2, .9);
  mod('modern_ceiling_lamp_01', 5.8, 1.36, 2.2, 0, 1.02); mod('modern_ceiling_lamp_01', 2.3, 1.45, 2.3, 0, .95);
  /* kuchyně */
  const lin = (x0, x1, z0, z1, celo, n) => { // skříňky s dvířky
    b('celoK', x0, x1, .1, .87, z0, z1, { k: 1 }); b('cerna', x0 + (celo == '-x' ? .05 : 0), x1 - (celo == '+x' ? .05 : 0), 0, .1, z0 + (celo == '-z' ? .05 : 0), z1 - (celo == '+z' ? .05 : 0));
    for (let i = 1; i < n; i++) { if (celo[1] == 'z') { const x = x0 + (x1 - x0) * i / n, z = celo == '-z' ? z0 : z1; b('spara', x - .002, x + .002, .1, .87, z - .001, z + .001); } else { const z = z0 + (z1 - z0) * i / n, x = celo == '-x' ? x0 : x1; b('spara', x - .001, x + .001, .1, .87, z - .002, z + .002); } }
    for (let i = 0; i < n; i++) { if (celo[1] == 'z') { const a = x0 + (x1 - x0) * i / n, w = (x1 - x0) / n, z = celo == '-z' ? z0 - .02 : z1 + .008; b('kov', a + w * .3, a + w * .7, .78, .792, z, z + .012, { bake: false }); } else { const a = z0 + (z1 - z0) * i / n, w = (z1 - z0) / n, x = celo == '-x' ? x0 - .02 : x1 + .008; b('kov', x, x + .012, .78, .792, a + w * .3, a + w * .7, { bake: false }); } }
  };
  lin(5.35, 7.68, 2.96, 3.54, '+z', 4); lin(7.1, 7.68, 3.54, 4.84, '-x', 2); lin(6.02, 7.68, 4.84, 5.40, '-z', 3);
  b('celoK', 5.35, 7.05, .1, .87, 2.945, 2.96);
  // pracovní deska s dřezem
  const dl = [[5.3, 2.94], [7.68, 2.94], [7.68, 5.41], [6.02, 5.41], [6.02, 4.81], [7.07, 4.81], [7.07, 3.56], [5.3, 3.56]], drez = [[7.17, 3.95], [7.57, 3.95], [7.57, 4.5], [7.17, 4.5]];
  S.deska('kamen', dl, .87, .91, [drez]);
  b('kov', 7.17, 7.19, .70, .905, 3.95, 4.5); b('kov', 7.55, 7.57, .70, .905, 3.95, 4.5); b('kov', 7.19, 7.55, .70, .905, 3.95, 3.97); b('kov', 7.19, 7.55, .70, .905, 4.48, 4.5); b('kov', 7.17, 7.57, .69, .71, 3.95, 4.5);
  for (let i = 0; i < 7; i++) b('kov', 7.2, 7.55, .91, .914, 4.56 + i * .035, 4.575 + i * .035, { bake: false });
  c('kov', .018, .022, .26, 7.61, 1.04, 4.22); { const g = new THREE.TorusGeometry(.09, .012, 8, 20, Math.PI); S.add('kov', g, new THREE.Matrix4().makeTranslation(7.52, 1.17, 4.22), false); c('kov', .012, .012, .05, 7.43, 1.15, 4.22); }
  b('cerneSklo', 6.08, 6.68, .911, .916, 4.9, 5.38); for (const [x, z, r] of [[6.23, 5.02, .08], [6.53, 5.02, .1], [6.23, 5.26, .1], [6.53, 5.26, .08]]) { const g = new THREE.RingGeometry(r - .004, r, 36); g.rotateX(-Math.PI / 2); S.add('sedySvetly', g, new THREE.Matrix4().makeTranslation(x, .9166, z), false); }
  b('cerneSklo', 6.09, 6.67, .22, .74, 4.832, 4.842); b('kov', 6.14, 6.62, .69, .705, 4.8, 4.815);
  skrin(S, { mat: 'nerez', vnitrek: 'bilak', x0: 5.42, x1: 6.0, y0: .72, y1: 2.02, z0: 4.82, z1: 5.40, celo: '-z', n: 1, obsah: 'lednice', nazev: 'lednici', zem: 0 }); skrin(S, { mat: 'nerez', vnitrek: 'bilak', x0: 5.42, x1: 6.0, y0: .02, y1: .715, z0: 4.82, z1: 5.40, celo: '-z', n: 1, obsah: '', nazev: 'mrazák', zem: 0 });
  skrin(S, { mat: 'celoH', x0: 6.68, x1: 7.68, y0: 1.45, y1: 2.15, z0: 5.08, z1: 5.41, celo: '-z', n: 2, obsah: 'nadobi', nazev: 'skříňku', zem: 0, k: false }); b('nerez', 6.08, 6.68, 1.52, 1.58, 4.95, 5.41); b('nerez', 6.26, 6.5, 1.58, 2.54, 5.15, 5.41);
  mod('lemon', 7.35, .94, 3.2, 1, 1); mod('food_apple_01', 7.45, .91, 3.3, 1, 1); mod('food_apple_01', 7.32, .91, 3.35, 2, 1); mod('potted_plant_04', 7.55, 1.02, 4.8, 1, .9);
  // barové světlo, židle vynechány podle půdorysu
  /* předsíň, spíž, koupelna */
  skrin(S, { mat: 'dub', x0: 1.58, x1: 1.99, y0: .01, y1: 2.2, z0: 5.71, z1: 6.8, celo: '+x', n: 2 });
  b('koberecT', 2.95, 4.15, .003, .015, 7.15, 7.8); b('zrcadlo', 4.405, 4.415, .7, 1.9, 5.95, 6.45); b('dub', 4.415, 4.435, .66, 1.94, 5.91, 6.49);
  for (let i = 0; i < 5; i++) b('dub', 4.58, 5.43, .3 + i * .42, .325 + i * .42, 6.2, 6.565); S.kvadry.push({ x0: 4.58, x1: 5.43, z0: 6.2, z1: 6.57, y0: 0, y1: 2 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const h = .1 + ((i * 7 + j * 5) % 4) * .035; c(['zavar', 'nerez', 'zavar2', 'sedySvetly'][(i * 3 + j) % 4], .042, .042, h, 4.66 + j * .135, .325 + i * .42 + h / 2, 6.38 + (j % 2) * .06, { bake: false, n: 14 }); }
  for (let i = 0; i < 3; i++) b('dub', .5, .8, .3 + i * .45, .325 + i * .45, 4.48, 5.38); for (const z of [4.6, 5.0]) b('koberecT', .5, .78, .325, .55, z, z + .3, { r: .02 });
  pracka(5.95, 6.02); function pracka(x, z) { b('keram', x - .3, x + .3, 0, .85, z - .3, z + .28, { r: .015, k: 1 }); const t = new THREE.TorusGeometry(.17, .025, 12, 36); S.add('chrom', t, new THREE.Matrix4().makeTranslation(x, .43, z + .285)); c('cerneSklo', .155, .155, .02, x, .43, z + .285, { rot: [Math.PI / 2, 0, 0], n: 32 }); b('sedySvetly', x - .28, x + .28, .73, .82, z + .28, z + .284); c('chrom', .03, .03, .03, x + .1, .775, z + .29, { rot: [Math.PI / 2, 0, 0] }); }
  b('keram', 6.4, 6.84, 1.15, 1.9, 5.71, 6.02, { r: .02 }); b('cerneSklo', 6.52, 6.72, 1.28, 1.36, 6.018, 6.024); for (const x of [6.5, 6.62, 6.74]) c('chrom', .011, .011, .6, x, .86, 5.76);
  wc(6.9, 0, 7.02, -Math.PI / 2, 0); umyvadlo(5.45, 0, 7.9, Math.PI, 0); 
  b('koberecT', 5.0, 5.8, .004, .016, 6.95, 7.35);
  function wc(x, y, z, ry, p) { const old = S.patro; S.patro = p; const M = (g, mat) => S.add(mat, g, new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z));
    const pr = [[0, .18], [.10, .19], [.145, .26], [.18, .36], [.185, .40], [.15, .405], [.12, .33], [0, .26]].map(q => new THREE.Vector2(q[0], q[1])); const g = new THREE.LatheGeometry(pr, 36); g.scale(1, 1, 1.35); g.translate(0, 0, .32); M(g, 'keram2');
    const s = new THREE.TorusGeometry(.155, .022, 10, 40); s.rotateX(Math.PI / 2); s.scale(1, .7, 1.35); s.translate(0, .415, .32); M(s, 'keram'); const bk = new RoundedBoxGeometry(.3, .2, .2, 3, .04); bk.translate(0, .3, .1); M(bk, 'keram');
    const lid = new RoundedBoxGeometry(.36, .42, .03, 3, .014); lid.rotateX(-.16); lid.translate(0, .63, .06); M(lid, 'keram'); const tl = new THREE.BoxGeometry(.24, .16, .012); tl.translate(0, 1.0, .016); M(tl, 'chrom'); S.patro = old; }
  function umyvadlo(x, y, z, ry, p) { const old = S.patro; S.patro = p; const Q = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z), M = (g, mat) => S.add(mat, g, Q);
    const k = new THREE.BoxGeometry(.62, .5, .42); k.translate(0, .55, .22); M(k, 'dub'); const sp = new THREE.BoxGeometry(.62, .004, .002); sp.translate(0, .55, .431); M(sp, 'spara');
    const pr = [[0, .0], [.13, .0], [.2, .06], [.225, .12], [.212, .122], [.185, .065], [.12, .02], [0, .018]].map(q => new THREE.Vector2(...q)); const g = new THREE.LatheGeometry(pr, 40); g.scale(1.15, 1, .85); g.translate(0, .8, .23); M(g, 'keram2');
    const t = new THREE.CylinderGeometry(.014, .016, .28, 14); t.translate(0, .94, .05); M(t, 'chrom'); const t2 = new THREE.CylinderGeometry(.01, .01, .14, 12); t2.rotateX(Math.PI / 2); t2.translate(0, 1.06, .115); M(t2, 'chrom');
    const zr = new THREE.BoxGeometry(.6, .75, .012); zr.translate(0, 1.6, .02); if (p || true) M(zr, 'zrcadlo'); S.patro = old; }
  /* patro */
  S.patro = 1; const Y = P2 + .002;
  postel(.5, 2.5, 1.08, 2.72, '+x', true, 'modra'); nocni(.5, .95, .58, 1.03); nocni(.5, .95, 2.77, 3.2);
  mod('desk_lamp_arm_01', .72, Y + .52, 2.98, 1.6, .62, 1);
  function nocni(x0, x1, z0, z1) { b('dub', x0, x1, Y + .08, Y + .47, z0, z1, { k: 1, r: .006 }); b('cerna', x0 + .03, x1 - .03, Y, Y + .08, z0 + .03, z1 - .03); b('spara', x1 - .001, x1 + .002, Y + .27, Y + .275, z0, z1); }
  function postel(x0, x1, z0, z1, dir, dvoj, mat) { // hlava na -x nebo -z / +z
    b('dub', x0, x1, Y + .06, Y + .28, z0, z1, { r: .01 }); b('latkaB', x0 + .04, x1 - .04, Y + .26, Y + .46, z0 + .04, z1 - .04, polst);
    const du = (a0, a1, c0, c1) => { const g = new THREE.BoxGeometry(a1 - a0, .1, c1 - c0, 40, 3, 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), ex = Math.min(1, (((a1 - a0) / 2) - Math.abs(x)) / .1), ez = Math.min(1, (((c1 - c0) / 2) - Math.abs(z)) / .1), e = Math.max(0, Math.min(ex, ez)); if (p.getY(i) > 0) p.setY(i, .02 + .05 * Math.sqrt(e) + .012 * Math.sin(x * 9 + Math.sin(z * 6) * 1.6) * e + .008 * Math.sin(z * 14 + x * 5) * e); else p.setY(i, -.07 - (1 - e) * .12); } g.computeVertexNormals(); g.translate((a0 + a1) / 2, Y + .5, (c0 + c1) / 2); S.add(mat, g); };
    if (dir == '+x') { b('dub', x0 - .0, x0 + .05, Y, Y + .95, z0 - .02, z1 + .02, { r: .01 }); du(x0 + .62, x1 + .01, z0 - .03, z1 + .03); for (const z of [z0 + .43, z1 - .43]) { pol('latkaB', x0 + .28, Y + .60, z, -.75, Math.PI / 2, 0, .58); } pol('modra', x0 + .5, Y + .62, (z0 + z1) / 2 + .1, -.7, Math.PI / 2, .2, .42); }
    else { const h = dir == '+z'; du(x0 - .02, x1 + .02, h ? z0 + .55 : z0 - .01, h ? z1 + .01 : z1 - .55); pol('latkaB', (x0 + x1) / 2, Y + .57, h ? z0 + .27 : z1 - .27, h ? -.95 : -.95, h ? 0 : Math.PI, 0, .55); }
    S.kvadry.push({ x0, x1, z0, z1, y0: P2, y1: P2 + .6 });
  }
  b('dub', 3.52, 3.93, Y + .1, Y + .75, .75, 2.55, { k: 1, r: .006 }); b('cerna', 3.56, 3.9, Y, Y + .1, .8, 2.5); for (let i = 1; i < 3; i++) b('spara', 3.518, 3.522, Y + .1, Y + .75, .75 + i * .6 - .002, .75 + i * .6 + .002); b('spara', 3.518, 3.522, Y + .42, Y + .425, .75, 2.55);
  mod('ceramic_vase_01', 3.72, Y + .75, .95, 1, .8, 1); b('cerna', 3.86, 3.9, Y + .82, Y + 1.5, 1.25, 2.4, { r: .008 }); b('tv', 3.852, 3.861, Y + .835, Y + 1.485, 1.265, 2.385); b('cerna', 3.7, 3.88, Y + .75, Y + .83, 1.75, 1.9);
  skrin(S, { mat: 'celoH', x0: .94, x1: 2.45, y0: Y, y1: Y + 2.15, z0: 3.74, z1: 4.30, celo: '-z', n: 4 });
  b('koberec', 1.2, 3.2, P2 + .001, P2 + .013, 1.0, 3.1); mod('modern_ceiling_lamp_01', 2.2, 5.4 - 1.17 * .55, 2.6, 0, .55, 1);
  const pokoj = (zf, m2) => { const Z = z => zf ? 8.38 - z : z, B = (mat, x0, x1, y0, y1, za, zb, o) => b(mat, x0, x1, y0, y1, Math.min(Z(za), Z(zb)), Math.max(Z(za), Z(zb)), o);
    postel(4.10, 5.0, Math.min(Z(.5), Z(2.45)), Math.max(Z(.5), Z(2.45)), zf ? '-z' : '+z', false, 'modra');
    B('dub', 5.08, 6.9, Y + .71, Y + .74, .48, 1.15); B('dub', 5.08, 5.11, Y, Y + .71, .5, 1.13); B('dub', 6.5, 6.9, Y, Y + .71, .5, 1.1, { r: .004 }); for (let i = 1; i < 4; i++) B('spara', 6.5, 6.9, Y + i * .18, Y + i * .18 + .004, 1.1, 1.102); S.kvadry.push({ x0: 5.08, x1: 6.9, z0: Math.min(Z(.46), Z(1.15)), z1: Math.max(Z(.46), Z(1.15)), y0: P2, y1: P2 + .8 });
    B('dub', 6.6, 6.91, Y, Y + 1.15, 1.2, 2.05, { k: 1, r: .004 }); for (let i = 0; i < 3; i++) { B('cerna', 6.595, 6.61, Y + .08 + i * .37, Y + .4 + i * .37, 1.23, 2.02, { bake: false }); for (let j = 0; j < 11; j++) { const h = .2 + ((j * 7 + i * 3) % 5) * .02; B(['zavar', 'modra', 'latkaB', 'zavar2', 'sedy'][(j + i * 2) % 5], 6.585, 6.72, Y + .08 + i * .37, Y + .08 + i * .37 + h, 1.26 + j * .055, 1.305 + j * .055, { bake: false }); } }
    skrin(S, { mat: 'celoH', x0: 5.46, x1: 6.90, y0: Y, y1: Y + 2.15, z0: Math.min(Z(3.54), Z(4.10)), z1: Math.max(Z(3.54), Z(4.10)), celo: zf ? '+z' : '-z', n: 4 });
    // notebook + kancelářská židle
    const zn = Z(.86); b('sedy', 5.6, 5.95, Y + .741, Y + .756, zn - .12, zn + .12, { r: .005 }); { const g = new THREE.BoxGeometry(.35, .23, .008); g.translate(0, .115, 0); g.rotateX(zf ? .3 : -.3); S.add('tv', g, new THREE.Matrix4().makeTranslation(5.775, Y + .755, zn + (zf ? .12 : -.12))); }
    mod('desk_lamp_arm_01', 6.6, Y + .74 + .055, Z(.75), zf ? 2.4 : .7, .62, 1); zidle(5.75, Z(1.62), zf ? .3 : Math.PI + .3);
    mod('modern_ceiling_lamp_01', 5.5, 5.4 - 1.17 * .5, Z(2.7), 0, .5, 1);
  };
  function zidle(x, z, ry) { const Q = new THREE.Matrix4().makeRotationY(ry).setPosition(x, Y, z), M = (g, mat) => S.add(mat, g, Q); for (let i = 0; i < 5; i++) { const g = new THREE.BoxGeometry(.045, .03, .3); g.translate(0, .075, .15); g.rotateY(i * Math.PI * .4); M(g, 'cerna'); const k = new THREE.CylinderGeometry(.028, .028, .04, 12); k.rotateZ(Math.PI / 2); k.translate(0, .03, .29); k.rotateY(i * Math.PI * .4); M(k, 'cerna'); } const t = new THREE.CylinderGeometry(.025, .025, .34, 14); t.translate(0, .25, 0); M(t, 'chrom'); const s = new RoundedBoxGeometry(.48, .09, .47, 4, .04); s.translate(0, .46, 0); M(s, 'cernaLatka'); const o = new RoundedBoxGeometry(.44, .55, .07, 4, .03); o.rotateX(.12); o.translate(0, .82, .22); M(o, 'cernaLatka'); const w = new THREE.BoxGeometry(.05, .35, .02); w.translate(0, .6, .235); M(w, 'cerna'); S.kvadry.push({ x0: x - .22, x1: x + .22, z0: z - .22, z1: z + .22, y0: P2, y1: P2 + .9 }); }
  pokoj(false); pokoj(true);
  // koupelna v patře
  umyvadlo(2.15, P2, 5.57, 0, 1); wc(2.15, P2, 7.90, Math.PI, 1);
  { // vana
    const x0 = 2.98, x1 = 3.91, z0 = 6.15, z1 = 7.9, s = new THREE.Shape(); s.moveTo(x0 + .35, z0); s.lineTo(x1, z0); s.lineTo(x1, z1); s.lineTo(x0, z1); s.lineTo(x0, z0 + .5); s.quadraticCurveTo(x0, z0, x0 + .35, z0);
    const e = new THREE.Path(); e.absellipse((x0 + x1) / 2, (z0 + z1) / 2 + .03, .36, .74, 0, Math.PI * 2, true); s.holes.push(e); const g = new THREE.ExtrudeGeometry(s, { depth: .56, bevelEnabled: false, curveSegments: 40 }); g.rotateX(Math.PI / 2); g.translate(0, Y + .56, 0); S.add('keram', g);
    const pr = [[0, .12], [.25, .125], [.32, .2], [.355, .4], [.362, .565]].map(q => new THREE.Vector2(...q)); const v = new THREE.LatheGeometry(pr, 48); v.scale(1, 1, .745 / .362); v.translate((x0 + x1) / 2, Y, (z0 + z1) / 2 + .03); S.add('keram2', v); S.kvadry.push({ x0, x1, z0, z1, y0: P2, y1: P2 + .6 });
    c('chrom', .016, .016, .2, 3.86, Y + .66, 6.5); const t = new THREE.CylinderGeometry(.012, .012, .2, 12); t.rotateZ(Math.PI / 2); S.add('chrom', t, new THREE.Matrix4().makeTranslation(3.77, Y + .75, 6.5)); }
  b('koberecT', 2.2, 2.9, P2 + .004, P2 + .016, 6.3, 7.1);
  /* svítidla */
  for (const [x, y, z, r] of [[3.4, 2.55, 6.6, .16], [5.9, 2.55, 6.9, .14], [5.0, 2.55, 6.1, .09], [6.4, 2.55, 4.2, .16], [1.7, 2.55, 4.9, .08]]) { S.patro = 1; c('svetlo', r, r * .92, .05, x, y - .025, z, { bake: false, n: 32 }); }
  for (const [x, z, r] of [[3.9, 4.2, .16], [2.6, 6.2, .15]]) { S.patro = 2; c('svetlo', r, r * .92, .05, x, 5.375, z, { bake: false, n: 32 }); }
  /* venek: terasa, pergola, stání, vchod */
  S.patro = 0;
  const dl2 = (x0, x1, y1, z0, z1) => { S.box('dlazba', x0, x1, -.4, y1, z0, z1); S.plochy.push({ poly: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y: y1 }); };
  dl2(0, 6.2, -.05, -2.25, 0); dl2(-3.3, 0, -.13, 2.1, 22); dl2(7.38, 9.3, -.13, -.9, 9.6); dl2(6.2, 7.38, -.13, -.9, 0); dl2(0, 7.38, -.13, 8.38, 9.6); dl2(2.1, 5.1, -.03, 8.38, 9.75); dl2(2.9, 4.4, -.13, 9.6, 13.5); dl2(0, 4.4, -.13, 13.5, 15);
  // pergola
  for (const x of [.55, 4.5]) { S.box('sedy', x - .06, x + .06, -.1, 2.35, -2.12, -2.0, { k: 1 }); S.box('sedy', x - .05, x + .05, 2.35, 2.53, -2.2, .0); }
  S.box('sedy', .35, 4.7, 2.2, 2.35, -2.12, -2.0); for (let i = 0; i < 5; i++) S.box('sedy', .35, 4.7, 2.53, 2.6, -2.05 + i * .42, -1.99 + i * .42);
  mod('outdoor_table_chair_set_01', 2.3, -.05, -1.15, .3, 1, 0, false, [.45, .6]);
  // kryté stání
  S.box('cihla', -3.6, -3.3, -.4, 2.3, 2.1, 9.6, { k: 1 }); S.box('sedySvetly', -3.66, -3.24, 2.3, 2.38, 2.04, 9.66);
  for (let i = 0; i < 9; i++) { const z = 2.35 + i * .72; S.box('sedySvetly', -3.6, 0, 2.38, 2.54, z - .04, z + .04); } S.box('sedySvetly', -3.6, 0, 2.38, 2.6, 8.72, 8.8); S.box('sedySvetly', -3.56, -3.4, 2.38, 2.6, 2.1, 8.8);
  mod('covered_car', -1.65, -.13, 5.1, 0, 1.02, 0, false, [.95, 2.2]);
  // stříška a světla u vchodu
  S.box('sedySvetly', 2.7, 4.95, 2.42, 2.47, 8.38, 9.45); S.box('sedySvetly', 2.7, 4.95, 2.40, 2.52, 9.4, 9.46); for (const x of [3.0, 4.65]) { const p = V(x, 2.47, 9.3), q = V(x, 3.1, 8.4), d = V().subVectors(q, p), g = new THREE.CylinderGeometry(.008, .008, d.length(), 8); S.add('kov', g, new THREE.Matrix4().compose(p.add(q).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)), false); }
  const lampa = (x, y, z, dz) => { S.box('kov', x - .03, x + .03, y - .12, y + .12, Math.min(z, z + dz * .02), Math.max(z, z + dz * .02)); c('kov', .04, .04, .16, x, y + .04, z + dz * .08); c('svetlo', .036, .036, .07, x, y - .07, z + dz * .08, { bake: false }); };
  lampa(2.6, 1.8, 8.38, 1); lampa(4.75, 1.8, 8.41, 1); lampa(2.5, 2.0, -.03, -1); lampa(4.88, 2.0, -.03, -1);
  b('hnedyKob', 3.0, 3.95, -.03, -.015, 8.5, 9.0);
  for (const x of [1.0, 5.5]) S.box('truhlik', x, x + .9, .97, 1.13, 8.44, 8.62);
}

// Zdroje umělého světla pro předpočítané osvětlení: x,y,z, síla, r,g,b
const T = [1, .74, .47];
export const lampy = [[5.8, 1.62, 2.2, 5, ...T], [2.3, 1.7, 2.3, 5, ...T], [6.4, 2.4, 4.2, 4.5, ...T], [3.4, 2.4, 6.6, 3.2, ...T], [5.9, 2.4, 6.9, 3, ...T], [5, 2.4, 6.1, 1, ...T], [1.7, 2.4, 4.9, 1, ...T], [2.2, 4.9, 2.6, 3.2, ...T], [5.5, 4.95, 2.7, 3, ...T], [5.5, 4.95, 5.68, 3, ...T], [3.9, 5.25, 4.2, 2.4, ...T], [2.6, 5.25, 6.2, 2.6, ...T], [2.6, 1.7, 8.55, 1.6, ...T], [4.75, 1.7, 8.58, 1.6, ...T], [2.5, 1.9, -.2, 1.6, ...T], [4.88, 1.9, -.2, 1.6, ...T], [.6, 3.6, 2.9, .7, ...T]];

export const mistnosti = [ // [název, m², x0,x1,z0,z1, y]
  ['Koupelna s kotlem', 4.4, 5.55, 6.95, 5.65, 7.95, 0], ['Koupelna s kotlem', 4.4, 4.5, 5.6, 6.65, 7.95, 0], ['Spíž', .9, 4.5, 5.5, 5.6, 6.6, 0], ['Komora pod schody', 2.4, .4, 2.75, 4.4, 5.45, 0], ['Předsíň', 5.9, .4, 4.5, 5.5, 8.0, 0], ['Obývák s kuchyní', 31.2, .3, 7.9, .3, 5.6, 0],
  ['Koupelna', 5.7, 1.5, 4.0, 5.49, 8, P2], ['Balkon', 3.9, 7.38, 8.5, 2.2, 6.2, P2], ['Schodiště', null, .3, 2.3, 4.4, 8, P2]];
