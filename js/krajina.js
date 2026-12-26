// Louka: terén, vlnící se tráva kolem kamery, stromy, les na obzoru, květiny.
import * as THREE from 'three';
import { giPatch, gi, POLE_R } from './materialy.js';
import { ROVNO as ROVNO1, DOM_A, DOM_B, STANEK } from './sousedi.js';
import { ROVNO2, SILV, LES, HAJ, VX, ROZ, VETRNIKY, SOLAR } from './mista.js';
import { DLAZBA, BUD, DOMY } from './vesnice.js';
import { TRAVA2, DVUR } from './statek.js';
import { CHODNIKY, zahony, VCEL, BOUDA, KUR, VOL } from './zahrada.js';

// hustota listů se s dálkou neztrácí (alfa se zesiluje podle mip úrovně)
const MIP = `#include <map_fragment>
 vec2 tsz=vec2(textureSize(map,0)); vec2 mdx=dFdx(vMapUv*tsz), mdy=dFdy(vMapUv*tsz); float mpl=max(0.,.5*log2(max(dot(mdx,mdx),dot(mdy,mdy)))); diffuseColor.a*=1.+mpl*.28;`;
const ROVNO = [...ROVNO1, ...ROVNO2, [DVUR.x, DVUR.z, 15, 23, -.2]];
const ROC = 'uniform vec4 uRoc;\n#define uRocT uRoc\n';
const S = Math.sin, C = Math.cos, ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const jz = (x, z) => (1 - ss(.55, 1.15, Math.hypot((x - 15.5) / 4.4, (z + 21.5) / 3.3))) * .75;
const KOP = [[-150, -560, 250, 120, 72], [230, -640, 300, 130, 58], [-520, -120, 140, 280, 60]];
export const kop = (x, z) => KOP.reduce((s, k) => s + k[4] * Math.exp(-(((x - k[0]) / k[2]) ** 2 + ((z - k[1]) / k[3]) ** 2)), 0);
const POLE = [33, -112, 150, 17]; export const pole = (x, z) => x > POLE[0] && x < POLE[2] && z > POLE[1] && z < POLE[3];
const rovno = (x, z, h) => { for (const r of ROVNO) { const d = Math.hypot(x - r[0], z - r[1]); if (d < r[3]) h = r[4] + (h - r[4]) * ss(r[2], r[3], d); } return h; };
export const vyska = (x, z) => rovno(x, z, vyska0(x, z));
const vyska0 = (x, z) => { const d = Math.hypot(x - 3, z - 5); return -.2 + ss(32, 110, d) * (2.6 * S(x * .021 + 1) * C(z * .017 + .4) + 1.1 * S(x * .043 + z * .031)) + ss(110, 420, d) * 15 * (.65 + .35 * S(Math.atan2(z, x) * 3 + 1)) + ss(8, 26, d) * .10 * S(x * .33 + 1.3 * S(z * .21)) * C(z * .29) * ss(36, 48, Math.hypot(x, z + 8)) - jz(x, z) + kop(x, z); };
const G_VYSKA = /* glsl */`
float kop(vec2 p){ return ${KOP.map(k => `${k[4].toFixed(1)}*exp(-dot((p-vec2(${k[0].toFixed(1)},${k[1].toFixed(1)}))/vec2(${k[2].toFixed(1)},${k[3].toFixed(1)}),(p-vec2(${k[0].toFixed(1)},${k[1].toFixed(1)}))/vec2(${k[2].toFixed(1)},${k[3].toFixed(1)})))`).join('+')}; }
float vyska(vec2 p){ float d=length(p-vec2(3.,5.)); float h=-.2+smoothstep(32.,110.,d)*(2.6*sin(p.x*.021+1.)*cos(p.y*.017+.4)+1.1*sin(p.x*.043+p.y*.031))+smoothstep(110.,420.,d)*15.*(.65+.35*sin(atan(p.y,p.x)*3.+1.))+smoothstep(8.,26.,d)*.10*sin(p.x*.33+1.3*sin(p.y*.21))*cos(p.y*.29)*smoothstep(36.,48.,length(p-vec2(0.,-8.)))-(1.-smoothstep(.55,1.15,length((p-vec2(15.5,-21.5))/vec2(4.4,3.3))))*.75+(length(p)>200.?kop(p):0.); ${ROVNO.map(r => `h=mix(${r[4].toFixed(3)},h,smoothstep(${r[2].toFixed(1)},${r[3].toFixed(1)},length(p-vec2(${r[0].toFixed(1)},${r[1].toFixed(1)}))));`).join(' ')} return h; }`;
// zpevněné plochy bez trávy: x0,z0,x1,z1
const PL = [[ROZ.x - 3.8, ROZ.z - 3.8, ROZ.x + 3.8, ROZ.z + 3.8], ...VETRNIKY.map(q => [q[0] - 3.4, q[1] - 3.4, q[0] + 3.4, q[1] + 3.4]), [ROZ.x - 1, 21, ROZ.x + 1, ROZ.z - 3], ...TRAVA2, [-4.25, -17.45, -.25, -12.75], [-.12, -17.75, 2.5, -12.65], ...CHODNIKY.map(c => [c[0] - .06, c[1] - .06, c[2] + .06, c[3] + .06]), [-3.65, 2.05, .05, 22], [-.05, -2.28, 7.45, 9.65], [6.1, -.93, 9.33, 9.63], [2.05, 8.3, 5.13, 9.8], [2.87, 9.5, 4.43, 15], [-.05, 13.47, 4.43, 15.03],
  ...zahony.map(b => b.slice(0, 4).map((v, i) => v + (i < 2 ? -.06 : .06))), [VCEL.x0 - .05, VCEL.z0 - .05, VCEL.x1 + .1, VCEL.z1 + .45], [BOUDA.x - .7, BOUDA.z - .55, BOUDA.x + .7, BOUDA.z + .55], [-7.6, -6.3, -5.6, -4.3], [KUR.x0 - .1, KUR.z0, KUR.x1 + .1, KUR.z1],
  [DOM_A.x - 5.5, DOM_A.z - 4.1, DOM_A.x + 5.5, DOM_A.z + 4.1], [DOM_A.x - .5, DOM_A.z + 4, DOM_A.x + 1.4, DOM_A.z + 12.6], [DOM_A.x + 3.4, DOM_A.z + 4.6, DOM_A.x + 6.6, DOM_A.z + 12.6], [DOM_A.x - 9.8, DOM_A.z - 2.6, DOM_A.x - 6.6, DOM_A.z + 3.4], [DOM_A.x + 7.4, DOM_A.z - 3.6, DOM_A.x + 10.8, DOM_A.z - .4],
  [DOM_B.x - 4.3, DOM_B.z - 4.7, DOM_B.x + 4.3, DOM_B.z + 4.7], [DOM_B.x - .75, DOM_B.z - 13, DOM_B.x + .4, DOM_B.z - 4.6], [DOM_B.x - 9.1, DOM_B.z - .7, DOM_B.x - 5.9, DOM_B.z + 3.5], [STANEK.x - 1.7, STANEK.z - 1, STANEK.x + 1.7, STANEK.z + 1]];
