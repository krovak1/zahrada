import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { Stavba } from './stavba.js';
import { postavDum, P2, podhled } from './dum.js';
import { postavVybaveni, modely, lampy, mistnosti } from './vybaveni.js';
import { postavChatu, lampyChata } from './chata.js';
import { vytvorMaterialy, gi, giPatch } from './materialy.js';
import { postavZahradu, sitMaterial, voliera } from './zahrada.js';
import { vytvorMinimapu } from './minimapa.js';
import { vytvorVyhlidky } from './vyhlidky.js';
import { postavSousedy, DOM_A, DOM_B, STANEK } from './sousedi.js';
import { zasad, ovoce, jezirko, DRUHY } from './rostliny.js';
import { kamnaGeom, vytvorFunkce } from './funkce.js';
import { vytvorZivot } from './zivot.js';
import { vytvorTraktor, baliky } from './traktor.js';
import { Z } from './zvuky.js';
import { postavKere } from './kere.js';
import { postavVesnici, napisyMaterialy, BUD, LIPA, VNITRKY } from './vesnice.js';
import { VX, VH } from './mista.js';
import { vytvorObyvatele } from './obyvatele.js';
import { vytvorAktivity } from './aktivity.js';
import { postavStatek } from './statek.js';
import { vytvorJizdu } from './jizda.js';
import { vytvorUvod } from './uvod.js';
import { Hudba } from './hudba.js';
import { vytvorZvirata } from './zvirata.js';
import { vytvorLes, teren, trava, rozmisti, les, vyska, naTrave, cestaZ, rnd } from './krajina.js';

const $ = s => document.querySelector(s), Q = new URLSearchParams(location.search), TEST = Q.has('test');
const mobil = matchMedia('(pointer:coarse)').matches;
let kval = 'stredni'; try { kval = localStorage.getItem('dum-kvalita') || (mobil ? 'telefon' : 'stredni'); } catch { }
if (Q.get('q')) kval = Q.get('q');
const KV = { telefon: { lo: 1, px: 1.35, tr: [4500, 5000], stin: 2048, stromy: .5, kv: .14 }, nizka: { px: 1, tr: [7000, 9000], stin: 2048, stromy: .4, kv: .3 }, stredni: { px: 1.5, tr: [17000, 22000], stin: 4096, stromy: .75, kv: .7 }, vysoka: { px: 2, tr: [30000, 38000], stin: 4096, stromy: 1, kv: 1 } }[kval];

const plat = $('#platno'), ren = new THREE.WebGLRenderer({ canvas: plat, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.shadowMap.autoUpdate = false;
ren.toneMapping = THREE.ACESFilmicToneMapping; ren.info.autoReset = true;
const scena = new THREE.Scene(), kam = new THREE.PerspectiveCamera(70, 1, .06, 3000); scena.fog = new THREE.FogExp2('#b9cbe0', .0011);
const slunce = new THREE.DirectionalLight('#fff', 4.5); slunce.castShadow = true;

/* ---------- načítání ---------- */
const spr = new THREE.LoadingManager(); let hotovo = 0;
spr.onProgress = (u, a, b) => { hotovo = Math.max(hotovo, a / Math.max(b, 130)); $('#pruh').style.width = Math.min(100, hotovo * 100) + '%'; $('#stav').textContent = `Načítám textury a modely ${a} z ${b}`; };
class MalyTL extends THREE.TextureLoader { load(u, ok, p, ch) { return super.load(u, t => { const i = t.image; if (KV.lo && i && i.width > 512) { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * i.height / i.width); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); t.image = c; t.needsUpdate = true; } ok?.(t); }, p, ch); } } // telefon: poloviční textury, čtvrtina paměti
const TL = new MalyTL(spr), GL = new GLTFLoader(spr), HL = new HDRLoader(spr);
GL.register(p => { p.textureLoader = new MalyTL(spr); return { name: 'obrazky' }; }); // bez fetch(blob:)
const glb = {}, nacti = n => glb[n] ||= GL.loadAsync(`assets/models/${n}.glb`);
const chyba = e => { console.error(e); $('#stav').textContent = 'Nepodařilo se spustit: ' + (e.message || e); $('#stav').classList.add('chyba'); };

let S, patra, mats, ctl, dvereMesh = [], obloha = {}, pmrem, denEnv, vecerEnv, mistEnv, sondy = null, trav = [], kvet;
let vecer = false, svetla = false, rez = 0, rezim = 'fps', bezi = false, chod = { x: 1.2, y: -.13, z: 17.5, vy: 0, yaw: -.12, pit: .02, zem: true, bob: 0 };
const LET = { x: 0, y: 0, z: 0 }; let poleX = {};
const smerSlunce = v => { const u = .386, el = 48 * Math.PI / 180, ph = (u - .5) * 2 * Math.PI; return v.set(Math.cos(ph) * Math.cos(el), Math.sin(el), Math.sin(ph) * Math.cos(el)); };

