// Uložené pozice: automatická a pět ručních, každá s obrázkem.
const A = 'dum-rpg-1', P = i => i ? `dum-ulozka-${i}` : A;
export const POZIC = 5; const OB = ['Jaro', 'Léto', 'Podzim', 'Zima'], D = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
export const cti = i => { try { const s = JSON.parse(localStorage.getItem(P(i))); return s && s.v == 1 ? s : null; } catch { return null; } };
export const zapis = (i, s) => { try { localStorage.setItem(P(i), JSON.stringify(s)); return true; } catch { return false; } };
export const vymaz = i => { try { localStorage.removeItem(P(i)); } catch { } };
export const nactiDoHry = i => { if (!i) return true; const s = cti(i); return !!s && zapis(0, s); };
export const popis = s => s ? `${OB[s.obdobi]}, ${D[s.den % 7]}, ${s.den}. den` : '';
export const detail = s => s ? `${s.penize} Kč, hotových úkolů ${s.hotove.length}` : '';
export const kdy = s => { if (!s?.kdy) return ''; const d = new Date(s.kdy); return d.toLocaleDateString('cs-CZ') + ' ' + d.toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' }); };
export const nejnovejsi = () => cti(0) ? 0 : [1, 2, 3, 4, 5].filter(cti).sort((a, b) => (cti(b).kdy || 0) - (cti(a).kdy || 0))[0] ?? null;
export function snimek(C) { try { const e = C.ren.domElement; C.ren.render(C.scena, C.kam); const c = document.createElement('canvas'); c.width = 256; c.height = 144; const k = c.getContext('2d'), a = e.width / e.height, b = 256 / 144, w = a > b ? e.height * b : e.width, h = a > b ? e.height : e.width / b; k.drawImage(e, (e.width - w) / 2, (e.height - h) / 2, w, h, 0, 0, 256, 144); return c.toDataURL('image/jpeg', .72); } catch { return ''; } }
const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
// seznam pozic: rezim 'nahrat' nebo 'ulozit'
export function karty(rezim, vyber, znovu) { const u = E('div', 'u-karty'); for (let i = 0; i <= POZIC; i++) { const s = cti(i); if (rezim == 'ulozit' && !i) continue; const b = E('div', 'u-karta' + (s ? '' : ' prazdna')), h = E('button', 'u-hl'), im = E('span', 'u-foto'); if (s?.foto) { im.style.backgroundImage = `url(${s.foto})`; } h.append(im, E('b', '', i ? `Pozice ${i}` : 'Automatické uložení'), E('span', '', s ? popis(s) : 'Prázdná'), E('small', '', s ? detail(s) : rezim == 'ulozit' ? 'Uložit sem' : ''), E('small', '', kdy(s))); h.disabled = rezim == 'nahrat' && !s; let jist = 0; h.onclick = () => { if (rezim == 'ulozit' && s && !jist) { jist = 1; h.querySelector('span:not(.u-foto)').textContent = 'Přepsat? Klikni ještě jednou.'; return; } vyber(i); }; b.append(h); if (s && i) { let j2 = 0; const x = E('button', 'u-x', 'Smazat'); x.onclick = () => { if (!j2) { j2 = 1; x.textContent = 'Opravdu?'; return; } vymaz(i); znovu(); }; b.append(x); } u.append(b); } return u; }
