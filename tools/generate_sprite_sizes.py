from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SPRITES = ROOT / "public" / "generated" / "sprites"
OUT = ROOT / "src" / "content" / "sprite-sizes.ts"

entries = []
for p in sorted(SPRITES.glob("*.png")):
    if p.name.endswith("_test.png"):
        continue
    with Image.open(p) as im:
        w, h = im.size
    entries.append((f"/generated/sprites/{p.name}", w, h))

content = "export const SPRITE_SOURCE_SIZE = {\n"
for path, w, h in entries:
    content += f'    "{path}": {{ width: {w}, height: {h} }},\n'
content += "} as const;\n"
OUT.write_text(content)
print(f"wrote {OUT} with {len(entries)} entries")