export const cestaZ = x => { const q = 24.2 + 2.6 * S(x * .035 + .4) + 7 * ss(25, 110, Math.abs(x)) * S(x * .013), m = ss(130, 165, -x) * (1 - ss(335, 375, -x)); return q + (SILV - q) * m; };
export const vLese = (x, z) => Math.hypot((x - LES.x) / LES.rx, (z - LES.z) / LES.rz) < 1;
const PLV = [...DLAZBA.map(q => [q[1], q[3], q[2], q[4]]), ...[...Object.values(BUD), ...DOMY.map(d => ({ ...d, d: 7.6 }))].map(b => { const q = b.o % 2, w = (q ? b.d : b.w) / 2 + .3, d = (q ? b.w : b.d) / 2 + .3; return [b.x - w, b.z - d, b.x + w, b.z + d]; }), [-239.5, -31.6, -234.5, -27.6], [-212.4, -25.8, -210.6, -12.9], [HAJ.x - 3.6, HAJ.z - 4.4, HAJ.x + 3.6, HAJ.z + 4.4]];
const rct = p => `f*=1.-step(${p[0].toFixed(2)},p.x)*step(p.x,${p[2].toFixed(2)})*step(${p[1].toFixed(2)},p.y)*step(p.y,${p[3].toFixed(2)});`;
const G_PL = /* glsl */`
uniform sampler2D uPoleM; uniform vec4 uPoleZ;
vec4 rpgPole(vec2 p){ vec2 u=(p-vec2(${POLE_R.x.toFixed(1)},${POLE_R.z.toFixed(1)}))/${POLE_R.s.toFixed(1)}; if(uPoleZ.x<.5||u.x<0.||u.y<0.||u.x>1.||u.y>1.) return vec4(0.); return vec4(texture2D(uPoleM,u).rgb,1.); }
float cestaZ(float x){ float q=24.2+2.6*sin(x*.035+.4)+7.*smoothstep(25.,110.,abs(x))*sin(x*.013); return mix(q,${SILV.toFixed(1)},smoothstep(130.,165.,-x)*(1.-smoothstep(335.,375.,-x))); }
float lesP(vec2 p){ return 1.-smoothstep(.82,1.04,length((p-vec2(${LES.x.toFixed(1)},${LES.z.toFixed(1)}))/vec2(${LES.rx.toFixed(1)},${LES.rz.toFixed(1)}))); }
float vyb(vec2 p){ vec2 a=smoothstep(vec2(${(VOL.x0 - .1).toFixed(2)},${(VOL.z0 - .1).toFixed(2)}),vec2(${(VOL.x0 + .4).toFixed(2)},${(VOL.z0 + .4).toFixed(2)}),p)*(1.-smoothstep(vec2(${(VOL.x1 - .4).toFixed(2)},${(VOL.z1 - .4).toFixed(2)}),vec2(${(VOL.x1 + .1).toFixed(2)},${(VOL.z1 + .1).toFixed(2)}),p)); return a.x*a.y; }
float pole(vec2 p){ vec2 a=smoothstep(vec2(33.5,-112.),vec2(34.5,-111.),p)*(1.-smoothstep(vec2(149.,-20.6),vec2(150.,-20.),p)); return a.x*a.y; }
float orba(vec2 p){ vec2 a=smoothstep(vec2(32.6,-19.4),vec2(33.4,-19.),p)*(1.-smoothstep(vec2(119.,16.),vec2(120.,16.6),p)); return a.x*a.y; }
float volno(vec2 p){ float f=1.; if(p.x<-95.){ ${PLV.map(rct).join('')} f*=1.-.55*lesP(p); } else { ${PL.map(rct).join('')} }
 float c=abs(p.y-cestaZ(p.x)); f*=max(smoothstep(1.35,1.75,c),1.-smoothstep(.25,.42,c))*mix(1.,.45,1.-smoothstep(.3,.5,c)); { vec4 rp=rpgPole(p); f*=rp.a>.5?rp.g*uPoleZ.y*2.9+(1.-rp.r)*(1.-rp.g)*.42:1.-orba(p); } f*=smoothstep(.9,1.,length((p-vec2(15.5,-21.5))/vec2(4.4,3.3))); return f; }
float orbaN(vec2 p){ vec4 r=rpgPole(p); return r.a>.5?r.r*(1.-.75*r.g):orba(p); }
float hsh(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float nz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y); }
vec3 travaTon(vec2 p){ float a=nz(p*.045),b=nz(p*.21+7.),c=nz(p*.9+3.); vec3 zl=vec3(2.5,1.75,1.5)*(.8+.3*b+.2*c); if(pole(p)>.5) return zl*mix(vec3(1.),vec3(.45,.9,.4),uRocT.x); vec4 rp=rpgPole(p); if(rp.a>.5) return rp.g>.3?mix(vec3(.95,1.45,.7),zl,uPoleZ.z):zl*.62;
 return mix(vec3(.80,.92,.62),vec3(1.22,1.10,.66),a)*(.78+.34*b+.14*c)*mix(vec3(1.),vec3(.86,1.10,.72),uRocT.x)*mix(vec3(1.),vec3(1.30,1.0,.62)*(.85+.3*b),uRocT.y); }`;
