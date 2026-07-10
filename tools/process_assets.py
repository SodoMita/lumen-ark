from __future__ import annotations

import shutil
from pathlib import Path
from typing import Iterable

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
GEN = ROOT / "public" / "generated"
TURN = GEN / "turnarounds"
EXPR = GEN / "expressions"
SPRITES = GEN / "sprites"
ICONS = GEN / "icons"
ORIGINALS = GEN / "originals"
ORIGINAL_EXPR = ORIGINALS / "expressions"
ORIGINAL_TURN = ORIGINALS / "turnarounds"
MATTED = GEN / "matted"
MATTED_EXPR = MATTED / "expressions"
MATTED_TURN = MATTED / "turnarounds"

SPRITES.mkdir(parents=True, exist_ok=True)
ICONS.mkdir(parents=True, exist_ok=True)
ORIGINAL_EXPR.mkdir(parents=True, exist_ok=True)
ORIGINAL_TURN.mkdir(parents=True, exist_ok=True)
MATTED_EXPR.mkdir(parents=True, exist_ok=True)
MATTED_TURN.mkdir(parents=True, exist_ok=True)


def backup_original_sources() -> None:
    for src_dir, backup_dir in ((EXPR, ORIGINAL_EXPR), (TURN, ORIGINAL_TURN)):
        for src in src_dir.glob("*.png"):
            dst = backup_dir / src.name
            if not dst.exists():
                shutil.copy2(src, dst)



def original_source_path(path: Path) -> Path:
    if path.parent == EXPR:
        candidate = ORIGINAL_EXPR / path.name
        return candidate if candidate.exists() else path
    if path.parent == TURN:
        candidate = ORIGINAL_TURN / path.name
        return candidate if candidate.exists() else path
    return path



def matte_output_path(src: Path) -> Path:
    if src.parent in (EXPR, ORIGINAL_EXPR):
        return MATTED_EXPR / src.name
    if src.parent in (TURN, ORIGINAL_TURN):
        return MATTED_TURN / src.name
    return MATTED / src.name



def has_meaningful_alpha(im: Image.Image) -> bool:
    if "A" not in im.getbands():
        return False
    alpha = im.getchannel("A")
    lo, hi = alpha.getextrema()
    if lo >= 250:
        return False
    transparentish = sum(alpha.histogram()[:250])
    return transparentish > 0



