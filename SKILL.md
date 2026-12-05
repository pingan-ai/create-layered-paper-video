---
name: create-layered-paper-video
description: Create and refine layered paper-cut, vintage collage, or 2.5D parallax videos with Remotion from a topic, script, article, or historical story. Use when Codex needs to plan shots, generate background plates and isolated character cutouts, remove chroma-key backgrounds, stage narrative depth, animate roles with staggered motion, add narration/captions/music/SFX, render an MP4, or iterate through frame-based visual QA.
---

# Create layered paper video

Build depth by assigning every visible asset a narrative role. Never fake the effect by applying one zoom to a flattened illustration.

## Start with a production contract

Write `src/script.json` before generating assets. Record the aspect ratio, FPS, target duration, narration, scenes, caption spans, and one dominant visual beat per scene. Default to 1920×1080, 30 FPS, 20–45 seconds, 2–5 scenes, and Chinese captions when the user gives no preference.

Read [references/workflow.md](references/workflow.md) for the scene and file contracts. Read [references/visual-language.md](references/visual-language.md) before making design or motion decisions. Read [references/prompt-recipes.md](references/prompt-recipes.md) when generating raster assets.

## Execute gated passes

### 1. Lock the storyboard

Define an establishing shot and at least one closer narrative shot. For each scene, write the subject, action, focal order, foreground occluder, and transition. Reject a scene whose focal order cannot be stated in one line.

### 2. Build a layer manifest

Use at least four functional depths:

1. background plate — paper, landscape, architecture;
2. rear figures — distant groups and atmosphere;
3. subject layer — primary and secondary characters;
4. foreground — nearer figures, torn paper, tape, labels, or particles.

Keep every character that must move as an independent transparent image. Keep text out of generated backgrounds and add it in Remotion.

### 3. Generate and validate assets

Generate backgrounds without people. Generate full-body opaque characters on a perfectly flat chroma-key background with generous padding, explicit facing direction, no shadows, and no cropped anatomy.

Remove the key with:

```bash
python <skill-dir>/scripts/remove_chroma_key.py input.png output.png --auto-key border --despill
python <skill-dir>/scripts/inspect_layers.py output.png
```

Do not animate an asset until it has RGBA output, transparent corners, a nonempty subject bounding box, and no obvious key-color fringe on both light and dark backgrounds. Treat numerical alpha checks as necessary but insufficient. Use the reported visible alpha bounding box—not the full PNG canvas—to choose CSS width and ground-plane position. Use `scripts/split_sheet.py` only for a regular contact sheet; prefer separately generated characters when cell boundaries are ambiguous.

### 4. Pass static composition before motion

Freeze every scene after all entrances. Check the final tableau first:

- make the primary subject visibly largest and highest contrast;
- keep primary faces, hands, and story props unobstructed;
- align feet to plausible ground planes instead of one arbitrary pixel row;
- reserve the bottom 18% for captions;
- keep important anatomy inside a 5% edge-safe region;
- vary scale by depth: primary > secondary > tertiary.

Do not compensate for weak hierarchy with extra animation.

### 5. Animate by role and depth

Use spring or eased entrances with a single dominant direction. Stagger roles so the primary establishes the scene before supporting figures complete it. Start from the values in [references/visual-language.md](references/visual-language.md), then tune per scene.

Keep the background near 1% scale drift. Keep settled character float at or below 6 px. Let foreground elements move slightly faster than the subject and rear elements slightly slower. Avoid simultaneous entrances, uniform speed, perpetual bobbing, and unrelated motion.

### 6. Add audio after picture hierarchy works

Let narration determine scene duration. Prefer one voice file per scene so timing changes stay local. Keep one caption layer and split it into frame-accurate spoken-phrase spans. Place music below the voice, use one impact for a primary reveal, lighter whooshes for secondary entrances, and omit SFX that do not correspond to a visible event.

### 7. Render and inspect evidence

Finish dependency installation before invoking local CLIs; use project scripts or `./node_modules/.bin/*`. Render an MP4 and a contact sheet containing the start, entrance peaks, settled tableaux, transitions, and final frame. Run the commands and quality gates in [references/qa.md](references/qa.md). Inspect the images, not only the build logs.

## Iterate with one diagnosis at a time

Classify each defect as asset, composition, motion, typography, audio, or transition. Change the smallest responsible parameter set, render the affected scene or review frames, and compare against the previous pass. Do not regenerate good assets to fix a timing defect. Keep iterating until both technical checks and visual checks pass.

## Preserve reusable output

Keep scene data separate from reusable animation components. Store source chroma images apart from final alpha images. Copy the starter in `assets/remotion-template/` when no Remotion project exists; replace its sample scene data and assets instead of baking a new one-off component.
