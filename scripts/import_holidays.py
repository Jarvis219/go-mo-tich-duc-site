#!/usr/bin/env python3
"""Builds src/data/holidays.json, the holiday pictures and the holiday sounds from the app repo (APP_DIR).

The shop items, prices and names come from the app's own Catalog.swift and strings, so the page can't drift from the app.
Needs Pillow and ffmpeg. Run again whenever the app's holiday items change.
"""
import json
import os
import pathlib
import re
import subprocess
from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
APP = pathlib.Path(os.environ.get("APP_DIR", ROOT.parent / "go-mo-tich-duc"))
CAT = APP / "GoMo/Resources/Assets.xcassets"
OUT = ROOT / "public/assets"
PREFIX = {"mo": "mo_", "sound": "snd_", "background": "bg_", "fx": "fx_", "outfit": "mascot_idle_", "pack": "pack_"}

def art(name):
    path = next(iter([*CAT.glob(f"*/{name}.imageset/{name}.png"), *CAT.glob(f"*/{name}.imageset/{name}.jpg")]))
    return Image.open(path).convert("RGBA")

def main():
    source = (APP / "GoMo/Domain/Models/Catalog.swift").read_text()
    labels = (APP / "GoMo/Core/Localization/Labels.swift").read_text()
    strings = json.loads((APP / "GoMo/Resources/Localizable.xcstrings").read_text())["strings"]
    economy = (APP / "GoMo/Domain/Engine/Economy.swift").read_text()
    off = int(re.search(r"holidaySetDiscountPercent = (\d+)", economy).group(1))
    lead = int(re.search(r"holidaySeasonLead = (\d+)", economy).group(1))

    def text(key):
        loc = strings[key]["localizations"]
        return {lang: loc[lang]["stringUnit"]["value"] for lang in ("vi", "en")}

    sets = {}
    for slot, key, price, season in re.findall(r'slot: \.(\w+), key: "(\w+)", price: ([\d_]+), season: \.(tet|december|holiday\(\.\w+\))', source):
        event = {"tet": "tet", "december": "christmas"}.get(season) or season[9:-1]
        price = int(price.replace("_", ""))
        label = re.search(rf'case "{slot}\.{key}": self\(\.(\w+)\)', labels).group(1)
        sets.setdefault(event, []).append({"slot": slot, "key": key, "price": price, **text(label)})

    (OUT / "holidays").mkdir(exist_ok=True)
    for event, items in sets.items():
        by = {i["slot"]: i["key"] for i in items}
        size = (880, 560)
        if "background" in by:
            bg = ImageOps.fit(art(f"bg_{by['background']}").convert("RGB"), size, Image.LANCZOS, centering=(0.5, 1.0))
        else:
            name = f"set_{event}" if len(items) > 1 else "bg_paper"   # the app's backdrop for a set without one
            bg = ImageOps.fit(art(name).convert("RGB"), size, Image.LANCZOS, centering=(0.5, 1.0))
            if len(items) > 1:
                bg_full = art(name).convert("RGB")
                bg_full.thumbnail((1400, 1400), Image.LANCZOS)
                bg_full.save(OUT / f"img/{name}.webp", "WEBP", quality=78, method=6)
        figures = [art(PREFIX[s] + by[s]) for s in ("outfit", "mo") if s in by]
        for figure in figures:
            figure.thumbnail((400, 380), Image.LANCZOS)
        x = (size[0] - sum(f.width for f in figures) - 24 * (len(figures) - 1)) // 2
        for figure in figures:
            bg.paste(figure, (x, size[1] - figure.height - 28), figure)
            x += figure.width + 24
        bg.save(OUT / f"holidays/{event}.webp", "WEBP", quality=82, method=6)
        # The same art on its own, for the seasonal dress of the pages (src/data/seasons.ts).
        for slot, longest in (("mo", 560), ("outfit", 520), ("fx", 160)):
            if slot in by:
                single = art(PREFIX[slot] + by[slot])
                single.thumbnail((longest, longest), Image.LANCZOS)
                single.save(OUT / f"img/{PREFIX[slot]}{by[slot]}.webp", "WEBP", quality=86, method=6)
        if "background" in by:
            full = art(f"bg_{by['background']}").convert("RGB")
            full.thumbnail((1400, 1400), Image.LANCZOS)
            full.save(OUT / f"img/bg_{by['background']}.webp", "WEBP", quality=78, method=6)
        if "sound" in by:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(APP / f"GoMo/Resources/Sounds/snd_{by['sound']}.wav"),
                            "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", str(OUT / f"audio/{by['sound']}.m4a")], check=True)
    data = {"discount": off, "leadDays": lead, "sets": sets}
    (ROOT / "src/data/holidays.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    print(f"{len(sets)} holidays, {sum(map(len, sets.values()))} items")

if __name__ == "__main__":
    main()
