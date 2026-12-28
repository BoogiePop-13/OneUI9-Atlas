"""Build the local, lazy-loaded catalog from the pinned upstream GitHub zip."""
import argparse
import hashlib
import json
import re
import zipfile
from pathlib import Path
from xml.etree import ElementTree

from icon_labels import CATEGORIES, describe

ROOT = Path(__file__).resolve().parents[1]
COMMIT = "35dc3c38cd724ac657f47e18d938c8760f2d0bf0"
ICON_DIGEST = "aebdb886463786eb8aca88a4eb263a9f7e6484a9c7eefe08dad7eadf941d9154"
LICENSE_DIGEST = "3f0d2efe35a979c213f936bd55405ac3de14adfd18a04c475fbe6ca14772f642"
OUTPUT = ROOT / "assets" / "oneui"
SVG_NS = "{http://www.w3.org/2000/svg}"
TAGS = {"svg", "path", "g", "rect", "defs", "clipPath", "mask", "radialGradient", "stop"}
ATTRS = set("""id width height viewBox d x y rx transform fill stroke stroke-width
    fill-rule fill-opacity stroke-linejoin stroke-linecap stroke-opacity opacity
    clip-rule clip-path mask maskUnits style gradientUnits cx cy r offset
    stop-color stop-opacity""".split())


def check_svg(name, raw):
    if b'<!' in raw.upper() and re.search(br'<!\s*(DOCTYPE|ENTITY)', raw, re.I):
        raise ValueError(f"DTD in {name}")
    root = ElementTree.fromstring(raw)
    if root.tag != SVG_NS + 'svg' or not root.get('viewBox'):
        raise ValueError(f"Missing SVG viewport in {name}")
    for el in root.iter():
        if el.tag.removeprefix(SVG_NS) not in TAGS:
            raise ValueError(f"Unexpected tag in {name}: {el.tag}")
        for key, value in el.items():
            if key not in ATTRS:
                raise ValueError(f"Unexpected attribute in {name}: {key}")
            if key == 'style' and not re.fullmatch(r'mask-type:\s*(alpha|luminance);?', value):
                raise ValueError(f"Unexpected style in {name}")
            if 'url(' in value.lower() and not re.fullmatch(r'url\(#[\w.-]+\)', value):
                raise ValueError(f"External reference in {name}")


def build(archive):
    digest = hashlib.sha256()
    rows = {}
    with zipfile.ZipFile(archive) as z:
        if z.comment != COMMIT.encode():
            raise ValueError("Expected the GitHub source archive for " + COMMIT)
        prefix = "oneui-icons-" + COMMIT + "/"
        license_text = z.read(prefix + 'LICENSE')
        if hashlib.sha256(license_text).hexdigest() != LICENSE_DIGEST:
            raise ValueError("Check upstream license")
        for path in sorted(z.namelist()):
            if not path.startswith(prefix + 'SVG/') or not path.endswith('.svg'):
                continue
            filename = path.removeprefix(prefix + 'SVG/')
            if not re.fullmatch(r'[a-z0-9_]+\.svg', filename):
                raise ValueError(filename)
            name = filename[:-4]
            raw = z.read(path)
            digest.update(filename.encode() + b'\0' + raw + b'\0')
            check_svg(name, raw)
            label, category, keywords = describe(name)
            if not label or category not in CATEGORIES or name in rows:
                raise ValueError(f"Invalid or duplicate entry: {name}")
            # Keep the source text intact, including viewBox, IDs, masks and opacity.
            rows[name] = [label, category, keywords, raw.decode('utf-8')]
    if len(rows) != 1735 or digest.hexdigest() != ICON_DIGEST:
        raise ValueError("Source SVG set differs from the pinned commit")
    OUTPUT.mkdir(exist_ok=True, parents=True)
    catalog = dict(commit=COMMIT, categories=list(CATEGORIES), icons=rows)
    (OUTPUT / "catalog.json").write_text(
        json.dumps(catalog, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8', newline='\n'
    )
    (OUTPUT / "LICENSE.txt").write_bytes(license_text)
    print(f"Packed {len(rows):,} icons from {COMMIT[:8]} in {len(CATEGORIES)} categories.")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path, help='GitHub source archive (.zip)')
    build(parser.parse_args().archive)