export const naTrave = (x, z) => !(x < -95 ? PLV : PL).some(p => x > p[0] - .15 && x < p[2] + .15 && z > p[1] - .15 && z < p[3] + .15) && Math.abs(z - cestaZ(x)) > 1.9 && Math.hypot((x - 15.5) / 4.4, (z + 21.5) / 3.3) > 1.05;

const rnd = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

export function teren(tex) {
  const R = 96, A = 180, pos = [], idx = [], nor = [];
  for (let i = 0; i <= R; i++) { const r = i / R, rr = i < 40 ? i * .9 : 36 * Math.pow(1500 / 36, (i - 40) / (R - 40)); for (let a = 0; a <= A; a++) { const f = a / A * Math.PI * 2, x = 3 + C(f) * rr, z = 5 + S(f) * rr; pos.push(x, vyska(x, z), z); const e = .4, n = new THREE.Vector3(vyska(x - e, z) - vyska(x + e, z), 2 * e, vyska(x, z - e) - vyska(x, z + e)).normalize(); nor.push(n.x, n.y, n.z); } }
  for (let i = 0; i < R; i++) for (let a = 0; a < A; a++) { const p = i * (A + 1) + a, q = p + A + 1; idx.push(p, p + 1, q, q, p + 1, q + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx);
  const m = new THREE.MeshStandardMaterial({ roughness: 1, map: tex.trava, normalMap: tex.travaN });
  const st = { tSterk: { value: tex.sterk }, tTrava2: { value: tex.trava2 }, tLes: { value: tex.les } };
  giPatch(m, { klic: 'teren', fHlava: '#define uRocT uRoc\nuniform sampler2D tSterk,tTrava2,tLes;' + G_VYSKA + G_PL, vert: '',
    barva: `vec2 wp=vWP.xz; float dl=length(vWP-cameraPosition);
     vec3 g1=texture2D(map,wp*.55).rgb, g2=texture2D(map,wp.yx*.13+.3).rgb, g3=texture2D(tTrava2,wp*.034).rgb;
     vec3 gc=mix(g1,g2,smoothstep(6.,34.,dl)*.7); gc=mix(gc,g3*1.1,smoothstep(20.,120.,dl)*.75);
     gc*=travaTon(wp); gc=mix(gc,vec3(.155,.205,.06),.35);
     float c=abs(wp.y-cestaZ(wp.x))+.35*(nz(wp*1.7)-.5); float k=(1.-smoothstep(1.25,1.7,c))*mix(1.,.35,1.-smoothstep(.2,.5,c));
     vec3 sc=texture2D(tSterk,wp*.5).rgb*vec3(.92,.82,.68); gc=mix(gc,sc,k);
     { float pl=pole(wp); float rad=.5+.5*sin(wp.x*5.2); vec3 zl=mix(vec3(.50,.36,.13),vec3(.62,.47,.20),nz(wp*.4))*(.85+.2*rad*(1.-smoothstep(20.,90.,dl)))*(.8+.3*nz(wp*.05)); gc=mix(gc,zl,pl); { float o=orba(wp), br=wp.y*4.2+.35*nz(wp*vec2(.5,1.5)), s2=.5+.5*sin(br); float hr=nz(wp*vec2(5.,7.))*.55+nz(wp*13.)*.45; vec3 oc=texture2D(tSterk,wp*.4).rgb*vec3(.36,.235,.15)*(.35+.75*s2)*(.6+.8*hr); oc=mix(oc,vec3(.115,.072,.044)*(.8+.4*nz(wp*.12)),smoothstep(25.,110.,dl)); gc=mix(gc,oc,o); } float kk=smoothstep(4.,16.,kop(wp)); gc=mix(gc,mix(vec3(.030,.055,.020),vec3(.075,.115,.035),nz(wp*.08)*.6+nz(wp*.35)*.5),kk); float vb=vyb(wp); vec3 hl=texture2D(tSterk,wp*.45).rgb*vec3(.40,.28,.19); gc=mix(gc,hl,vb*smoothstep(.25,.6,nz(wp*1.3)*.6+nz(wp*4.)*.5)); float jq=length((wp-vec2(15.5,-21.5))/vec2(4.4,3.3)); gc=mix(gc,hl*.55,1.-smoothstep(.93,1.04,jq+.08*(nz(wp*2.)-.5))); }
     { float lp=lesP(wp); if(lp>.01){ vec3 lc=mix(texture2D(tLes,wp*.42).rgb,texture2D(tLes,wp.yx*.11+.4).rgb,.35)*(.75+.7*nz(wp*.22)); lc=mix(lc,gc*.6,smoothstep(.55,.8,nz(wp*.17+7.))*.7); gc=mix(gc,lc,lp*(1.-k)*.95); } }
     { vec4 rp=rpgPole(wp); if(rp.a>.5){ float hr=nz(wp*vec2(5.,7.))*.55+nz(wp*13.)*.45, rd=.5+.5*sin(wp.x*21.+nz(wp*2.)); vec3 st=mix(vec3(.24,.19,.085),vec3(.15,.17,.06),nz(wp*.7))*(.7+.5*hr); vec3 se=texture2D(tSterk,wp*.6).rgb*vec3(.33,.22,.14)*(.55+.4*rd)*(.7+.5*hr); vec3 zem=mix(gc,se,rp.g); if(rp.r<.99&&rp.g<.99) zem=mix(st,zem,smoothstep(.3,.7,rp.r)); gc=zem*mix(vec3(1.),vec3(.8,1.15,.7),rp.g*uPoleZ.y*(1.-uPoleZ.z)*.8); } }
     gc*=1.-.28*uRoc.w; gc=mix(gc,vec3(.80,.85,.93)*(.86+.2*nz(wp*.5)+.08*nz(wp*3.)),uRoc.z*(1.-.5*k*nz(wp*.9))*(1.-.35*smoothstep(4.,16.,kop(wp))));
     float ob=1.; diffuseColor.rgb=gc;` });
  const ob = m.onBeforeCompile; m.onBeforeCompile = s => { ob(s); Object.assign(s.uniforms, st);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `{ vec3 nt=texture2D(normalMap,vWP.xz*.55).xyz*2.-1.; float f=1.-smoothstep(5.,40.,length(vWP-cameraPosition)); vec3 wn=normalize(inverseTransformDirection(normal,viewMatrix)+vec3(nt.x,0.,-nt.y)*f*.7+vec3(nz(vWP.xz*9.)-.5,0.,cos(vWP.z*4.2+.35*nz(vWP.xz*vec2(.5,1.5)))*-1.1+nz(vWP.zx*9.+4.)-.5)*orbaN(vWP.xz)*.75*(1.-.8*uRoc.z)*(1.-smoothstep(20.,90.,length(vWP-cameraPosition)))); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`); };
  // jemnější kus terénu pod lesem a vesnicí; hrubá síť pod ním klesne
  { const X0 = -350, X1 = -66, Z0 = -80, Z1 = 116, k = 2.5, p = g.attributes.position; for (let i = 0; i < p.count; i++) { const o = Math.min(p.getX(i) - X0, X1 - p.getX(i), p.getZ(i) - Z0, Z1 - p.getZ(i)); if (o > 20) p.setY(i, p.getY(i) - 6); else if (o > 0) p.setY(i, p.getY(i) - .15); }
    const nx = Math.round((X1 - X0) / k), nz2 = Math.round((Z1 - Z0) / k), P = [], N = [], I = []; for (let j = 0; j <= nz2; j++) for (let i = 0; i <= nx; i++) { const x = X0 + i * k, z = Z0 + j * k, e = .5, n = new THREE.Vector3(vyska(x - e, z) - vyska(x + e, z), 2 * e, vyska(x, z - e) - vyska(x, z + e)).normalize(); P.push(x, vyska(x, z), z); N.push(n.x, n.y, n.z); } for (let j = 0; j < nz2; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g2.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g2.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g2.setIndex(I); const me = new THREE.Mesh(g, m), m2 = new THREE.Mesh(g2, m), G = new THREE.Group(); for (const q of [me, m2]) { q.receiveShadow = true; q.name = 'teren'; G.add(q); } return G; }
}

// Tráva: instance trsů, které se opakují v okně kolem kamery
export function trava(pocet, okno, vyskaSt, sirka, stebel, vnitrni = 0) {
  const r = rnd(okno * 7), pos = [], nor = [], uv = [], idx = [], zak = [], seg = vnitrni ? 1 : 2;
  for (let b = 0; b < stebel; b++) {
    const a = r() * 6.283, rad = Math.sqrt(r()) * okno / Math.sqrt(pocet) * .95, bx = C(a) * rad, bz = S(a) * rad, f = r() * 6.283, h = vyskaSt * (.55 + r() * .75), w = sirka * (.7 + r() * .6), nk = (.25 + r() * .75) * h * .75, na = r() * 6.283, dx = C(f), dz = S(f), i0 = pos.length / 3, kv = r();
    for (let s = 0; s <= seg; s++) { const t = s / seg, y = h * t * (1 - .12 * t), k = nk * t * t, ww = w * (1 - t * .55); for (const q of s == seg ? [0] : [-1, 1]) { pos.push(bx + dx * ww * q + C(na) * k, y, bz + dz * ww * q + S(na) * k); nor.push(C(na) * .35 - dz * q * .3, 1, S(na) * .35 + dx * q * .3); uv.push(t, kv); zak.push(bx, bz); } }
    for (let s = 0; s < seg; s++) { const p = i0 + s * 2; if (s == seg - 1) idx.push(p, p + 1, p + 2); else idx.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); }
  }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.setAttribute('zak', new THREE.Float32BufferAttribute(zak, 2)); const o = new Float32Array(pocet * 4), n = Math.ceil(Math.sqrt(pocet)); for (let i = 0; i < pocet; i++) { o[i * 4] = ((i % n) + r()) / n * okno; o[i * 4 + 1] = (Math.floor(i / n) + r()) / n * okno; o[i * 4 + 2] = r() * 6.283; o[i * 4 + 3] = .7 + r() * .6; }
  g.setAttribute('ofs', new THREE.InstancedBufferAttribute(o, 4)); g.instanceCount = pocet;
  const m = new THREE.MeshStandardMaterial({ roughness: .75, side: THREE.DoubleSide }); m.defines = { USE_UV: '' };
  giPatch(m, { klic: 'trava' + vnitrni, oboustr: 1,
    vHlava: ROC + `attribute vec4 ofs; attribute vec2 zak; uniform vec3 uKam; uniform float uCas; uniform float uVitr; varying vec2 vT; varying vec2 vP; ${G_VYSKA}${G_PL}`,
    vert: `{ float W=${okno.toFixed(1)}; vec2 c=uKam.xz-W*.5; vec2 b=c+mod(ofs.xy-c,W); float d=length(b-uKam.xz);
      float vid=(1.-smoothstep(W*.36,W*.5,d))*${vnitrni ? `smoothstep(${(vnitrni * .30).toFixed(1)},${(vnitrni * .44).toFixed(1)},d)` : '1.'}; float ca=cos(ofs.z),sa=sin(ofs.z); vec3 t=position; t.xz=mat2(ca,sa,-sa,ca)*t.xz;
      vec2 wp=b+t.xz; vec2 zp=b+mat2(ca,sa,-sa,ca)*zak; float v=volno(zp)*vid; float sc=ofs.w*(.75+.6*nz(b*.13))*v*(1.+1.6*pole(b))*(1.-vyb(b)*(ofs.w<1.12?1.:.45))*(1.-.62*uRoc.z); float h=uv.x;
      float vi=sin(uCas*1.5+wp.x*.35+wp.y*.22)*.5+sin(uCas*3.1+wp.x*1.1-wp.y*.8)*.22+nz(wp*.16+uCas*.55)*1.3;
      vec2 oh=normalize(vec2(.8,.45))*(vi*min(uVitr,2.2)+(uVitr-1.)*.9)*h*h*.10*(position.y/.25+.3);
      transformed=vec3(wp.x+oh.x*sc,vyska(wp)-.015+t.y*sc-dot(oh,oh)*.4,wp.y+oh.y*sc); if(sc<.12) transformed=vec3(wp.x,vyska(wp)-.06,wp.y); vT=uv; vP=wp; }`,
    fHlava: `#define uRocT uRoc
varying vec2 vT; varying vec2 vP; uniform vec3 uSlunce; uniform vec3 uSlBarva; ${G_PL}`,
    barva: `{ vec3 pata=vec3(.055,.085,.022), vrch=mix(vec3(.20,.30,.065),vec3(.36,.38,.12),vT.y*vT.y); vec3 g=mix(pata,vrch,smoothstep(0.,.9,vT.x))*travaTon(vP); diffuseColor.rgb=mix(g*1.05,vec3(.72,.76,.84),uRoc.z*smoothstep(.25,.9,vT.x)*.75); }`,
    emis: `{ vec3 vd=normalize(vWP-cameraPosition); float p=pow(max(dot(vd,uSlunce),0.),3.)*.5+.09; totalEmissiveRadiance+=diffuseColor.rgb*uSlBarva*p*vT.x*.32; }` });
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.receiveShadow = true; me.name = 'trava'; me.userData.bezStinu = 1; return me;
}

