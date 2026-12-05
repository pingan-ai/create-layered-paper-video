# Raster asset prompt recipes

Use image generation for illustrations and textures. Add text, geometric labels, lines, and simple paper shapes in code.

## Background plate

```text
Use case: historical-scene
Asset type: 16:9 layered paper-collage video background plate
Primary request: <period and location>, environment only
Scene/backdrop: <architecture>, <landscape>, open foreground stage for characters
Style/medium: Chinese archival line drawing, vintage printed paper collage, ink wash, subtle halftone, torn-paper edges
Composition/framing: cinematic wide composition, clear depth planes, quiet focal area, no people
Color palette: warm rice paper, cinnabar red, aged black ink, muted mineral colors
Constraints: no people, no readable text, no watermark, no logo, no modern objects, preserve usable negative space, 16:9
```

Always state `no people` twice when the model tends to populate architecture.

## Character cutout

```text
Use case: historical-scene
Asset type: full-body paper character cutout for animation
Primary request: one <period> <role>, <pose and prop>, body facing <direction>
Style/medium: ancient book line drawing mixed with handmade vintage paper collage, tactile paper grain, historically plausible clothing and headwear
Composition/framing: complete full body centered, generous padding on all sides, hands and feet fully visible
Scene/backdrop: perfectly flat solid #00ff00 chroma-key background
Constraints: one isolated opaque subject; uniform green with no floor, gradient, texture, reflection, or shadow; do not use green on the subject; no cast shadow; no extra people; no text; no watermark; no cropped anatomy
```

Generate a separate asset for a hero or identity-critical subject. Generate a regular contact sheet only for visually similar tertiary figures whose cell boundaries can be specified precisely.

## Contact sheet

```text
Create a strict <columns> by <rows> contact sheet. Put exactly one complete full-body character in each equal cell. Keep every cell background perfectly flat #00ff00. Leave wide gutters between cells. Do not cross cell boundaries. No labels, borders, text, shadows, or props outside a character's hands.
```

Inspect the sheet before splitting. If figures cross cell boundaries, regenerate or crop manually; do not rely on equal-grid splitting.

## Foreground texture

Prefer CSS/SVG for simple torn strips, tape, dots, or triangles. Generate a raster foreground only when it needs organic ink, fiber, or archival texture. Keep the center transparent/empty enough that it does not obscure the subject.
