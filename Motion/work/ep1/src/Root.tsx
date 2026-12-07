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
const Thumb:React.FC=()=><FontGate><AbsoluteFill style={{background:'#000'}}>
  <Sequence from={-250}><S6/></Sequence>
  <AbsoluteFill style={{background:'linear-gradient(90deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.35) 40%,transparent 60%)'}}/>
  <div style={{position:'absolute',left:70,top:170,fontSize:170,fontWeight:900,lineHeight:.95,color:C.white,letterSpacing:'.02em',textShadow:'0 0 50px rgba(229,37,29,.7),0 8px 30px #000'}}>АҚЫР<br/>ЗАМАН</div>
  <div style={{position:'absolute',right:90,bottom:30,fontSize:380,fontWeight:900,lineHeight:1,color:C.red,textShadow:'0 0 60px rgba(229,37,29,.8),0 8px 30px #000'}}>1</div>
</AbsoluteFill></FontGate>;
export const Root:React.FC=()=><>
  <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080}/>
  <Composition id="Ep1" component={Ep} durationInFrames={1740} fps={30} width={1920} height={1080}/>
  <Composition id="FontTest" component={FontTest} durationInFrames={30} fps={30} width={1920} height={1080}/>
</>;
