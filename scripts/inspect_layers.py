#!/usr/bin/env python3
"""Report alpha, padding, and coverage diagnostics for transparent cutouts."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from PIL import Image, ImageStat


def inspect(path: Path) -> dict[str, object]:
    image = Image.open(path).convert("RGBA")
    alpha = image.getchannel("A")
    width, height = image.size
    bbox = alpha.point(lambda value: 255 if value > 8 else 0).getbbox()
    corners = [alpha.getpixel((0, 0)), alpha.getpixel((width - 1, 0)), alpha.getpixel((0, height - 1)), alpha.getpixel((width - 1, height - 1))]
    histogram = alpha.histogram()
    total = width * height
    opaque = sum(histogram[245:]) / total
    transparent = sum(histogram[:10]) / total
    soft = sum(histogram[10:245]) / total
    visible_pixels = 0
    green_dominant_pixels = 0
    for red, green, blue, pixel_alpha in image.getdata():
        if pixel_alpha <= 8:
            continue
        visible_pixels += 1
        if green > 90 and green - max(red, blue) > 28:
            green_dominant_pixels += 1
    green_dominant_ratio = green_dominant_pixels / max(1, visible_pixels)
    margin = None
    if bbox:
        left, top, right, bottom = bbox
        margin = {
            "left": left / width,
            "top": top / height,
            "right": (width - right) / width,
            "bottom": (height - bottom) / height,
        }
    issues = []
    if max(corners) > 8:
        issues.append("corners are not transparent")
    if not bbox:
        issues.append("alpha matte has no subject")
    if opaque < 0.02:
        issues.append("opaque subject coverage is below 2%")
    if transparent < 0.05:
        issues.append("transparent coverage is below 5%")
    if margin and min(margin.values()) < 0.01:
        issues.append("subject touches the 1% edge-safe margin")
    if green_dominant_ratio > 0.002:
        issues.append("more than 0.2% of visible pixels remain strongly green-dominant")
    return {
        "path": str(path),
        "mode": "RGBA",
        "size": [width, height],
        "alpha_bbox": bbox,
        "corner_alpha": corners,
        "coverage": {"opaque": round(opaque, 4), "transparent": round(transparent, 4), "soft": round(soft, 4)},
        "green_dominant_ratio": round(green_dominant_ratio, 6),
        "margin_ratio": margin,
        "issues": issues,
        "pass": not issues,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("paths", type=Path, nargs="+")
    args = parser.parse_args()
    results = [inspect(path) for path in args.paths]
    print(json.dumps(results, ensure_ascii=False, indent=2))
    if any(not result["pass"] for result in results):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
