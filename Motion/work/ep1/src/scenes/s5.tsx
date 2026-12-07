import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate} from 'remotion';
import {C} from '../lib';
export const S5:React.FC=()=>{
  const f=useCurrentFrame();
  const a=interpolate(f,[0,40],[0,1],{extrapolateRight:'clamp'});
  const z=1+f*.0007;const bl=(f%100<5)?.12:1;
  return <AbsoluteFill style={{background:'#010206'}}>
    <svg width={1920} height={1080} style={{transform:`scale(${z})`,transformOrigin:'960px 480px'}}>
      <defs><radialGradient id="rg"><stop offset="0" stopColor="#ff2a1d" stopOpacity=".55"/><stop offset="1" stopColor="#ff2a1d" stopOpacity="0"/></radialGradient></defs>
      <circle cx={960} cy={440} r={520} fill="url(#rg)" opacity={a*.5}/>
      {/* радио деңгей жолақтары */}
      {[...Array(25)].map((_,i)=>{const h=18+Math.abs(Math.sin(f/5+i*.7)*Math.sin(f/13+i))*180;return <rect key={i} x={560+i*32} y={440-h/2} width={18} height={h} rx={8} fill={C.red} opacity={a*.9}/>;})}
      {/* Алекс: қараңғыда тек көз */}
      <g opacity={a}>
        <circle cx={960} cy={740} r={150} fill="#02040a" stroke="#14243d" strokeWidth={3}/>
        <path d="M600,1080 Q620,830 780,800 L1140,800 Q1300,830 1320,1080 Z" fill="#02040a" stroke="#14243d" strokeWidth={3}/>
        <ellipse cx={820} cy={740} rx={18} ry={13*bl} fill="#fff"/><ellipse cx={1100} cy={740} rx={18} ry={13*bl} fill="#fff"/>
        <ellipse cx={820} cy={740} rx={42} ry={30} fill="#fff" opacity={.1}/><ellipse cx={1100} cy={740} rx={42} ry={30} fill="#fff" opacity={.1}/>
      </g>
    </svg>
  </AbsoluteFill>;
};
