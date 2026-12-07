import React from "react";
import { C } from "./theme";

type Props = {
  size?: number; // диаметр головы в пикселях
  blink?: number; // 0 = открыт, 1 = закрыт
  mouthOpen?: number; // 0 = улыбка, 1 = «О»
  tilt?: number; // наклон, градусы
  squashY?: number; // 1 = норма
  armR?: number; // подъём правой руки, градусы (0 = вниз)
  armL?: number; // подъём левой руки, градусы
};

// Маскот: кремовая голова, тақия, тёмное тело. Всё рисуется кодом.
export const Mascot: React.FC<Props> = ({
  size = 520,
  blink = 0,
  mouthOpen = 0,
  tilt = 0,
  squashY = 1,
  armR = 0,
  armL = 0,
}) => {
  const eyeRy = 15 * (1 - blink) + 2 * blink;
  return (
    <svg
      width={size * 1.1}
      height={size * 1.55}
      viewBox="-220 -250 440 620"
      style={{
        overflow: "visible",
        transformOrigin: "50% 100%",
        transform: `rotate(${tilt}deg) scaleY(${squashY}) scaleX(${1 / Math.sqrt(squashY)})`,
      }}
    >
      {/* тело */}
      <rect x="-105" y="105" width="210" height="260" rx="70" fill={C.dark} />
      <rect x="-48" y="100" width="96" height="46" rx="20" fill={C.cream} />
      {/* руки */}
      <g transform={`rotate(${armL} -100 150)`}>
        <line x1="-100" y1="150" x2="-142" y2="262" stroke={C.dark} strokeWidth="38" strokeLinecap="round" />
        <circle cx="-144" cy="272" r="24" fill={C.cream} />
      </g>
      <g transform={`rotate(${-armR} 100 150)`}>
        <line x1="100" y1="150" x2="142" y2="262" stroke={C.dark} strokeWidth="38" strokeLinecap="round" />
        <circle cx="144" cy="272" r="24" fill={C.cream} />
      </g>
      {/* голова */}
      <circle cx="0" cy="0" r="150" fill={C.cream} />
      {/* тақия: посажена выше, на макушку */}
      <g transform="translate(0,-48)">
      <path d="M-112 -62 Q0 -210 112 -62 Z" fill={C.blue} />
      <rect x="-118" y="-74" width="236" height="22" rx="11" fill={C.gold} />
      <circle cx="0" cy="-158" r="13" fill={C.gold} />
      <path d="M-60 -92 l8 -16 l8 16 Z M-8 -108 l8 -16 l8 16 Z M44 -92 l8 -16 l8 16 Z" fill={C.gold} opacity="0.9" />
      </g>
      {/* глаза */}
      <ellipse cx="-52" cy="10" rx="15" ry={eyeRy} fill={C.ink} />
      <ellipse cx="52" cy="10" rx="15" ry={eyeRy} fill={C.ink} />
      {/* рот */}
      {mouthOpen > 0.05 ? (
        <ellipse cx="0" cy="62" rx={16 + 6 * mouthOpen} ry={8 + 18 * mouthOpen} fill={C.ink} />
      ) : (
        <path d="M-26 56 Q0 82 26 56" fill="none" stroke={C.ink} strokeWidth="9" strokeLinecap="round" />
      )}
    </svg>
  );
};
