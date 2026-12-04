import React from 'react';
import {Composition, Html5Audio, Series, staticFile} from 'remotion';
import {SCENES} from './scenes';
import {FontTest} from './FontTest';
import {Subtitle} from './Subtitle';
import {FPS, sceneFrames} from './voice';

const Scene: React.FC<{i: number}> = ({i}) => {
  const S = SCENES[i];
  return (
    <>
      <S />
      <Subtitle index={i} />
      <Html5Audio src={staticFile(`audio/s${i + 1}.mp3`)} />
    </>
  );
};

const TOTAL = SCENES.reduce((a, _, i) => a + sceneFrames(i), 0);

export const Lesson: React.FC = () => (
  <Series>
    {SCENES.map((_, i) => (
      <Series.Sequence key={i} durationInFrames={sceneFrames(i)}><Scene i={i} /></Series.Sequence>
    ))}
  </Series>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Lesson" component={Lesson} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    {SCENES.map((_, i) => (
      <Composition key={i} id={`S${i + 1}`} component={Scene} defaultProps={{i}} durationInFrames={sceneFrames(i)} fps={FPS} width={1920} height={1080} />
    ))}
    <Composition id="FontTest" component={FontTest} durationInFrames={30} fps={FPS} width={1920} height={1080} />
  </>
);
