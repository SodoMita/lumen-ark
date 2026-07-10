from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SPRITES = ROOT / "public" / "generated" / "sprites"

for path in sorted(SPRITES.glob("*.png")):
    if path.name.endswith("_test.png"):
        continue
    with Image.open(path) as im:
        im = im.convert("RGBA")
        w, h = im.size
        if h <= 1000:
            factor = 2.0
        elif h <= 1600:
            factor = 1.5
        else:
            factor = 1.25
        new_size = (max(1, round(w * factor)), max(1, round(h * factor)))
        up = im.resize(new_size, Image.Resampling.LANCZOS)
        up = up.filter(ImageFilter.UnsharpMask(radius=1.4, percent=115, threshold=2))
        up.save(path)
        print(f"upscaled {path.name}: {w}x{h} -> {new_size[0]}x{new_size[1]}")