export function rozmisti(gltf, mista, o = {}) { // instancované modely
  const gr = new THREE.Group(), q = new THREE.Quaternion(), M = new THREE.Matrix4(); gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(n => { if (!n.isMesh) return; const mt = n.material.clone(), list = n.material.name === 'leaves'; mt.metalness = 0;
    if (list) { mt.side = THREE.DoubleSide; mt.alphaTest = .4; mt.transparent = false; mt.roughness = .7; if (o.ton) mt.color.set(o.ton); }
    giPatch(mt, { klic: 'inst' + list + (o.vitr || 0) + (o.opad || ''), oboustr: list, vHlava: 'uniform float uCas; uniform float uVitr;', vert: o.vitr && list ? `{ vec3 ip=instanceMatrix[3].xyz; float a=uCas*1.3+ip.x+position.y*.7; transformed+=vec3(sin(a+position.x*2.),sin(a*1.7+position.z*3.)*.5,cos(a*.9+position.z*2.))*uVitr*${o.vitr.toFixed(3)}; }` : '',
      fHlava: 'uniform vec3 uSlunce; uniform vec3 uSlBarva;', snih: !list, barva: list ? MIP + (o.opad ? '\n diffuseColor.rgb*=mix(vec3(1.),mix(vec3(2.3,1.15,.22),vec3(2.1,.62,.16),fract(vWP.x*.37+floor(vWP.z*.4)*.31)),uRoc.y); diffuseColor.rgb*=mix(vec3(1.),vec3(1.05,1.22,.8),uRoc.x);' : '\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.67,.74),uRoc.z*.45);') : '', emis: list ? `{ vec3 vd=normalize(vWP-cameraPosition); totalEmissiveRadiance+=diffuseColor.rgb*uSlBarva*(.05+.25*pow(max(dot(vd,uSlunce),0.),3.)); }` : '' });
    const im = new THREE.InstancedMesh(n.geometry, mt, mista.length); mista.forEach((p, i) => { q.setFromEuler(new THREE.Euler(p.n || 0, p.r, 0)); M.compose(new THREE.Vector3(p.x, p.y, p.z), q, new THREE.Vector3().setScalar(p.s)); im.setMatrixAt(i, M.multiply(n.matrixWorld)); if (o.barvy) im.setColorAt(i, new THREE.Color(o.barvy[i % o.barvy.length])); });
    im.castShadow = o.stin !== false; im.receiveShadow = true; im.computeBoundingSphere(); im.name = 'inst'; if (list && o.opad) im.userData.opad = 1; gr.add(im); });
  return gr;
}