async function start() {
  const max = ren.capabilities.getMaxAnisotropy(); const load = u => TL.load(u);
  mats = vytvorMaterialy(load, Math.min(8, max));
  S = new Stavba(); postavDum(S); postavVybaveni(S); postavChatu(S); kamnaGeom(S); postavZahradu(S); postavSousedy(S); postavStatek(S); postavVesnici(S); napisyMaterialy(S, mats, giPatch); mats.sit = sitMaterial(); patra = S.sestav(mats); patra.forEach(g => scena.add(g)); S.patra4 = patra[4]; C0.stinyNa = (x, ob) => { stX = NaN; stinyZa(ob ? { x: x + .01, z: 5 } : { x: 2.5, z: 0 }); stX = NaN; };
  const T = (n, s) => { const t = load(`assets/tex/${n}.webp`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, max); if (s) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const ter = teren({ trava: T('trava_diff', 1), travaN: T('trava_nor'), trava2: T('trava2_diff', 1), sterk: T('sterk_diff', 1), les: T('les_diff', 1) }); scena.add(ter); C0.ter = ter;
  postavDvere();
  if (Q.has('bake')) { window.__geo = exportGeo; window.__hotovo = 1; return; }
  // všechna světla hned na začátku, jejich počet se pak nemění a shadery se nepřekládají znovu
  C0.svOhen = new THREE.PointLight('#ff9a4a', 0, 9, 1.6); C0.svetla = [new THREE.PointLight('#ffc88a', 0, 7.5, 1.7)]; C0.svAuto = new THREE.SpotLight('#fff1d2', 0, 46, .62, .55, 1.1); for (const s of [C0.svOhen, ...C0.svetla, C0.svAuto]) { s.position.y = -50; if (!KV.lo) scena.add(s); } if (!KV.lo) scena.add(C0.svAuto.target);
  // obloha
  const [hd, hv] = await Promise.all([HL.loadAsync('assets/sky/den.hdr'), HL.loadAsync('assets/sky/vecer.hdr')]);
  for (const h of [hd, hv]) h.mapping = THREE.EquirectangularReflectionMapping; obloha = { den: hd, vecer: hv };
  pmrem = new THREE.PMREMGenerator(ren); denEnv = pmrem.fromEquirectangular(hd).texture; vecerEnv = pmrem.fromEquirectangular(hv).texture;
  smerSlunce(gi.uSlunce.value); slunce.position.copy(gi.uSlunce.value).multiplyScalar(60).add(new THREE.Vector3(2.5, 0, 0)); slunce.target.position.set(2.5, 0, 0); scena.add(slunce, slunce.target);
  const sc = slunce.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 32; sc.bottom = -30; sc.near = 5; sc.far = 140; slunce.shadow.mapSize.setScalar(KV.stin); slunce.shadow.bias = -.0002; slunce.shadow.normalBias = .022; slunce.shadow.radius = 1.6;
  await nactiSondy();
  // rostliny
  const r = rnd(11), m2 = (x, z, s, o = {}) => ({ x, y: vyska(x, z) - .04, z, r: r() * 6.3, s, ...o });
  const sad = [[-8.6, -12.6, .95, 'jablko'], [-6.8, -16.2, 1, 'hruska'], [-2.2, -20.4, .9, 'jablko'], [2.2, -21, .85, 'svestka'], [13.6, -13.4, 1, 'tresen'], [-7.4, -21, 1, 'hruska'], [-3.6, -7.6, .72, 'svestka'], [13, -7.4, .9, 'jablko'], [16.6, 1.4, .85, 'tresen'], [7, -22, .85, 'svestka']].map(([x, z, s, druh]) => m2(x, z, s, { druh })); { const D = ['jablko', 'tresen', 'hruska', 'svestka']; for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) sad.push(m2(-14 + i * 4.8 + (r() - .5), -27.5 - j * 4.9 + (r() - .5), .85 + r() * .25, { druh: D[(i + j * 2) % 4] })); }
  const pz = Promise.all([zasad(scena, nacti).then(z => C0.kvitZah = z.g), fetch('assets/plody.json').then(q => q.json()).then(b => C0.plody = ovoce(scena, sad, b, KV.kv < .5 ? .5 : 1)), nacti('ovocny_lo').then(g => scena.add(rozmisti(g, sad.slice(10), { vitr: .016, ton: '#f1f7dc', opad: 1 })))]); jezirko(scena, gi); { const v = voliera(mats.sit); patra[3].add(v); } sad.slice(10).forEach(p => S.kolize.push({ ax: p.x, az: p.z, bx: p.x + .01, bz: p.z, r: .18, y0: -2, y1: 8 }));
  const ps = Promise.all([['listnac', [m2(-18, -1, 1), m2(26.5, -27, .95), m2(-9, 31, 1.15), m2(24, 17, 1.1), m2(-24, 14, 1.2), m2(27, -36, 1.1), m2(30, -42, 1.2), m2(-46, -19, 1.25), m2(LIPA.x, LIPA.z, 1.35), m2(-226, -20, 1.1), m2(-183, -12, 1.2), m2(-300, 48, 1.2), m2(-256, -48, 1.1), m2(-212, 46, 1.1), m2(-262, 6.5, .8)], { vitr: .035, barvy: ['#ffffff', '#e8f0cf', '#fff3c9', '#dfeccb'], ton: '#e9f3c8', opad: 1 }],
  ['smrk_a', [m2(15, 6.5, .8), m2(-12, 6, .7), m2(28.6, -21.5, 1), m2(-21.5, -11, .95), m2(26, 19, 1.1), m2(-27, -5, 1.15), m2(13, 33, 1.05), m2(-26, -35, 1.1)], { vitr: .012, ton: '#d6e6c4' }], ['ovocny', sad.slice(0, 10), { vitr: .016, ton: '#f1f7dc', opad: 1 }], ['smrk_b', [m2(16.8, 3.6, .62), m2(-10.8, 9, .55), m2(30.2, -24, .9), m2(-23.5, -15.5, .8), m2(29.4, 18, 1), m2(15.5, 31, .8)], { vitr: .012, ton: '#d6e6c4' }]]
    .map(async ([n, ms, o]) => { const g = await nacti(KV.lo ? (n[0] == 's' ? 'smrk_lo' : n + '_lo') : n), k = Math.max(2, Math.round(ms.length * KV.stromy)); if (n != 'ovocny') ms = ms.slice(0, k); const gr = rozmisti(g, ms, o); scena.add(gr); ms.forEach(p => S.kolize.push({ ax: p.x, az: p.z, bx: p.x + .01, bz: p.z, r: n == 'listnac' ? .38 : .18, y0: -2, y1: 8 })); }));
  const kvs = [['dandelion_01_c', 260], ['dandelion_01_d', 200], ['dandelion_01_e', 160], ['celandine_01_a', 420], ['celandine_01_b', 420], ['celandine_01_e', 300], ['periwinkle_plant_04', 90], ['periwinkle_plant_06', 170]];
  const pk = Promise.all(kvs.map(async ([n, k]) => { const g = await nacti(n), ms = []; k = Math.round(k * KV.kv); let i = 0; const sh = []; for (let j = 0; j < 14; j++) sh.push([(r() - .5) * 46 + 3, (r() - .5) * 46 + 5]); while (ms.length < k && i++ < 9000) { const c = sh[Math.floor(r() * sh.length)], vol = r() < .4; const x = vol ? (r() - .5) * 60 + 3 : c[0] + (r() + r() - 1) * 5, z = vol ? (r() - .5) * 60 + 5 : c[1] + (r() + r() - 1) * 5; if (naTrave(x, z)) ms.push({ x, y: vyska(x, z) - .02, z, r: r() * 6.3, s: 1.1 + r() * .6, n: .1 }); } const gr = rozmisti(g, ms, { stin: false, vitr: .006 }); scena.add(gr); (C0.kvitka ||= []).push(gr); }));
  const pm = Promise.all([nacti('muskat').then(g => { const ms = []; for (const z of [2.9, 4.2, 5.5]) for (let i = 0; i < 9; i++) ms.push({ x: 8.52 + (r() - .5) * .1, y: 3.72, z: z - .37 + i * .092, r: r() * 6.3, s: 1.25 + r() * .5, n: (r() - .5) * .5 }); patra[1].add(rozmisti(g, ms.splice(0), { vitr: .004 })); for (const x of [1.0, 5.5]) for (let i = 0; i < 10; i++) ms.push({ x: x + .05 + i * .09, y: 1.09, z: 8.53 + (r() - .5) * .08, r: r() * 6.3, s: 1.15 + r() * .5, n: (r() - .5) * .5 }); const gr = rozmisti(g, ms, { vitr: .004 }); scena.add(gr); }),
  nacti('namaqualand_boulder_05').then(g => scena.add(rozmisti(g, [m2(6.3, 11.2, .7), m2(7.3, 11.8, .45), m2(-4.6, 11.5, .8), m2(-5.4, 12.4, .5), m2(11.4, .6, .8), m2(12.2, 1.5, .5), m2(5.3, 15.8, .5)], {})))]);
  const pl = Promise.all([['strom_l', 520, 95, 420, 1.28, 5, 14], ['strom_s', 900, 85, 430, .62, 9, 17], ['strom_s', KV.lo ? 500 : KV.kv < .5 ? 900 : 2600, 95, 420, .62, 21, 19, 1]].map(async a => { const t = await TL.loadAsync(`assets/tex/${a[0]}.webp`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; scena.add(les(t, a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[0] == 'strom_l' ? 1 : 0)); return t; })).then(async t => { C0.lesy = lesy = vytvorLes({ scena, S, lehke: KV.lo }, [t[1], t[0]], await Promise.all([nacti('smrk_lo'), nacti('listnac_lo')])); });
  trav = [trava(KV.tr[0], 24, .24, KV.lo ? .0095 : .0075, mobil ? 7 : 11), trava(KV.tr[1], KV.lo ? 60 : 84, .27, KV.lo ? .021 : .017, KV.lo ? 7 : 9, 24)]; trav.forEach(t => scena.add(t));
  // vybavení ze skenovaných modelů
  const pv = Promise.all(modely.map(async o => { const g = await nacti(o.m), k = g.scene.clone(true); k.position.set(o.x, o.y, o.z); k.rotation.y = o.ry; k.scale.setScalar(o.s); k.traverse(n => { if (!n.isMesh) return; n.castShadow = true; n.receiveShadow = true; const c = n.material; if (!c.userData.gi) { giPatch(c, { uvnitr: o.vnitrni }); c.userData.uvnitr = o.vnitrni; c.userData.gi = 1; if (c.transmission) c.transmission = 0; if (o.m == 'dining_chair_02') c.color.setRGB(2.6, 2.4, 2.2); if (o.m == 'covered_car') c.color.setRGB(1.5, 2.4, 4.2); if (o.m == 'pachira_aquatica_01' && /leaves/.test(c.name)) c.side = THREE.DoubleSide; if (o.m == 'modern_ceiling_lamp_01') { c.emissive = new THREE.Color('#ffd9a0'); c.emissiveIntensity = 0; if (/glass|globe/.test(c.name)) lampMat.push(c); } } vnitrniMat.add(c); }); patra[o.patro].add(k); if (o.m == 'covered_car') C0.plachta = k;
    if (o.k) S.kvadry.push({ x0: o.x - o.k[0], x1: o.x + o.k[0], z0: o.z - o.k[1], z1: o.z + o.k[1], y0: o.y, y1: o.y + .8 }); if (o.m == 'covered_car') { const q = C0.plachtaK = S.kvadry.at(-1); q.p0 = q.x0; q.p1 = q.x1; } }));
  await Promise.all([ps, pk, pm, pl, pv, pz]);
  Object.assign(C0, { hodina: () => C0.rpg ? C0.rpg.s.cas : C0.casT ?? (vecer ? 20.6 : C0.volnyCas || 10), denT: () => C0.denTest ?? (C0.rpg ? C0.rpg.s.den % 7 : 3), obd: () => C0.rpg ? C0.rpg.s.obdobi : 0, scena, GL, mats, S, gi, kam, zemPod, vytlac, stromy: sad, poz: () => rezim == 'fps' ? chod : { x: kam.position.x, y: kam.position.y - 1.6, z: kam.position.z }, pohled: () => ({ x: -Math.sin(chod.yaw), z: -Math.cos(chod.yaw) }), jeVecer: () => vecer, bublina, kosik, otevriPro, vyskaDesky, lehke: KV.lo, jizda: null, ven: 0, pohledNa: y => { chod.yaw = y; chod.pit = -.12; } });
  C0.zivot = zivot = await vytvorZivot(C0); funkce = vytvorFunkce(C0); baliky(C0); postavKere(scena); traktor = C0.traktor = vytvorTraktor(C0); Object.assign(C0, { vyska, cestaZ, kl, ren, trav, chod, Z, slunce, nacti, rozmisti, rezim: () => rezim, rych: 1, doba: (v, s) => { vecer = v; svetla = s ?? v; nastavDobu(); }, envDen: () => denEnv, stop: () => { for (const k in kl) kl[k] = false; chod.vx = chod.vz = 0; joy.x = joy.y = 0; }, stinuj: () => ren.shadowMap.needsUpdate = true, pouzij, cil, zamkni: () => { if (rezim != 'kamera' && !mobil && !TEST) try { plat.requestPointerLock()?.catch?.(() => { }); } catch { } }, presun: (x, z, y, yy) => { if (rezim != 'fps') nastavRezim('fps'); Object.assign(chod, { x, z, y: yy ?? vyska(x, z) + .5, yaw: y, pit: -.04, vx: 0, vz: 0, vy: 0 }); chod.y = zemPod(x, z, chod.y + .3); okoY = chod.y + 1.68; } }); (S.vika || []).forEach(([x, y, z]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.54, .06, .46), mats.plechS); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scena.add(m); (C0.vika ||= []).push(m); }); cile = [...zivot.veci, ...funkce.veci, ...traktor.veci];
  await new Promise(f => spr.itemsLoadedCheck ? f() : setTimeout(f, 60));
  $('#stav').textContent = mobil ? 'Připravuji scénu, na telefonu to poprvé chvíli trvá' : 'Připravuji scénu'; await new Promise(f => setTimeout(f, 80));
  nastavDobu(); ctl = new OrbitControls(kam, plat); ctl.target.set(3.7, 2.2, 4.2); ctl.enableDamping = true; ctl.maxDistance = 140; ctl.minDistance = 2; ctl.enabled = false; ctl.zoomSpeed = .8; ctl.maxPolarAngle = Math.PI * .495;
  velikost(); addEventListener('resize', velikost);
  bezi = true; nastavRezim('kamera'); kam.position.set(17, 6.2, -12.5); ctl.update();
  ren.shadowMap.needsUpdate = true; ovladani();
  $('#stav').textContent = 'Připraveno'; $('#nacitani').classList.add('pryc'); document.body.classList.add('hotovo'); uvod.hotovo();
  C0.auto = vytvorJizdu(C0); cile.push(...C0.auto.veci);
  C0.mini = vytvorMinimapu(C0); C0.akt = vytvorAktivity(C0); cile.push(...C0.akt.veci); C0.vyh = vytvorVyhlidky(C0); cile.push(...C0.vyh.veci);
  C0.zvHotovo = vytvorZvirata(C0).then(o => { C0.zv = o; cile.push(...o.veci); }).catch(e => console.error('zvířata', e)); if (TEST) await C0.zvHotovo;
  C0.obyvHotovo = vytvorObyvatele(C0).then(o => { C0.obyv = o; cile.push(...o.veci); }).catch(e => console.error('obyvatelé', e)); if (TEST) await C0.obyvHotovo;
  window.__hotovo = 1; if (!TEST) ren.setAnimationLoop(smycka);
}
const C0 = { citlivost: 1 }; try { C0.citlivost = +(localStorage.getItem('dum-mys') || 1); } catch { } let rpg = null, lesy = null, uvod = null; let zivot, funkce, traktor, cile = [];
const vnitrniMat = new Set(), lampMat = [];

