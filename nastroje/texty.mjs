// Vypíše všechny mluvené repliky do assets/dabing/texty.json. Spouští se po změně textů v js/rpg/ukoly.js.
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const koren = join(dirname(fileURLToPath(import.meta.url)), '..'), tmp = mkdtempSync(join(tmpdir(), 'texty-'));
writeFileSync(join(tmp, 'package.json'), '{"type":"module"}'); for (const f of ['ukoly.js', 'ukoly2.js', 'ukoly3.js', 'hlasky.js']) writeFileSync(join(tmp, f), readFileSync(join(koren, 'js/rpg', f)));
const m = await import(pathToFileURL(join(tmp, 'ukoly.js')));
const m3 = await import(pathToFileURL(join(tmp, 'ukoly3.js'))), hl = await import(pathToFileURL(join(tmp, 'hlasky.js')));
const P = new Proxy(function () { }, { get: (t, k) => k == Symbol.toPrimitive ? () => 0 : P, apply: () => P });
const otisk = t => { let h = 0xcbf29ce484222325n; for (const b of new TextEncoder().encode(t)) { h ^= BigInt(b); h = h * 0x100000001b3n & 0xffffffffffffffffn; } return h.toString(16).padStart(16, '0'); }; // stejné jako v js/rpg/hlas.js
const L = []; const p = (k, t) => L.push([k, t]);
for (const q of m.ukoly(P)) for (const r of [...(q.uvod || []), ...q.kroky.flat().flatMap(k => k.rec || []), ...(q.konec || [])]) p(...r);
for (const [, t] of m.STRANY) p('o', t);
for (const k in m.KECY) m.KECY[k].flat().forEach(t => p(k, t));
const V = { muz: 'm', blond: 'h', tmava: 't', holka: 'a', pani: 'b', vomacka: 'v', ruzickova: 'r' };
for (const k in V) m.REC[k].forEach(t => p(V[k], t)); const V2 = { hospodsky: 'H', starosta: 'S', kovar: 'K', hajny: 'L', farar: 'F', postak: 'P', prodavacka: 'J', ucitelka: 'U', babka: 'N', kluk: 'A2', kluk2: 'V2', doktorka: 'D', zubar: 'Z', fyzio: 'M', lekarnice: 'E', straznik: 'C', pokladni: 'I' }; for (const k in V2) m.REC[k].forEach(t => p(V2[k], t)); m.DRBY.flat().forEach(r => p(...r)); for (const k of 'mhtab') m.REC.vecer.forEach(t => p(k, t));
for (const k in m3.OHLAS) m3.OHLAS[k].forEach(([, t]) => p(k, t)); for (const k in hl.HLASKY) hl.HLASKY[k].forEach(t => p(k, t));
for (const k in m.JMENA) if (!'jo'.includes(k)) [...hl.DEKUJI.ok, ...(hl.ZENY.includes(k) ? hl.DEKUJI.radZ : hl.DEKUJI.rad)].forEach(t => p(k, t));
for (const q of m.ukoly(P)) p('n', q.popis); for (const k in m.POPISY) p('n', m.POPISY[k]);
const ids = new Set(m.ukoly(P).map(q => q.id)); for (const k in m3.OHLAS) for (const [id] of m3.OHLAS[k]) if (!ids.has(id)) throw new Error('ohlas na neznámý úkol ' + id);
const out = {}; for (const [k, t] of L) { const [hlas, vyska, rychlost] = m.HLASY[k], id = otisk(m.HLASY[k].join('|') + '|' + t); out[id] = { id, kdo: m.JMENA[k] || (k == 'n' ? 'Vypravěč' : k == 'm' ? 'Hospodář' : 'Zákazník'), hlas, vyska, rychlost, text: t }; }
writeFileSync(join(koren, 'assets/dabing/texty.json'), JSON.stringify(Object.values(out), null, 1) + '\n'); console.log(Object.keys(out).length, 'replik,', Object.values(out).reduce((a, b) => a + b.text.length, 0), 'znaků');