def dirty_chromakey(
    im: Image.Image,
    *,
    hmin: int = 35,
    hmax: int = 95,
    smin: int = 45,
    vmin: int = 40,
    gdiff_r: int = 25,
    gdiff_b: int = 25,
    feather: int = 8,
    erode: int = 1,
    despill: float = 0.6,
) -> Image.Image:
    rgb = np.array(im.convert("RGB"), dtype=np.uint8)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)

    lower = np.array([hmin, smin, vmin], dtype=np.uint8)
    upper = np.array([hmax, 255, 255], dtype=np.uint8)
    green_hsv = cv2.inRange(hsv, lower, upper)

    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    green_dom = ((g > r + gdiff_r) & (g > b + gdiff_b)).astype(np.uint8) * 255
    green = cv2.bitwise_and(green_hsv, green_dom)

    k = np.ones((3, 3), np.uint8)
    green = cv2.morphologyEx(green, cv2.MORPH_OPEN, k, iterations=1)
    green = cv2.morphologyEx(green, cv2.MORPH_CLOSE, k, iterations=2)

    num_labels, labels = cv2.connectedComponents((green > 0).astype(np.uint8), connectivity=4)
    border_labels: set[int] = set()
    if num_labels > 1:
        border_labels.update(np.unique(labels[0, :]).tolist())
        border_labels.update(np.unique(labels[-1, :]).tolist())
        border_labels.update(np.unique(labels[:, 0]).tolist())
        border_labels.update(np.unique(labels[:, -1]).tolist())
        border_labels.discard(0)

    bg = np.isin(labels, list(border_labels)).astype(np.uint8) * 255

    if erode > 0:
        bg = cv2.erode(bg, k, iterations=erode)

    alpha = 255 - bg
    if feather > 0:
        blur = feather * 2 + 1
        alpha = cv2.GaussianBlur(alpha, (blur, blur), 0)

    rgbf = rgb.astype(np.float32)
    r = rgbf[:, :, 0]
    g = rgbf[:, :, 1]
    b = rgbf[:, :, 2]
    max_rb = np.maximum(r, b)
    excess_g = np.maximum(g - max_rb, 0)
    edge = ((alpha > 0) & (alpha < 255)).astype(np.float32)
    g = np.clip(g - excess_g * despill * edge, 0, 255)

    out = np.dstack([r, g, b, alpha]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")



def source_for_processing(path: Path, force_rematte: bool = False) -> Path:
    backup_original_sources()
    src = original_source_path(path)
    dst = matte_output_path(src)
    if dst.exists() and not force_rematte and dst.stat().st_mtime >= src.stat().st_mtime:
        return dst

    original = Image.open(src)
    if has_meaningful_alpha(original):
        rgba = original.convert("RGBA")
    else:
        rgba = dirty_chromakey(original)
    rgba.save(dst)
    return dst



def column_groups(alpha_im: Image.Image, min_pixels: int = 12) -> list[tuple[int, int]]:
    w, h = alpha_im.size
    alpha = alpha_im.getchannel("A")
    cols = []
    for x in range(w):
        count = 0
        for y in range(h):
            if alpha.getpixel((x, y)) > 15:
                count += 1
        cols.append(count)

    groups: list[tuple[int, int]] = []
    start = None
    for x, count in enumerate(cols):
        if count >= min_pixels and start is None:
            start = x
        elif count < min_pixels and start is not None:
            if x - start > 20:
                groups.append((start, x - 1))
            start = None
    if start is not None:
        groups.append((start, w - 1))
    return groups



def crop_bbox(im: Image.Image, x0: int, x1: int, pad: int = 8) -> Image.Image:
    alpha = im.getchannel("A")
    w, h = im.size
    top = h
    bottom = 0
    left = x1
    right = x0
    for x in range(max(0, x0), min(w, x1 + 1)):
        for y in range(h):
            if alpha.getpixel((x, y)) > 15:
                top = min(top, y)
                bottom = max(bottom, y)
                left = min(left, x)
                right = max(right, x)
    left = max(0, left - pad)
    right = min(w, right + pad)
    top = max(0, top - pad)
    bottom = min(h, bottom + pad)
    return im.crop((left, top, right + 1, bottom + 1))



def fill_internal_holes(im: Image.Image, alpha_cutoff: int = 5) -> Image.Image:
    im = im.convert("RGBA")
    px = im.load()
    w, h = im.size
    alpha = im.getchannel("A")

    exterior = [[False] * w for _ in range(h)]
    stack = []
    for x in range(w):
        for y in (0, h - 1):
            if alpha.getpixel((x, y)) <= alpha_cutoff and not exterior[y][x]:
                exterior[y][x] = True
                stack.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if alpha.getpixel((x, y)) <= alpha_cutoff and not exterior[y][x]:
                exterior[y][x] = True
                stack.append((x, y))

    while stack:
        x, y = stack.pop()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not exterior[ny][nx] and alpha.getpixel((nx, ny)) <= alpha_cutoff:
                exterior[ny][nx] = True
                stack.append((nx, ny))

    holes = {(x, y) for y in range(h) for x in range(w) if alpha.getpixel((x, y)) <= alpha_cutoff and not exterior[y][x]}
    if not holes:
        return im

    while holes:
        progressed = False
        next_holes = set()
        for x, y in holes:
            samples = []
            for ny in range(max(0, y - 1), min(h, y + 2)):
                for nx in range(max(0, x - 1), min(w, x + 2)):
                    if (nx, ny) == (x, y):
                        continue
                    if (nx, ny) not in holes and px[nx, ny][3] > alpha_cutoff:
                        samples.append(px[nx, ny])
            if samples:
                r = sum(s[0] for s in samples) // len(samples)
                g = sum(s[1] for s in samples) // len(samples)
                b = sum(s[2] for s in samples) // len(samples)
                a = max(s[3] for s in samples)
                px[x, y] = (r, g, b, a)
                progressed = True
            else:
                next_holes.add((x, y))
        if not progressed:
            break
        holes = next_holes
    return im



def remove_small_components(im: Image.Image, min_size: int, alpha_cutoff: int = 10) -> Image.Image:
    im = im.convert("RGBA")
    px = im.load()
    w, h = im.size
    alpha = im.getchannel("A")
    visited = [[False] * w for _ in range(h)]

    for y in range(h):
        for x in range(w):
            if visited[y][x] or alpha.getpixel((x, y)) <= alpha_cutoff:
                continue
            stack = [(x, y)]
            visited[y][x] = True
            component = []
            while stack:
                cx, cy = stack.pop()
                component.append((cx, cy))
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx] and alpha.getpixel((nx, ny)) > alpha_cutoff:
                        visited[ny][nx] = True
                        stack.append((nx, ny))
            if len(component) < min_size:
                for cx, cy in component:
                    px[cx, cy] = (0, 0, 0, 0)
    return im



