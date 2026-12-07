import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "../theme";
import { Bg, Word, Bubble, Place, M, ramp, Coin, Note, Card, Phone, Bread, Potato, Drop, Pill, Flame, Shirt, Person } from "./parts";

const useF = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (start: number, damping = 10) => spring({ frame: frame - start, fps, config: { damping, stiffness: 150 } });
  return { f: frame, pop };
};

// ───── 1. Хук: ақша жоғалады ─────
export const S1: React.FC = () => {
  const { f, pop } = useF();
  const items = Array.from({ length: 16 }, (_, i) => i);
  return (
    <AbsoluteFill>
      <Bg />
      <M x={620} size={560} blink={f < 24 ? 0.85 : 0} mouthOpen={f > 56 ? 1 : 0} />
      {items.map((i) => {
        const a = (i / items.length) * Math.PI * 2;
        const x = 620 + Math.cos(a) * (330 + (i % 3) * 40);
        const y = 560 + Math.sin(a) * (300 + (i % 2) * 30);
        const gone = ramp(f, 26 + i * 1.6, 40 + i * 1.6);
        const kind = i % 3;
        return (
          <Place key={i} x={x} bottom={y} opacity={1 - gone} scale={1 - gone * 0.6} rotate={Math.sin(f / 8 + i) * 8}>
            {kind === 0 ? <Coin r={52} /> : kind === 1 ? <Note w={190} /> : <Card w={170} />}
          </Place>
        );
      })}
      <Word text="ЖОҚ." left={1060} top={330} size={230} color={C.white} scale={pop(50)} opacity={ramp(f, 48, 54)} />
      <Place x={1380} bottom={860} opacity={ramp(f, 70, 80)}><Phone h={300} /></Place>
    </AbsoluteFill>
  );
};

// ───── 2. Нан дүкені ─────
export const S2: React.FC = () => {
  const { f, pop } = useF();
  const zoom = ramp(f, 70, 100, 1, 0.5);
  const crowd = ramp(f, 80, 105);
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "50% 78%" }}>
        <div style={{ position: "absolute", left: 1040, top: 640, width: 800, height: 400, background: "#8B5A2B", borderRadius: 24, boxShadow: "0 12px 0 rgba(0,0,0,0.2)" }} />
        <Place x={1440} bottom={700}><Person size={420} role="seller" /></Place>
        <Place x={1220} bottom={668}><Bread w={170} /></Place>
        <Place x={1400} bottom={668}><Bread w={170} /></Place>
        <Place x={1580} bottom={668}><Bread w={170} /></Place>
        <M x={560} size={560} armL={f > 14 ? 38 : 0} armR={f > 14 ? 38 : 0} mouthOpen={0} />
        <Place x={470} bottom={800} opacity={ramp(f, 14, 22)}><div style={{ width: 54, height: 78, background: C.cream, borderRadius: "10px 10px 30px 30px", border: `5px solid ${C.dark}` }} /></Place>
        <Place x={650} bottom={800} opacity={ramp(f, 14, 22)}><div style={{ width: 54, height: 78, background: C.cream, borderRadius: "10px 10px 30px 30px", border: `5px solid ${C.dark}` }} /></Place>
      </div>
      <Bubble text="НЕМЕН ТӨЛЕЙСІҢ?" left={900} top={120} size={74} scale={pop(8) * (1 - ramp(f, 66, 74))} opacity={1 - ramp(f, 66, 74)} />
      {/* отдалили: вся очередь с пустыми карманами */}
      <AbsoluteFill style={{ opacity: crowd }}>
        {Array.from({ length: 9 }, (_, i) => (
          <Place key={i} x={240 + i * 190} bottom={1010 - (i % 2) * 40} scale={1}>
            <Person size={210} role="crowd" empty unsure />
          </Place>
        ))}
        <Word text="БҮКІЛ ҚАЛА" left={560} top={150} size={150} color={C.white} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───── 3. Жұмыс ─────