/* ---------- předpočítané světlo ---------- */
async function nactiSondy() {
  let j, b; try { j = await (await fetch('assets/gi.json')).json(); b = await (await fetch('assets/gi.bin')).arrayBuffer(); } catch (e) { console.warn('bez sond', e); }
  const [w, h, d] = j ? j.n : [1, 1, 1], N = w * h * d * 4, dat = j ? new Uint16Array(b) : null, K = ['gDenR', 'gDenG', 'gDenB', 'gLamR', 'gLamG', 'gLamB'];
  K.forEach((k, i) => { const t = new THREE.Data3DTexture(j ? dat.subarray(i * N, (i + 1) * N) : new Uint16Array(4), w, h, d); t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; gi[k].value = t; });
  if (j) { gi.gMin.value.set(...j.min); gi.gSize.value.set(j.n[0] * j.krok, j.n[1] * j.krok, j.nz1 * j.krok); gi.gBox2.value.set(j.z2, (j.n[2] - j.nz1) * j.krok, j.nz1 / j.n[2], 1 / (j.n[2] * j.krok)); sondy = { ...j, dat, N }; } else gi.gMin.value.set(0, -999, 0);
}
const HF = THREE.DataUtils.fromHalfFloat;
function sonda(p) { // jas v místě kamery pro automatickou expozici
  if (!sondy) return null; const q = [p.x, p.y, p.z].map((v, i) => Math.floor((v - sondy.min[i]) / sondy.krok)); if (p.z < sondy.min[2] - 1) { q[2] = Math.floor((p.z - sondy.z2) / sondy.krok); if (q[2] < 0) return null; q[2] += sondy.nz1; } if (q.some((v, i) => v < 0 || v >= sondy.n[i])) return null;
  const i = (q[0] + sondy.n[0] * (q[1] + sondy.n[1] * q[2])) * 4, f = k => HF(sondy.dat[k * sondy.N + i]); const t = gi.gDen.value, l = gi.gLampa.value;
  return .21 * (f(0) * t.x + f(3) * l) + .72 * (f(1) * t.y + f(4) * l) + .07 * (f(2) * t.z + f(5) * l);
}

/* ---------- den / večer, lampy ---------- */
function nastavDobu() {
  scena.background = vecer ? obloha.vecer : obloha.den; scena.environment = vecer ? vecerEnv : denEnv;
  const e = vecer ? .085 : 1; scena.environmentIntensity = e; scena.backgroundIntensity = vecer ? .11 : 1; gi.gDen.value.set(...(vecer ? [.095, .085, .13] : [1, 1, 1])); gi.gLampa.value = svetla ? 1 : 0;
  slunce.intensity = vecer ? 0 : 4.5; slunce.color.set('#fff6e2'); gi.uSlBarva.value.set(vecer ? 0 : 4.4, vecer ? 0 : 4.2, vecer ? 0 : 3.5); scena.fog.color.set(vecer ? '#1c1a28' : '#b4c6dc');
  mats.svetlo.emissiveIntensity = svetla ? (vecer ? 6 : 3) : 0; lampMat.forEach(m => m.emissiveIntensity = svetla ? (vecer ? 2.4 : 1.6) : 0);
  // odrazy v interiéru: snímek obýváku
  vnitrniMat.forEach(m => { if (m.userData.uvnitr) m.envMap = null; }); Object.values(mats).forEach(m => { if (m.userData.uvnitr) m.envMap = null; });
  const rt = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }), cc = new THREE.CubeCamera(.1, 400, rt); cc.position.set(4.2, 1.5, 2.6); const tm = ren.toneMapping; ren.toneMapping = THREE.NoToneMapping; gi.gRef.value = 1e3; ren.shadowMap.needsUpdate = true; { const nech = new Set([patra[0], patra[1], patra[2], C0.ter]), sk = scena.children.filter(o => o.visible && !o.isLight && !nech.has(o)); sk.forEach(o => o.visible = false); cc.update(ren, scena); sk.forEach(o => o.visible = true); } ren.toneMapping = tm;
  const env = pmrem.fromCubemap(rt.texture); mistEnv?.dispose(); mistEnv = env; rt.dispose();
  const s = sonda(new THREE.Vector3(4.2, 1.5, 2.6)); gi.gRef.value = Math.max(.02, s || .5);
  const dej = m => { if (m.userData.uvnitr) { m.envMap = env.texture; m.envMapIntensity = 1; m.needsUpdate = true; } }; Object.values(mats).forEach(dej); vnitrniMat.forEach(dej);
  $('#den').setAttribute('aria-pressed', vecer); $('#den').querySelector('span').textContent = vecer ? 'Večer' : 'Den'; $('#svetla').setAttribute('aria-pressed', svetla);
}

