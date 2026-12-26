"""Rebuild the small font files of a game, or of the home page (folder "."), after its text changes.

Usage: uv run --with fonttools --with brotli python tools/make_fonts.py <game-folder> <BpmfHuninn-Regular.ttf> <Huninn-Regular.ttf>
Both source fonts are in https://github.com/ButTaiwan/bpmfvs (fonts/ and srcfonts/), SIL Open Font License 1.1.
"""
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

READINGS = set(range(0xE01E0, 0xE01E6))  # variation selectors that choose a zhuyin reading

game, zhuyin, plain = map(Path, sys.argv[1:4])
text = "".join((game / name).read_text(encoding="utf-8") for name in ("index.html", "engine.js") if (game / name).exists())
wanted = {ord(c) for c in text if ord(c) > 31} | set(range(32, 127))

for source, target in ((zhuyin, "bpmf.woff2"), (plain, "huninn.woff2")):
    options = subset.Options()
    options.layout_features = []
    options.name_IDs = ["*"]
    font = TTFont(source)
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=wanted | READINGS)
    subsetter.subset(font)
    font.flavor = "woff2"
    font.save(game / target)
    missing = "".join(chr(c) for c in sorted(wanted) if c not in font.getBestCmap())
    print(target, "missing:", missing or "none")
