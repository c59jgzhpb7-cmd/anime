import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate} from 'remotion';
import {C,Person} from '../lib';
const Fight:React.FC<{x:number;y:number;w:number;h:number;f:number;k:number}>=({x,y,w,h,f,k})=>{
  const s=Math.sin(f/4+k*2)*14;
  return <g>
    <rect x={x} y={y} width={w} height={h} fill="#2a0a0c"/>
    <rect x={x} y={y} width={w} height={h} fill="#ff2a1d" opacity={.12+.08*Math.sin(f/5+k)}/>
    <Person x={x+w*.38+s} y={y+h-6} h={h*.75} eye="#fff" lean={s*.4} fill="#000"/>
    <Person x={x+w*.65-s} y={y+h-6} h={h*.7} eye={C.red} flip lean={-s*.4} fill="#000"/>
  </g>;
};
export const S4:React.FC=()=>{
  const f=useCurrentFrame();
  const z=1+f*.0004;
  const black=interpolate(f,[238,250],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:'#04070d'}}>
    <svg width={1920} height={1080} style={{transform:`scale(${z})`,transformOrigin:'960px 420px'}}>
      <rect x={0} y={0} width={1920} height={1080} fill="#060b14"/>
      {[0,1,2].map(c=>[0,1].map(r=><g key={c+'-'+r}>
        <rect x={290+c*450-8} y={110+r*300-8} width={436} height={276} fill="#0b1626" stroke="#1d2a3d" strokeWidth={4}/>
        <Fight x={290+c*450} y={110+r*300} w={420} h={260} f={f} k={c+r*3}/>
      </g>))}
      <rect x={0} y={760} width={1920} height={320} fill={C.ink}/>
      <Person x={430} y={1040} h={560} cap eye="#fff" back/>
      <Person x={1500} y={1040} h={620} eye="#fff" flip/>
    </svg>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 40%,transparent 35%,#000 100%)`}}/>
    <AbsoluteFill style={{background:'#000',opacity:black}}/>
  </AbsoluteFill>;
};
