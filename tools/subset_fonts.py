"""Cuts Shippori Mincho down to the Japanese characters this site's pages use, as WOFF files.

Run it again after adding Japanese to a page. It needs fontTools (`pip install fonttools`) and the full fonts,
which the app's repo keeps in Wakanji/Resources/Fonts (or pass the folder they're in):

    python3 -I tools/subset_fonts.py [fonts folder]
"""
import pathlib
import re
import sys

from fontTools import subset

SITE = pathlib.Path(__file__).resolve().parent.parent
SOURCE = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else SITE.parent / "wakanji/Wakanji/Resources/Fonts")
OUT = SITE / "assets/fonts"

# Kana, kanji and Japanese punctuation, from every page.
JAPANESE = re.compile(r"[　-ヿ㐀-鿿＀-￯]")
text = "".join(sorted({c for page in SITE.rglob("*.html") for c in JAPANESE.findall(page.read_text())}))
print(f"{len(text)} characters: {text}")

OUT.mkdir(parents=True, exist_ok=True)
for weight in ("Regular", "Bold"):
    options = subset.Options()
    options.flavor = "woff"
    options.layout_features = ["*"]
    font = subset.load_font(str(SOURCE / f"ShipporiMincho-{weight}.ttf"), options)
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=text)
    subsetter.subset(font)
    path = OUT / f"ShipporiMincho-{weight}-subset.woff"
    subset.save_font(font, str(path), options)
    print(path.relative_to(SITE), path.stat().st_size, "bytes")