/* ---------- dveře ---------- */
function postavDvere() {
  for (const d of S.dvere) {
    const g = new THREE.Group(); g.position.set(d.x, d.y, d.z); const uhel = Math.atan2(-d.dz, d.dx), B = (m, x0, x1, y0, y1, z0, z1) => { const q = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); q.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); const p = q.attributes.position, n = q.attributes.normal, uv = q.attributes.uv, r = mats[m].userData.m || 1; for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.abs(n.getX(i)) > .5 ? p.getZ(i) : p.getX(i)) / r, p.getY(i) / r); const me = new THREE.Mesh(q, mats[m]); me.castShadow = m != 'sklo'; me.receiveShadow = true; if (m == 'sklo') me.renderOrder = 5; g.add(me); };
    const w = d.w, h = d.h, kl = (z, s) => { B('kov', w - .075, w - .055, 1.0, 1.02, z, z + s * .05 > z ? z + .05 : z); B('kov', w - .18, w - .055, 1.0, 1.02, Math.min(z + s * .035, z + s * .055), Math.max(z + s * .035, z + s * .055)); B('kov', w - .085, w - .045, .93, 1.09, Math.min(z, z + s * .008), Math.max(z, z + s * .008)); };
    if (d.typ == 'vnitrni') { B('dvere', 0, w, .01, h, -.02, .02); for (const s of [1, -1]) { const z = s * .02; for (const [a, b] of [[.18, .95], [1.1, h - .15]]) { B('dvere', .12, w - .12, a, b, Math.min(z, z + s * .006), Math.max(z, z + s * .006)); } } }
    else if (d.typ == 'prosklene') { const f = Math.min(.1, w * .2); B('dvere', 0, f, .01, h, -.02, .02); B('dvere', w - f, w, .01, h, -.02, .02); B('dvere', f, w - f, .01, .22, -.02, .02); B('dvere', f, w - f, h - f, h, -.02, .02); for (const y of [.85, 1.45]) B('dvere', f, w - f, y - .015, y + .015, -.015, .015); B('sklo', f, w - f, .22, h - f, -.004, .004); }
    else if (d.typ == 'balkon') { const f = .085; B('okno', 0, f, 0, h, -.035, .035); B('okno', w - f, w, 0, h, -.035, .035); B('okno', f, w - f, 0, f + .03, -.035, .035); B('okno', f, w - f, h - f, h, -.035, .035); B('sklo', f, w - f, f + .03, h - f, -.008, .008); }
    else if (d.typ == 'chata') { const f = .1, ys = .86, yh = h - .13; B('srubLem', 0, f, 0, h, -.022, .022); B('srubLem', w - f, w, 0, h, -.022, .022); B('srubLem', f, w - f, 0, .12, -.022, .022); B('srubLem', f, w - f, ys - .1, ys, -.022, .022); B('srubLem', f, w - f, yh, h, -.022, .022); const n = 6, q = (w - 2 * f) / n; for (let i = 0; i < n; i++) B('srubVen', f + i * q + .003, f + (i + 1) * q - .003, .12, ys - .1, -.012, .012); B('sklo', f, w - f, ys, yh, -.003, .003); for (const s of [1, -1]) { const a = s * .02, b = s * .038; B('srubLem', w / 2 - .014, w / 2 + .014, ys - .06, yh + .05, Math.min(a, b), Math.max(a, b)); for (const t of [1, 2]) { const y = ys + (yh - ys) * t / 3; B('srubLem', f - .04, w - f + .04, y - .012, y + .012, Math.min(a, b), Math.max(a, b)); } } }
    else if (d.typ == 'skrin') { B(d.mat, .002, w - .002, .002, h - .002, -.01, .01); const s = d.strana, y = h > 1 ? Math.min(h * .5, 1.05 - (d.y - (d.zem ?? d.y))) : d.zem != null && d.y > 1 ? .12 : h * .7, l = h > 1 ? .16 : .07; B('chrom', w - .055, w - .043, y - l, y + l, Math.min(s * .03, s * .042), Math.max(s * .03, s * .042)); for (const q of [-1, 1]) B('chrom', w - .055, w - .043, y + q * l * .85 - .006, y + q * l * .85 + .006, Math.min(s * .01, s * .032), Math.max(s * .01, s * .032)); }
    else if (d.typ == 'sit') { const f = .035; for (const [a, b, c, e] of [[0, f, 0, h], [w - f, w, 0, h], [f, w - f, 0, f], [f, w - f, h - f, h], [f, w - f, h * .5 - f / 2, h * .5 + f / 2]]) B('pozink', a, b, c, e, -f / 2, f / 2); { const G = new THREE.PlaneGeometry(w - 2 * f, h - 2 * f); G.translate(w / 2, h / 2, 0); const u = G.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * w / .11, u.getY(i) * h / .1905); const q = new THREE.Mesh(G, mats.sit); q.renderOrder = 6; g.add(q); } B('cernyPlast', w - .06, w + .01, h * .5 - .05, h * .5 + .05, -.03, .03); }
    else if (d.typ == 'prkenne') { const n = 6; for (let i = 0; i < n; i++) B(i % 2 ? 'srubLem' : 'srubVen', i * w / n + .002, (i + 1) * w / n - .002, .01, h, -.014, .014); for (const y of [.3, h - .3]) B('srubLem', .03, w - .03, y - .05, y + .05, .014, .032); }
    else { B('dvereV', 0, w, .01, h, -.035, .035); for (let i = 0; i < 6; i++) B('okno', .06, w - .06, .2 + i * .32, .21 + i * .32, -.038, .038); B('kov', w - .1, w - .08, .7, 1.5, .06, .08); }
    if (d.w > .5 && !['skrin', 'sit'].includes(d.typ)) { const t = d.typ == 'balkon' || d.typ == 'vchod' ? .036 : .02; kl(t, 1); kl(-t, -1); }
    g.rotation.y = uhel + d.smer * (d.otevreno ? 1.5 : 0); patra[d.patro].add(g); Object.assign(d, { g, uhel, a: d.otevreno ? 1.5 : 0, cil: d.otevreno ? 1.5 : 0, cx: d.x + d.dx * w / 2, cz: d.z + d.dz * w / 2 });
    d.zam = { ax: d.x, az: d.z, bx: d.x + d.dx * w, bz: d.z + d.dz * w, r: .04, y0: d.y, y1: d.y + 2 };
  }
}
// co má hráč před očima: dveře, skříně, lidé, zvířata, kohoutky…
const _t = new THREE.Vector3(), _f = new THREE.Vector3();
function cil() {
  if (C0.jizda) return C0.jizda.typ != 'skluz' ? { text: C0.jizda.typ == 'auto' && Math.abs(C0.auto.st.v) > 1 ? '' : C0.jizda.text || (C0.jizda.typ == 'houp' ? 'Seskočit' : 'Vystoupit'), akce: () => C0.ven = 1 } : null; let n = null, m = 1e9; const c = kam.position; kam.getWorldDirection(_f);
  const zk = (x, y, z, r, lim, o, vys = 0) => { _t.set(x - c.x, y - c.y, z - c.z); const hd = Math.hypot(_t.x, _t.z); if (hd > r || Math.abs(_t.y) > 2.6) return; const al = _t.dot(_f); if (al < -.1) return; let dy = _t.y - _f.y * al; dy = Math.sign(dy) * Math.max(0, Math.abs(dy) - vys); const p = Math.hypot(_t.x - _f.x * al, dy, _t.z - _f.z * al), s = p / lim + hd * .22; if (p < lim && s < m) { m = s; n = o; } };
  for (const v of cile) { if (v.kdy && !v.kdy()) continue; const p = v.o ? v.o.g.position : v.g ? v.g.position : null; if (p) { if (v.o?.skryt) continue; zk(p.x, p.y + (v.vy || 0), p.z, v.r, v.lim || (v.o ? .55 : .16), v, v.o ? .45 : 0); } else zk(v.p[0], v.p[1], v.p[2], v.r, v.sirka || .3, v); }
  for (const d of S.dvere) { if (Math.abs(chod.y - (d.zem ?? d.y)) > 1) continue; zk(d.cx, d.y + d.h / 2, d.cz, 1.9, Math.max(.3, d.w * .6), d, d.h / 2); }
  if (!n) for (const d of S.dvere) { if (d.typ == 'skrin' || Math.abs(chod.y - d.y) > 1) continue; const dx = d.cx - chod.x, dz = d.cz - chod.z, v = Math.hypot(dx, dz) - .5 * (dx * _f.x + dz * _f.z); if (Math.hypot(dx, dz) < 1.5 && v < Math.min(m, 1.3)) { m = v; n = d; } }
  return n;
}
const napis = d => !d ? '' : d.typ ? (d.nazev || ['Otevřít dveře', 'Zavřít dveře'])[d.cil > 0 ? 1 : 0] : typeof d.text == 'function' ? d.text() : d.text;
function pouzij() { if (C0.rpg) { if (C0.rpg.ui.rozhovor) return C0.rpg.ui.dal(); if (C0.rpg.ui.stoji) return; if (C0.rpg.nese()) return C0.rpg.polozNes(); } const d = cil(); if (!d) { if (C0.drzi?.h) mobil && C0.drzi.h.plny ? C0.klavF() : C0.poloz(); return; } if (d.akce) { if (C0.drzi?.h && d.voda?.tece) return C0.poloz(); return d.akce(); } prepni(d, d.cil > 0 ? 0 : d.uhel1 || 1.5); }
function prepni(d, a) { for (const e of S.dvere) if (e === d || (e.id === d.id && e.y === d.y && e.typ == d.typ && d.typ != 'vnitrni' && (d.typ == 'skrin' ? e.par === d.par && Math.hypot(e.cx - d.cx, e.cz - d.cz) < d.w * 1.2 : Math.hypot(e.cx - d.cx, e.cz - d.cz) < 1))) { e.cil = a; e.samo = 0; } zvuk(d.zvuk || 'dvere', { x: d.cx, y: d.y + .8, z: d.cz }); }
function otevriPro(p) { for (const d of S.dvere) if (d.typ != 'skrin' && Math.abs(p.y - d.y) < .6 && Math.hypot(d.cx - p.x, d.cz - p.z) < 1.05) { if (d.cil == 0) { if (S.dvere.some(e => e !== d && e.id === d.id && e.cil && Math.hypot(e.cx - d.cx, e.cz - d.cz) < 1)) continue; prepni(d, 1.5); for (const e of S.dvere) if (e.cil && e.id === d.id && Math.hypot(e.cx - d.cx, e.cz - d.cz) < 1) e.samo = 3; } else if (d.samo) d.samo = 3; } }
const vyskaDesky = (x, z, top) => { const q = new THREE.Raycaster(new THREE.Vector3(x, top + .12, z), new THREE.Vector3(0, -1, 0), 0, .4), h = q.intersectObjects(patra.filter(g => g.visible), true)[0]; return h ? h.point.y : top; };
/* bublina s textem nad postavou, košík */
let bub = null; const oznam = t => { const e = $('#oznam'); e.textContent = t; e.hidden = false; clearTimeout(e.t); e.t = setTimeout(() => e.hidden = true, 5000); }; C0.oznam = oznam; const bublina = (o, t) => { bub = { o, t: 4.5 }; const b = $('#bublina'); b.textContent = t; b.hidden = false; };
const kosik = k => { const b = $('#kosik'); b.hidden = false; b.replaceChildren(...Object.entries(k).map(([n, c]) => { const s = document.createElement('span'), i = document.createElement('b'); i.textContent = c; s.append(i, ' ' + n); return s; })); };

