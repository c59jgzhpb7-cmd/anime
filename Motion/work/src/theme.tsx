import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';

export const {fontFamily} = loadFont('normal', {weights: ['500', '700', '800'], subsets: ['latin', 'cyrillic', 'cyrillic-ext']});
export const C = {bg1: '#0B1B3A', bg2: '#16305F', white: '#FFFFFF', gold: '#F5B93A', soft: '#9DB4E0', card: 'rgba(255,255,255,0.08)'};

// Ram's-horn (қошқар мүйіз) ornament, thin gold, as background accent
const Horn: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => (
  <svg style={{position: 'absolute', left: x, top: y, opacity: 0.1, transform: `rotate(${r}deg) scale(${s})`}} width="200" height="200" viewBox="0 0 100 100" fill="none" stroke={C.gold} strokeWidth="2.5" strokeLinecap="round">
    <path d="M50 50 C20 50 20 15 45 15 C65 15 65 38 50 38 C42 38 42 28 48 28" />
    <path d="M50 50 C80 50 80 85 55 85 C35 85 35 62 50 62 C58 62 58 72 52 72" />
  </svg>
);

export const Bg: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${30 + Math.sin(f / 90) * 8}% 20%, ${C.bg2}, ${C.bg1} 70%)`, fontFamily, color: C.white}}>
      <Horn x={60} y={720} s={2.2} r={0} />
      <Horn x={1500} y={-30} s={2.4} r={180} />
      {children}
    </AbsoluteFill>
  );
};

export const usePop = (delay = 0, damping = 14) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness: 120}});
};

export const Pop: React.FC<{delay?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({delay = 0, style, children}) => {
  const p = usePop(delay);
  return <div style={{opacity: Math.min(1, p * 1.5), transform: `scale(${0.6 + 0.4 * p}) translateY(${(1 - p) * 30}px)`, ...style}}>{children}</div>;
};

export const Heading: React.FC<{children: React.ReactNode; size?: number; delay?: number}> = ({children, size = 76, delay = 0}) => {
  const p = usePop(delay, 18);
  return (
    <div style={{position: 'absolute', left: 120, right: 120, top: 90, fontSize: size, fontWeight: 800, lineHeight: 1.1, opacity: p, transform: `translateY(${(1 - p) * -30}px)`}}>
      {children}
      <div style={{height: 8, width: 160 * p, background: C.gold, borderRadius: 4, marginTop: 20}} />
    </div>
  );
};

export const Card: React.FC<{x: number; y: number; w: number; h: number; delay?: number; accent?: boolean; children: React.ReactNode}> = ({x, y, w, h, delay = 0, accent, children}) => (
  <Pop delay={delay} style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{width: '100%', height: '100%', borderRadius: 28, background: accent ? C.gold : C.card, color: accent ? C.bg1 : C.white, border: `2px solid ${accent ? C.gold : 'rgba(255,255,255,0.18)'}`, boxShadow: '0 20px 50px rgba(0,0,0,0.35)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 40, fontWeight: 700, textAlign: 'center', padding: 20, boxSizing: 'border-box'}}>
      {children}
    </div>
  </Pop>
);

export const Arrow: React.FC<{x: number; y: number; w: number; delay?: number}> = ({x, y, w, delay = 0}) => {
  const p = usePop(delay, 20);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w * p, height: 8, background: C.gold, borderRadius: 4, opacity: p}}>
      <div style={{position: 'absolute', right: -6, top: -12, width: 0, height: 0, borderLeft: `26px solid ${C.gold}`, borderTop: '16px solid transparent', borderBottom: '16px solid transparent'}} />
    </div>
  );
};

export const Bubble: React.FC<{x: number; y: number; size?: number; delay?: number; label?: string}> = ({x, y, size = 130, delay = 0, label}) => {
  const f = useCurrentFrame();
  const bob = Math.sin((f + x) / 18) * 8;
  return (
    <Pop delay={delay} style={{position: 'absolute', left: x, top: y + bob}}>
      <div style={{width: size, height: size * 0.75, borderRadius: size * 0.3, background: C.white, color: C.bg1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.28, fontWeight: 800, boxShadow: '0 14px 30px rgba(0,0,0,0.3)'}}>
        {label ?? '• • •'}
      </div>
    </Pop>
  );
};

export const Person: React.FC<{x: number; y: number; s?: number; delay?: number; color?: string}> = ({x, y, s = 1, delay = 0, color = C.gold}) => (
  <Pop delay={delay} style={{position: 'absolute', left: x, top: y}}>
    <svg width={120 * s} height={150 * s} viewBox="0 0 120 150">
      <circle cx="60" cy="38" r="28" fill={color} />
      <path d="M8 148 C8 98 112 98 112 148 Z" fill={color} opacity="0.85" />
    </svg>
  </Pop>
);

export const Caption: React.FC<{children: React.ReactNode; delay?: number}> = ({children, delay = 0}) => {
  const p = usePop(delay, 18);
  return <div style={{position: 'absolute', left: 120, right: 120, bottom: 90, fontSize: 44, fontWeight: 500, color: C.soft, opacity: p}}>{children}</div>;
};

export const fadeOut = (f: number, total: number) => interpolate(f, [total - 8, total], [1, 0], {extrapolateLeft: 'clamp'});
