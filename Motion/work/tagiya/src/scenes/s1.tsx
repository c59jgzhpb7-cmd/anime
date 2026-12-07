import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";

// 0–45: тёмная точка растёт на весь экран, затем оранжевый круг «выедает» её — обратно к оранжевому фону.
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const grow = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const dot = interpolate(grow, [0, 1], [0, 1500]);
  const cut = interpolate(frame, [20, 40], [0, 1700], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      {/* тёмная точка с прозрачной «дырой»: сквозь неё виден общий градиентный фон */}
      <div
        style={{
          position: "absolute",
          width: dot * 2,
          height: dot * 2,
          borderRadius: "50%",
          background: `radial-gradient(circle at center, transparent ${cut}px, ${C.dark} ${cut + 1}px)`,
        }}
      />
    </AbsoluteFill>
  );
};