/* ---------- pohyb a kolize ---------- */
const vPoly = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const zemPod = (x, z, y) => { let h = -99; const t = vyska(x, z); if (t <= y + .5) h = t; for (const p of S.plochy) if (p.y <= y + .45 && p.y > h && vPoly(p.poly, x, z) && !(p.diry || []).some(d => vPoly(d, x, z))) h = p.y; return h; };
function vytlac(p, RH = .24) {
  for (let it = 0; it < 3; it++) {
    const seg = c => { if (p.y + 1.7 < c.y0 || p.y + .35 > c.y1) return; const dx = c.bx - c.ax, dz = c.bz - c.az, L = dx * dx + dz * dz, t = Math.max(0, Math.min(1, ((p.x - c.ax) * dx + (p.z - c.az) * dz) / L)), ex = p.x - c.ax - dx * t, ez = p.z - c.az - dz * t, d = Math.hypot(ex, ez), R = c.r + RH; if (d < R && d > 1e-5) { p.x += ex / d * (R - d); p.z += ez / d * (R - d); } };
    S.kolize.forEach(seg); S.dvere.forEach(d => { if (d.a < .6 && !d.bezKolize) seg(d.zam); });
    for (const b of S.kvadry) { if (p.y + 1.7 < b.y0 || p.y + .35 > b.y1) continue; const qx = Math.max(b.x0, Math.min(b.x1, p.x)), qz = Math.max(b.z0, Math.min(b.z1, p.z)), ex = p.x - qx, ez = p.z - qz, d = Math.hypot(ex, ez); if (d >= RH) continue; if (d > 1e-5) { p.x += ex / d * (RH - d); p.z += ez / d * (RH - d); } else { const m = [p.x - b.x0, b.x1 - p.x, p.z - b.z0, b.z1 - p.z], i = m.indexOf(Math.min(...m)); if (i == 0) p.x = b.x0 - RH; if (i == 1) p.x = b.x1 + RH; if (i == 2) p.z = b.z0 - RH; if (i == 3) p.z = b.z1 + RH; } }
  }
}
const kl = {}, joy = { x: 0, y: 0 }; let krokD = 0, okoY = 0;
function pohyb(dt) {
  let f = (kl.KeyW || kl.ArrowUp ? 1 : 0) - (kl.KeyS || kl.ArrowDown ? 1 : 0) - joy.y, s = (kl.KeyD || kl.ArrowRight ? 1 : 0) - (kl.KeyA || kl.ArrowLeft ? 1 : 0) + joy.x; const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l; }
  const be = kl.ShiftLeft || kl.ShiftRight; const sy = Math.sin(chod.yaw), cy = Math.cos(chod.yaw);
  if (rezim == 'let') {
    const v = be ? 26 : 9, cp = Math.cos(chod.pit), sp = Math.sin(chod.pit), up = (kl.Space || kl.KeyE || joy.nahoru ? 1 : 0) - (kl.KeyC || kl.ControlLeft || kl.KeyQ || joy.dolu ? 1 : 0); const k = 1 - Math.exp(-dt * 6);
    LET.x += ((-sy * cp * f + cy * s) * v - LET.x) * k; LET.z += ((-cy * cp * f - sy * s) * v - LET.z) * k; LET.y += ((sp * f + up * .7) * v - LET.y) * k;
    kam.position.x += LET.x * dt; kam.position.y = Math.min(160, Math.max(vyska(kam.position.x, kam.position.z) + .4, kam.position.y + LET.y * dt)); kam.position.z += LET.z * dt; kam.rotation.set(chod.pit, chod.yaw, 0, 'YXZ'); return;
  }
  const v = (be ? 5.6 : 2.6) * (C0.rych || 1), k = 1 - Math.exp(-dt * (chod.zem ? 12 : 3)); chod.vx = (chod.vx || 0) + ((-sy * f + cy * s) * v - (chod.vx || 0)) * k; chod.vz = (chod.vz || 0) + ((-cy * f - sy * s) * v - (chod.vz || 0)) * k;
  const n = Math.max(1, Math.ceil(Math.hypot(chod.vx, chod.vz) * dt / .08)), ox = chod.x, oz = chod.z; for (let i = 0; i < n; i++) { chod.x += chod.vx * dt / n; chod.z += chod.vz * dt / n; vytlac(chod); }
  const R = Math.hypot(chod.x, chod.z); if (R > 400) { chod.x *= 400 / R; chod.z *= 400 / R; }
  chod.vy -= 14 * dt; chod.y += chod.vy * dt; const g = zemPod(chod.x, chod.z, chod.y + (chod.zem ? .06 : 0)); if (chod.y <= g || (chod.zem && chod.vy <= 0 && chod.y - g < .3)) { chod.y = g; chod.vy = 0; chod.zem = true; } else chod.zem = false;
  if (chod.y < -30) teleport('louka');
  if (kl.Space && chod.zem) { chod.vy = 4.6; chod.zem = false; }
  const uj = Math.hypot(chod.x - ox, chod.z - oz); if (chod.zem) { krokD += uj; if (krokD > (be ? 1.25 : .78)) { krokD = 0; zvuk(naTrave(chod.x, chod.z) ? 'trava' : 'krok'); } }
  chod.bob += uj * 4.1; const am = Math.min(1, uj / dt / 3) * .022; const drep = kl.KeyC || kl.ControlLeft ? .65 : 0; okoY += (chod.y + 1.68 - drep - okoY) * (1 - Math.exp(-dt * (chod.zem ? 13 : 40)));
  let y = okoY + Math.sin(chod.bob * 2) * am; if (chod.y > 2 && chod.x > .3 && chod.x < 7.1 && chod.z > .3 && chod.z < 8.1) y = Math.min(y, Math.min(5.3, podhled(chod.z) - .12)); // pod šikminou se hlava skloní
  kam.position.set(chod.x + Math.cos(chod.yaw) * Math.sin(chod.bob) * am * .6, y, chod.z); kam.rotation.set(chod.pit, chod.yaw, 0, 'YXZ');
}
const MISTA = { louka: [1.2, 17.5, -.13, -.12], vchod: [3.6, 11.6, -.1, 0], obyvak: [4.0, 4.7, 0, .35], kuchyne: [4.1, 3.6, 0, -1.6], terasa: [5.4, -5.5, -.1, 2.75], loznice: [3.2, 2.9, P2, .95], pokoj1: [5.0, 3.0, P2, -.75], pokoj2: [5.1, 5.3, P2, -2.3], koupelna: [3.0, 5.95, P2, 2.6], balkon: [7.85, 5.3, P2, -.9], uchaty: [4.2, -11.6, -.1, .95], kurnik: [18.6, -4.2, -.1, -.52], hriste: [-3.4, -2.6, -.1, 1.3], zahrada: [3.3, -3.0, -.1, -.85], vcelin: [-12.4, -19.6, -.1, 1.15], traktor: [25.2, -4.6, -.1, -2.35], pole: [31.6, -6.5, -.1, -1.75], jezirko: [9.6, -16.6, -.1, -.86], sad: [-1.6, -23, -.1, .1], dvur: [-30.6, -9.2, -.1, .25], auto: [.9, 9.8, -.1, .6], les: [-90, 24, 1, 1.5], naves: [-219, 17, 1.8, .75], market: [-253, 55, 1.8, 3.14], hristeV: [-304, -20, 1.8, 1.3], chata: [-.95, -13.9, .14, .75] };
function teleport(k) { const m = MISTA[k]; if (!m) return; if (C0.jizda) { if (C0.jizda.typ == 'traktor') { traktor.st.jede = false; traktor.st.v = 0; } if (C0.jizda.typ == 'auto') C0.auto.vystup(); C0.jizda = null; zivot.houp.hrac = false; } if (rezim != 'fps') nastavRezim('fps'); Object.assign(chod, { x: m[0], z: m[1], y: m[2], yaw: m[3], pit: -.04, vx: 0, vz: 0, vy: 0 }); chod.y = zemPod(chod.x, chod.z, chod.y + .2); okoY = chod.y + 1.68; if (rez) nastavRez(0); }

