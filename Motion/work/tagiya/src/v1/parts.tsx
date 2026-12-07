import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, FONT } from "../theme";
import { Mascot } from "../Mascot";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ramp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], clamp);

export const Bg: React.FC<{ kind?: "orange" | "dusk" | "dark" }> = ({ kind = "orange" }) => {
  const bg =
    kind === "dusk"
      ? `linear-gradient(180deg, #1E3A8A 0%, #6B3FA0 45%, ${C.orangeA} 100%)`
      : kind === "dark"
        ? `linear-gradient(135deg, #3A3A3A, ${C.dark})`
        : `linear-gradient(135deg, ${C.orangeA}, ${C.orangeB})`;
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: "rgba(0,0,0,0.16)" }} />
    </AbsoluteFill>
  );
};

// Главное слово: крупно, одно за раз
export const Word: React.FC<{ text: string; left: number; top: number; size: number; color?: string; scale?: number; opacity?: number; maxW?: number }> = ({
  text, left, top, size, color = C.white, scale = 1, opacity = 1, maxW,
}) => (
  <div
    style={{
      position: "absolute", left, top, fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.02,
      color, opacity, transform: `scale(${scale})`, transformOrigin: "0 0", width: maxW, whiteSpace: maxW ? "normal" : "nowrap",
      textShadow: "0 8px 0 rgba(0,0,0,0.2)",
    }}
  >
    {text}
  </div>
);

export const Bubble: React.FC<{ text: string; left: number; top: number; size?: number; tail?: "left" | "right"; scale?: number; opacity?: number; maxW?: number }> = ({
  text, left, top, size = 64, tail = "left", scale = 1, opacity = 1, maxW = 760,
}) => (
  <div style={{ position: "absolute", left, top, opacity, transform: `scale(${scale})`, transformOrigin: tail === "left" ? "0 100%" : "100% 100%" }}>
    <div style={{ background: C.white, color: C.ink, fontFamily: FONT, fontWeight: 900, fontSize: size, padding: "26px 40px", borderRadius: 48, maxWidth: maxW, lineHeight: 1.08, boxShadow: "0 10px 0 rgba(0,0,0,0.18)" }}>
      {text}
    </div>
    <div style={{ position: "absolute", bottom: -34, [tail]: 60, width: 0, height: 0, borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: `40px solid ${C.white}` }} />
  </div>
);

export const Place: React.FC<{ x: number; bottom: number; children: React.ReactNode; scale?: number; opacity?: number; rotate?: number }> = ({
  x, bottom, children, scale = 1, opacity = 1, rotate = 0,
}) => (
  <div style={{ position: "absolute", left: x, top: bottom, transform: `translate(-50%,-100%) scale(${scale}) rotate(${rotate}deg)`, transformOrigin: "50% 100%", opacity }}>{children}</div>
);

export const M: React.FC<React.ComponentProps<typeof Mascot> & { x: number; bottom?: number; scale?: number; opacity?: number }> = ({ x, bottom = 1030, scale = 1, opacity = 1, ...p }) => (
  <Place x={x} bottom={bottom} scale={scale} opacity={opacity}>
    <Mascot {...p} />
  </Place>
);

