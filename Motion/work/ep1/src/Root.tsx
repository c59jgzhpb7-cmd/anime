import React from 'react';
import {Composition,Sequence,Audio,staticFile,AbsoluteFill} from 'remotion';
import {FontGate,Subs,C} from './lib';
import {S1} from './scenes/s1';import {S2} from './scenes/s2';import {S3} from './scenes/s3';
import {S4} from './scenes/s4';import {S5} from './scenes/s5';import {S6} from './scenes/s6';
export const scenes=[[0,210,S1],[210,315,S2],[525,264,S3],[789,261,S4],[1050,330,S5],[1380,360,S6]] as const;
const Ep:React.FC=()=><FontGate><AbsoluteFill style={{background:'#000'}}>
  {scenes.map(([from,d,Sc],i)=><Sequence key={i} from={from} durationInFrames={d}><Sc/></Sequence>)}
  <Subs/><Audio src={staticFile('voice.mp3')}/>
</AbsoluteFill></FontGate>;
const FontTest:React.FC=()=><FontGate><AbsoluteFill style={{background:C.bg,justifyContent:'center',alignItems:'center',color:'#fff',gap:30}}>
  <div style={{fontSize:110,fontWeight:900}}>Әә Ғғ Ққ Ңң Өө Ұұ Үү Һһ Іі</div>
  <div style={{fontSize:110,fontWeight:800}}>АҚЫРЗАМАН · механигімін</div>
  <div style={{fontSize:110,fontWeight:400}}>жақындамаңдар! Жалғасы…</div>
</AbsoluteFill></FontGate>;
export const Root:React.FC=()=><>
  <Composition id="Ep1" component={Ep} durationInFrames={1740} fps={30} width={1920} height={1080}/>
  <Composition id="FontTest" component={FontTest} durationInFrames={30} fps={30} width={1920} height={1080}/>
</>;