function nastavRezim(r) {
  const o = rezim; rezim = r; document.body.dataset.rezim = r; ctl.enabled = r == 'kamera'; document.querySelectorAll('[data-r]').forEach(b => b.setAttribute('aria-pressed', b.dataset.r == r));
  kam.fov = r == 'kamera' ? 50 : 72; kam.updateProjectionMatrix();
  if (r == 'let') { if (o == 'kamera') { const e = new THREE.Euler().setFromQuaternion(kam.quaternion, 'YXZ'); chod.yaw = e.y; chod.pit = e.x; } else if (o == 'fps') kam.position.y += .5; LET.x = LET.y = LET.z = 0; }
  if (r == 'fps' && o == 'let') { chod.x = kam.position.x; chod.z = kam.position.z; chod.y = Math.max(vyska(chod.x, chod.z), kam.position.y - 1.68); chod.vy = 0; chod.zem = false; okoY = kam.position.y; }
  if (r == 'kamera') { document.exitPointerLock?.(); const d = kam.position.distanceTo(ctl.target); if (d < 9 || d > 130) kam.position.set(17, 6.2, -12.5); ctl.update(); }
  $('#napoveda').textContent = mobil ? { fps: 'Levým palcem choď, pravým se rozhlížej', let: 'Levým palcem leť, pravým se rozhlížej', kamera: 'Táhni jedním prstem, dvěma přibliž' }[r] : { fps: 'WASD chůze, myš rozhled, Shift běh, mezerník skok, C dřep, E použít, F napít se, G položit', let: 'WASD let, mezerník nahoru, C dolů, Shift rychle', kamera: 'Táhni myší pro otáčení, kolečkem přibliž, pravým tlačítkem posuň' }[r]; if (location.protocol == 'dum:' && !mobil) $('#napoveda').textContent += ', F11 celá obrazovka';
}
function nastavRez(n) { rez = n; gi.gEnv.value = n ? .55 : 0; patra[2].visible = n < 1; patra[1].visible = n < 2; ren.shadowMap.needsUpdate = true; $('#rez').querySelector('span').textContent = ['Celý dům', 'Bez střechy', 'Jen přízemí'][n]; $('#rez').setAttribute('aria-pressed', n > 0); if (n && rezim == 'fps') { nastavRezim('kamera'); kam.position.set(9.5, 17, 13); ctl.update(); } }

/* ---------- zvuk ---------- */
const zvuk = (t, p) => Z.hraj(t, p);

/* ---------- ovládání ---------- */
function ovladani() {
  const zamkni = () => { if (rezim != 'kamera' && !mobil) { try { plat.requestPointerLock()?.catch?.(() => { }); } catch { } } };
  const pribeh = async nova => { Z.start(); $('#stav').textContent = 'Chystám příběh'; $('#nacitani').classList.remove('pryc'); $('#uvod').querySelectorAll('button').forEach(b => b.disabled = true); await new Promise(f => setTimeout(f, 60)); try { const m = await import('./rpg/rpg.js'); if (!rpg) { await Promise.all([C0.obyvHotovo, C0.zvHotovo]); rpg = await m.vytvorRPG(C0); cile.push(...rpg.veci); await rpg.priprav(); } rpg.spust(nova); $('#uvod').classList.add('pryc'); uvod?.konecKamery(); zamkni(); } catch (e) { chyba(e); } }; C0.pribeh = pribeh;
  uvod = C0.uvod = vytvorUvod(C0, { pribeh, volna: () => { Z.start(); $('#uvod').classList.add('pryc'); uvod.konecKamery(); teleport('louka'); zamkni(); } });
  addEventListener('keydown', e => { if (e.target.matches?.('select,input')) return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); if (C0.rpg && !e.repeat && C0.rpg.klavesa(e)) return; if (C0.rpg && e.code == 'Tab') e.preventDefault(); if (C0.rpg?.ui.stoji) return; if (!e.repeat) { if (C0.rpg && /Digit|KeyM/.test(e.code)) return; if (e.code == 'KeyE' && rezim == 'fps') pouzij(); if (e.code == 'Digit1') nastavRezim('fps'); if (e.code == 'Digit2') nastavRezim('let'); if (e.code == 'Digit3') nastavRezim('kamera'); if (e.code == 'KeyN') $('#den').click(); if (e.code == 'KeyL') $('#svetla').click(); if (e.code == 'KeyR') $('#rez').click(); if (e.code == 'KeyM') $('#zvuk').click(); if (e.code == 'KeyO') $('#saty').click(); if (e.code == 'KeyF') C0.klavF(); if (e.code == 'KeyG') C0.poloz(); } kl[e.code] = true; }, { passive: false });
  addEventListener('keyup', e => kl[e.code] = false); addEventListener('blur', () => { for (const k in kl) kl[k] = false; });
  const oto = (dx, dy, k) => { chod.yaw -= dx * k; chod.pit = Math.max(-1.52, Math.min(1.52, chod.pit - dy * k)); };
  document.addEventListener('mousemove', e => { if (document.pointerLockElement === plat && Math.abs(e.movementX) < 400) oto(e.movementX, e.movementY, .0021 * (C0.zoom || 1) * C0.citlivost); });
  const pr = new Map(); let klik = 0;
  plat.addEventListener('pointerdown', e => { if (rezim == 'kamera') return; klik = performance.now(); if (e.pointerType == 'mouse') { if (document.pointerLockElement === plat) { if (rezim == 'fps' && e.button == 0) { if (C0.rpg) { C0.rpg.drzim = true; C0.rpg.klik(); } else pouzij(); } } else if (C0.rpg?.ui.rozhovor) C0.rpg.ui.dal(); else if (!C0.rpg?.ui.stoji) zamkni(); } pr.set(e.pointerId, [e.clientX, e.clientY]); plat.setPointerCapture?.(e.pointerId); });
  plat.addEventListener('pointermove', e => { const p = pr.get(e.pointerId); if (!p || rezim == 'kamera' || document.pointerLockElement === plat) return; oto(e.clientX - p[0], e.clientY - p[1], e.pointerType == 'mouse' ? .0035 : .0052); p[0] = e.clientX; p[1] = e.clientY; });
  for (const t of ['pointerup', 'pointercancel']) plat.addEventListener(t, e => { pr.delete(e.pointerId); if (C0.rpg && e.pointerType == 'mouse') C0.rpg.drzim = false; });
  const jo = $('#paka'), kn = jo.firstElementChild; const jm = e => { const r = jo.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1, l = Math.max(1, Math.hypot(x, y)); joy.x = x / l; joy.y = y / l; kn.style.transform = `translate(${joy.x * 36}px,${joy.y * 36}px)`; };
  jo.addEventListener('pointerdown', e => { jo.setPointerCapture(e.pointerId); jm(e); }); jo.addEventListener('pointermove', e => { if (jo.hasPointerCapture(e.pointerId)) jm(e); }); for (const t of ['pointerup', 'pointercancel']) jo.addEventListener(t, () => { joy.x = joy.y = 0; kn.style.transform = ''; });
  $('#akce').onclick = pouzij; for (const [i, k] of [['#nahoru', 'nahoru'], ['#dolu', 'dolu']]) { const b = $(i); b.addEventListener('pointerdown', () => joy[k] = 1); for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, () => joy[k] = 0); }
  document.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { nastavRezim(b.dataset.r); b.blur(); zamkni(); });
  $('#den').onclick = e => { vecer = !vecer; svetla = vecer; nastavDobu(); e.currentTarget.blur(); }; $('#svetla').onclick = e => { svetla = !svetla; nastavDobu(); e.currentTarget.blur(); }; $('#rez').onclick = e => { nastavRez((rez + 1) % 3); e.currentTarget.blur(); };
  $('#zvuk').onclick = e => { Z.start(); const z = Z.prepni(); $('#zvuk').querySelector('span').textContent = z ? 'Zvuk' : 'Ticho'; $('#zvuk').setAttribute('aria-pressed', !z); e.currentTarget.blur(); };
  const SADY = { vanoce: 'Vánoční svetry', mikina: 'Mikiny', zahrada: 'Na zahradu' }, sn = () => $('#saty').querySelector('span').textContent = SADY[zivot.sada]; sn(); $('#saty').onclick = e => { const k = Object.keys(SADY); zivot.oblec(k[(k.indexOf(zivot.sada) + 1) % 3]); try { localStorage.setItem('dum-saty', zivot.sada); } catch { } sn(); e.currentTarget.blur(); };
  $('#kam').onchange = e => { teleport(e.target.value); e.target.value = ''; e.target.blur(); }; $('#kvalita').value = kval; $('#kvalita').onchange = e => { try { localStorage.setItem('dum-kvalita', e.target.value); } catch { } location.reload(); };
  document.addEventListener('pointerlockchange', () => document.body.classList.toggle('zamceno', !!document.pointerLockElement));
}
function velikost() { const w = innerWidth, h = innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio, KV.px)); ren.setSize(w, h, false); kam.aspect = w / h; kam.updateProjectionMatrix(); }

