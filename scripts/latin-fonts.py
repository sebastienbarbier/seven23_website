"""Make the small Latin fonts (public/fonts/*-Latin.woff2) from the full ones.

Keep the characters in line with unicode-range in src/css/style.css, and the axes
with what the styles use: width 100, optical size 24, and weights from 400 to 700.

    pip install fonttools brotli
    python scripts/latin-fonts.py
"""
import io
import re
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

FONTS = Path("public/fonts")
AXES = {"wdth": 100, "opsz": 24, "wght": (400, 700)}

css = Path("src/css/style.css").read_text()
characters = []
for part in re.search(r"unicode-range: ([^;]+);", css).group(1).split(","):
    start, _, end = part.strip()[2:].partition("-")
    characters += range(int(start, 16), int(end or start, 16) + 1)

for source in sorted(FONTS.glob("*-Variable.woff2")):
    font = TTFont(source)
    options = subset.Options(layout_features=["*"], name_IDs=["*"], notdef_outline=True)
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=characters)
    subsetter.subset(font)
    font.flavor = None
    buffer = io.BytesIO()
    font.save(buffer)
    buffer.seek(0)
    font = TTFont(buffer)
    names = {axis.axisTag for axis in font["fvar"].axes}
    font = instancer.instantiateVariableFont(font, {k: v for k, v in AXES.items() if k in names})
    font.flavor = "woff2"
    target = FONTS / source.name.replace("-Variable", "-Latin")
    font.save(target)
    print(target.name, target.stat().st_size // 1024, "KB from", source.stat().st_size // 1024)
