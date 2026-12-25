// Vypíše všechny mluvené repliky do assets/dabing/texty.json. Spouští se po změně textů v js/rpg/ukoly.js.
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const koren = join(dirname(fileURLToPath(import.meta.url)), '..'), tmp = mkdtempSync(join(tmpdir(), 'texty-'));
writeFileSync(join(tmp, 'ukoly.mjs'), readFileSync(join(koren, 'js/rpg/ukoly.js')));
const m = await import(pathToFileURL(join(tmp, 'ukoly.mjs')));
const P = new Proxy(function () { }, { get: (t, k) => k == Symbol.toPrimitive ? () => 0 : P, apply: () => P });
const otisk = t => { let h = 0xcbf29ce484222325n; for (const b of new TextEncoder().encode(t)) { h ^= BigInt(b); h = h * 0x100000001b3n & 0xffffffffffffffffn; } return h.toString(16).padStart(16, '0'); }; // stejné jako v js/rpg/hlas.js
const L = []; const p = (k, t) => L.push([k, t]);
for (const q of m.ukoly(P)) for (const r of [...(q.uvod || []), ...q.kroky.flat().flatMap(k => k.rec || []), ...(q.konec || [])]) p(...r);
for (const [, t] of m.STRANY) p('o', t);
for (const k in m.KECY) m.KECY[k].flat().forEach(t => p(k, t));
const V = { muz: 'm', blond: 'h', tmava: 't', holka: 'a', pani: 'b', vomacka: 'v', ruzickova: 'r' };
for (const k in V) m.REC[k].forEach(t => p(V[k], t)); for (const k of 'mhtab') m.REC.vecer.forEach(t => p(k, t));
const out = {}; for (const [k, t] of L) { const [hlas, vyska, rychlost] = m.HLASY[k], id = otisk(m.HLASY[k].join('|') + '|' + t); out[id] = { id, kdo: m.JMENA[k] || 'Hospodář', hlas, vyska, rychlost, text: t }; }
writeFileSync(join(koren, 'assets/dabing/texty.json'), JSON.stringify(Object.values(out), null, 1) + '\n'); console.log(Object.keys(out).length, 'replik,', Object.values(out).reduce((a, b) => a + b.text.length, 0), 'znaků');
