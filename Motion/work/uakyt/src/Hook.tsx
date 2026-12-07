import React from "react";
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from "remotion";
import {Svg, Mascot, Sub, Big, C, fontFamily} from "./ui";
import {Street, Room} from "./Keys";
import {Watch3D} from "./Watch3D";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const Fade: React.FC<{from: number; children: React.ReactNode}> = ({from, children}) => {
  const f = useCurrentFrame();
  return <div style={{opacity: interpolate(f, [from, from + 6], [0, 1], clamp)}}>{children}</div>;
};

// S1.1  0-45: жүріп жатқан көше → қату
export const S11: React.FC = () => {
  const f = useCurrentFrame();
  const walk = f < 40 ? Math.sin(f / 5) * 26 + f * 1.5 : 0;
  const sat = interpolate(f, [40, 48], [1, 0.05], clamp);
  const zoom = interpolate(f, [0, 45], [1, 1.06], clamp);
  const flash = interpolate(f, [38, 41, 48], [0, 0.9, 0], clamp);
  const bob = f < 40 ? Math.sin(f / 3) * 6 : 0;
  return (
    <AbsoluteFill style={{transform: `scale(${zoom})`}}>
      <Svg><Street walk={walk} sat={sat} /><Mascot x={960} y={470 + bob} s={0.55} mood={f < 40 ? "smile" : "wow"} armL={f < 40 ? 25 + Math.sin(f / 3) * 15 : 45} armR={f < 40 ? -25 - Math.sin(f / 3) * 15 : -45} run={f < 40 && f % 12 < 6} /></Svg>
      <AbsoluteFill style={{background: "#fff", opacity: flash}} />
    </AbsoluteFill>
  );
};
// S1.2  тақырып
export const S12: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const lines = [{t: "ЕГЕР СЕН"}, {t: "УАҚЫТТЫ"}, {t: "ТОҚТАТА АЛСАҢ ШЕ?", c: C.gold}];
  const bgShift = interpolate(f, [0, 90], [0, 40], clamp);
  return (
    <AbsoluteFill>
      <Svg><rect width="1920" height="1080" fill="url(#og)" /><circle cx={300 + bgShift} cy="900" r="320" fill="#fff" opacity=".07" /><circle cx={1700 - bgShift} cy="200" r="260" fill="#fff" opacity=".07" />
        <Mascot x={1560} y={720 - interpolate(spring({frame: f - 6, fps, config: {damping: 12}}), [0, 1], [-200, 0])} s={0.42} /></Svg>
      <div style={{position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 130, lineHeight: 1.1, textShadow: "0 6px 0 rgba(0,0,0,.35)"}}>
        {lines.map((l, i) => {
          const sp = spring({frame: f - i * 12, fps, config: {damping: 10, stiffness: 180}});
          return <div key={i} style={{color: l.c ?? "#fff", opacity: Math.min(1, sp * 2), transform: `scale(${0.6 + 0.4 * sp}) translateY(${(1 - sp) * 40}px)`}}>{l.t}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};
// S1.3  үтік/тәпішке
export const S13: React.FC = () => {
  const f = useCurrentFrame();
  const sx = interpolate(f, [0, 36], [-200, 1130], {...clamp, easing: Easing.out(Easing.cubic)});
  const sy = interpolate(f, [0, 36], [130, 300], clamp);
  const stopped = f > 36;
  const cam = interpolate(f, [0, 90], [1, 1.12], clamp);
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: "50% 40%"}}>
      <Svg><Room gray />
        <ellipse cx={sx} cy={sy} rx="110" ry="30" fill="#8E4FA8" transform={`rotate(-12 ${sx} ${sy})`} />
        {!stopped && [0, 1, 2].map(i => <line key={i} x1={sx - 260 - i * 30} y1={sy - 10 + i * 24} x2={sx - 90} y2={sy - 4 + i * 20} stroke="#fff" strokeWidth="6" opacity=".6" />)}
        <circle cx={sx + 20} cy={sy - 50} r={stopped ? 6 : 0} fill="#fff" opacity=".7" />
        <Mascot x={1000} y={310 + (stopped ? Math.sin(f / 4) * 3 : 0)} s={0.6} mood="wow" armL={50} armR={-50} /></Svg>
      <Fade from={6}><Sub t="Ананың тәпішкесі маңдайыңа жеті сантиметр қалғанда тоқтап қалды." /></Fade>
    </AbsoluteFill>
  );
};
// S1.4 / S2  3D сағат
export const S2: React.FC<{text?: string; rot0: number; pulse?: boolean}> = ({text, rot0, pulse}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const pop = spring({frame: f, fps, config: {damping: 14}});
  return (
    <AbsoluteFill>
      <Svg><rect width="1920" height="1080" fill="#0F1A33" /><circle cx="960" cy="470" r={620 * (0.6 + 0.4 * pop)} fill="#1E3A8A" opacity=".45" />
        <circle cx="960" cy="470" r={430 + Math.sin(f / 10) * 12} fill="none" stroke={C.gold} strokeWidth="3" opacity=".35" /></Svg>
      <AbsoluteFill style={{transform: `scale(${0.4 + 0.6 * pop})`, transformOrigin: "50% 42%"}}><Watch3D rot={rot0 + f * 0.012} tilt={0.2 + Math.sin(f / 18) * 0.12} /></AbsoluteFill>
      {text && <Fade from={8}><Sub t={text} /></Fade>}
      {pulse && <svg width="1920" height="1080" style={{position: "absolute", inset: 0}}><circle cx="960" cy="150" r={50 + (f % 30) * 3} fill="none" stroke="#F6B330" strokeWidth="6" opacity={1 - (f % 30) / 30} /></svg>}
    </AbsoluteFill>
  );
};

const Flash: React.FC<{at: number[]}> = ({at}) => {
  const f = useCurrentFrame();
  const o = Math.max(0, ...at.map(a => interpolate(f, [a - 2, a, a + 7], [0, 0.85, 0], clamp)));
  return <AbsoluteFill style={{background: "#fff", opacity: o, pointerEvents: "none"}} />;
};
export const Hook: React.FC = () => (
  <AbsoluteFill style={{background: "#000"}}>
    <Sequence from={0} durationInFrames={50}><S11 /></Sequence>
    <Sequence from={50} durationInFrames={80}><S12 /></Sequence>
    <Sequence from={130} durationInFrames={60}><S13 /></Sequence>
    <Sequence from={190} durationInFrames={50}><S2 text="Ал сенің қолыңда — ескі қалта сағат." rot0={-0.5} /></Sequence>
    <Sequence from={240} durationInFrames={40}><S2 text="Бір ғана батырмасы бар." rot0={0.2} /></Sequence>
    <Flash at={[50, 130, 190, 240]} />
  </AbsoluteFill>
);