/* ---------- smyčka ---------- */
// stíny postav: mapa stínů se překresluje jen občas, statická scéna tím nic neztratí
let stinT = 0; const slunceKrok = dt => { stinT += dt; if (!KV.lo && !vecer && stinT > (ubrano ? .6 : KV.stin > 2048 ? .1 : .3) && rezim != 'kamera') { stinT = 0; ren.shadowMap.needsUpdate = true; } };
// mimo samotu jdou stíny za hráčem
  let stX = 0, stZ = 0; const _sd = new THREE.Vector3(); function stinyZa(p) { const d = Math.hypot(p.x - 2.5, p.z), x = d > 40 ? Math.round((p.x - gi.uSlunce.value.x * 6) / 5) * 5 : 2.5, z = d > 40 ? Math.round((p.z - gi.uSlunce.value.z * 6) / 5) * 5 : 0; if (x == stX && z == stZ) return; stX = x; stZ = z; const y = d > 40 ? vyska(x, z) : 0; slunce.target.position.set(x, y, z); slunce.target.updateMatrixWorld(); slunce.position.copy(_sd.copy(gi.uSlunce.value).multiplyScalar(60).add(slunce.target.position)); ren.shadowMap.needsUpdate = true; }
let cas = 0, expo = .8, posM = '', pomalu = 0;
function krok(dt) {
  cas += dt; gi.uCas.value = cas; if (uvod?.otevreno) { uvod.kamera(dt, kam); } else if (rezim == 'kamera') ctl.update(); else if (C0.jizda && rezim == 'fps') { C0.jizda.krok ? C0.jizda.krok(dt, chod, kam, kl) : C0.jizda.typ == 'traktor' ? traktor.ridit(dt, chod, kam, kl, joy) : C0.jizda.typ == 'auto' ? C0.auto.ridit(dt, chod, kam, kl, joy) : C0.jizdaKrok(dt, chod, kam, kl); okoY = kam.position.y; } else if (!C0.rpg?.ui.stoji) pohyb(dt); else C0.stop();
  for (const d of S.dvere) if (d.samo && (d.samo -= dt) <= 0) { d.samo = 0; d.cil = 0; } for (const d of S.dvere) if (Math.abs(d.a - d.cil) > .002) { d.a += Math.sign(d.cil - d.a) * Math.min(Math.abs(d.cil - d.a), dt * 2.6); d.g.rotation.y = d.uhel + d.smer * d.a; ren.shadowMap.needsUpdate = true; }
  Hudba.start(Z.ac, Z.vystupHudby); Hudba.krok(!Z.zapnuto ? null : nalada());
  if (!vecer) C0.volnyCas = 9 + ((C0.volnyCas || 10) - 9 + dt / 90) % 9.5;
  Z.posl.x = kam.position.x; Z.posl.y = kam.position.y; Z.posl.z = kam.position.z; { kam.getWorldDirection(_f); Z.posl.yaw = Math.atan2(-_f.x, -_f.z); } Z.vecer = vecer; Z.krok(dt); zivot?.krok(dt); C0.obyv?.krok(dt); C0.akt?.krok(dt); C0.vyh?.krok(dt); C0.auto?.krok(dt); C0.zv?.krok(dt); funkce?.krok(dt); traktor?.krok(dt); C0.rpg?.krok(dt); if (zivot) { slunceKrok(dt); }
  if (bub) { bub.t -= dt; const o = bub.o, b = $('#bublina'); _t.copy(o.g.position); _t.y += o.vy + .16; const d = _t.distanceTo(kam.position); _t.project(kam); const v = bub.t > 0 && _t.z < 1 && d < 14; b.hidden = !v; if (v) b.style.transform = `translate(-50%,-100%) translate(${((_t.x + 1) / 2 * innerWidth).toFixed(1)}px,${Math.max(110, (1 - _t.y) / 2 * innerHeight).toFixed(1)}px)`; if (bub.t <= 0) bub = null; }
  const p = kam.position; gi.uKam.value.copy(p); lesy?.krok(p); patra[4].visible = p.x < -45 || rezim == 'kamera' || !!C0.mapa; stinyZa(p); trav.forEach(t => t.visible = p.y < 45);
  const uv = (p.x > .2 && p.x < 7.9 && p.z > .2 && p.z < 8.2 && p.y > -.1 && p.y < 6 || p.x > -3.9 && p.x < -.5 && p.z > -17.2 && p.z < -13 && p.y < 2.8) && rezim != 'kamera'; let c = vecer ? 2.1 : .86; if (!uv && rezim != 'kamera') { const s = sonda(p); if (s && !vecer) c = Math.max(.86, Math.min(1.7, .86 * Math.pow(2.4 / (s + .1), .55))); }
  if (uv) { const s = sonda(p); if (s) c = vecer ? Math.max(.6, Math.min(2.6, 1.15 / Math.pow(s + .04, .5))) : Math.max(1, Math.min(9, 3.1 / Math.pow(s + .03, .62))); }
  const vv = p.x < -146 && rezim != 'kamera' && VNITRKY.find(b => p.x > b[0] && p.x < b[1] && p.z > b[2] && p.z < b[3] && p.y < b[4]); if (vv) c = vecer ? .75 : 1.0; C0.vnitrek = vv;
  Z.uvnitr = uv || !!vv; expo += (c - expo) * (1 - Math.exp(-dt * 2.6)); ren.toneMappingExposure = expo;
  if (rezim == 'fps') { const t = C0.rpg?.ui.stoji ? '' : C0.rpg?.nese() ? C0.rpg.nestext() : napis(cil()) || (C0.drzi?.h ? (C0.drzi.h.plny ? 'Položit hrnek (F napít se)' : 'Položit hrnek') : ''); const h = $('#hint'); if (h.dataset.t !== t) { h.dataset.t = t; h.lastElementChild.textContent = t; h.hidden = !t; } } else $('#hint').hidden = true;
  C0.mini?.krok(dt); let m = ''; if (rezim == 'fps') { m = misto(chod); } if (m !== posM) { posM = m; $('#misto').textContent = m; $('#misto').hidden = !m; }
}
const nalada = () => { if (uvod?.otevreno) return 'menu'; if (C0.nalada) return C0.nalada == 'ticho' ? null : C0.nalada; const p = kam.position; if (p.x < -150) return vecer ? 'vecer' : 'ves'; if (vecer) return 'vecer'; if (p.x < -84) return 'les'; return ['jaro', 'leto', 'podzim', 'zima'][C0.rpg ? C0.rpg.s.obdobi : 1]; };
function misto(p) { if (p.y > .3 && p.y < 2.7 && p.zem && p.x > 0 && p.x < 2.4 && p.z > 4 && p.z < 8.4) return 'Schodiště'; const y = p.y > 2.2 ? P2 : 0; for (const [n, a, x0, x1, z0, z1, yy] of mistnosti) if (yy == y && p.x > x0 && p.x < x1 && p.z > z0 && p.z < z1) return a ? `${n}, ${String(a).replace('.', ',')} m²` : n; if (y == P2) { if (p.x > 4.05 && Math.abs(p.z - 4.18) > Math.max(0, 5.16 - p.x)) return p.z < 4.18 ? 'Dětský pokoj, 10,0 m²' : 'Druhý dětský pokoj, 10,0 m²'; if (p.x < 4 && p.z < 4.4 && (p.x - 2.64) * 1.38 + (p.z - 4.42) * 1.36 < 0) return 'Ložnice, 12,6 m²'; if (p.x < 7.3) return 'Chodba, 3,7 m²'; } if (p.x > -3.9 && p.x < -.5 && p.z > -17.2 && p.z < -13) return 'Chata'; const v = (x, z, r) => Math.hypot(p.x - x, p.z - z) < r; if (p.x > 20.3 && p.x < 23.9 && p.z > -13.3 && p.z < -7.2) return 'Voliéra'; if (p.x > -18.9 && p.x < -16.7 && p.z > -24 && p.z < -19.6) return 'Včelín'; if (p.x < -150) { const B = [['Kostel', BUD.kostel], ['Obecní úřad', BUD.radnice], ['Škola', BUD.skola], ['Hospoda U Lípy', BUD.hospoda], ['Kovárna', BUD.kovarna], ['Koloniál', BUD.kolonial], ['Kino Svět', BUD.kino], ['Hasičárna', BUD.hasici], ['Sokolovna', BUD.sokolovna], ['Zdravotní středisko', BUD.stredisko], ['Haléř Market', BUD.market], ['Policie', BUD.policie]].find(([, b]) => { const q = b.o % 2, w = (q ? b.d : b.w) / 2, d = (q ? b.w : b.d) / 2; return Math.abs(p.x - b.x) < w && Math.abs(p.z - b.z) < d; }); return B ? B[0] : Math.hypot(p.x + 318, p.z + 26) < 18 ? 'Fotbalové hřiště' : Math.hypot(p.x + 237, p.z + 5) < 22 ? 'Náves' : 'Lipová'; } if (p.x < -84) return 'Les'; if (p.x > -43 && p.x < -23 && p.z > -31 && p.z < -8) return 'Dvůr se zvířaty'; if (p.x > 32.5 && p.x < 150 && p.z > -112 && p.z < 17) return 'Pole'; if (v(28.6, -1.6, 3.4)) return 'Traktor'; if (v(15.5, -21.5, 6.5)) return 'Jezírko'; if (v(-9, -4, 5)) return 'Hřiště'; if (p.x > 4 && p.x < 10.2 && p.z > -10.4 && p.z < -3.2) return 'Záhony'; if (p.z < -25 && p.z > -41 && p.x > -17 && p.x < 13) return 'Sad'; if (p.x > 0 && p.x < 6.2 && p.z < 0 && p.z > -2.3) return 'Terasa'; if (p.x < 0 && p.x > -3.3 && p.z > 2 && p.z < 9.6) return 'Kryté stání, 22,4 m²'; return ''; }
let posl = 0; // když snímková frekvence nestačí, samo ubere rozlišení a trávu
let snimku = 0, casS = 0, ubrano = 0;
function hlidej(ms) { if (ms > 400) return; snimku++; casS += ms; if (casS < 3500) return; const f = snimku * 1000 / casS; snimku = casS = 0; if (f < 27 && ubrano < 3) { ubrano++; if (ubrano == 1) ren.setPixelRatio(Math.min(1, devicePixelRatio)); if (ubrano == 2) trav.forEach(t => t.geometry.instanceCount = Math.round(t.geometry.instanceCount * .5)); if (ubrano == 3) ren.setPixelRatio(.7); ren.setSize(innerWidth, innerHeight, false); } }
function smycka(t) { hlidej(t - posl); const dt = Math.min(.05, (t - posl) / 1000 || .016); posl = t; krok(dt); ren.render(scena, kam); }

