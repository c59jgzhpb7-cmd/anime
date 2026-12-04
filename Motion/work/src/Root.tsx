import React from 'react';
import {Composition, Series} from 'remotion';
import {SCENES} from './scenes';
import {FontTest} from './FontTest';

export const SCENE_FRAMES = 300; // placeholder: 10 s per scene, to be re-timed to the voice
export const Lesson: React.FC = () => (
  <Series>
    {SCENES.map((S, i) => (
      <Series.Sequence key={i} durationInFrames={SCENE_FRAMES}><S /></Series.Sequence>
    ))}
  </Series>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Lesson" component={Lesson} durationInFrames={SCENE_FRAMES * SCENES.length} fps={30} width={1920} height={1080} />
    {SCENES.map((S, i) => (
      <Composition key={i} id={`S${i + 1}`} component={S} durationInFrames={SCENE_FRAMES} fps={30} width={1920} height={1080} />
    ))}
    <Composition id="FontTest" component={FontTest} durationInFrames={30} fps={30} width={1920} height={1080} />
  </>
);
