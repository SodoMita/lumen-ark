#!/usr/bin/env python3
from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageOps, ImageFilter


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("source")
    ap.add_argument("mask")
    ap.add_argument("output")
    ap.add_argument("--blur", type=float, default=0.0, help="Optional gaussian blur radius for mask")
    ap.add_argument("--invert", action="store_true", help="Invert mask before applying")
    args = ap.parse_args()

    source_path = Path(args.source)
    mask_path = Path(args.mask)
    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    src = Image.open(source_path).convert("RGBA")
    mask = Image.open(mask_path).convert("L")
    if mask.size != src.size:
        mask = mask.resize(src.size, Image.Resampling.LANCZOS)
    if args.invert:
        mask = ImageOps.invert(mask)
    if args.blur > 0:
        mask = mask.filter(ImageFilter.GaussianBlur(args.blur))

    out = src.copy()
    out.putalpha(mask)
    out.save(output_path)


if __name__ == "__main__":
    main()
