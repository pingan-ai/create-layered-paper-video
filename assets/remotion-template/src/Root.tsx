import React from 'react';
import {Composition} from 'remotion';
import {MainVideo} from './MainVideo';
import rawScript from './script.json';
import type {PaperScript} from './types';

const script = rawScript as PaperScript;
const durationInFrames = Math.max(...script.scenes.map((scene) => scene.start + scene.duration));

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PaperVideo"
    component={MainVideo}
    width={script.width}
    height={script.height}
    fps={script.fps}
    durationInFrames={durationInFrames}
    defaultProps={{script}}
  />
);
