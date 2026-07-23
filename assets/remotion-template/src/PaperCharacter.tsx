import React from 'react';
import {Audio, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {PaperLayer} from './types';

const roleMotion = {
  primary: {distance: 78, rise: 55, startScale: 0.86, stiffness: 120},
  secondary: {distance: 58, rise: 38, startScale: 0.9, stiffness: 135},
  tertiary: {distance: 38, rise: 22, startScale: 0.95, stiffness: 150},
  foreground: {distance: 46, rise: 26, startScale: 0.94, stiffness: 145}
} as const;

const directionVector = (layer: PaperLayer, distance: number, rise: number) => {
  if (layer.enterFrom === 'left') return {x: -distance, y: rise * 0.35};
  if (layer.enterFrom === 'right') return {x: distance, y: rise * 0.35};
  if (layer.enterFrom === 'top') return {x: 0, y: -rise};
  return {x: 0, y: rise};
};

export const PaperCharacter: React.FC<{layer: PaperLayer}> = ({layer}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const motion = roleMotion[layer.role];
  const progress = spring({
    fps,
    frame: frame - layer.delay,
    config: {damping: 14, stiffness: motion.stiffness, mass: 0.9},
    durationInFrames: 30
  });
  const from = directionVector(layer, motion.distance, motion.rise);
  const x = interpolate(progress, [0, 1], [from.x, 0]);
  const y = interpolate(progress, [0, 1], [from.y, 0]);
  const scale = interpolate(progress, [0, 1], [motion.startScale, 1]);
  const opacity = interpolate(progress, [0, 0.22, 1], [0, layer.opacity ?? 1, layer.opacity ?? 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  const float = frame > layer.delay + 24 ? Math.sin((frame + layer.delay * 3) / 28) * (layer.role === 'primary' ? 3.5 : 2.2) : 0;
  const rotate = (layer.rotate ?? 0) + Math.sin((frame + layer.delay) / 55) * (layer.role === 'tertiary' ? 0.35 : 0.18);

  return (
    <>
      {layer.sfx ? (
        <Sequence from={layer.delay} durationInFrames={45}>
          <Audio src={staticFile(layer.sfx)} volume={layer.role === 'primary' ? 0.55 : 0.32} />
        </Sequence>
      ) : null}
      <Img
      src={staticFile(layer.src)}
      style={{
        position: 'absolute',
        left: layer.x,
        top: layer.y,
        width: layer.width,
        height: 'auto',
        zIndex: layer.z,
        opacity,
        transformOrigin: '50% 92%',
        transform: `translate3d(${x}px, ${y + float}px, 0) scaleX(${layer.flipX ? -scale : scale}) scaleY(${scale}) rotate(${rotate}deg)`,
        filter: 'drop-shadow(5px 0 #f5eedc) drop-shadow(-5px 0 #f5eedc) drop-shadow(0 5px #f5eedc) drop-shadow(0 -5px #f5eedc) drop-shadow(0 18px 10px rgba(20,15,12,.28))'
      }}
      />
    </>
  );
};
