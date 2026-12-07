import React from "react";
import { Composition, Still } from "remotion";
import { Intro, INTRO_FRAMES } from "./Intro";
import { FontTest } from "./FontTest";
import { FPS, W, H } from "./theme";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={INTRO_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="FontTest" component={FontTest} width={W} height={H} />
  </>
);