export const S3: React.FC = () => {
  const { f, pop } = useF();
  const net = ramp(f, 62, 66);
  const nodes = [[360, 380], [760, 250], [1160, 380], [1560, 250], [560, 720], [960, 640], [1360, 740]];
  const links = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 5], [5, 6]];
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{ opacity: 1 - net }}>
        <div style={{ position: "absolute", left: 1020, top: 690, width: 800, height: 340, background: C.dark, borderRadius: 20 }} />
        <Place x={1400} bottom={730}><Person size={430} role="boss" unsure /></Place>
        <Place x={1180} bottom={700}>
          <svg width="150" height="110" viewBox="0 0 150 110"><rect x="3" y="3" width="144" height="104" rx="10" fill={C.cream} stroke="#C98E0E" strokeWidth="5" /><path d="M3 8 L75 62 L147 8" fill="none" stroke="#C98E0E" strokeWidth="5" /></svg>
        </Place>
        <M x={520} size={500} mouthOpen={f > 30 ? 1 : 0} />
        <Word text="ЖАЛАҚЫ ЖОҚ" left={260} top={50} size={140} scale={pop(20)} opacity={ramp(f, 20, 24)} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: net }}>
        <svg width="1920" height="1080" style={{ position: "absolute" }}>
          {links.map(([a, b], i) => {
            const [x1, y1] = nodes[a]; const [x2, y2] = nodes[b];
            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
            const broken = ramp(f, 70 + i * 3, 80 + i * 3);
            const gap = 0.14 * broken;
            return (
              <g key={i} stroke={C.cream} strokeWidth="10" strokeLinecap="round">
                <line x1={x1} y1={y1} x2={x1 + (mx - x1) * (1 - gap * 2)} y2={y1 + (my - y1) * (1 - gap * 2)} />
                <line x1={x2} y1={y2} x2={x2 + (mx - x2) * (1 - gap * 2)} y2={y2 + (my - y2) * (1 - gap * 2)} />
                {broken > 0.6 && <text x={mx} y={my + 22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="60" fill={C.gold} stroke="none">×</text>}
              </g>
            );
          })}
        </svg>
        {nodes.map(([x, y], i) => (<Place key={i} x={x} bottom={y + 90}><Person size={170} role="crowd" /></Place>))}
        <Word text="БАЙЛАНЫС ҮЗІЛДІ" left={420} top={880} size={110} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───── 4. Айырбас ─────
export const S4: React.FC = () => {
  const { f, pop } = useF();
  const fail = ramp(f, 80, 86);
  const sw = Math.sin(f / 5) * 14;
  return (
    <AbsoluteFill>
      <Bg />
      <Place x={420} bottom={1000}><Person size={520} role="baker" unsure={f > 80} /></Place>
      <Place x={1500} bottom={1000}><Person size={520} role="neighbor" unsure={f > 80} /></Place>
      <Place x={760 + sw} bottom={700}><Bread w={220} /></Place>
      <Place x={1160 - sw} bottom={700}><Potato w={190} /></Place>
      <Word text="⇄" left={865} top={440} size={200} color={C.gold} opacity={1 - fail} />
      {f < 76 ? (
        <Word text="НАН ⇄ КАРТОП" left={560} top={80} size={130} scale={pop(8)} opacity={ramp(f, 8, 12)} />
      ) : (
        <>
          <Word text="ҚИЫН!" left={640} top={120} size={250} color={C.gold} scale={pop(78)} />
          <Bubble text="?" left={250} top={290} size={90} maxW={120} scale={pop(84)} opacity={ramp(f, 84, 88)} />
          <Bubble text="?" left={1330} top={290} size={90} maxW={120} scale={pop(88)} opacity={ramp(f, 88, 92)} tail="right" />
        </>
      )}
    </AbsoluteFill>
  );
};

// ───── 5. Не құнды? ─────
export const S5: React.FC = () => {
  const { f, pop } = useF();
  const items = [
    { n: "СУ", c: <Drop s={190} /> },
    { n: "ТАМАҚ", c: <Bread w={210} /> },
    { n: "ДӘРІ", c: <Pill s={190} /> },
    { n: "ЖЫЛУ", c: <Flame s={190} /> },
  ];
  const second = ramp(f, 80, 90);
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{ opacity: 1 - second }}>
        <Word text="ЕНДІ НЕ ҚҰНДЫ?" left={420} top={90} size={120} opacity={1 - second} />
        {items.map((it, i) => {
          const p = pop(10 + i * 7);
          const glow = ramp(f, 30 + i * 6, 40 + i * 6);
          return (
            <div key={i} style={{ position: "absolute", left: 200 + i * 400, top: 330, width: 340, textAlign: "center", transform: `scale(${p})`, opacity: 1 - second * 0.55 }}>
              <div style={{ width: 280, height: 280, margin: "0 auto", borderRadius: "50%", background: `rgba(255,241,214,${0.15 + 0.35 * glow})`, boxShadow: `0 0 ${60 * glow}px ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center" }}>{it.c}</div>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 84, color: C.white, marginTop: 24, textShadow: "0 6px 0 rgba(0,0,0,0.2)" }}>{it.n}</div>
            </div>
          );
        })}
        <Place x={420} bottom={1020} opacity={0.5 * (1 - second)}><Shirt s={150} dim /></Place>
        <Place x={1500} bottom={1020} opacity={0.5 * (1 - second)}><Phone h={170} dim /></Place>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: second }}>
        <Place x={960} bottom={620} scale={pop(88)}><Coin r={150} /></Place>
        <Word text="АҚША = БЕЛГІ" left={390} top={660} size={170} color={C.white} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───── 6. Кеш ─────
export const S6: React.FC = () => {
  const { f, pop } = useF();
  return (
    <AbsoluteFill>
      <Bg kind="dusk" />
      <Place x={1500} bottom={250} opacity={0.9}><svg width="160" height="160" viewBox="-80 -80 160 160"><circle r="64" fill={C.cream} /><circle cx="26" cy="-10" r="56" fill="#6B3FA0" /></svg></Place>
      <Place x={330} bottom={1010}><Person size={470} role="neighbor" /></Place>
      <Place x={1590} bottom={1010}><Person size={470} role="baker" /></Place>
      <Place x={960} bottom={1010}>
        <svg width="360" height="230" viewBox="0 0 360 230"><ellipse cx="180" cy="180" rx="150" ry="36" fill="#000" opacity="0.25" /><path d="M40 90 H320 Q320 190 180 190 Q40 190 40 90Z" fill={C.dark} /><rect x="30" y="80" width="300" height="22" rx="11" fill={C.gold} /><path d="M120 60 q10 -30 0 -50 M180 60 q10 -30 0 -50 M240 60 q10 -30 0 -50" stroke={C.cream} strokeWidth="9" fill="none" strokeLinecap="round" opacity="0.8" /></svg>
      </Place>
      <M x={700} size={520} mouthOpen={0} armR={f > 20 ? 100 + Math.sin(f / 3) * 12 : 0} />
      <Bubble text="Атың кім?" left={840} top={270} size={70} scale={pop(24)} opacity={ramp(f, 24, 28)} maxW={460} />
      <Word text="ТАМАҚ БӨЛІСЕМІЗ" left={330} top={50} size={115} opacity={ramp(f, 4, 10)} />
    </AbsoluteFill>
  );
};

// ───── 7. Қорытынды ─────
export const S7: React.FC = () => {
  const { f, pop } = useF();
  const blank = ramp(f, 24, 44);
  return (
    <AbsoluteFill>
      <Bg />
      {Array.from({ length: 12 }, (_, i) => {
        const col = i % 6, row = Math.floor(i / 6);
        const x = 260 + col * 280 + (row % 2) * 80;
        const y = 480 + row * 360 + Math.sin(f / 10 + i) * 14;
        return (
          <Place key={i} x={x} bottom={y} rotate={(i % 5) * 4 - 8}>
            <div style={{ position: "relative" }}>
              <Note w={250} />
              <div style={{ position: "absolute", inset: 0, opacity: blank }}><Note w={250} blank /></div>
            </div>
          </Place>
        );
      })}
      <AbsoluteFill style={{ opacity: ramp(f, 50, 60) }}>
        <div style={{ position: "absolute", left: 210, top: 350, width: 1500, height: 380, borderRadius: 60, background: "rgba(30,58,138,0.92)" }} />
        <Word text="АҚША = СЕНІМ" left={290} top={440} size={165} color={C.gold} scale={pop(52)} maxW={1500} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───── 8. Соңы ─────
export const S8: React.FC = () => {
  const { f, pop } = useF();
  return (
    <AbsoluteFill>
      <Bg />
      <M x={500} size={640} mouthOpen={0} armR={f > 40 ? 120 + Math.sin(f / 3) * 14 : 0} />
      <Place x={720} bottom={400} scale={pop(10)}><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 260, color: C.gold, textShadow: "0 9px 0 rgba(0,0,0,0.2)" }}>?</div></Place>
      <Word text="НЕНІ САҚТАР ЕДІҢ?" left={900} top={130} size={140} maxW={880} opacity={ramp(f, 14, 20)} />
      <div style={{ position: "absolute", left: 900, top: 700, opacity: ramp(f, 50, 58), transform: `scale(${pop(52)})`, transformOrigin: "0 0" }}>
        <div style={{ display: "inline-block", background: C.dark, borderRadius: 60, padding: "22px 70px", fontFamily: FONT, fontWeight: 900, fontSize: 100, color: C.gold, boxShadow: "0 10px 0 rgba(0,0,0,0.25)" }}>ЖАЗЫЛ</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 90, color: C.white, marginTop: 30, textShadow: "0 6px 0 rgba(0,0,0,0.2)" }}>ТАҚИЯ <span style={{ color: C.gold }}>ШЕ?</span></div>
      </div>
    </AbsoluteFill>
  );
};
