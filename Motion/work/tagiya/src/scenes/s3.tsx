import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "../theme";

const Word: React.FC<{ text: string; color: string; delay: number; size: number }> = ({ text, color, delay, size }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex" }}>
      {[...text].map((ch, i) => {
        const p = spring({ frame: frame - delay - i * 3, fps, config: { damping: 10, stiffness: 170 } });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: size,
              lineHeight: 1,
              color,
              transform: `translateY(${(1 - p) * 90}px) rotate(${(1 - p) * -18}deg) scale(${p})`,
              opacity: Math.min(1, p * 1.5),
              textShadow: "0 8px 0 rgba(0,0,0,0.18)",
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

// 90–150 (локально 0–60): название по буквам.
export const S3: React.FC = () => (
  <AbsoluteFill style={{ left: 880, top: 200 }}>
    <Word text="ТАҚИЯ" color={C.white} delay={0} size={250} />
    <Word text="ШЕ?" color={C.gold} delay={16} size={250} />
  </AbsoluteFill>
);
