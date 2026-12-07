import React from "react";
import {AbsoluteFill} from "remotion";
import {Svg, Mascot, C, fontFamily} from "./ui";
import {Street} from "./Keys";
import {Watch3D} from "./Watch3D";

const T: React.CSSProperties = {fontFamily, fontWeight: 800, lineHeight: 1.02, WebkitTextStroke: "14px #0B1020", paintOrder: "stroke fill", textShadow: "0 12px 0 rgba(0,0,0,.45)"};
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: "#000"}}>
    <Svg>
      <Street gray />
      <rect width="1920" height="1080" fill="#0F1A33" opacity=".35" />
      <defs><radialGradient id="glow"><stop offset="0" stopColor="#FF9A2E" stopOpacity=".95" /><stop offset="1" stopColor="#F97316" stopOpacity="0" /></radialGradient></defs>
      <circle cx="1540" cy="620" r="560" fill="url(#glow)" />
      {Array.from({length: 18}).map((_, i) => { const a = (i / 18) * Math.PI * 2; return <line key={i} x1={1540 + Math.cos(a) * 330} y1={620 + Math.sin(a) * 330} x2={1540 + Math.cos(a) * 620} y2={620 + Math.sin(a) * 620} stroke="#FFD27A" strokeWidth="10" opacity=".35" />; })}
      <Mascot x={1540} y={740} s={0.95} mood="wow" armL={35} armR={-35} />
    </Svg>
    <div style={{position: "absolute", left: 40, top: 560, width: 620, height: 620}}><Watch3D rot={0.35} tilt={0.18} w={620} h={620} /></div>
    <div style={{position: "absolute", left: 70, top: 60}}>
      <div style={{...T, fontSize: 170, color: "#fff"}}>ЕГЕР СЕН</div>
      <div style={{...T, fontSize: 170, color: "#fff"}}>УАҚЫТТЫ</div>
      <div style={{...T, fontSize: 98, color: C.gold}}>ТОҚТАТА АЛСАҢ ШЕ?</div>
    </div>
  </AbsoluteFill>
);