/* ---------- export pro výpočet světla (jen při vývoji) ---------- */
function exportGeo() { const tr = [], al = [], A = { omitka: [.8, .79, .77], osb: [.55, .4, .22], preklizka: [.6, .4, .18], plechH: [.05, .03, .02], plechM: [.02, .03, .05], plechS: [.5, .53, .56], plechChata: [.28, .33, .4], skluz: [.6, .05, .03], zlutak: [.75, .45, .04], modrak: [.04, .15, .5], zelenak: [.1, .3, .08], bilak: [.8, .78, .72], oranz: [.7, .2, .05], tyrkys: [.06, .36, .34], pisekH: [.55, .43, .26], puda: [.1, .06, .035], kulatina: [.3, .2, .12], litina: [.03, .03, .03], cernak: [.01, .01, .01], zavar: [.5, .04, .04], malba: [.84, .81, .76], bila: [.84, .82, .78], cihla: [.42, .16, .09], beton: [.35, .35, .35], podlaha: [.47, .28, .14], schod: [.4, .22, .1], okno: [.15, .06, .025], dvereV: [.17, .07, .03], dvere: [.45, .28, .15], dub: [.42, .24, .11], dlazba: [.39, .35, .31], obklad: [.26, .27, .29], obkladB: [.68, .68, .66], kobRuz: [.5, .26, .31], kobMod: [.2, .37, .44], koberec: [.42, .39, .34], koberecT: [.07, .09, .11], srubVen: [.52, .2, .05], srubIn: [.55, .27, .1], srubStrop: [.42, .18, .06], srubLem: [.58, .26, .07], borovice: [.68, .55, .38], lino: [.12, .13, .16], sediDub: [.3, .27, .24], deka: [.24, .2, .11], latkaB: [.6, .57, .53], modra: [.08, .13, .25], cernaLatka: [.02, .02, .02], cerna: [.02, .02, .02], keram: [.85, .85, .84], keram2: [.85, .85, .84], celoK: [.78, .75, .7], celoH: [.8, .78, .72], kamen: [.25, .25, .24], sedy: [.25, .26, .27], sedySvetly: [.45, .47, .48] };
  const v = new THREE.Vector3(); scena.updateMatrixWorld(true); patra.forEach(g => g.traverse(m => { if (!m.isMesh || !m.userData.bake) return; const p = m.geometry.attributes.position, a = A[m.name] || [.3, .3, .3]; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); tr.push(v.x, v.y, v.z); } for (let i = 0; i < p.count / 3; i++) al.push(...a); })); return { tr, al, lampy: [...lampy, ...lampyChata] }; }

window.__t = { ren, scena, kam, krok, teleport, nastavRezim, nastavRez, chod, S: () => S, ctl: () => ctl, doba: (v, s) => { vecer = v; svetla = s; nastavDobu(); }, okna: () => 0, kresli: () => ren.render(scena, kam), kl, vytlac, zemPod, misto, expo: v => expo = v, pouzij, C0, zivot: () => zivot, traktor: () => traktor, cile: () => cile, cil, napis };
start().catch(chyba);