def cleanup_noa_grin(im: Image.Image) -> Image.Image:
    im = im.convert("RGBA")
    px = im.load()

    def looks_like_background_fragment(r: int, g: int, b: int, a: int) -> bool:
        if a < 20:
            return False
        if r > 185 and g < 175:
            return True
        if r > 180 and g > 170 and b < 150:
            return True
        if r > 190 and b > 170 and g < 190:
            return True
        return False

    for y in range(390, 760):
        for x in range(55, 195):
            r, g, b, a = px[x, y]
            if looks_like_background_fragment(r, g, b, a):
                px[x, y] = (0, 0, 0, 0)

    for y in range(700, 1180):
        for x in range(230, 305):
            r, g, b, a = px[x, y]
            if looks_like_background_fragment(r, g, b, a):
                px[x, y] = (0, 0, 0, 0)
    return im



def save_icon(im: Image.Image, out_path: Path) -> None:
    w, h = im.size
    crop = im.crop((max(0, int(w * 0.18)), 0, min(w, int(w * 0.82)), min(h, int(h * 0.42))))
    crop.thumbnail((256, 256))
    canvas = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
    x = (256 - crop.width) // 2
    y = (256 - crop.height) // 2
    canvas.paste(crop, (x, y), crop)
    canvas.save(out_path)



def process_sheet(path: Path, names: Iterable[str], min_component_size: int | None = None, force_rematte: bool = False) -> None:
    im = Image.open(source_for_processing(path, force_rematte=force_rematte)).convert("RGBA")
    groups = [g for g in column_groups(im) if (g[1] - g[0] + 1) >= 40]
    names = list(names)
    if len(groups) > len(names):
        groups = sorted(sorted(groups, key=lambda g: g[1] - g[0], reverse=True)[: len(names)])
    if len(groups) != len(names):
        raise RuntimeError(f"{path.name}: expected {len(names)} groups, found {len(groups)}")
    for (x0, x1), name in zip(groups, names):
        sprite = crop_bbox(im, x0, x1)
        sprite = fill_internal_holes(sprite)
        if min_component_size is not None:
            sprite = remove_small_components(sprite, min_component_size)
        if name == "noa_grin":
            sprite = cleanup_noa_grin(sprite)
        sprite.save(SPRITES / f"{name}.png")



def main() -> None:
    process_sheet(EXPR / "lyra_expressions.png", ["lyra_neutral", "lyra_smile", "lyra_shock", "lyra_angry"])
    process_sheet(EXPR / "mirei_expressions.png", ["mirei_neutral", "mirei_smile", "mirei_sad", "mirei_accuse"])
    process_sheet(EXPR / "noa_expressions.png", ["noa_grin", "noa_laugh", "noa_suspicious", "noa_shock"], min_component_size=5000)
    process_sheet(EXPR / "eira_expressions.png", ["eira_neutral", "eira_smile", "eira_furious", "eira_sorrow"])

    process_sheet(TURN / "lyra_turnaround.png", ["lyra_front", "lyra_side", "lyra_back", "lyra_back_threequarter"])
    process_sheet(TURN / "mirei_turnaround.png", ["mirei_front", "mirei_side", "mirei_back", "mirei_back_threequarter"])
    process_sheet(TURN / "noa_turnaround.png", ["noa_front", "noa_side", "noa_back"])
    process_sheet(TURN / "eira_turnaround.png", ["eira_front", "eira_side", "eira_back"])

    save_icon(Image.open(SPRITES / "lyra_neutral.png"), ICONS / "lyra_icon.png")
    save_icon(Image.open(SPRITES / "mirei_neutral.png"), ICONS / "mirei_icon.png")
    save_icon(Image.open(SPRITES / "noa_grin.png"), ICONS / "noa_icon.png")
    save_icon(Image.open(SPRITES / "eira_neutral.png"), ICONS / "eira_icon.png")


if __name__ == "__main__":
    main()
