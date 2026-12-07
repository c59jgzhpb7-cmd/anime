import React from "react";
import {AbsoluteFill, Sequence, Audio, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from "remotion";
import {Svg, Mascot, Person, Sub, C, fontFamily} from "./ui";
import {Street, Room, Class} from "./Keys";
import {Watch3D} from "./Watch3D";
import {S11, S12, S13, S2} from "./Hook";
import {Stadium, Track, Akorda, Curtain, Corridor, Stranger, Tv, Lion} from "./Bg";
import data from "./shots.json";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
type P = {d: number};
const bob = (f: number) => Math.sin(f / 9) * 5;
const MY = 440; // standard mascot head y (feet stay above subtitles)

const Cam: React.FC<{d: number; z0?: number; z1?: number; ox?: number; oy?: number; split?: boolean; children: React.ReactNode}> = ({d, z0 = 1, z1 = 1.07, ox = 50, oy = 45, split, children}) => {
  const f = useCurrentFrame();
  let z = interpolate(f, [0, d], [z0, z1], clamp); let o = [ox, oy];
  if (split && d > 75) {
    const h = d / 2;
    if (f >= h) { z = interpolate(f, [h, d], [z1 + 0.12, z1 + 0.24], clamp); o = [100 - ox, oy - 12]; }
    else z = interpolate(f, [0, h], [z0, z1], clamp);
  }
  return <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${o[0]}% ${o[1]}%`}}>{children}</AbsoluteFill>;
};
const Dark: React.FC = () => <g><rect width="1920" height="1080" fill="#0F1A33" /><circle cx="960" cy="480" r="620" fill="#1E3A8A" opacity=".45" /></g>;
const pop = (f: number, fps: number, delay = 0) => spring({frame: f - delay, fps, config: {damping: 11, stiffness: 170}});
const NumBig: React.FC<{n: string; small?: boolean}> = ({n, small}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const p = pop(f, fps);
  return <div style={{position: "absolute", left: small ? 130 : 0, right: small ? undefined : 0, top: small ? 90 : 170, textAlign: "center", fontFamily, fontWeight: 800, fontSize: small ? 220 : 620, lineHeight: 1, color: C.gold, textShadow: "0 10px 0 rgba(0,0,0,.4)", transform: `scale(${0.4 + 0.6 * p})`, opacity: Math.min(1, p * 2)}}>{n}</div>;
};
const Frozen: React.FC<{children: React.ReactNode}> = ({children}) => <>{children}</>;

const SC: Record<number, React.FC<P>> = {
  0: () => <><Sequence durationInFrames={50}><S11 /></Sequence><Sequence from={50}><S12 /></Sequence></>,
  1: () => <S13 />,
  2: () => <S2 rot0={-0.5} />,
  3: ({d}) => { const f = useCurrentFrame(); const x = interpolate(f, [0, d], [300, 1500], clamp);
    return <Cam d={d} z0={1} z1={1.1}><Svg><Room gray /><Person x={700} y={470} s={2} c="#8E7AA6" pose={30} /><ellipse cx="790" cy="250" rx="110" ry="30" fill="#8E4FA8" transform="rotate(-12 790 250)" />
      <Mascot x={x} y={MY + 30 + bob(f)} s={0.45} run={f % 10 < 5} armL={60} armR={-60} /></Svg></Cam>; },
  4: () => <S2 rot0={0.6} />,
  5: () => <S2 rot0={-0.2} pulse />,
  6: ({d}) => { const f = useCurrentFrame(); const x = interpolate(f, [0, d], [250, 1650], clamp);
    return <Cam d={d} z0={1.05} z1={1}><Svg><Street gray /><rect width="1920" height="1080" fill="#0F1A33" opacity=".2" />
      {[0, 1, 2].map(i => <line key={i} x1={x - 330 - i * 40} y1={420 + i * 50} x2={x - 140} y2={430 + i * 50} stroke="#fff" strokeWidth="8" opacity=".5" />)}
      <Mascot x={x} y={MY + bob(f)} s={0.45} run={f % 8 < 4} armL={70} armR={-70} /></Svg></Cam>; },
  7: () => { const f = useCurrentFrame(); const {fps} = useVideoConfig();
    return <Svg><Dark />{["1", "2", "3"].map((n, i) => { const p = pop(f, fps, 8 + i * 14); return <g key={n} transform={`translate(${640 + i * 320} 480) scale(${0.3 + 0.7 * p})`} opacity={Math.min(1, p * 2)}>
      <circle r="130" fill="#13244F" stroke={C.gold} strokeWidth="10" /><text y="55" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="150" fill={C.gold}>{n}</text></g>; })}</Svg>; },
  8: () => <><Svg><Dark /></Svg><NumBig n="1" /></>,
  9: () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); const p = pop(f, fps);
    return <><Svg><Dark /><g transform={`translate(960 470) scale(${0.5 + 0.5 * p})`}><polygon points="-170,-60 -90,-60 10,-150 10,150 -90,60 -170,60" fill="#fff" /><path d="M60 -70 Q120 0 60 70" stroke="#fff" strokeWidth="18" fill="none" strokeLinecap="round" /><path d="M110 -110 Q200 0 110 110" stroke="#fff" strokeWidth="18" fill="none" strokeLinecap="round" opacity=".7" />
      <line x1="-190" y1="-190" x2="200" y2="190" stroke="#E8362B" strokeWidth="26" strokeLinecap="round" /></g></Svg><NumBig n="1" small /></>; },
  10: () => <><Svg><Dark /></Svg><NumBig n="2" /></>,
  11: () => { const f = useCurrentFrame(); return <><Svg><rect width="1920" height="1080" fill="#BFD6E8" /><rect y="820" width="1920" height="260" fill="#8A9BB0" /><rect x="880" y="80" width="160" height="70" rx="14" fill="#6B7A8F" /><rect x="940" y="140" width="40" height="60" fill="#6B7A8F" />
      <rect x="945" y="200" width="30" height="520" rx="15" fill="#9FD4F5" opacity=".9" /><rect x="953" y="210" width="8" height="500" rx="4" fill="#fff" opacity=".8" />
      {[0, 1, 2, 3].map(i => <ellipse key={i} cx={960 + (i % 2 ? 40 : -40)} cy={300 + i * 110 + Math.sin((f + i * 9) / 14) * 4} rx="14" ry="20" fill="#9FD4F5" />)}
      <path d="M820 720 Q960 790 1100 720 L1070 860 Q960 900 850 860 Z" fill="#E8EEF3" stroke="#6B7A8F" strokeWidth="8" /></Svg><NumBig n="2" small /></>; },
  12: () => <><Svg><Dark /></Svg><NumBig n="3" /></>,
  13: ({d}) => { const f = useCurrentFrame(); return <><Cam d={d} z0={1} z1={1.08}><Svg><Room gray /><Person x={400} y={480} s={2} c="#7A8AA8" pose={10} /><circle cx={1180} cy={640} r={95} fill="#F6B330" opacity=".25" />
      <Mascot x={1000} y={MY + bob(f)} s={0.5} armL={20} armR={-60} />
      <g transform="translate(1183 607)"><rect x="-26" y="0" width="52" height="46" rx="8" fill="#F5F5F5" stroke="#999" strokeWidth="4" /><path d="M26 10 q22 6 0 24" stroke="#999" strokeWidth="6" fill="none" />
        {[0, 1, 2].map(i => <path key={i} d={`M${-12 + i * 12} -6 q-8 -${14 + (f + i * 8) % 20} 0 -${30 + (f + i * 8) % 20}`} stroke="#fff" strokeWidth="4" fill="none" opacity=".6" />)}</g></Svg></Cam></>; },
  14: ({d}) => { const f = useCurrentFrame(); const pose = 40 + Math.sin(f / 7) * 25;
    return <Cam d={d} z0={1} z1={1.08}><Svg><Street gray />{[870, 1010].map(x => <line key={x} x1={x} y1="0" x2={x} y2="400" stroke="#fff" strokeWidth="4" />)}
      <Person x={940} y={430} s={1.8} c="#6B8FB8" pose={pose} /><Mascot x={1450} y={MY + bob(f)} s={0.45} armL={20} armR={-80} /></Svg></Cam>; },
  15: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1} z1={1.1}><Svg><Room gray /><Person x={960} y={150} s={3} c="#8E7AA6" closed />
      {[0, 1, 2].map(i => <text key={i} x={1250 + i * 70} y={260 - i * 60 - ((f + i * 12) % 40)} fontFamily={fontFamily} fontWeight={800} fontSize={60 + i * 20} fill="#fff" opacity=".7">Z</text>)}</Svg></Cam>; },
  16: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1} z1={1.06} split><Svg><Class /><rect x="700" y="640" width="520" height="130" rx="10" fill="#fff" />
      {[0, 1, 2, 3].map(i => { const t = ((f + i * 16) % 60) / 60; return <rect key={i} x={560 + i * 220} y={640 - t * 360} width="120" height="86" fill="#fff" opacity={1 - t} transform={`rotate(${t * 40 - 20} ${620 + i * 220} ${600 - t * 360})`} />; })}
      <Person x={450} y={400} s={1.5} c="#C46A8E" pose={20} /><Mascot x={960} y={330} s={0.42} armL={-10} armR={-100} /></Svg></Cam>; },
  17: ({d}) => { const f = useCurrentFrame(); const x = interpolate(f, [0, d * 0.5], [150, 1500], clamp);
    return <Cam d={d} z0={1} z1={1.05}><Svg><Track /><g transform="translate(960 200)"><circle r="120" fill="#fff" stroke="#222" strokeWidth="10" /><rect x="-18" y="-160" width="36" height="34" fill="#222" /><text y="25" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="80" fill="#222">0.00</text></g>
      <Mascot x={x} y={MY + 120 + bob(f)} s={0.4} run={f % 8 < 4} armL={70} armR={-70} /></Svg></Cam>; },
  18: ({d}) => { const f = useCurrentFrame(); const t = interpolate(f, [10, d], [0, 1], clamp);
    const sx = 650 + t * 900, sy = 330 - Math.sin(t * Math.PI) * 330 + t * t * 260;
    return <Cam d={d} z0={1} z1={1.06}><Svg><Class /><Person x={500} y={400} s={2} c="#3C5A99" pose={60 - t * 40} />
      <g transform={`translate(${sx} ${sy}) rotate(${t * 720})`}><circle r="34" fill="#fff" stroke="#222" strokeWidth="6" /><line y1="-34" y2="-52" stroke="#222" strokeWidth="8" /><line y2="-18" stroke="#222" strokeWidth="5" /></g>
      <Mascot x={1300} y={MY + bob(f)} s={0.4} mood="wow" /></Svg></Cam>; },
  19: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1} z1={1.08}><Svg><Stadium score="0 : 0" f={f} />
      {Array.from({length: 7}).map((_, i) => <g key={i}><Person x={520 + i * 85} y={540} s={0.75} c="#3B82F6" /><Person x={560 + i * 85} y={650} s={0.75} c="#F2C230" /></g>)}</Svg></Cam>; },
  20: ({d}) => { const f = useCurrentFrame(); const t = interpolate(f, [6, d - 6], [0, 1], clamp);
    return <Cam d={d} z0={1} z1={1.06} split><Svg><Stadium score="0 : 0" f={f} /><Person x={240} y={500} s={0.85} c="#F2C230" pose={30} />
      <circle cx={1050 - t * 800} cy={640 - Math.sin(t * Math.PI) * 280} r="30" fill="#fff" stroke="#222" strokeWidth="5" />
      <Mascot x={1150} y={MY + 40 + bob(f)} s={0.42} run={f % 8 < 4} armL={60} armR={-60} /></Svg></Cam>; },
  21: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1.05} z1={1}><Svg><Stadium score="7 : 0" f={f * 3} />
      {Array.from({length: 60}).map((_, i) => <rect key={i} x={(i * 61) % 1920} y={((f * (4 + i % 5) + i * 70) % 1100) - 30} width="14" height="22" fill={["#F6B330", "#fff", "#E8590C", "#6FA8F5"][i % 4]} transform={`rotate(${f * 6 + i * 20} ${(i * 61) % 1920} ${((f * (4 + i % 5) + i * 70) % 1100)})`} />)}
      <Mascot x={960} y={MY + 60 + bob(f)} s={0.42} armL={150} armR={-150} /></Svg></Cam>; },
  22: ({d}) => { const f = useCurrentFrame(); const x = interpolate(f, [0, d], [450, -150], clamp);
    return <Svg><Stadium score="7 : 0" f={f} /><Person x={x} y={470} s={1.1} c="#F2C230" pose={20} /><rect x={x + 70} y={640} width="46" height="60" rx="8" fill="#333" /></Svg>; },
  23: ({d}) => { const f = useCurrentFrame(); const k = interpolate(f, [d * 0.4, d * 0.7], [0, 1], clamp);
    return <Cam d={d} z0={1} z1={1.07}><Svg><Curtain /><Person x={960} y={330} s={2.1} c="#2B2B2B" pose={30} hat />
      <g transform="translate(1230 420)"><line x1="-20" y1="20" x2={60 + k * 30} y2={-60 - k * 20} stroke="#fff" strokeWidth="10" strokeLinecap="round" /><line x1={90 + k * 50} y1={-90 + k * 30} x2={140 + k * 80} y2={-120 + k * 70} stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity={k > 0 ? 1 : 0} /></g></Svg></Cam>; },
  24: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1} z1={1.07}><Svg><rect width="1920" height="1080" fill="#8CC17A" /><rect y="760" width="1920" height="320" fill="#6A9B58" />
      {Array.from({length: 14}).map((_, i) => <rect key={i} x={i * 150 + 20} y="0" width="16" height="800" fill="#2B2B2B" opacity=".75" />)}
      <Lion x={1350} y={430 + Math.sin(f / 12) * 4} s={1.35} /><Mascot x={700} y={MY + bob(f)} s={0.45} armL={10} armR={-110} /></Svg></Cam>; },
  25: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1} z1={1.1}><Svg><Akorda /><Mascot x={960} y={MY + 30 + bob(f) / 2} s={0.3} armL={20} armR={-20} /></Svg></Cam>; },
  26: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1} z1={1.1}><Svg><Class gray /><rect width="1920" height="1080" fill="#0F1A33" opacity=".25" /><Mascot x={960} y={MY + 40 + bob(f) / 2} s={0.42} mood="sad" armL={10} armR={-10} /></Svg></Cam>; },
  27: ({d}) => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); const p = pop(f, fps, 6);
    return <Cam d={d} z0={1} z1={1.06}><Svg><Street gray /><Mascot x={960} y={MY + bob(f)} s={0.45} mood="wow" armL={50} armR={-50} />
      <g transform={`translate(1230 250) scale(${p})`}><ellipse rx="130" ry="90" fill="#fff" /><polygon points="-60,70 -90,130 -20,80" fill="#fff" /><text y="35" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="120" fill="#222">?</text></g></Svg></Cam>; },
  28: ({d}) => { const f = useCurrentFrame(); const s = interpolate(f, [0, d], [0.45, 0.28], clamp); const y = interpolate(f, [0, d], [MY + 60, MY - 60], clamp);
    return <Svg><Corridor /><Mascot x={960} y={y + bob(f) / 2} s={s} run={f % 14 < 7} armL={30} armR={-30} /></Svg>; },
  29: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1} z1={1.08}><Svg><Room gray /><Tv x={640} y={250} w={560} h={350} f={f} /><Mascot x={1450} y={MY + 40 + bob(f) / 2} s={0.38} mood="sad" /></Svg></Cam>; },
  30: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1} z1={1.08}><Svg><Room gray /><rect x="300" y="610" width="1320" height="60" fill="#8A6A44" />
      {[0, 1, 2, 3, 4, 5].map(i => <g key={i}>{Array.from({length: 4 + (i % 3)}).map((_, j) => <rect key={j} x={380 + i * 200 + (j % 2) * 6} y={600 - j * 22} width="150" height="20" fill="#F4F4F0" stroke="#bbb" strokeWidth="2" />)}</g>)}
      <Mascot x={960} y={MY - 10 + bob(f) / 2} s={0.3} mood="sad" /></Svg></Cam>; },
  31: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1.08} z1={1}><Svg><Room gray /><Tv x={640} y={250} w={560} h={350} frozen /><Mascot x={1450} y={MY + 40 + bob(f) / 2} s={0.38} mood="sad" /></Svg></Cam>; },
  32: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1.35} z1={1} oy={60}><Svg><Corridor /><rect width="1920" height="1080" fill="#0F1A33" opacity=".3" /><Mascot x={960} y={MY + 120 + bob(f) / 2} s={0.28} mood="sad" /></Svg></Cam>; },
  33: ({d}) => { const f = useCurrentFrame(); const t = interpolate(f, [0, d], [0, 1], clamp);
    return <Svg><Dark /><g transform="translate(980 340)"><ellipse rx="330" ry="210" fill="#fff" opacity=".95" /><circle cx="-260" cy="250" r="26" fill="#fff" /><circle cx="-320" cy="310" r="14" fill="#fff" />
      <g transform={`translate(0 ${-60 + t * 120}) rotate(${t * 200})`}><circle r="80" fill={C.gold} /><circle r="58" fill="#FFF8E6" /><line y2="-40" stroke="#222" strokeWidth="8" /><line x2="26" stroke="#222" strokeWidth="6" /></g></g>
      <Mascot x={500} y={MY + 130 + bob(f) / 2} s={0.4} mood="wow" /></Svg>; },
  34: ({d}) => { const f = useCurrentFrame(); const x = interpolate(f, [0, d], [1800, 1250], clamp);
    return <Cam d={d} z0={1} z1={1.07}><Svg><Room gray /><rect width="1920" height="1080" fill="#0F1A33" opacity=".3" /><Stranger x={x} y={430} s={1.3} /><Mascot x={560} y={MY + 30 + bob(f)} s={0.45} mood="wow" /></Svg></Cam>; },
  35: ({d}) => { const f = useCurrentFrame(); const t = interpolate(f, [0, d * 0.62], [0, 1], {...clamp, easing: Easing.in(Easing.quad)}); const y = -520 + t * 760;
    const shake = f > d * 0.62 ? Math.sin(f * 3) * Math.max(0, 14 - (f - d * 0.62)) : 0;
    return <AbsoluteFill style={{transform: `translateY(${shake}px)`}}><Svg><Dark /><rect y="860" width="1920" height="220" fill="#2A2F44" /></Svg><AbsoluteFill style={{transform: `translateY(${y}px)`}}><Watch3D rot={0.3 + f * 0.09} tilt={f * 0.07} /></AbsoluteFill></AbsoluteFill>; },
  36: ({d}) => { const f = useCurrentFrame(); const x = interpolate(f, [0, d], [2000, 1300], clamp);
    return <Cam d={d} z0={1} z1={1.06}><Svg><Class gray /><rect width="1920" height="1080" fill="#0F1A33" opacity=".25" /><Stranger x={x} y={400} s={2} /></Svg></Cam>; },
  37: ({d}) => { const f = useCurrentFrame(); return <Cam d={d} z0={1} z1={1.1} ox={75}><Svg><Class gray /><rect width="1920" height="1080" fill="#0F1A33" opacity=".25" /><Stranger x={1300} y={430} s={2} /><rect x="1060" y="740" width="500" height="40" fill="#B88A4A" /><Mascot x={450} y={MY + 50 + bob(f) / 2} s={0.38} mood="sad" /></Svg></Cam>; },
  38: ({d}) => { const f = useCurrentFrame(); const t = interpolate(f, [6, d * 0.6], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
    return <Svg><rect width="1920" height="1080" fill="#5A4631" /><rect y="620" width="1920" height="460" fill="#8A6A44" /><rect x="0" y="620" width="1920" height="14" fill="#B88A4A" />
      <g transform={`translate(960 ${120 + t * 480})`}><circle r="70" fill={C.gold} /><circle r="50" fill="#FFF8E6" /><line y2="-32" stroke="#222" strokeWidth="7" /><line x2="22" stroke="#222" strokeWidth="5" /><rect x="-12" y="-96" width="24" height="26" fill={C.gold} /></g>
      <g transform="translate(1180 80)"><rect x="-40" width="220" height="150" rx="70" fill="#4A4F5A" transform="rotate(-20)" /><circle cx="60" cy="150" r="46" fill={C.cream} /></g></Svg>; },
  39: ({d}) => { const f = useCurrentFrame(); const s = interpolate(f, [0, d], [0.2, 0.9], clamp);
    return <Cam d={d} z0={1} z1={1.08}><AbsoluteFill style={{filter: `saturate(${s})`}}><Svg><Room /><rect width="1920" height="1080" fill="#FFD36A" opacity={0.1 + 0.1 * s} /><polygon points="130,150 390,150 900,1000 420,1000" fill="#FFF3C4" opacity=".28" />
      <g transform="translate(1250 790)"><circle r="46" fill={C.gold} /><circle r="33" fill="#FFF8E6" /><line y2="-22" stroke="#222" strokeWidth="5" /><line x2="14" stroke="#222" strokeWidth="4" /></g></Svg></AbsoluteFill></Cam>; },
  40: ({d}) => { const f = useCurrentFrame(); const s = interpolate(f, [0, d * 0.6], [0.1, 1], clamp);
    return <Cam d={d} z0={1} z1={1.08}><AbsoluteFill style={{filter: `saturate(${s})`}}><Svg><Room /><rect width="1920" height="1080" fill="#FFD36A" opacity=".18" /><polygon points="130,150 390,150 900,1000 420,1000" fill="#FFF3C4" opacity=".28" />
      <Mascot x={1000} y={MY - 20 + bob(f)} s={0.5} armL={150} armR={-150} /></Svg></AbsoluteFill></Cam>; },
};

const SubFade: React.FC<{t: string; d: number}> = ({t, d}) => {
  const f = useCurrentFrame();
  return <div style={{opacity: interpolate(f, [0, 5, d - 6, d], [0, 1, 1, 0], clamp)}}><Sub t={t} /></div>;
};
const Flash: React.FC<{at: number[]}> = ({at}) => {
  const f = useCurrentFrame();
  const o = Math.max(0, ...at.map(a => interpolate(f, [a - 2, a, a + 8], [0, 0.85, 0], clamp)));
  return <AbsoluteFill style={{background: "#fff", opacity: o, pointerEvents: "none"}} />;
};
const Outro: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const p = pop(f, fps, 6);
  return <AbsoluteFill style={{opacity: interpolate(f, [d - 20, d], [1, 0], clamp)}}><Svg><rect width="1920" height="1080" fill="#E8590C" /><circle cx="300" cy="900" r="320" fill="#fff" opacity=".07" /><circle cx="1700" cy="200" r="260" fill="#fff" opacity=".07" /><Mascot x={960} y={MY + 110 + bob(f)} s={0.5} /></Svg>
    <div style={{position: "absolute", left: 0, right: 0, top: 100, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 96, lineHeight: 1.15, color: "#fff", textShadow: "0 6px 0 rgba(0,0,0,.35)", transform: `scale(${0.7 + 0.3 * p})`, opacity: Math.min(1, p * 2)}}>ЕГЕР СЕН УАҚЫТТЫ<br /><span style={{color: C.gold}}>ТОҚТАТА АЛСАҢ ШЕ?</span></div></AbsoluteFill>;
};

export const Full: React.FC = () => {
  const shots = data.shots; const last = shots[shots.length - 1];
  const impact = shots[35].from + Math.round((shots[35].to - shots[35].from) * 0.62);
  return (
    <AbsoluteFill style={{background: "#000"}}>
      <Audio src={staticFile("mix.wav")} />
      {shots.map(s => { const Comp = SC[s.i]; const d = s.to - s.from; return <Sequence key={s.i} from={s.from} durationInFrames={d}><Comp d={d} /></Sequence>; })}
      <Sequence from={last.to} durationInFrames={data.total - last.to}><Outro d={data.total - last.to} /></Sequence>
      {shots.map(s => <Sequence key={"t" + s.i} from={s.cs} durationInFrames={s.ce - s.cs + 8}><SubFade t={s.text} d={s.ce - s.cs + 8} /></Sequence>)}
      <Flash at={[...data.flash, impact]} />
    </AbsoluteFill>
  );
};
