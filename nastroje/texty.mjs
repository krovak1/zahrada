// Vypíše všechny mluvené repliky do assets/dabing/texty.json. Spouští se po změně textů v js/rpg/ukoly.js.
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const koren = join(dirname(fileURLToPath(import.meta.url)), '..'), tmp = mkdtempSync(join(tmpdir(), 'texty-'));
writeFileSync(join(tmp, 'package.json'), '{"type":"module"}'); for (const f of ['ukoly.js', 'ukoly2.js', 'ukoly3.js', 'ukoly4.js', 'ukoly5.js', 'ukoly6.js', 'hlasky.js', 'hovory.js']) writeFileSync(join(tmp, f), readFileSync(join(koren, 'js/rpg', f)));
const m = await import(pathToFileURL(join(tmp, 'ukoly.js')));
const m3 = await import(pathToFileURL(join(tmp, 'ukoly3.js'))), hl = await import(pathToFileURL(join(tmp, 'hlasky.js')));
const m5 = await import(pathToFileURL(join(tmp, 'ukoly5.js'))), m6 = await import(pathToFileURL(join(tmp, 'ukoly6.js')));
const P = new Proxy(function () { }, { get: (t, k) => k == Symbol.toPrimitive ? () => 0 : P, apply: () => P });
const otisk = t => { let h = 0xcbf29ce484222325n; for (const b of new TextEncoder().encode(t)) { h ^= BigInt(b); h = h * 0x100000001b3n & 0xffffffffffffffffn; } return h.toString(16).padStart(16, '0'); }; // stejné jako v js/rpg/hlas.js
const L = []; const p = (k, t) => L.push([k, t]);
for (const q of m.ukoly(P)) for (const r of [...(q.uvod || []), ...q.kroky.flat().flatMap(k => [...(k.rec || []), ...(k.volba ? [[k.volba.kdo, k.volba.ot], ...k.volba.moz.flatMap(o => o[2])] : [])]), ...(q.konec || [])]) p(...r);
for (const [, t] of m.STRANY) p('o', t);
for (const k in m.KECY) m.KECY[k].flat().forEach(t => p(k, t));
const V = { muz: 'm', blond: 'h', tmava: 't', holka: 'a', pani: 'b', vomacka: 'v', ruzickova: 'r' };
for (const k in V) m.REC[k].forEach(t => p(V[k], t)); const V2 = { hospodsky: 'H', starosta: 'S', kovar: 'K', hajny: 'L', farar: 'F', postak: 'P', prodavacka: 'J', ucitelka: 'U', babka: 'N', kluk: 'A2', kluk2: 'V2', doktorka: 'D', zubar: 'Z', fyzio: 'M', lekarnice: 'E', straznik: 'C', pokladni: 'I', vnuk: 'X', dcera: 'Y', kucera: 'Ku', kucerova: 'Kv', maruska: 'Mr', lojza: 'Lo', dvorak: 'Dv', zdena: 'Zd', jarmila: 'Ja', betka: 'Be', honzik: 'Ho', tonda: 'To', klara: 'Kl', sestra: 'Al', ferda: 'Fe', mickova: 'Mc', dezo: 'De', ilona: 'Il', rozarka: 'Rz', patrik: 'Pa', viktor: 'Vi', kolman: 'Rk', marcel: 'Ma', zlatnik: 'Zl', simova: 'Ki' }; for (const k in V2) m.REC[k].forEach(t => p(V2[k], t)); m.DRBY.flat().forEach(r => p(...r)); for (const k of 'mhtab') m.REC.vecer.forEach(t => p(k, t));
for (const O of [m3.OHLAS, m5.OHLAS2, m6.OHLAS6]) for (const k in O) O[k].forEach(([, t]) => p(k, t));
m5.PRIBEHY.flat().forEach(r => p(...r)); m5.HVEZDY.forEach(([, t]) => p('a', t)); m5.ZPRAVY.forEach(([, t]) => p('Rd', t)); Object.values(m5.SACHY).forEach(t => p('F', t)); for (const k in hl.HLASKY) hl.HLASKY[k].forEach(t => p(k, t));
for (const k in m.JMENA) if (!'jo'.includes(k) && !m6.JMENA6[k]) [...hl.DEKUJI.ok, ...(hl.ZENY.includes(k) ? hl.DEKUJI.radZ : hl.DEKUJI.rad)].forEach(t => p(k, t));
const hv = await import(pathToFileURL(join(tmp, 'hovory.js'))); for (const k in hv.POVIDANI) hv.POVIDANI[k].flat().forEach(r => p(...r)); for (const k in hv.VOLANI) hv.VOLANI[k].forEach(t => p('Al', t)); for (const k in hv.MISTNI) hv.MISTNI[k].forEach(r => p(...r));
{ const S = m6.SCENY, A = m6.PRIPADY; for (const n of ['krik', 'nasel', 'konfront', 'ruka', 'spravne']) S[n].forEach(r => p(...r)); for (const k in S.spatne) S.spatne[k].forEach(r => p(...r)); p('Ki', S.obvineni); S.rozarka.forEach(t => p('Rz', t)); for (const n of ['marnyZlodej', 'utekl', 'doVzduchu', 'pesZahnal', 'uhaseno', 'prosloTo']) p('j', S[n]); for (const g in m6.NALEZY) m6.NALEZY[g].L.forEach(o => p('j', o[5])); for (const t of [...A.veci, A.ok, A.spatne, A.neni, A.bezi]) p('C', t); for (const k of A.svedci) for (const c in A.slysel) p(k, A.slysel[c]); for (const k in A.prizna) p(k, A.prizna[k]); m6.ZPRAVY6.forEach(([, t]) => p('Rd', t)); }
for (const q of m.ukoly(P)) p('n', q.popis); for (const k in m.POPISY) p('n', m.POPISY[k]);
const ids = new Set(m.ukoly(P).map(q => q.id)); for (const O of [m3.OHLAS, m5.OHLAS2, m6.OHLAS6]) for (const k in O) for (const [id] of O[k]) if (!ids.has(id)) throw new Error('ohlas na neznámý úkol ' + id);
{ const V = new Set(), D = new Set(); for (const q of m.ukoly(P)) { const L = [...(q.uvod || []), ...(q.konec || []), ...q.kroky.flat().flatMap(k => k.rec || [])]; for (const r of L) if (r[2]) V.add(r[2].replace('!', '')); for (const k of q.kroky.flat()) { if (k.volba) for (const o of k.volba.moz) D.add(k.volba.id + '=' + o[1]); if (k.volbaEv) D.add(k.volbaEv.join('=')); if (k.nebo) D.add(k.nebo.volba.join('=')); if (k.kdyz) V.add(k.kdyz.replace('!', '')); } } for (const [c] of [...m5.ZPRAVY, ...m6.ZPRAVY6]) if (c) V.add(c); for (const d of m6.DRBY6) V.add(d.q); for (const c of V) if (c.startsWith('q:') ? !ids.has(c.slice(2)) : !D.has(c)) throw new Error('neznámá podmínka ' + c); }
const out = {}; for (const [k, t] of L) { const [hlas, vyska, rychlost] = m.HLASY[k], id = otisk(m.HLASY[k].join('|') + '|' + t); out[id] = { id, kdo: m.JMENA[k] || (k == 'Rd' ? 'Rádio' : k == 'n' ? 'Vypravěč' : k == 'm' ? 'Hospodář' : 'Zákazník'), hlas, vyska, rychlost, text: t }; }
writeFileSync(join(koren, 'assets/dabing/texty.json'), JSON.stringify(Object.values(out), null, 1) + '\n'); console.log(Object.keys(out).length, 'replik,', Object.values(out).reduce((a, b) => a + b.text.length, 0), 'znaků');
