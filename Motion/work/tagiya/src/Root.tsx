import React from "react";
import { Composition, Still } from "remotion";
import { Intro, INTRO_FRAMES } from "./Intro";
import { FontTest } from "./FontTest";
import { Banner } from "./Banner";
import { Avatar } from "./Avatar";
import { S1, S2, S3, S4, S5, S6, S7, S8 } from "./v1/scenes";
import { FPS, W, H } from "./theme";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={INTRO_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="V1S1" component={S1} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="V1S2" component={S2} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="V1S3" component={S3} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="V1S4" component={S4} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="V1S5" component={S5} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="V1S6" component={S6} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="V1S7" component={S7} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="V1S8" component={S8} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Still id="Banner" component={Banner} width={2560} height={1440} />
    <Still id="Avatar" component={Avatar} width={800} height={800} />
    <Still id="FontTest" component={FontTest} width={W} height={H} />
  </>
);
