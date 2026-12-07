import React from "react";
import {loadFont} from "@remotion/google-fonts/Montserrat";
export const {fontFamily} = loadFont("normal", {weights: ["600", "800"], subsets: ["latin", "cyrillic", "cyrillic-ext"]});
export const C = {orange: "#F97316", navy: "#1E3A8A", gold: "#F6B330", cream: "#FFF1D6", dark: "#2B2B2B", cold: "#3B4A5E"};

export type Mood = "smile" | "wow" | "sad" | "sleep";
export const Mascot: React.FC<{x: number; y: number; s?: number; mood?: Mood; armL?: number; armR?: number; run?: boolean}> = ({x, y, s = 0.5, mood = "smile", armL = 25, armR = -25, run}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(-400 -440)`}>
    <ellipse cx="400" cy="1175" rx="230" ry="30" fill="#000" opacity=".25" />
    {/* legs */}
    <line x1="335" y1="900" x2={run ? 270 : 335} y2="1130" stroke={C.navy} strokeWidth="64" strokeLinecap="round" />
    <line x1="465" y1="900" x2={run ? 560 : 465} y2="1130" stroke={C.navy} strokeWidth="64" strokeLinecap="round" />
    <ellipse cx={run ? 255 : 320} cy="1150" rx="52" ry="26" fill="#fff" />
    <ellipse cx={run ? 575 : 480} cy="1150" rx="52" ry="26" fill="#fff" />
    {/* arms */}
    <g transform={`rotate(${armL} 250 690)`}><line x1="250" y1="690" x2="215" y2="920" stroke={C.dark} strokeWidth="72" strokeLinecap="round" /><circle cx="213" cy="940" r="40" fill={C.cream} /></g>
    <g transform={`rotate(${armR} 550 690)`}><line x1="550" y1="690" x2="585" y2="920" stroke={C.dark} strokeWidth="72" strokeLinecap="round" /><circle cx="587" cy="940" r="40" fill={C.cream} /></g>
    {/* body */}
    <path d="M245 650 Q400 590 555 650 L575 930 Q400 960 225 930 Z" fill={C.dark} />
    {/* head */}
    <circle cx="400" cy="440" r="240" fill={C.cream} />
    <path d="M235 250 C285 175 340 145 400 145 C460 145 515 175 565 250 Z" fill={C.navy} />
    <rect x="211" y="245" width="378" height="36" rx="18" fill={C.gold} />
    <circle cx="400" cy="110" r="21" fill={C.gold} />
    {[[317, 215], [400, 190], [483, 215]].map(([a, b], i) => <polygon key={i} points={`${a},${b - 25} ${a - 14},${b} ${a + 14},${b}`} fill="#E0A93B" />)}
    {mood === "sleep" ? (
      <><path d="M290 460 Q317 478 344 460" stroke="#1a1a1a" strokeWidth="12" fill="none" strokeLinecap="round" /><path d="M456 460 Q483 478 510 460" stroke="#1a1a1a" strokeWidth="12" fill="none" strokeLinecap="round" /></>
    ) : (
      <><circle cx="317" cy="456" r={mood === "wow" ? 30 : 24} fill="#1a1a1a" /><circle cx="483" cy="456" r={mood === "wow" ? 30 : 24} fill="#1a1a1a" /></>
    )}
    {mood === "smile" && <path d="M358 528 Q400 565 442 528" stroke="#1a1a1a" strokeWidth="14" fill="none" strokeLinecap="round" />}
    {mood === "wow" && <ellipse cx="400" cy="545" rx="26" ry="34" fill="#1a1a1a" />}
    {mood === "sad" && <path d="M358 558 Q400 520 442 558" stroke="#1a1a1a" strokeWidth="14" fill="none" strokeLinecap="round" />}
    {mood === "sleep" && <path d="M365 535 Q400 548 435 535" stroke="#1a1a1a" strokeWidth="12" fill="none" strokeLinecap="round" />}
  </g>
);

export const Person: React.FC<{x: number; y: number; s?: number; c?: string; pose?: number; closed?: boolean; hat?: boolean}> = ({x, y, s = 1, c = "#8FA0B5", pose = 0, closed, hat}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1="-14" y1="130" x2="-14" y2="230" stroke="#56667C" strokeWidth="16" strokeLinecap="round" />
    <line x1="14" y1="130" x2="14" y2="230" stroke="#56667C" strokeWidth="16" strokeLinecap="round" />
    <rect x="-30" y="55" width="60" height="85" rx="18" fill={c} />
    <line x1="-30" y1="70" x2={-50 - pose} y2="125" stroke={c} strokeWidth="14" strokeLinecap="round" />
    <line x1="30" y1="70" x2={50 + pose} y2="125" stroke={c} strokeWidth="14" strokeLinecap="round" />
    <circle cx="0" cy="20" r="36" fill="#D9DEE6" />
    {closed ? <><line x1="-18" y1="18" x2="-6" y2="18" stroke="#333" strokeWidth="4" /><line x1="6" y1="18" x2="18" y2="18" stroke="#333" strokeWidth="4" /></> : <><circle cx="-12" cy="18" r="4" fill="#333" /><circle cx="12" cy="18" r="4" fill="#333" /></>}
    {hat && <><rect x="-30" y="-24" width="60" height="26" fill="#333" /><rect x="-46" y="0" width="92" height="9" fill="#333" /></>}
  </g>
);

export const Sub: React.FC<{t: string}> = ({t}) => (
  <div style={{position: "absolute", left: 160, right: 160, bottom: 96, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 56, lineHeight: 1.25, color: "#fff", textShadow: "0 0 6px #000, 0 3px 0 #000, 0 0 18px rgba(0,0,0,.7)"}}>{t}</div>
);
export const Svg: React.FC<{bg?: string; children: React.ReactNode}> = ({bg = "#000", children}) => (
  <div style={{position: "absolute", inset: 0, background: bg}}>
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position: "absolute", inset: 0}}>
      <defs><filter id="gray"><feColorMatrix type="saturate" values="0.08" /></filter>
        <linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF8F20" /><stop offset="1" stopColor="#E8590C" /></linearGradient></defs>
      {children}
    </svg>
  </div>
);
export const Big: React.FC<{lines: {t: string; c?: string}[]; y?: number; size?: number}> = ({lines, y = 300, size = 150}) => (
  <div style={{position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.1, color: "#fff", textShadow: "0 6px 0 rgba(0,0,0,.35)"}}>
    {lines.map((l, i) => <div key={i} style={{color: l.c ?? "#fff"}}>{l.t}</div>)}
  </div>
);
