import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Sequence, Easing } from "remotion";
import { C, FPS } from "./theme";
import { Mascot } from "./Mascot";
import { S1 } from "./scenes/s1";
import { S2 } from "./scenes/s2";
import { S3 } from "./scenes/s3";
import { S4 } from "./scenes/s4";

export const INTRO_FRAMES = 6 * FPS; // 180
export const SLOGAN = "Сұрақ қой. Жауап тап.";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Маскот: 40–62 запрыгивает в центр, 90–115 уезжает влево и уменьшается.
  const jump = spring({ frame: frame - 40, fps, config: { damping: 9, stiffness: 120 } });
  const slide = interpolate(frame, [76, 104], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const x = interpolate(slide, [0, 1], [960, 480]);
  const scale = interpolate(slide, [0, 1], [1, 1]);
  const y = interpolate(jump, [0, 1], [700, 0]);
  const squash = frame < 58 ? 1 + 0.12 * Math.sin(Math.min(1, (frame - 40) / 18) * Math.PI) : 1;
  const blink = frame % 70 > 62 || (frame > 66 && frame < 70) ? 1 : 0;
  const mouth = frame > 52 && frame < 86 ? 1 : 0;
  const tilt = frame < 62 ? 0 : Math.sin((frame - 62) / 6) * 2.5 * Math.max(0, 1 - (frame - 62) / 40);

  // Правая рука машет 62–94, левая слегка отходит при появлении названия.
  const waveIn = interpolate(frame, [56, 64, 74, 82], [0, 1, 1, 0], clamp);
  const armR = waveIn * (130 + Math.sin(frame / 2.2) * 18);
  const armL = interpolate(frame, [104, 124], [0, 12], clamp);

  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${C.orangeA}, ${C.orangeB})` }}>
      <Sequence from={0} durationInFrames={45}>
        <S1 />
      </Sequence>
      {frame >= 40 && (
        <div
          style={{
            position: "absolute",
            left: x,
            top: 1080 - 40,
            transform: `translate(-50%, -100%) translateY(${y}px) scale(${scale})`,
            transformOrigin: "50% 100%",
          }}
        >
          <Mascot size={640} blink={blink} mouthOpen={mouth} tilt={tilt} squashY={squash} armR={armR} armL={armL} />
        </div>
      )}
      <Sequence from={45} durationInFrames={45}>
        <S2 x={1270} y={290} />
      </Sequence>
      <Sequence from={100} durationInFrames={80}>
        <S3 />
      </Sequence>
      <Sequence from={152} durationInFrames={30}>
        <S4 text={SLOGAN} />
      </Sequence>
    </AbsoluteFill>
  );
};
