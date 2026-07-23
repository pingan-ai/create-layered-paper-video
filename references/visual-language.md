# Visual and motion language

## Hierarchy ratios

Use these as starting points, not immutable sizes:

| Role | Relative visible height | Typical z-index | Opacity |
|---|---:|---:|---:|
| tertiary/rear | 0.55–0.72 | 10–19 | 0.65–0.88 |
| secondary | 0.72–0.90 | 20–39 | 0.90–1.00 |
| primary | 1.00 | 40–59 | 1.00 |
| foreground | scene-dependent | 60–79 | 0.75–1.00 |
| captions/titles | n/a | 90+ | 1.00 |

For a 1920×1080 historical tableau, start near 620 px visible width for a seated primary figure, 260–360 px for secondaries, and 150–210 px for rear figures. These are visible-subject widths, not PNG canvas widths. Read the alpha bounding box from `inspect_layers.py`; convert the target visible width back to CSS width using `canvas_width / alpha_bbox_width` before layout.

## Role motion

At 30 FPS, start with:

```ts
const roleMotion = {
  primary:   {distance: 78, rise: 55, startScale: 0.86, delayStep: 0},
  secondary: {distance: 58, rise: 38, startScale: 0.90, delayStep: 12},
  tertiary:  {distance: 38, rise: 22, startScale: 0.95, delayStep: 8},
  foreground:{distance: 46, rise: 26, startScale: 0.94, delayStep: 6},
};
```

- Stagger distinct arrivals by roughly 8–18 frames.
- Settle entrances in about 18–28 frames.
- Keep background push between 1.00 and 1.015 scale per scene.
- Keep idle float within 3–6 px and vary phase by layer.
- Apply one slight overshoot only to primary reveals.
- Hold the final tableau long enough to read before transitioning.

Use a depth-aware parallax coefficient: rear 0.25, secondary 0.55, primary 0.75, foreground 1.0. Apply it to only a few pixels of camera-relative drift.

## Paper treatment

Combine four cues:

1. light paper or ink texture inside the illustration;
2. 3–6 px warm-white cut edge;
3. a short contact shadow plus a softer low-opacity lift shadow;
4. torn paper, tape, halftone, ink stamp, or registration marks in unused space.

Use a consistent edge treatment across people. A practical CSS filter is:

```tsx
filter: `
  drop-shadow(4px 0 #f5eedc)
  drop-shadow(-4px 0 #f5eedc)
  drop-shadow(0 4px #f5eedc)
  drop-shadow(0 -4px #f5eedc)
  drop-shadow(0 18px 10px rgba(20,15,12,.28))
`;
```

Do not stack so many shadows that the cutout reads as a sticker UI element.

## Composition rules

- Favor asymmetrical balance and preserve one quiet region.
- Use gaze and body direction to point into the scene, not out of frame.
- Keep the primary story prop above the subtitle safe zone.
- Let at least one foreground object crop at the edge; do not crop important anatomy.
- Use local contrast behind the focal subject instead of adding glow.
- Create scene-to-scene contrast by changing dominant color, scale, or density—not all three at once.

## Transitions

Prefer paper-native transitions: torn-paper wipe, sliding card, ink spread, masking strip, stamp hit, or camera push through a foreground layer. Keep them 10–18 frames. Avoid generic crossfades unless the narration calls for a soft time change.
