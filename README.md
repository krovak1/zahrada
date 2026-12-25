# Dům na louce

Dům, chata, kurník, včelín, hřiště, sad a pole s traktorem. Chodí se tu z vlastního pohledu jako ve hře.

Bez instalace v prohlížeči:

- Linux: `./spustit.sh`
- Windows: dvojklik na `spustit.bat`

Soubor `index.html` nejde otevřít přímo, prohlížeč mu bez lokálního serveru nedovolí načíst modely. Internet potřeba není.

## Ovládání

| Klávesa | Akce |
|---|---|
| WASD, myš | chůze, rozhled |
| Shift, mezerník, C | běh, skok, dřep |
| E nebo klik | použít: dveře, skříně, voda, kamna, sporák, hrnky, zvířata, lidé, ovoce, skluzavka, houpačka, traktor |
| F, G | napít se z hrnku, položit hrnek |
| W, S, A, D v traktoru | plyn, zpátečka, zatáčení, mezerník brzdí, E vystoupí |
| O | převléct celou rodinu (tři sady oblečení) |
| 1, 2, 3 | chůze, let, kamera |
| R | řez: celý dům, bez střechy, jen přízemí |
| N, L, M | den/večer, světla, zvuk |

Večer jdou lidé domů a slepice do kurníku.

## Kde co upravit

- `js/dum.js`: zdi, okna, dveře, střecha (rozměry v metrech)
- `js/vybaveni.js`: nábytek, terasa, stání
- `js/chata.js`: dřevodomek
- `js/materialy.js`: barvy a textury
- `js/zahrada.js`: kurník, bouda, hřiště, záhony, včelín, chodníky (`CHODNIKY`), posun kurníku a včelína (`POS`)
- `js/traktor.js`: traktor, balíky slámy
- `js/zivot.js`: lidé, psi, kočky, slepice, včely; co říkají (`REC`) a co dělají (`PLAN`)
- `js/funkce.js`: skříně, voda, kamna, hrnky, sbírání
- `js/zvuky.js`: zvuky, všechny se počítají za běhu
- `js/krajina.js`: louka, pole, stromy, cesta
- `assets/postavy/saty/`: oblečení postav jako obrázky

Světlo uvnitř je předpočítané v `assets/gi.bin`. Po přesunu zdí se samo nepřepočítá.

## Balíčky deb, rpm, exe a apk

Hotové ke stažení jsou v [Releases](https://github.com/krovak1/zahrada/releases). Sestaví je GitHub sám po nahrání značky `v*`.

- `./vse.sh` nahraje změny a vydá novou verzi, číslo si zvýší samo
- `./vse.sh 1.1.0` totéž s vlastním číslem verze
- Sestavení u sebe: `electron/sestav.sh` (deb, rpm) nebo `electron\sestav.bat` (exe), je potřeba Node.js
- Android: složka `android` je projekt pro Android Studio, soubory hry si bere z kořene repozitáře

## Telefon a tablet

APK potřebuje Android 8 nebo novější. Levý palec chodí, pravý se rozhlíží, tlačítko Použít dělá totéž co E. Nahoře jde změnit kvalita.

Podpisový klíč do repozitáře nepatří. `vse.sh` ho vytvoří v `~/.config/zahrada` a na GitHub ho uloží mezi tajné hodnoty (potřebuje `gh` a `keytool`). Bez něj má každé APK jiný dočasný podpis a před aktualizací je potřeba starou verzi odinstalovat.

## Zdroje

- Textury, modely, obloha: Poly Haven, licence CC0 (https://polyhaven.com)
- Dřevo chaty: z vlastních fotek
- three.js: licence MIT, viz `vendor/three-LICENSE.txt`
- Postavy: MakeHuman, CC0, přes balíček ara3d; svetry a ostatní oblečení vlastní
- Pohyby postav: The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
- Psi: Quaternius, CC0. Slepice, kohout a kočka: OpenGameArt, CC0
- Překližka a OSB na kurníku: z vlastních fotek
