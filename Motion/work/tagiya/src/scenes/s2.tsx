import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "../theme";

// 45–90 (локально 0–45): «?» вылетает над головой маскота.
export const S2: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 14, fps, config: { damping: 8, stiffness: 180 } });
  const out = interpolate(frame, [30, 40], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rot = (1 - pop) * -40 + 12;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `translate(-50%,-50%) scale(${pop * out}) rotate(${rot}deg)`,
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 300,
          color: C.gold,
          textShadow: "0 10px 0 rgba(0,0,0,0.18)",
        }}
      >
        ?
      </div>
    </AbsoluteFill>
  );
};
