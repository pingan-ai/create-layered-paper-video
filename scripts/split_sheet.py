#!/usr/bin/env python3
"""Split a regular contact sheet into equal cells with optional inner gutters."""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("output_dir", type=Path)
    parser.add_argument("prefix")
    parser.add_argument("columns", type=int)
    parser.add_argument("rows", type=int, nargs="?", default=1)
    parser.add_argument("--gutter", type=int, default=0)
    args = parser.parse_args()

    if args.columns < 1 or args.rows < 1:
        raise SystemExit("columns and rows must be positive")
    image = Image.open(args.input)
    cell_width = image.width / args.columns
    cell_height = image.height / args.rows
    args.output_dir.mkdir(parents=True, exist_ok=True)
    index = 1
    for row in range(args.rows):
        for column in range(args.columns):
            left = round(column * cell_width) + args.gutter
            top = round(row * cell_height) + args.gutter
            right = round((column + 1) * cell_width) - args.gutter
            bottom = round((row + 1) * cell_height) - args.gutter
            if right <= left or bottom <= top:
                raise SystemExit("gutter is too large for the calculated cell")
            output = args.output_dir / f"{args.prefix}-{index:02d}.png"
            image.crop((left, top, right, bottom)).save(output)
            print(output)
            index += 1


if __name__ == "__main__":
    main()
