#!/usr/bin/env python3
"""Turn a flat chroma-key background into a soft, despilled alpha matte."""

from __future__ import annotations

import argparse
import math
import statistics
from pathlib import Path

from PIL import Image, ImageFilter


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--auto-key", choices=["border", "none"], default="border")
    parser.add_argument("--key", default="0,255,0", help="R,G,B key when --auto-key none")
    parser.add_argument("--transparent-threshold", type=float, default=12.0)
    parser.add_argument("--opaque-threshold", type=float, default=220.0)
    parser.add_argument("--edge-contract", type=int, default=1)
    parser.add_argument("--despill", action="store_true")
    return parser.parse_args()


def border_key(image: Image.Image) -> tuple[int, int, int]:
    rgb = image.convert("RGB")
    width, height = rgb.size
    band = max(2, min(width, height) // 100)
    points: list[tuple[int, int, int]] = []
    for y in range(height):
        for x in range(width):
            if x < band or x >= width - band or y < band or y >= height - band:
                points.append(rgb.getpixel((x, y)))
    return tuple(int(statistics.median(channel)) for channel in zip(*points))


def smoothstep(value: float) -> float:
    value = max(0.0, min(1.0, value))
    return value * value * (3.0 - 2.0 * value)


def main() -> None:
    args = parse_args()
    image = Image.open(args.input).convert("RGBA")
    if args.auto_key == "border":
        key = border_key(image)
    else:
        key = tuple(int(value) for value in args.key.split(","))
        if len(key) != 3:
            raise SystemExit("--key must be R,G,B")

    low = args.transparent_threshold
    high = args.opaque_threshold
    if high <= low:
        raise SystemExit("opaque threshold must exceed transparent threshold")

    output = Image.new("RGBA", image.size)
    pixels = []
    key_channel = max(range(3), key=lambda index: key[index])
    for red, green, blue, original_alpha in image.getdata():
        color = [red, green, blue]
        distance = math.sqrt(sum((color[i] - key[i]) ** 2 for i in range(3)))
        matte = smoothstep((distance - low) / (high - low))
        alpha = int(round(original_alpha * matte))
        if args.despill and alpha > 0:
            others = [color[i] for i in range(3) if i != key_channel]
            neutral = max(others)
            spill = max(0, color[key_channel] - neutral)
            # Chroma-generated antialiasing can remain nearly opaque, so do not
            # tie cleanup only to alpha. Asset prompts forbid the key hue on the
            # subject, which lets us remove dominant spill aggressively.
            if spill > 8 and color[key_channel] > 80:
                strength = 0.98 if alpha < 252 else 0.86
                color[key_channel] = int(round(color[key_channel] - spill * strength))
        pixels.append((*color, alpha))
    output.putdata(pixels)

    if args.edge_contract > 0:
        red, green, blue, alpha = output.split()
        size = args.edge_contract * 2 + 1
        alpha = alpha.filter(ImageFilter.MinFilter(size=size))
        output = Image.merge("RGBA", (red, green, blue, alpha))

    args.output.parent.mkdir(parents=True, exist_ok=True)
    output.save(args.output)
    print(f"key={key} size={output.size} output={args.output}")


if __name__ == "__main__":
    main()
