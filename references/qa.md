# Render quality gates

## Technical checks

Install and invoke the project-local toolchain:

```bash
npm ci
npm run typecheck
./node_modules/.bin/remotion compositions src/index.ts
```

Wait for `npm ci` to finish before starting any other Node process. Do not run `npx tsc`: it can resolve or install a different package when dependencies are incomplete. Use `npm run typecheck` or `./node_modules/.bin/tsc`.

Run:

```bash
ffprobe -v error -show_entries \
  format=duration,size:stream=index,codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels \
  -of json out/final.mp4

ffmpeg -y -i out/final.mp4 \
  -vf "fps=1/2,scale=480:-1,tile=4x3:padding=8:margin=8:color=ede2cc" \
  -frames:v 1 out/review/contact-sheet.jpg
```

Require:

- expected width, height, FPS, and duration;
- a decodable H.264 or explicitly requested video stream;
- an audio stream when narration or music was promised;
- no black or duplicated final frames caused by duration errors;
- a nontrivial file size appropriate to the duration.

## Reliable local rendering

Remotion's first bundle can be slow in a cloud-synced folder. If it remains the bottleneck after the first warm bundle, copy the project to a temporary local directory, render there, and copy only the artifact back. Keep the original project authoritative. Resolve and print both source and destination as absolute paths before copying; never rely on `./` after changing the command's working directory.

If Remotion's browser download fails, pass a standalone Chrome Headless Shell—not a running desktop Chrome profile:

```bash
./node_modules/.bin/remotion render src/index.ts PaperVideo out/final.mp4 \
  --codec=h264 --audio-codec=aac --crf=18 --overwrite \
  --browser-executable=/absolute/path/to/chrome-headless-shell
```

Do not point automation at the user's open Chrome application. Profile locks, extensions, and first-run prompts can make it hang. If a render stalls, diagnose the current phase separately: dependency install, bundle, browser launch, frame render, or encode.

## Review frames

Extract at least:

- first readable frame;
- primary entrance peak;
- settled tableau for every scene;
- one frame on each transition;
- final frame.

Use scene-aware frames instead of evenly spaced samples when entrances happen quickly.

## Visual checks

Fail the pass if any item is true:

- generated background contains embedded characters or accidental text;
- a face, hand, foot, or story prop is unintentionally cropped;
- a primary subject is not clearly dominant at a glance;
- character direction contradicts the interaction;
- transparent assets have visible green fringe or rectangular remnants;
- layout width was tuned against transparent canvas padding instead of the visible alpha bounds;
- all figures share the same size, speed, delay, or motion arc;
- overlaps hide a face, hand, or prop without narrative purpose;
- caption touches the frame edge, covers feet/props, or exceeds two short lines;
- paper shadows vary wildly between characters;
- the scene never settles long enough to read;
- a transition draws more attention than the narrative beat.

Preview every chroma-keyed layer against both near-black and warm-ivory before layout. A transparent corner check does not detect opaque or semitransparent color spill.

## Audio checks

- Keep voice intelligible at phone-speaker volume.
- Duck music under speech; do not solve masking by crushing the voice.
- Align a primary impact within 1–2 frames of the visible landing or reveal.
- Remove SFX that cannot be associated with a visible event.
- Check caption changes against spoken phrase boundaries, not arbitrary word counts.

## Iteration log

For every render pass, record:

```text
Pass N
Observed: <specific visual/audio defect>
Class: asset | composition | motion | typography | audio | transition
Changed: <smallest responsible parameter set>
Evidence: <review frame or timestamp>
Result: pass | continue
```

Do not log vague judgments such as “make it better.”
