import React from "react";
import {C, Person, fontFamily} from "./ui";

export const Stadium: React.FC<{score?: string; f?: number; sat?: number}> = ({score = "0 : 0", f = 0}) => (
  <g>
    <rect width="1920" height="1080" fill="#1F2A44" />
    {Array.from({length: 150}).map((_, i) => <circle key={i} cx={(i * 97) % 1920} cy={40 + ((i * 53) % 380) + Math.sin((f + i * 7) / 12) * 3} r="7" fill={["#F6B330", "#fff", "#E8590C", "#6FA8F5"][i % 4]} />)}
    <rect y="480" width="1920" height="600" fill="#2E9E4F" />
    {[0, 1, 2, 3].map(i => <rect key={i} y={480 + i * 150} width="1920" height="75" fill="#3AB05C" />)}
    <rect x="660" y="270" width="600" height="170" rx="12" fill="#101828" />
    <text x="960" y="405" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="130" fill={C.gold}>{score}</text>
    <rect x="90" y="520" width="300" height="190" fill="none" stroke="#fff" strokeWidth="8" opacity=".75" />
    {[1, 2, 3].map(i => <line key={i} x1={90 + i * 75} y1="520" x2={90 + i * 75} y2="710" stroke="#fff" strokeWidth="2" opacity=".4" />)}
  </g>
);
export const Track: React.FC = () => (
  <g>
    <rect width="1920" height="1080" fill="#7FB6D9" /><rect y="330" width="1920" height="750" fill="#D9582B" />
    {[0, 1, 2, 3].map(i => <line key={i} x1="0" y1={470 + i * 150} x2="1920" y2={470 + i * 150} stroke="#fff" strokeWidth="8" />)}
    <rect x="1560" y="330" width="14" height="750" fill="#fff" />
  </g>
);
export const Akorda: React.FC = () => (
  <g>
    <rect width="1920" height="1080" fill="#D8D2C4" /><rect y="760" width="1920" height="320" fill="#7C6A55" />
    {[180, 520, 1400, 1740].map(x => <rect key={x} x={x} y="60" width="80" height="700" fill="#EFE9DA" />)}
    <path d="M730 780 L730 240 Q960 130 1190 240 L1190 780 Z" fill="#7A1F2B" /><rect x="700" y="700" width="520" height="130" rx="14" fill="#5C141E" />
  </g>
);
export const Curtain: React.FC = () => (
  <g>
    <rect width="1920" height="1080" fill="#4B1226" />
    {Array.from({length: 16}).map((_, i) => <rect key={i} x={i * 120} width="60" height="1080" fill="#6B1A36" />)}
    <polygon points="760,0 1160,0 1500,1000 420,1000" fill="#FFE9A8" opacity=".22" />
    <rect y="880" width="1920" height="200" fill="#2B1020" />
  </g>
);
export const Corridor: React.FC = () => (
  <g>
    <rect width="1920" height="1080" fill="#9AA5B5" /><polygon points="0,0 700,300 700,780 0,1080" fill="#7E8999" /><polygon points="1920,0 1220,300 1220,780 1920,1080" fill="#7E8999" />
    <rect x="700" y="300" width="520" height="480" fill="#B8C0CC" /><polygon points="0,1080 700,780 1220,780 1920,1080" fill="#6A7385" />
    {[0, 1, 2].map(i => <g key={i}><rect x={80 + i * 190} y={260 + i * 90} width={150 - i * 30} height={520 - i * 90 + 120} fill="#2B3342" transform="skewY(14)" opacity=".85" />
      <rect x={1690 - i * 190} y={260 + i * 90} width={150 - i * 30} height={520 - i * 90 + 120} fill="#2B3342" transform="skewY(-14)" opacity=".85" /></g>)}
  </g>
);
export const Stranger: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <Person x={x} y={y} s={s} c="#4A4F5A" hat />;
export const Tv: React.FC<{x: number; y: number; w: number; h: number; f?: number; frozen?: boolean}> = ({x, y, w, h, f = 0, frozen}) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx="16" fill="#222" /><rect x={x} y={y} width={w} height={h} fill="#CDE4F0" />
    {frozen ? <><circle cx={x + w / 2} cy={y + h / 2} r={h / 4} fill="#E8590C" /><rect x={x + w / 2 - 20} y={y + h / 2 + h / 4} width="40" height={h / 5} fill="#2B2B2B" /></>
      : Array.from({length: 40}).map((_, i) => <rect key={i} x={x + ((i * 53 + f * 31) % (w - 40))} y={y + ((i * 37 + f * 17) % (h - 20))} width="40" height="12" fill={i % 2 ? "#fff" : "#555"} opacity=".7" />)}
    <rect x={x + w / 2 - 60} y={y + h + 14} width="120" height="26" fill="#222" />
  </g>
);
export const Lion: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 14}).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 120} cy={Math.sin(a) * 120} r="55" fill="#B8641C" />; })}
    <circle r="110" fill="#E3A33C" /><circle cx="-40" cy="-15" r="12" fill="#222" /><circle cx="40" cy="-15" r="12" fill="#222" />
    <ellipse cy="30" rx="30" ry="20" fill="#F6D58A" /><polygon points="-12,18 12,18 0,34" fill="#5A2A12" />
  </g>
);
