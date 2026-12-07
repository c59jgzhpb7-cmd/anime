import React from "react";
import { Composition, Still } from "remotion";
import { Intro, INTRO_FRAMES } from "./Intro";
import { FontTest } from "./FontTest";
import { Banner } from "./Banner";
import { Avatar } from "./Avatar";
import { FPS, W, H } from "./theme";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={INTRO_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="Banner" component={Banner} width={2560} height={1440} />
    <Still id="Avatar" component={Avatar} width={800} height={800} />
    <Still id="FontTest" component={FontTest} width={W} height={H} />
  </>
);
