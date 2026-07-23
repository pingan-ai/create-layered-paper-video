# Production contracts

Source inspiration: [“我用 Codex + Remotion，做了一条唐朝纸片分层动画”](https://x.com/vbjby3/status/2076530524110369070), distilled and extended into the contracts below.

## Script contract

Keep narrative data outside React components. A minimal `src/script.json` contains:

```json
{
  "title": "盛唐长安",
  "fps": 30,
  "width": 1920,
  "height": 1080,
  "audio": {"music": "audio/music.wav"},
  "scenes": [
    {
      "id": "wide",
      "start": 0,
      "duration": 210,
      "voice": "audio/voice-wide.wav",
      "captions": [
        {"start": 18, "end": 194, "text": "公元七世纪，大唐建起长安城。"}
      ],
      "focalOrder": ["emperor", "attendants", "city"]
    }
  ]
}
```

Use frames, not floating-point seconds, as the internal timing unit. Derive total duration from the last scene.

## Scene contract

Every scene must declare:

- one narrative sentence;
- one primary subject;
- primary → secondary → tertiary focal order;
- an explicit ground plane for each character cluster;
- at least one overlap that creates depth;
- entrance frames and exit/transition behavior;
- one caption span or a short sequence of spoken-phrase spans.

Prefer two strong scenes to six weak scenes for a 30-second test.

## Layer manifest

Record each layer in data:

```ts
type LayerRole = 'primary' | 'secondary' | 'tertiary' | 'foreground';

type PaperLayer = {
  id: string;
  src: string;
  role: LayerRole;
  x: number;
  y: number;
  width: number;
  z: number;
  delay: number;
  enterFrom: 'left' | 'right' | 'bottom' | 'top';
  opacity?: number;
  flipX?: boolean;
  sfx?: string;
};
```

Store backgrounds separately because they use camera drift rather than character entrances.

## Suggested project layout

```text
src/
  Root.tsx
  MainVideo.tsx
  PaperScene.tsx
  PaperCharacter.tsx
  Caption.tsx
  script.json
public/
  assets/source/       chroma-key originals
  assets/layers/       transparent PNG files
  assets/plates/       backgrounds without people
  audio/voice-wide.wav
  audio/music.wav
  audio/impact.wav
out/
  review/
  final.mp4
```

## Production order

1. Lock narration and scene beats.
2. Create the shot list and layer manifest.
3. Generate backgrounds without people.
4. Generate full-body characters with facing direction and padding.
5. Remove chroma key and validate alpha.
6. Build the final static tableau for every scene.
7. Add z-order and intentional overlaps.
8. Add staggered role-based entrances.
9. Add narration, captions, music, and event-linked SFX.
10. Render review frames; fix the smallest failing category.
11. Render and probe the final MP4.

Never reverse steps 6 and 8: animation hides composition defects during editing and makes diagnosis slower.