// ───── предметы ─────
export const Coin: React.FC<{ r?: number }> = ({ r = 60 }) => (
  <svg width={r * 2} height={r * 2} viewBox="-60 -60 120 120">
    <circle r="56" fill={C.gold} stroke="#C98E0E" strokeWidth="8" />
    <circle r="40" fill="none" stroke="#C98E0E" strokeWidth="4" opacity="0.6" />
    <text y="22" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="64" fill="#8A5A00">₸</text>
  </svg>
);
export const Note: React.FC<{ w?: number; blank?: boolean }> = ({ w = 220, blank }) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 220 110">
    <rect x="4" y="4" width="212" height="102" rx="14" fill={blank ? "#F4F4F4" : C.cream} stroke={blank ? "#BDBDBD" : "#C98E0E"} strokeWidth="6" />
    {!blank && (
      <>
        <circle cx="110" cy="55" r="30" fill={C.gold} />
        <text x="110" y="70" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="44" fill="#8A5A00">₸</text>
      </>
    )}
  </svg>
);
export const Card: React.FC<{ w?: number }> = ({ w = 190 }) => (
  <svg width={w} height={w * 0.63} viewBox="0 0 190 120">
    <rect x="3" y="3" width="184" height="114" rx="16" fill={C.dark} />
    <rect x="22" y="32" width="38" height="28" rx="6" fill={C.gold} />
    <rect x="22" y="80" width="100" height="10" rx="5" fill="#777" />
  </svg>
);
export const Phone: React.FC<{ h?: number; dim?: boolean }> = ({ h = 260, dim }) => (
  <svg width={h * 0.52} height={h} viewBox="0 0 90 170" opacity={dim ? 0.45 : 1}>
    <rect x="4" y="4" width="82" height="162" rx="14" fill={C.dark} />
    <rect x="12" y="16" width="66" height="138" rx="6" fill={C.cream} />
  </svg>
);
export const Bread: React.FC<{ w?: number }> = ({ w = 150 }) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 150 90">
    <ellipse cx="75" cy="50" rx="68" ry="36" fill="#D9892B" />
    <path d="M40 34 l14 12 M66 28 l14 14 M92 34 l14 12" stroke="#A8601A" strokeWidth="7" strokeLinecap="round" />
  </svg>
);
export const Potato: React.FC<{ w?: number }> = ({ w = 120 }) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 120 90">
    <ellipse cx="60" cy="46" rx="52" ry="34" fill="#C89A5B" />
    <circle cx="40" cy="38" r="5" fill="#9A7140" /><circle cx="70" cy="56" r="5" fill="#9A7140" /><circle cx="84" cy="36" r="4" fill="#9A7140" />
  </svg>
);
export const Drop: React.FC<{ s?: number }> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="-50 -60 100 120"><path d="M0 -50 C30 -10 40 10 40 25 A40 40 0 0 1 -40 25 C-40 10 -30 -10 0 -50Z" fill={C.cream} stroke={C.gold} strokeWidth="6" /></svg>
);
export const Pill: React.FC<{ s?: number }> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="-60 -60 120 120"><g transform="rotate(-35)"><rect x="-55" y="-24" width="110" height="48" rx="24" fill={C.cream} /><path d="M0 -24 H31 A24 24 0 0 1 31 24 H0Z" fill={C.gold} /></g></svg>
);
export const Flame: React.FC<{ s?: number }> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="-50 -60 100 120"><path d="M0 -55 C10 -30 38 -20 38 15 A38 38 0 0 1 -38 15 C-38 -5 -22 -12 -14 -30 C-8 -18 -4 -30 0 -55Z" fill={C.gold} stroke={C.cream} strokeWidth="6" /></svg>
);
export const Shirt: React.FC<{ s?: number; dim?: boolean }> = ({ s = 130, dim }) => (
  <svg width={s} height={s} viewBox="-60 -60 120 120" opacity={dim ? 0.45 : 1}><path d="M-20 -50 L-55 -30 L-40 0 L-28 -8 L-28 50 L28 50 L28 -8 L40 0 L55 -30 L20 -50 Q0 -35 -20 -50Z" fill={C.cream} /></svg>
);

// Простой человек (не маскот)
export const Person: React.FC<{ size?: number; role?: "seller" | "boss" | "baker" | "neighbor" | "crowd"; empty?: boolean; unsure?: boolean }> = ({ size = 300, role = "crowd", empty, unsure }) => {
  const body = role === "boss" ? "#1F2A44" : role === "seller" ? "#FFFFFF" : role === "baker" ? "#F4E3C1" : role === "neighbor" ? "#2E6F95" : C.dark;
  return (
    <svg width={size * 0.8} height={size} viewBox="-100 -130 200 250" style={{ overflow: "visible" }}>
      <rect x="-70" y="30" width="140" height="90" rx="40" fill={body} />
      {role === "boss" && <path d="M0 32 l-10 20 l10 40 l10 -40Z" fill={C.gold} />}
      <circle cy="-20" r="62" fill={C.cream} />
      {role === "baker" && <><rect x="-52" y="-110" width="104" height="40" rx="18" fill="#fff" /><circle cy="-100" r="36" fill="#fff" /></>}
      {role === "seller" && <path d="M-60 -50 Q0 -110 60 -50 Z" fill="#C0392B" />}
      <circle cx="-22" cy="-18" r="7" fill={C.ink} /><circle cx="22" cy="-18" r="7" fill={C.ink} />
      {unsure ? <path d="M-16 20 Q0 10 16 20" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" /> : <path d="M-14 16 Q0 28 14 16" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />}
      {empty && (<><ellipse cx="-62" cy="104" rx="16" ry="22" fill={C.cream} /><ellipse cx="62" cy="104" rx="16" ry="22" fill={C.cream} /></>)}
    </svg>
  );
};