// Les v dálce z předrenderovaných stromů (dvě křížené plochy)
export function les(tex, pocet, r0, r1, pomer, seed, vys, kam, opad) {
  const r = rnd(seed), pos = [], uv = [], nor = [], idx = []; for (let k = 0; k < 2; k++) { const a = k * Math.PI / 2, i = pos.length / 3, c = C(a) * .5 * pomer, s = S(a) * .5 * pomer; pos.push(-c, 0, -s, c, 0, s, c, 1, s, -c, 1, -s); uv.push(0, 0, 1, 0, 1, 1, 0, 1); nor.push(-c, .35, -s, c, .35, s, c, .9, s, -c, .9, -s); idx.push(i, i + 1, i + 2, i, i + 2, i + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .45, side: THREE.DoubleSide, roughness: 1 }); giPatch(m, { klic: 'les' + (opad || ''), oboustr: 1, barva: MIP + (opad ? '\n diffuseColor.rgb*=mix(vec3(1.),mix(vec3(2.0,1.15,.3),vec3(1.9,.75,.25),fract(vWP.x*.013+floor(vWP.z*.05)*.37)),uRoc.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.41,.43),uRoc.z*.75);' : '\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.61,.7),uRoc.z*.42);') });
  const im = new THREE.InstancedMesh(g, m, pocet), M = new THREE.Matrix4(), q = new THREE.Quaternion(), q0 = q, U = new THREE.Vector3(0, 1, 0), col = new THREE.Color(); let n = 0, pok = 0;
  while (n < pocet && pok++ < pocet * 30) { const a = r() * 6.283, d = r0 + (r1 - r0) * Math.pow(r(), 1.3), x = 3 + C(a) * d, z = 5 + S(a) * d; if (pole(x, z) || Math.hypot(x - VX, z - 4) < 118 || vLese(x, z) || (x < -60 && x > -130 && Math.abs(z - cestaZ(x)) < 12) || (!kam && (Math.hypot(x - ROZ.x, z - ROZ.z) < 24 || Math.abs(x - SOLAR.x) < 20 && Math.abs(z - SOLAR.z) < 18 || VETRNIKY.some(q => Math.hypot(x - q[0], z - q[1]) < 13)))) continue; if (kam) { const K = KOP[Math.floor(r() * 3)], q = r() * 6.283, w = Math.sqrt(r()) * 1.15, X = K[0] + C(q) * w * K[2], Z = K[1] + S(q) * w * K[3], s = vys * (.7 + r() * .6), v = .5 + r() * .35; M.compose(new THREE.Vector3(X, vyska(X, Z) - .5, Z), q0.setFromAxisAngle(U, r() * 6.283), new THREE.Vector3(s, s, s)); im.setMatrixAt(n, M); im.setColorAt(n, col.setRGB(v, v, v * .95)); n++; continue; }
    const h = S(a * 5 + seed) * .5 + S(a * 11 + 2) * .35 + S(a * 23) * .2; if (h < -.25 + (r() - .5) * .3 + (d < r0 * 1.3 ? .35 : 0)) continue; if (Math.abs(z - cestaZ(x)) < 6) continue;
    const s = vys * (.7 + r() * .6); M.compose(new THREE.Vector3(x, vyska(x, z) - .3, z), q.setFromAxisAngle(U, r() * 6.283), new THREE.Vector3(s, s, s)); im.setMatrixAt(n, M); const v = .75 + r() * .4; im.setColorAt(n, col.setRGB(v * (.95 + r() * .2), v, v * .9)); n++; }
  im.count = n; im.frustumCulled = false; im.name = 'les'; return im;
}
// hustý les: v dálce obrázky, kolem hráče opravdové stromy
export function vytvorLes(C, tex, modely) {
  const r = rnd(404), B = []; let i = 0; while (B.length < 520 && i++ < 20000) { const x = LES.x + (r() - .5) * 2 * LES.rx * 1.12, z = LES.z + (r() - .5) * 2 * LES.rz * 1.08; if (Math.hypot((x - LES.x) / LES.rx, (z - LES.z) / LES.rz) > 1.06 || Math.abs(z - cestaZ(x)) < 5.5 || Math.hypot(x - HAJ.x, z - HAJ.z) < 12 || Math.hypot(x - HAJ.posed.x, z - HAJ.posed.z) < 9 || stezky.some(([a, b, c, d]) => { const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); return Math.hypot(x - a - (c - a) * t, z - b - (d - b) * t) < 2.2; }) || Math.hypot(x + 112, z + 30) < 13 || Math.hypot(x + 124, z - 66) < 11 || x < -143 || (x < -137.5 && z > -10 && z < 18)) continue; if (B.some(b => Math.hypot(b.x - x, b.z - z) < 2.9)) continue; const l = r() < .36; B.push({ x, z, y: vyska(x, z) - .15, l, h: (l ? 11 : 15) * (.7 + r() * .55), a: r() * 6.3 }); }
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), U = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S3 = new THREE.Vector3(), nul = new THREE.Matrix4().makeScale(0, 0, 0), sk = [];
  for (const l of [false, true]) { const L = B.filter(b => b.l == l), g = les(tex[l ? 1 : 0], 1, 95, 420, l ? 1.28 : .62, 3, 10, 0, l ? 1 : 0), im = new THREE.InstancedMesh(g.geometry, g.material, L.length), col = new THREE.Color(); im.frustumCulled = false; im.name = 'les'; L.forEach((b, i) => { b.i = i; b.im = im; b.M = M.compose(P.set(b.x, b.y, b.z), q.setFromAxisAngle(U, b.a), S3.setScalar(b.h)).clone(); im.setMatrixAt(i, b.M); const v = .55 + r() * .3; im.setColorAt(i, col.setRGB(v, v, v * .95)); }); C.scena.add(im);
    const gl = modely[l ? 1 : 0], bb = new THREE.Box3().setFromObject(gl.scene), mh = bb.max.y - bb.min.y, n = C.lehke ? 8 : l ? 12 : 22, gr = rozmisti(gl, Array.from({ length: n }, () => ({ x: 0, y: -99, z: 0, r: 0, s: 1 })), { vitr: l ? .03 : .012, ton: l ? '#dcebb6' : '#d6e6c4', opad: l ? 1 : 0 }); const loc = []; gl.scene.traverse(o => o.isMesh && loc.push(o.matrixWorld.clone())); gr.children.forEach(m => { m.frustumCulled = false; m.castShadow = !C.lehke; }); C.scena.add(gr); sk.push({ L, gr, n, mh, y0: bb.min.y, loc, ma: [] }); }
  const ko = Array.from({ length: 34 }, () => ({ ax: 9999, az: 0, bx: 9999, bz: 0, r: .22, y0: -9, y1: 20 })); C.S.kolize.push(...ko); let px = 1e9, pz = 0;
  return { B, krok(k) { if (Math.hypot(k.x - px, k.z - pz) < 2.5) return; px = k.x; pz = k.z; const blizko = Math.hypot((k.x - LES.x) / (LES.rx + 60), (k.z - LES.z) / (LES.rz + 60)) < 1; const vse = []; for (const s of sk) { s.gr.visible = blizko; for (const b of s.ma) b.im.setMatrixAt(b.i, b.M); s.ma = blizko ? s.L.map(b => (b.d = Math.hypot(b.x - k.x, b.z - k.z), b)).sort((a, b) => a.d - b.d).slice(0, s.n).filter(b => b.d < 46) : []; for (let i = 0; i < s.n; i++) { const b = s.ma[i]; if (b) { b.im.setMatrixAt(b.i, nul); const m = b.h / s.mh; M.compose(P.set(b.x, b.y - s.y0 * m, b.z), q.setFromAxisAngle(U, b.a), S3.setScalar(m)); vse.push(b); } s.gr.children.forEach((im, j) => { im.setMatrixAt(i, b ? new THREE.Matrix4().multiplyMatrices(M, s.loc[j]) : nul); im.instanceMatrix.needsUpdate = true; }); } if (s.L[0]) s.L[0].im.instanceMatrix.needsUpdate = true; } vse.sort((a, b) => a.d - b.d); ko.forEach((o, i) => { const b = vse[i]; o.ax = o.bx = b ? b.x : 9999; o.az = o.bz = b ? b.z : 0; }); } };
}
export const stezky = [[-104, 24, -104, 46], [-124, 22, -124, -6], [-124, -6, -112, -30], [-124, -6, -130, -18], [-104, 58, -124, 66], [-124, 66, -132, 26]];
export { rnd };
