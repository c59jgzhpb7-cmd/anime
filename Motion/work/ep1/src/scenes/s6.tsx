import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate} from 'remotion';
import {C,Person} from '../lib';
export const S6:React.FC=()=>{
  const f=useCurrentFrame();
  const open=interpolate(f,[0,90],[0,1],{extrapolateRight:'clamp'});
  const w=60+open*360;
  const z=1+f*.0009;
  const out=interpolate(f,[322,350],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const bro=interpolate(f,[60,130],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const eyes=interpolate(f,[200,300],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:'#04070d'}}>
    <svg width={1920} height={1080} style={{transform:`scale(${z})`,transformOrigin:'960px 560px'}}>
      <defs><linearGradient id="lt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#9fc4ff"/><stop offset="1" stopColor="#3a5f9a"/></linearGradient></defs>
      <rect width={1920} height={1080} fill="#050a14"/>
      <polygon points={`960,100 ${960+w*2.2},1080 ${960-w*2.2},1080`} fill="#9fc4ff" opacity={.12*open}/>
      <rect x={960-w} y={150} width={w*2} height={800} fill="url(#lt)" opacity={.92}/>
      <rect x={960-w} y={150} width={w*2} height={800} fill="none" stroke="#0b1626" strokeWidth={10}/>
      <g opacity={bro}>
        <Person x={960} y={950} h={650} eye="#fff" glow={C.red} lean={4+Math.sin(f/25)*3} armL={10+Math.sin(f/20)*8} armR={-10-Math.sin(f/17)*8}/>
        <ellipse cx={955} cy={950-650*.85} rx={7+eyes*10} ry={5+eyes*6} fill={C.red} opacity={eyes}/>
      </g>
      <rect x={0} y={950} width={1920} height={130} fill={C.ink}/>
      <Person x={470+Math.sin(f/3)*1.5} y={1070} h={600} back armL={4} armR={-4}/>
    </svg>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 45%,transparent 35%,#000 105%)`}}/>
    <AbsoluteFill style={{background:'#000',opacity:out}}/>
  </AbsoluteFill>;
};
