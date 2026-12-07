import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";

// 150–180 (локально 0–30): слоган.
export const S4: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(frame, [0, 12], [30, 0], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: 880,
        top: 760,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 76,
        color: C.cream,
        opacity: o,
        transform: `translateY(${y}px)`,
        textShadow: "0 5px 0 rgba(0,0,0,0.18)",
      }}
    >
      {text}
    </div>
  );
};
