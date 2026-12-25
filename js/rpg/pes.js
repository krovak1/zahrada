// Vlčák jako parťák: písknutí, povely, stopování, nošení věcí a hlídání slepic.
import { ZVER } from './lov.js';
const N = Math.random;
// cesty po stopě
const STOPY = { strom: [[-14.6, -17.6], [-8, -10.4], [-2, -9.4], [5, -11.6], [9.4, -13.6], [8.4, -19], [9.6, -25.2], [15.4, -27.4]], marie: [[-1.4, 14.6], [-6, 4], [-12.4, -7.6], [-14.8, -14], [-14.6, -19.4]] };
export const POVELY = [['sebou', 'Ke mně, jdeme spolu'], ['zustan', 'Zůstaň'], ['hledej', 'Hledej'], ['prines', 'Přines'], ['hlidej', 'Hlídej slepice'], ['volno', 'Volno']];
export function vytvorPsa(R) {
  const { C } = R, { Z } = C, up = [], v = C.zivot.vlcak, S = () => R.s.pes ||= { rezim: 'volno', umi: {} }, zem = (x, z, y) => C.zemPod(x, z, y ?? 3); let st = null, cil = null, t = 0, stek = 0, sedi = 0, vaz = 0;
  const umi = () => R.bezi && (R.s.hotove.includes('povely') || R.jeAktivni('povely') || (R.s.rok || 1) > 1), p = () => v.g.position, dal = (x, z) => Math.hypot(p().x - x, p().z - z), rych = () => 4.6 + (R.dov('psovod') > 0 ? 1.1 : 0);
  const bez = (x, z, vel, dt, stop = .5) => { const d = dal(x, z); if (d < stop) { v.hraj(vel < 2 ? 'Idle' : 'Idle_2', .3); return true; } const b = vel > 2.4, px = p().x, pz = p().z; v.hraj(b ? 'Gallop' : 'Walk', .2, b ? vel / 4.4 : 1.5); v.krokuj(x, z, vel, dt); const q = { x: p().x, z: p().z, y: v.y, vlastni: v }; C.vytlac(q, .22); vaz = Math.hypot(q.x - px, q.z - pz) < vel * dt * .3 ? vaz + dt : Math.max(0, vaz - dt * 2); if (vaz < 1) { p().x = q.x; p().z = q.z; } C.otevriPro({ x: p().x, y: v.y, z: p().z }); return false; };
  const kHraci = () => { const c = C.poz(), f = C.pohled(); p().x = c.x - f.x * 2.2; p().z = c.z - f.z * 2.2; v.y = zem(p().x, p().z, c.y + 1); };
  const haf = () => { if (stek <= 0) { stek = 1.6; Z.hraj('stek', p()); } };
  const najdi = () => { const c = C.poz(), dosah = R.dov('psovod') > 2 ? 90 : 45; let b = null, m = dosah; for (const id in R.sbery) for (const o of R.sbery[id].ms) if (o.visible) { const d = Math.hypot(o.position.x - c.x, o.position.z - c.z); if (d < m) { m = d; b = { g: o, x: o.position.x, z: o.position.z }; } } if (c.x < -74 && c.x > -152 && C.zv) for (const o of C.zv.les) if (!o.skryt && !o.lezi && o.g.visible) { const q = o.g.position, d = Math.hypot(q.x - c.x, q.z - c.z) + 8; if (d < m) { m = d; b = { zver: o, x: q.x, z: q.z }; } } return b; };
  const api = R.pes = { umi, get rezim() { return S().rezim; },
    kde: () => st || cil || S().rezim != 'x' ? [p().x, v.y + .9, p().z] : null,
    pisk() { if (!umi()) return R.ui.oz('Na vlčáka se zatím pískat neumíš. Zeptej se Aničky.'); Z.hraj('pisk'); R.udalost('zapiskal', null, 1); if (C.jizda) return; const c = C.poz(); if (v.hrac() > 42) kHraci(); v.spi = 0; if (S().rezim != 'zustan' || v.hrac() > 4) S().rezim = 'sebou'; setTimeout(haf, 500); },
    povel(k) { S().rezim = k; cil = null; const n = !S().umi[k]; S().umi[k] = 1; R.udalost('povel', k, 1); if (n) R.xp('psovod', 8); if (k == 'hledej') { cil = najdi(); if (!cil) { S().rezim = 'sebou'; R.ui.oz('Vlčák čenichá, ale nic tu necítí.'); } else R.ui.oz('Vlčák něco cítí. Jdi za ním.'); } if (k == 'prines') { cil = null; } if (k == 'hlidej') { R.ui.oz('Hlídej, kamaráde.'); haf(); } if (k == 'zustan') sedi = 1; },
    menu() { R.ui.rekni('Vlčák', 'Vlčák kouká, vrtí ocasem a čeká, co bude.', ['Podrbat', ...POVELY.map(q => q[1])], i => { if (!i) { poh(); return; } api.povel(POVELY[i - 1][0]); }); },
    stopuj(id) { if (!STOPY[id]) return; st = { id, i: 0, L: STOPY[id] }; const [x, z] = st.L[0]; if (dal(x, z) > 30 || v.hrac() > 30) { p().x = x; p().z = z; v.y = zem(x, z); } v.spi = 0; R.ui.oz('Vlčák zvedl hlavu a chytil stopu. Jdi za ním.'); },
    hlida: () => S().rezim == 'hlidej', v };
  const poh = v.pohlad; const V = C.zivot.veci?.find(q => q.o === v); v.pohlad = () => umi() && !R.jeAktivni('vencit') ? api.menu() : poh();
  const pk = v.krok.bind(v); v.krok = dt => { if (R.bezi && ridi(dt)) { v.zem(dt); v.kreslit(dt); return; } pk(dt); };
  function ridi(dt) {
    stek -= dt; const c = C.poz(), rz = S().rezim; v.skryt = false;
    if (v.hlazen > 0) return false;
    // stopa: běží od bodu k bodu a čeká, až ho dojdeš
    if (st) { const [x, z] = st.L[st.i], h = v.hrac(); if (h > 13 && st.i > 0) { v.hraj('Idle', .3); v.toc(Math.atan2(c.x - p().x, c.z - p().z), dt, 5); if (N() < dt * .5) haf(); return true; } if ((st.t = (st.t || 0) + dt) > 14) { st.t = 0; p().x = x; p().z = z; v.y = zem(x, z); } if (bez(x, z, h < 5 ? 3.4 : 2.2, dt, .6)) { st.i++; st.t = 0; if (st.i >= st.L.length) { const id = st.id; st = null; haf(); S().rezim = 'zustan'; if (C.poz() && v.hrac() < 60) { R.udalost('vystopoval', id, 1); R.xp('psovod', 14); R.ui.oz('Tady je! Hodný pes!'); } } } return true; }
    if (rz == 'volno' || !umi()) return false;
    if (C.jizda && ['auto', 'traktor'].includes(C.jizda.typ) && rz == 'sebou') { v.skryt = true; v.vez = 1; p().x = c.x; p().z = c.z; return true; }
    if (v.vez) { v.vez = 0; kHraci(); Z.hraj('stek', p()); }
    if (rz == 'zustan') { v.hraj('Idle_2', .4); if (v.hrac() < 6) v.toc(Math.atan2(c.x - p().x, c.z - p().z), dt, 3); return true; }
    if (rz == 'hlidej') { const a = C.gi.uCas.value * .07, x = 21 + Math.cos(a) * 5.4, z = -9 + Math.sin(a) * 6.4; if (dal(x, z) > 40 && v.hrac() > 40) { p().x = x; p().z = z; v.y = zem(x, z); } else if (dal(x, z) > 3) bez(x, z, dal(x, z) > 8 ? 3.4 : 1.3, dt); else v.hraj('Idle', .4); return true; }
    if (rz == 'hledej' && cil) { if (cil.zver) { cil.x = cil.zver.g.position.x; cil.z = cil.zver.g.position.z; } if (cil.g && !cil.g.visible) { cil = null; S().rezim = 'sebou'; R.xp('psovod', 4); return true; } const h = v.hrac(), kr = cil.zver ? 13 : .8; if (h > 16) { v.hraj('Idle', .3); v.toc(Math.atan2(c.x - p().x, c.z - p().z), dt, 5); if (N() < dt * .4) haf(); return true; } if (bez(cil.x, cil.z, h < 6 ? rych() * .8 : 2.2, dt, kr)) { v.toc(Math.atan2(cil.x - p().x, cil.z - p().z), dt, 4); if (h < 4) { if (!cil.nal) { cil.nal = 1; haf(); R.xp('psovod', 3); if (cil.zver) { R.ui.oz(`Vlčák ukazuje: ${ZVER[cil.zver.n]?.[0].toLowerCase() || 'zvíře'} je kousek před vámi.`); cil = null; S().rezim = 'sebou'; } } } else if (N() < dt * .3) haf(); } return true; }
    if (rz == 'prines') { if (!cil) { const dos = R.dov('psovod') > 1 ? 24 : 12; for (const q of R.veci) if (q.g && q.sber && q.g.visible && Math.hypot(q.g.position.x - c.x, q.g.position.z - c.z) < dos) { cil = { v: q, x: q.g.position.x, z: q.g.position.z }; break; } } if (cil) { if (!cil.v.g.visible) { cil = null; return true; } if (bez(cil.x, cil.z, rych() * .85, dt, .5)) { cil.v.akce(); cil = null; R.xp('psovod', 1); } return true; } }
    // chůze u nohy
    const d = v.hrac(); if (d > 45) { kHraci(); return true; } const f = C.pohled(), x = c.x - f.x * 1.1 + f.z * 1.1, z = c.z - f.z * 1.1 - f.x * 1.1; if (Math.abs(c.y - v.y) > 1.6 && d < 6) { v.hraj('Idle', .3); return true; } if (d > 2.1) bez(x, z, d > 9 ? rych() + 1.6 : d > 4 ? rych() : 1.9, dt, .4); else { v.hraj('Idle', .35); v.toc(Math.atan2(c.x - p().x, c.z - p().z), dt, 2); }
    return true;
  }
  R.novyDen.push(() => { if (S().rezim == 'hledej') S().rezim = 'sebou'; }); R.obnov.push(() => { if (!R.bezi) st = null; else if (st && !R.jeAktivni(st.id == 'marie' ? 'vanice' : 'stopar')) st = null; });
  return { up };
}
