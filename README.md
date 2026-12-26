# Dům na louce

RPG s otevřeným světem o dvou letech na samotě a ve vesnici za lesem. Dům, chata s dílničkou, záhony, pole s traktorem, včely, dvůr se zvířaty, les s hájovnou a Lipová: hospoda, kino, škola, úřad, kostel, zdravotní středisko, sokolovna s hřištěm, policie, hasiči a obchody. U cesty stojí rozhledna s vysílačem, větrníky a malá solární elektrárna. Přes 35 místních má jméno, domov a denní rozvrh a kolem nich chodí zákazníci, pacienti a hosté. Přes 140 úkolů, volby s následky, slavnosti, nečekané události, potom se hospodaří dál. K tomu volná prohlídka bez úkolů.

Bez instalace v prohlížeči:

- Linux: `./spustit.sh`
- Windows: dvojklik na `spustit.bat`

Soubor `index.html` nejde otevřít přímo, prohlížeč mu bez lokálního serveru nedovolí načíst modely. Internet potřeba není.

## Ovládání příběhu

| Klávesa | Akce |
|---|---|
| WASD, myš, Shift, mezerník | chůze, rozhled, běh, skok |
| levé tlačítko myši | práce s nářadím v ruce, podržením pokračuje |
| E | použít, sebrat, promluvit, postavit kolečko, nasednout |
| 1 až 9, kolečko myši | vybrat nářadí, stejné číslo ho schová |
| pravé tlačítko myši | míření puškou a fotoaparátem |
| C | dřep, tichý krok v lese |
| Q | jiná semínka do ruky |
| R | otočit stavbu při stavění, v autě přeladit rádio |
| G | zapískat na vlčáka a dát mu povel |
| V, H, L | v autě pohled, klakson, světla |
| F | na traktoru naložit a sklopit korbu |
| Tab, Esc | menu, ukládání |
| M, J, I, U, K, P, O | mapa, úkoly, inventář, vybavení, dovednosti, zápisky, album |
| roh obrazovky | minimapa s kompasem, klik ji otevře celou, vypnout jde v nastavení |

Hra se ukládá sama při spaní, po úkolech a každých 25 vteřin. K tomu má pět ručních pozic (Esc, Uložit hru). Čas běží, ale nic neuvadne ani neumře. Další den začne, když jdeš spát do chaty nebo do ložnice.

## Temná strana

Vedle hodných úkolů má Lipová i druhou tvář: vloupání, hořící stohy, podvodník s hrnci, pytlák, vichřice a jeden pád z rozhledny, který nebyl nehoda. Hrdina bývá na místě první, a proto z něj nakonec bude pomocník vyšetřovatele.

- Stopy a výpovědi se zapisují do menu, záložka Zápisky, část Spisy.
- Tyhle úkoly nepropadnou s koncem ročního období.
- Puška se doma zamyká do skříně v chatě. Mimo les se dá vystřelit jen do vzduchu, když venku chodí zloděj.
- Po případu s rozhlednou zadává strážník Havel jeden drobný případ denně.
- V noci se občas ozve zloděj, požár nebo bouřka.

## Dabing

Repliky namluví české hlasy Edge TTS (Antonín a Vlasta, postavy se liší výškou a rychlostí). Je potřeba internet a Python 3.

- Linux: `./dabing.sh`
- Windows: `dabing.bat`

Nahrávky se uloží do `assets/dabing`, při dalším spuštění se dodělají jen nové. Bez nich hra ukazuje titulky. `vse.sh` dabing spouští sám, přeskočíš ho pomocí `BEZ_DABINGU=1 ./vse.sh`. Po změně textů spusť nejdřív `node nastroje/texty.mjs`. Hlasy a výšku postav nastavuje `HLASY` v `js/rpg/ukoly.js`.

## Ovládání volné prohlídky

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
- `js/rpg/ukoly.js`: příběh, úkoly a všechny rozhovory
- `js/rpg/ukoly6.js`, `js/rpg/temno.js`: temná strana (texty, stopy a místa; oheň, bouře, zloděj, spisy)
- `js/rpg/stav.js`: věci, ceny, dovednosti, uložená hra
- `js/rpg/prace.js`: záhony, listí, kolečko, opravy, rybaření; `pole.js`, `vcely.js`, `drevo.js` totéž pro pole, včely, dřevo a dílnu
- `js/rpg/naradi.js`: ruce a nářadí; `svet.js` počasí a roční období; `menu.js` velké menu
- `js/rpg/ukoly2.js`: vedlejší úkoly z vesnice, od zvířat a z lesa
- `js/rpg/staveni.js`: co se dá postavit na zahradě; `zivobyti.js` přátelství, obchody, trh, zvířata; `lov.js` puška a fotoaparát
- `js/vesnice.js`: domy ve vsi, `js/obyvatele.js`: kdo kde bydlí a co kdy dělá (`LIDE`, `SAMOTA`), `js/aktivity.js`: kuželky, fotbal, kino a další
- `js/ruch.js`: noví obyvatelé a kolemjdoucí, kde má být kdy plno (`SK`); `js/srandicky.js`: Ferda, paní Micková s kočkami, Dežo s houslemi
- `js/vyhlidky.js`: rozhledna, větrníky, solární elektrárna; kde stojí, určuje `js/mista.js`
- `js/rpg/hovory.js`: rozhovory lidí mezi sebou, hlášky a povídání s hráčem; po úpravě spusť `node nastroje/texty.mjs`
- `js/rpg/ukoly4.js` druhý rok, `ukoly5.js` slavnosti, vlčák, události a další úkoly; `slavnosti.js`, `udalosti.js`, `pes.js`, `radosti.js`, `sachy.js` jejich chování
- `js/statek.js` a `js/zvirata.js`: dvůr a zvířata, `js/auto.js` a `js/jizda.js`: auto
- `js/hudba.js`: hudba, `js/uvod.js` a `js/ulozky.js`: hlavní menu a uložené hry
- `js/sousedi.js`: domy sousedů a stánek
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
- Zvířata na dvoře a v lese, auto, traktor: vlastní
- Psi: Quaternius, CC0. Slepice, kohout a kočka: OpenGameArt, CC0
- Překližka a OSB na kurníku: z vlastních fotek
