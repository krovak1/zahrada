// Dabing: nahrávky z assets/dabing, jméno souboru = otisk hlasu a textu. Bez nahrávek zůstanou titulky.
import { HLASY } from './ukoly.js';
export const otisk = t => { let h = 0xcbf29ce484222325n; for (const b of new TextEncoder().encode(t)) { h ^= BigInt(b); h = h * 0x100000001b3n & 0xffffffffffffffffn; } return h.toString(16).padStart(16, '0'); };
export const klicHlasu = (kdo, text) => otisk(HLASY[kdo].join('|') + '|' + text);
let sez = null, a = null, hlasitost = .9; try { hlasitost = +(localStorage.getItem('dum-dabing') ?? .9); } catch { }
export const Hlas = {
  nacti: () => fetch('assets/dabing/seznam.json').then(r => r.ok ? r.json() : []).catch(() => []).then(l => { sez = new Set(l); return sez.size; }),
  ma: (k, t) => !!sez?.has(klicHlasu(k, t)), get pocet() { return sez?.size || 0; }, get hlasitost() { return hlasitost; }, set hlasitost(v) { hlasitost = v; if (a) a.volume = v; try { localStorage.setItem('dum-dabing', v); } catch { } },
  rekni(k, t, zap = true) { this.ticho(); if (!zap || hlasitost <= 0 || !this.ma(k, t)) return false; a = new Audio(`assets/dabing/${klicHlasu(k, t)}.mp3`); a.volume = hlasitost; a.play().catch(() => { }); return true; },
  ticho() { if (a) { a.pause(); a = null; } }, get mluvi() { return !!a && !a.ended && !a.paused; },
};
