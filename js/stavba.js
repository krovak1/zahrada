// Pomocné nástroje: sbírání geometrie podle materiálu a podlaží, zdi s otvory, kolize.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
const M4 = THREE.Matrix4;

export class Stavba {
  constructor() {
    this.skupiny = new Map(); // "patro|material" -> geometrie[]
    this.kolize = [];         // svislé stěny: {ax,az,bx,bz,r,y0,y1}
    this.kvadry = [];         // {x0,x1,z0,z1,y0,y1}
    this.plochy = [];         // pochozí plochy: {poly:[[x,z]..], y}
    this.dvere = [];
    this.patro = 0;
  }
  // uv: rozměry v metrech, podle převládající normály v lokálních souřadnicích
  add(mat, geo, m, bake = true) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      if (ay > ax && ay > az) { uv[i * 2] = x; uv[i * 2 + 1] = z; }
      else if (ax > az) { uv[i * 2] = z; uv[i * 2 + 1] = y; }
      else { uv[i * 2] = x; uv[i * 2 + 1] = y; }
    }
    if (this.uv) { const { du = 0, dv = 0, sw = 0 } = this.uv; for (let i = 0; i < uv.length; i += 2) { let a = uv[i], b = uv[i + 1]; if (sw) [a, b] = [b, a]; uv[i] = a + du; uv[i + 1] = b + dv; } }
    const o = new THREE.BufferGeometry();
    o.setAttribute('position', p); o.setAttribute('normal', n);
    o.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    if (m) o.applyMatrix4(m);
    const k = this.patro + '|' + mat + '|' + (bake ? 1 : 0);
    if (!this.skupiny.has(k)) this.skupiny.set(k, []);
    this.skupiny.get(k).push(o);
  }
  // kvádr z rohů
  box(mat, x0, x1, y0, y1, z0, z1, o = {}) {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0;
    const g = o.r ? new RoundedBoxGeometry(w, h, d, o.seg || 3, Math.min(o.r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d);
    const c = V((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    // uv ve světových metrech
    let m = new M4().makeTranslation(c.x, c.y, c.z);
    if (o.rot) m.multiply(new M4().makeRotationFromEuler(new THREE.Euler(...o.rot)));
    if (!o.rot && !o.otoc) { g.translate(c.x, c.y, c.z); m = null; }
    if (o.otoc) g.rotateZ(Math.PI / 2 * 0); 
    this.add(mat, g, m, o.bake !== false);
    if (o.k) this.kvadry.push({ x0, x1, y0, y1, z0, z1 });
  }
  cyl(mat, r0, r1, h, x, y, z, o = {}) {
    const g = new THREE.CylinderGeometry(r0, r1, h, o.n || 20, 1, !!o.open);
    const m = new M4().makeTranslation(x, y, z);
    if (o.rot) m.multiply(new M4().makeRotationFromEuler(new THREE.Euler(...o.rot)));
    this.add(mat, g, m, o.bake !== false);
  }
  // vodorovná deska z obrysu [x,z]
  deska(mat, poly, y0, y1, diry = [], chodit = false) {
    const s = new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], p[1])));
    diry.forEach(d => s.holes.push(new THREE.Path(d.map(p => new THREE.Vector2(p[0], p[1])))));
    const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false });
    g.rotateX(Math.PI / 2); g.translate(0, y1, 0);
    this.add(mat, g);
    if (chodit) this.plochy.push({ poly, diry, y: y1 });
  }
  /* Zeď od a do b. posun = posun vrstvy kolmo na zeď, t = tloušťka vrstvy.
     otvory: {s0,s1,y0,y1} podél zdi; dveřní otvor má y0 <= spodek. top = číslo nebo funkce(x,z). */
  zed(mat, a, b, t, y0, top, otvory = [], o = {}) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
    const T = s => typeof top === 'function' ? top(a[0] + ux * s, a[1] + uz * s) : top;
    const s = new THREE.Shape(); const dv = otvory.filter(h => h.y0 <= y0 + 1e-3).sort((p, q) => p.s0 - q.s0);
    s.moveTo(0, y0);
    for (const h of dv) { if (h.s0 > 1e-3) s.lineTo(h.s0, y0); else s.currentPoint; s.lineTo(h.s0, h.y1); s.lineTo(h.s1, h.y1); s.lineTo(h.s1, y0); }
    s.lineTo(L, y0);
    const body = typeof top === 'function' ? [...(o.lomy || []), 0, L].filter(q => q >= 0 && q <= L).sort((p, q) => q - p) : [L, 0];
    for (const q of [...new Set(body)]) s.lineTo(q, T(q));
    for (const h of otvory) if (h.y0 > y0 + 1e-3) {
      const p = new THREE.Path(); p.moveTo(h.s0, h.y0); p.lineTo(h.s0, h.y1); p.lineTo(h.s1, h.y1); p.lineTo(h.s1, h.y0); p.closePath(); s.holes.push(p);
    }
    const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false });
    const m = this.osa(a, b, (o.posun || 0) - t / 2);
    this.add(mat, g, m);
    if (o.kolize !== false) {
      let c = 0; const ks = (p, q) => { if (q - p > .02) this.kolize.push({ ax: a[0] + ux * p, az: a[1] + uz * p, bx: a[0] + ux * q, bz: a[1] + uz * q, r: (o.kt || t) / 2, y0, y1: Math.max(T(p), T(q)) }); };
      for (const h of dv) { ks(c, h.s0); c = h.s1; } ks(c, L);
    }
    if (o.lista) { // soklové lišty po obou stranách
      let c = 0; const ks = (p, q) => { if (q - p > .05) { const g2 = new THREE.BoxGeometry(q - p, .07, t + .026); g2.translate((p + q) / 2, y0 + .035 + (o.listaY || 0), t / 2); this.add('bila', g2, m); } };
      for (const h of dv) { ks(c, h.s0 - .05); c = h.s1 + .05; } ks(c, L);
    }
    return m;
  }
  osa(a, b, posun = 0) { // lokální x podél zdi, y nahoru, z kolmo
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), X = V(dx / L, 0, dz / L), Y = V(0, 1, 0), Z = V().crossVectors(X, Y);
    return new M4().makeBasis(X, Y, Z).setPosition(a[0] + Z.x * posun, 0, a[1] + Z.z * posun);
  }
  lok(mat, m, x0, x1, y0, y1, z0, z1, bake = true) { // kvádr v lokální soustavě
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); this.add(mat, g, m, bake);
  }
  okno(m, s0, s1, y0, y1, z, mat = 'okno', o = {}) { // rám + sklo, z = hloubka osazení
    const f = .075, d = .07;
    this.lok(mat, m, s0, s1, y0, y0 + f, z - d / 2, z + d / 2); this.lok(mat, m, s0, s1, y1 - f, y1, z - d / 2, z + d / 2);
    this.lok(mat, m, s0, s0 + f, y0 + f, y1 - f, z - d / 2, z + d / 2); this.lok(mat, m, s1 - f, s1, y0 + f, y1 - f, z - d / 2, z + d / 2);
    if (o.stred) this.lok(mat, m, (s0 + s1) / 2 - .05, (s0 + s1) / 2 + .05, y0 + f, y1 - f, z - d / 2, z + d / 2);
    this.lok('sklo', m, s0 + f, s1 - f, y0 + f, y1 - f, z - .008, z + .008, false);
    if (o.klika) this.lok('kov', m, s1 - .05, s1 - .025, (y0 + y1) / 2 - .02, (y0 + y1) / 2 + .1, z + o.klika * .035 - .01, z + o.klika * .035 + .02, false);
  }
  zarubne(m, s0, s1, y0, y1, t, mat = 'dvere') {
    const w = .07, h = t / 2 + .015; for (const [a, b] of [[s0 - w, s0 + .02], [s1 - .02, s1 + w]]) this.lok(mat, m, a, b, y0, y1 + w, -h, h); this.lok(mat, m, s0 + .02, s1 - .02, y1 - .02, y1 + w, -h, h);
  }
  sestav(materialy) {
    const koren = [0, 1, 2, 3, 4].map(() => new THREE.Group()); // přízemí, patro, střecha, chata
    for (const [k, gs] of this.skupiny) {
      const [p, mat, bake] = k.split('|'); const g = mergeGeometries(gs, false); const mt = materialy[mat];
      if (!mt) throw new Error('chybí materiál ' + mat);
      const u = g.attributes.uv, r = mt.userData.m || 1; for (let i = 0; i < u.array.length; i++) u.array[i] /= r;
      const me = new THREE.Mesh(g, mt); me.name = mat; me.castShadow = mat !== 'sklo' && !mt.userData.nestin; me.receiveShadow = true; me.userData.bake = bake === '1' && mat !== 'sklo';
      if (mat === 'sklo') me.renderOrder = 5; koren[p].add(me);
    }
    return koren;
  }
}
