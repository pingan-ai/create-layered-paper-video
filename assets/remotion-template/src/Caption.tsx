import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

type CaptionSpan = {start: number; end: number; text: string};

export const Caption: React.FC<{spans: CaptionSpan[]}> = ({spans}) => {
  const frame = useCurrentFrame();
  const span = spans.find((item) => frame >= item.start && frame < item.end);
  if (!span) return null;
  const enter = interpolate(frame, [span.start, span.start + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const exit = interpolate(frame, [span.end - 6, span.end], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const opacity = Math.min(enter, exit);
  const y = interpolate(enter, [0, 1], [12, 0]);
  return (
    <div style={{position: 'absolute', left: 210, right: 210, bottom: 48, zIndex: 96, display: 'flex', justifyContent: 'center', opacity, transform: `translateY(${y}px)`}}>
      <div style={{maxWidth: 1460, padding: '14px 34px 16px', color: '#f9f1de', background: 'rgba(28, 18, 14, 0.76)', boxShadow: '0 8px 26px rgba(0,0,0,.18)', border: '1px solid rgba(249,241,222,.28)', fontFamily: 'Songti SC, STSong, serif', fontSize: 40, lineHeight: 1.25, letterSpacing: 2, textAlign: 'center', textShadow: '0 2px 2px rgba(0,0,0,.55)'}}>
        {span.text}
      </div>
    </div>
  );
};
