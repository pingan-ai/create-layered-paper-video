import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {PaperScene} from './PaperScene';
import type {PaperScript} from './types';

export const MainVideo: React.FC<{script: PaperScript}> = ({script}) => (
  <AbsoluteFill style={{backgroundColor: '#e8d9bd'}}>
    {script.audio?.music ? <Audio src={staticFile(script.audio.music)} volume={0.12} loop /> : null}
    {script.scenes.map((scene) => (
      <Sequence key={scene.id} from={scene.start} durationInFrames={scene.duration} premountFor={30}>
        <PaperScene scene={scene} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
