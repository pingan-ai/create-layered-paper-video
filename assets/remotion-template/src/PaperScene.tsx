import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Caption} from './Caption';
import {PaperCharacter} from './PaperCharacter';
import type {PaperSceneData} from './types';

const accentFor = (palette: PaperSceneData['palette']) => palette === 'cinnabar' ? '#f0d7a4' : '#8f181d';
const inkFor = (palette: PaperSceneData['palette']) => palette === 'cinnabar' ? '#f7ead2' : '#282018';

export const PaperScene: React.FC<{scene: PaperSceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const entrance = interpolate(frame, [0, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const exit = interpolate(frame, [scene.duration - 6, scene.duration], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const camera = interpolate(frame, [0, scene.duration], [1.005, 1.018], {extrapolateRight: 'clamp'});
  const wipe = interpolate(frame, [0, 16], [0, 108], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: scene.palette === 'cinnabar' ? '#8f181d' : '#e9dbc0', opacity: exit}}>
      {scene.voice ? <Audio src={staticFile(scene.voice)} volume={1} /> : null}
      <Img
        src={staticFile(scene.background)}
        style={{
          position: 'absolute',
          inset: -18,
          width: 'calc(100% + 36px)',
          height: 'calc(100% + 36px)',
          objectFit: 'cover',
          objectPosition: scene.backgroundPosition ?? 'center',
          transform: `scale(${camera}) translateX(${Math.sin(frame / 80) * 4}px)`,
          filter: scene.palette === 'cinnabar' ? 'saturate(.88) contrast(1.04)' : 'saturate(.82) contrast(1.02)'
        }}
      />

      <div style={{position: 'absolute', inset: 0, background: scene.palette === 'cinnabar' ? 'linear-gradient(90deg, rgba(65,10,13,.24), transparent 44%, rgba(50,5,8,.2))' : 'linear-gradient(90deg, rgba(246,235,211,.18), transparent 45%, rgba(110,77,45,.10))', zIndex: 5}} />

      <div style={{position: 'absolute', left: -55, top: 46, width: 345, height: 72, transform: 'rotate(-4deg)', background: '#e8d6af', opacity: 0.9, zIndex: 70, clipPath: 'polygon(0 14%, 100% 0, 96% 85%, 2% 100%)'}} />
      <div style={{position: 'absolute', right: -50, top: 98, width: 240, height: 58, transform: 'rotate(7deg)', background: 'rgba(21,18,16,.86)', opacity: 0.82, zIndex: 70, clipPath: 'polygon(0 8%, 100% 0, 96% 100%, 4% 86%)'}} />
      <div style={{position: 'absolute', right: 94, bottom: 182, width: 126, height: 126, zIndex: 68, opacity: 0.24, backgroundImage: 'radial-gradient(#1e1713 2px, transparent 2.5px)', backgroundSize: '15px 15px', transform: 'rotate(9deg)'}} />
      <div style={{position: 'absolute', left: 80, bottom: 110, width: 180, height: 44, background: 'rgba(199,170,113,.52)', zIndex: 69, transform: 'rotate(-7deg)', boxShadow: 'inset 0 0 18px rgba(95,66,35,.14)'}} />

      {scene.layers.slice().sort((a, b) => a.z - b.z).map((layer) => <PaperCharacter key={layer.id} layer={layer} />)}

      <div style={{position: 'absolute', top: 86, left: 108, zIndex: 88, color: inkFor(scene.palette), opacity: entrance, transform: `translateY(${(1 - entrance) * 14}px)`}}>
        <div style={{fontFamily: 'Arial Narrow, Arial, sans-serif', fontSize: 20, fontWeight: 700, letterSpacing: 7, color: accentFor(scene.palette), marginBottom: 14}}>{scene.eyebrow}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 8, height: 74, background: accentFor(scene.palette)}} />
          <div style={{fontFamily: 'STKaiti, Kaiti SC, serif', fontSize: scene.id === 'end' ? 64 : 82, fontWeight: 700, letterSpacing: 6, textShadow: scene.palette === 'cinnabar' ? '0 3px 0 rgba(50,10,10,.3)' : '0 3px 0 rgba(255,255,255,.35)'}}>{scene.title}</div>
        </div>
      </div>

      <Caption spans={scene.captions} />

      <div style={{position: 'absolute', inset: 0, zIndex: 100, background: '#efe2c8', clipPath: `polygon(${wipe}% 0, 100% 0, 100% 100%, ${Math.max(0, wipe - 8)}% 100%)`, filter: 'drop-shadow(-18px 0 16px rgba(30,20,10,.22))'}} />
    </AbsoluteFill>
  );
};
