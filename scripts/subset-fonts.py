"""Subset the app's three OFL fonts into small woff2 files in src/assets/fonts.

    python3 -m venv .venv && .venv/bin/pip install fonttools brotli
    .venv/bin/python scripts/subset-fonts.py

Sources are the Fontsource packages in node_modules (devDependencies). Each family keeps only the scripts and
weights the app uses: Hebrew, plus basic Latin and punctuation for names like "Verona" and flight numbers. The
handwriting face is Hebrew only (its digits read like letters, so numbers stay in the serif); it is used for a few short accents.
"""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
NM = ROOT / "node_modules"
OUT = ROOT / "src/assets/fonts"

HEBREW = "U+0307-0308,U+00AB,U+00BB,U+2190,U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F,U+2013-2014,U+2018-201E,U+2026,U+00A0,U+00B7"
LATIN = "U+0020-007E,U+00AB,U+00BB,U+2190,U+00A0,U+00B7,U+00D7,U+2013-2014,U+2018-201E,U+2026,U+2192,U+20AC"

JOBS = [
    # (source, output, unicodes, weight range to keep or None for a static face)
    (NM / "@fontsource-variable/frank-ruhl-libre/files/frank-ruhl-libre-hebrew-wght-normal.woff2", "serif-hebrew.woff2", HEBREW, (400, 600)),
    (NM / "@fontsource-variable/frank-ruhl-libre/files/frank-ruhl-libre-latin-wght-normal.woff2", "serif-latin.woff2", LATIN, (400, 600)),
    (NM / "@fontsource-variable/assistant/files/assistant-hebrew-wght-normal.woff2", "sans-hebrew.woff2", HEBREW, (300, 700)),
    (NM / "@fontsource-variable/assistant/files/assistant-latin-wght-normal.woff2", "sans-latin.woff2", LATIN, (300, 700)),
    (NM / "@fontsource/gveret-levin/files/gveret-levin-hebrew-400-normal.woff2", "hand-hebrew.woff2", HEBREW, None),
]

OUT.mkdir(parents=True, exist_ok=True)
for source, name, unicodes, weights in JOBS:
    font = TTFont(source)
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=subset.parse_unicodes(unicodes))
    subsetter.subset(font)
    if weights:
        font = instancer.instantiateVariableFont(font, {"wght": weights})
    font.flavor = "woff2"
    target = OUT / name
    font.save(target)
    print(f"{name}: {source.stat().st_size} -> {target.stat().st_size} bytes")
