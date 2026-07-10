#!/usr/bin/env python3
from __future__ import annotations

import argparse
from pathlib import Path

import cv2
import numpy as np
from PIL import Image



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



def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("input")
    ap.add_argument("output")
    ap.add_argument("--hmin", type=int, default=30)
    ap.add_argument("--hmax", type=int, default=105)
    ap.add_argument("--smin", type=int, default=25)
    ap.add_argument("--vmin", type=int, default=25)
    ap.add_argument("--gdiff-r", type=int, default=25)
    ap.add_argument("--gdiff-b", type=int, default=25)
    ap.add_argument("--feather", type=int, default=8)
    ap.add_argument("--erode", type=int, default=1)
    ap.add_argument("--despill", type=float, default=0.6)
    args = ap.parse_args()

    src = Path(args.input)
    dst = Path(args.output)
    im = Image.open(src)
    out = dirty_chromakey(
        im,
        hmin=args.hmin,
        hmax=args.hmax,
        smin=args.smin,
        vmin=args.vmin,
        gdiff_r=args.gdiff_r,
        gdiff_b=args.gdiff_b,
        feather=args.feather,
        erode=args.erode,
        despill=args.despill,
    )
    dst.parent.mkdir(parents=True, exist_ok=True)
    out.save(dst)


if __name__ == "__main__":
    main()
