import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from './theme';
import {VOICE} from './voice';

// Split narration into short chunks; timing is proportional to character count (approximate sync).
export const Subtitle: React.FC<{index: number}> = ({index}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {text, sec} = VOICE[index];
  const parts = text.match(/[^.!?:,–]+[.!?:,–]*\s*/g) ?? [text];
  // merge tiny chunks so each caption is readable
  const chunks: string[] = [];
  for (const p of parts) {
    if (chunks.length && chunks[chunks.length - 1].length < 28) chunks[chunks.length - 1] += p;
    else chunks.push(p);
  }
  const total = chunks.reduce((a, c) => a + c.length, 0);
  const t = f / fps;
  let acc = 0;
  let cur = chunks[chunks.length - 1];
  let hasCur = t <= sec + 0.3;
  for (const c of chunks) {
    const end = ((acc + c.length) / total) * sec;
    if (t < end) { cur = c; break; }
    acc += c.length;
  }
  if (!hasCur) return null;
  return (
    <div style={{position: 'absolute', left: 160, right: 160, bottom: 36, textAlign: 'center', fontFamily, fontSize: 40, fontWeight: 700, color: '#fff', textShadow: '0 3px 14px rgba(0,0,0,0.9)', lineHeight: 1.2}}>
      <span style={{background: 'rgba(11,27,58,0.82)', padding: '8px 22px', borderRadius: 14, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{cur.trim()}</span>
    </div>
  );
};
