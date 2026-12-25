// Kulatá minimapa s kompasem: cesty a domy z dat hry, natáčí se podle pohledu, klik otevře velkou mapu.
import { cestaZ } from './krajina.js';
import { BUD, DOMY, KASNA, HRISTE, LIPA } from './vesnice.js';
import { DOM_A, DOM_B, STANEK } from './sousedi.js';
import { JEZERO } from './zahrada.js';
import { OHR, JEZIRKO2, CHLEV } from './statek.js';
import { POLE_R } from './materialy.js';
import { LES, HAJ, ROZ, VETRNIKY, SOLAR } from './mista.js';
import { UZ, SOUS } from './zivot.js';
const X0 = -345, X1 = 75, Z0 = -80, Z1 = 110, M = 4; // čtyři body na metr
const E = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; };
export function vytvorMinimapu(C) {
  let zap = true; try { zap = localStorage.getItem('dum-minimapa') != '0'; } catch { }
  const box = E('button', 'minimapa'), cv = E('canvas'), k = cv.getContext('2d'), D = Math.min(2, devicePixelRatio || 1), R = 100; cv.width = cv.height = R * 2 * D; box.append(cv); box.type = 'button'; box.setAttribute('aria-label', 'Minimapa, otevřít mapu'); box.hidden = true; document.body.append(box); box.onclick = () => C.rpg?.bezi && !C.rpg.ui.stoji && C.rpg.menu.otevri('mapa');
  let pl = null, zima = null, tik = 0;
  function podklad(z) {
    pl ||= E('canvas'); pl.width = (X1 - X0) * M; pl.height = (Z1 - Z0) * M; const g = pl.getContext('2d'); g.scale(M, M); g.translate(-X0, -Z0); g.lineCap = g.lineJoin = 'round';
    const B = z ? { t: '#dfe5e6', l: '#9fb0a6', s: '#7d9186', v: '#a9c6d4', c: '#b9b4aa', a: '#8d8f90', p: '#cfc9bd', st: '#a04a35', o: '#8a7f70' } : { t: '#7f9c5a', l: '#4c6b3c', s: '#3a5630', v: '#4f8fb0', c: '#cdbf9f', a: '#6f7071', p: '#b98f52', st: '#a5432c', o: '#8a6f4c' };
    g.fillStyle = B.t; g.fillRect(X0, Z0, X1 - X0, Z1 - Z0);
    const el = (x, y, a, b, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }, ob = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x - w / 2, y - h / 2, w, h); };
    el(LES.x, LES.z, LES.rx + 4, LES.rz + 6, B.l); let s = 7; const n = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 420; i++) { const a = n() * 6.283, r = Math.sqrt(n()); el(LES.x + Math.cos(a) * r * (LES.rx + 3), LES.z + Math.sin(a) * r * (LES.rz + 5), 1.7, 1.7, i % 3 ? B.s : B.l); } el(-112, -31, 9, 8, B.t); el(HAJ.x, HAJ.z, 9, 8, B.t);
    g.fillStyle = B.p; g.fillRect(POLE_R.x, POLE_R.z, POLE_R.s, POLE_R.s); g.strokeStyle = 'rgba(0,0,0,.14)'; g.lineWidth = .5; for (let i = 2; i < POLE_R.s; i += 2) { g.beginPath(); g.moveTo(POLE_R.x + i, POLE_R.z); g.lineTo(POLE_R.x + i, POLE_R.z + POLE_R.s); g.stroke(); }
    ob(HRISTE.x, HRISTE.z, 20, 30, z ? '#cbd6d0' : '#6fae4e'); g.strokeStyle = '#fff'; g.lineWidth = .5; g.strokeRect(HRISTE.x - 10, HRISTE.z - 15, 20, 30); g.beginPath(); g.moveTo(HRISTE.x - 10, HRISTE.z); g.lineTo(HRISTE.x + 10, HRISTE.z); g.stroke();
    ob(-237, -4, 30, 34, z ? '#c9c4ba' : '#b7ad98');
    for (const [w, f] of [[7, 'rgba(0,0,0,.25)'], [5.6, B.a]]) { g.strokeStyle = f; g.lineWidth = w; g.beginPath(); for (let x = X0; x <= X1; x += 2) g.lineTo(x, cestaZ(x)); g.stroke(); }
    g.strokeStyle = B.c; g.lineWidth = 1.7; g.beginPath(); for (const a in SOUS) for (const b of SOUS[a]) if (a < b && UZ[a] && UZ[b] && !(/^r\d/.test(a) && /^r\d/.test(b))) { g.moveTo(...UZ[a]); g.lineTo(...UZ[b]); } g.stroke();
    for (const q of Object.values(OHR)) { g.strokeStyle = B.o; g.lineWidth = .5; g.strokeRect(q[0], q[2], q[1] - q[0], q[3] - q[2]); }
    el(JEZERO.x, JEZERO.z, JEZERO.rx, JEZERO.rz, B.v); el(JEZIRKO2.x, JEZIRKO2.z, 1.8, 1.4, B.v); el(KASNA.x, KASNA.z, 2.6, 2.6, B.v); el(LIPA.x, LIPA.z, 4, 4, B.s);
    const dum = (x, y, w, h) => { ob(x + .7, y + .7, w, h, 'rgba(0,0,0,.3)'); ob(x, y, w, h, B.st); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .4; g.beginPath(); w > h ? (g.moveTo(x - w / 2, y), g.lineTo(x + w / 2, y)) : (g.moveTo(x, y - h / 2), g.lineTo(x, y + h / 2)); g.stroke(); };
    for (const b of Object.values(BUD)) if (b.w) b.o % 2 ? dum(b.x, b.z, b.d, b.w) : dum(b.x, b.z, b.w, b.d); for (const d of DOMY) dum(d.x, d.z, d.w, 8); dum(3.7, 4.2, 7.8, 9); dum(-2.2, -15.1, 4, 5); dum(DOM_A.x, DOM_A.z, 9, 8); dum(DOM_B.x, DOM_B.z, 9, 8); dum(HAJ.x, HAJ.z, 7, 6); dum(CHLEV.x, CHLEV.z, 7, 4); dum(20.9, -9.6, 3, 4); g.strokeStyle = B.c; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ROZ.x, cestaZ(ROZ.x)); g.lineTo(ROZ.x, ROZ.z); g.stroke(); dum(ROZ.x, ROZ.z, 6, 6); for (let i = 0; i < 6; i++) ob(SOLAR.x, SOLAR.z - 9 + i * 3.7, 26, 2, '#2c4a7c'); for (const [x, y] of VETRNIKY) { g.strokeStyle = '#f4f6f6'; g.lineWidth = .9; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(i * 2.094) * 5, y - Math.cos(i * 2.094) * 5); g.stroke(); } } dum(STANEK.x, STANEK.z, 3, 2);
  }
  const PIS = [['S', 0, -1], ['V', 1, 0], ['J', 0, 1], ['Z', -1, 0]];
  function krok(dt) {
    const rp = C.rpg, vid = zap && C.rezim() == 'fps' && !document.body.classList.contains('v-menu') && !(rp?.ui.stoji) && !rp?.menu?.otevreno && document.querySelector('#uvod')?.classList.contains('pryc') !== false; if (box.hidden == vid) box.hidden = !vid; if (!vid) return; if ((tik -= dt) > 0) return; tik = .05;
    const zi = C.obd() == 3 && !!rp; if (zi !== zima) podklad(zima = zi);
    const j = C.jizda ? C.jizda.typ == 'auto' ? C.auto?.st : C.jizda.typ == 'houp' || C.jizda.typ == 'skluz' ? null : C.traktor.st : null, c = C.kam.position, yaw = j ? j.yaw + Math.PI : C.chod.yaw, px = c.x, pz = c.z, me = j ? .95 : px < -146 ? 1.35 : 1.8, cs = Math.cos(yaw), sn = Math.sin(yaw), r = R - 16; // body plátna na metr
    k.setTransform(D, 0, 0, D, 0, 0); k.clearRect(0, 0, 200, 200); k.save(); k.beginPath(); k.arc(R, R, r, 0, 7); k.clip(); k.fillStyle = zi ? '#dfe5e6' : '#7f9c5a'; k.fillRect(0, 0, 200, 200);
    k.translate(R, R); k.rotate(yaw); k.scale(me / M, me / M); k.drawImage(pl, (X0 - px) * M, (Z0 - pz) * M); k.restore(); if (C.jeVecer()) { k.fillStyle = 'rgba(14,22,48,.38)'; k.beginPath(); k.arc(R, R, r, 0, 7); k.fill(); }
    const na = (x, z) => { const a = (x - px) * me, b = (z - pz) * me; return [a * cs - b * sn, a * sn + b * cs]; }, tec = (x, z, f, v, drz) => { let [a, b] = na(x, z); const l = Math.hypot(a, b), m = r - v - 2; if (l > m) { if (!drz) return; a *= m / l; b *= m / l; } k.fillStyle = f; k.strokeStyle = 'rgba(20,24,18,.85)'; k.lineWidth = 1.6; k.beginPath(); k.arc(R + a, R + b, v, 0, 7); k.fill(); k.stroke(); return [R + a, R + b, l > m]; };
    if (C.auto) tec(C.auto.st.x, C.auto.st.z, '#d8372c', 4); tec(C.traktor.st.x, C.traktor.st.z, '#f0b62e', 4);
    const N = rp?.bezi ? rp.pribeh.NPC : null; if (N) for (const n in N) { const o = N[n], p = o.g.position; if (o.skryt) continue; if (rp.pribeh.chce(n)) { const q = tec(p.x, p.z, '#ffcf5c', 6); if (q) { k.fillStyle = '#33250a'; k.font = '800 10px system-ui,sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('!', q[0], q[1] + .5); } } else tec(p.x, p.z, '#fff', 2.8); } else for (const o of [...C.lide || [], ...C.obyv?.L || []]) if (!o.skryt) tec(o.g.position.x, o.g.position.z, '#fff', 2.8);
    const ci = rp?.bezi && rp.pribeh.kdeK(); if (ci) { const p = ci.p; if (ci.okruh) { const [a, b] = na(p[0], p[2]); if (Math.hypot(a, b) < r) { k.save(); k.beginPath(); k.arc(R, R, r, 0, 7); k.clip(); k.fillStyle = 'rgba(255,150,60,.28)'; k.beginPath(); k.arc(R + a, R + b, 12 * me, 0, 7); k.fill(); k.restore(); } } const q = tec(p[0], p[2], '#ff8a3c', 5.5, 1); if (q[2]) { const a = Math.atan2(q[1] - R, q[0] - R); k.save(); k.translate(R, R); k.rotate(a); k.fillStyle = '#ff8a3c'; k.beginPath(); k.moveTo(r + 2, 0); k.lineTo(r - 8, -6); k.lineTo(r - 8, 6); k.fill(); k.restore(); } }
    k.save(); k.translate(R, R); k.fillStyle = '#fff'; k.strokeStyle = '#1b2016'; k.lineWidth = 2; k.beginPath(); k.moveTo(0, -9); k.lineTo(6.5, 7); k.lineTo(0, 3.5); k.lineTo(-6.5, 7); k.closePath(); k.stroke(); k.fill(); k.restore();
    // kompasový kruh
    k.strokeStyle = 'rgba(24,29,20,.86)'; k.lineWidth = 15; k.beginPath(); k.arc(R, R, r + 7, 0, 7); k.stroke(); k.strokeStyle = 'rgba(232,223,198,.55)'; k.lineWidth = 1; k.beginPath(); k.arc(R, R, r, 0, 7); k.stroke(); for (let i = 0; i < 24; i++) { if (i % 6 == 0) continue; const a = i * Math.PI / 12 + yaw; k.beginPath(); k.moveTo(R + Math.cos(a) * (r + 4), R + Math.sin(a) * (r + 4)); k.lineTo(R + Math.cos(a) * (r + (i % 3 ? 6 : 9)), R + Math.sin(a) * (r + (i % 3 ? 6 : 9))); k.stroke(); }
    k.font = '700 16px system-ui,sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; for (const [t, x, z] of PIS) { k.fillStyle = t == 'S' ? '#ff9a62' : '#f3ecd8'; k.fillText(t, R + (x * cs - z * sn) * (r + 7), R + (x * sn + z * cs) * (r + 7) + .5); }
  }
  return { krok, box, get zap() { return zap; }, set zap(v) { zap = v; try { localStorage.setItem('dum-minimapa', v ? '1' : '0'); } catch { } } };
}
