"""Namluví repliky hry českými hlasy Edge TTS do assets/dabing. Hotové přeskočí, nepoužívané smaže."""
import asyncio, json, pathlib, sys
import edge_tts

D = pathlib.Path(__file__).resolve().parent.parent / "assets" / "dabing"
TEXTY = json.loads((D / "texty.json").read_text(encoding="utf-8"))
NARAZ, POKUSU = 4, 4


def hotovo(r):
    f = D / (r["id"] + ".mp3")
    return f.exists() and f.stat().st_size > 1000


def zapis_seznam():
    ids = sorted(r["id"] for r in TEXTY if hotovo(r))
    (D / "seznam.json").write_text(json.dumps(ids) + "\n", encoding="utf-8")
    return len(ids)


async def namluv(r, brana, stav):
    async with brana:
        cil, tmp = D / (r["id"] + ".mp3"), D / (r["id"] + ".tmp")
        for pokus in range(POKUSU):
            try:
                await edge_tts.Communicate(r["text"], r["hlas"], rate=r["rychlost"], pitch=r["vyska"]).save(str(tmp))
                tmp.replace(cil)
                stav["ok"] += 1
                print(f"\r{stav['ok']}/{stav['celkem']}  {r['kdo']}: {r['text'][:44]:<48}", end="", flush=True)
                return
            except Exception as e:
                tmp.unlink(missing_ok=True)
                stav["chyba"] = f"{type(e).__name__}: {e}"
                await asyncio.sleep(2 * (pokus + 1))
        stav["nejde"] += 1


async def main():
    znam = {r["id"] for r in TEXTY}
    for f in D.glob("*.mp3"):
        if f.stem not in znam:
            f.unlink()
    chybi = [r for r in TEXTY if not hotovo(r)]
    if chybi:
        stav, brana = {"ok": 0, "nejde": 0, "celkem": len(chybi), "chyba": ""}, asyncio.Semaphore(NARAZ)
        await asyncio.gather(*(namluv(r, brana, stav) for r in chybi))
        print()
        if stav["nejde"]:
            print(f"Nepovedlo se: {stav['nejde']} ({stav['chyba']}). Spusť skript znovu, doplní jen chybějící.")
    n = zapis_seznam()
    print(f"Namluveno {n} z {len(TEXTY)} replik.")
    return 0 if n == len(TEXTY) else 1


sys.exit(asyncio.run(main()))
