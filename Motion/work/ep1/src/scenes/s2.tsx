import React from 'react';
import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {C,Person,wave} from '../lib';
export const S2:React.FC=()=>{
  const f=useCurrentFrame();
  const blink=.35+.65*Math.max(0,Math.sin(f/5));
  const z=1+f*.0005;
  return <AbsoluteFill style={{background:'linear-gradient(#08121f,#0a1626 60%,#04070d)'}}>
    <svg width={1920} height={1080} style={{transform:`scale(${z})`,transformOrigin:'700px 600px'}}>
      <defs><radialGradient id="al"><stop offset="0" stopColor="#ff2a1d" stopOpacity="1"/><stop offset="1" stopColor="#ff2a1d" stopOpacity="0"/></radialGradient></defs>
      {/* терезе */}
      <rect x={160} y={140} width={1600} height={380} fill="#0c1c33"/>
      {wave(1920,14,120,f/20,420,'#06101e')}
      {wave(1920,10,80,f/14,470,'#030812')}
      {[0,1,2,3].map(i=><rect key={i} x={160+i*400-6} y={140} width={12} height={380} fill={C.ink}/>)}
      <rect x={0} y={520} width={1920} height={560} fill="#060b14"/>
      {/* дабыл шамы */}
      <circle cx={960} cy={150} r={520} fill="url(#al)" opacity={blink*.35}/>
      <rect x={930} y={100} width={60} height={50} rx={10} fill={C.red} opacity={blink}/>
      {/* үстел + радио */}
      <rect x={160} y={800} width={1100} height={280} fill={C.ink}/>
      <g>
        <rect x={420} y={640} width={420} height={170} rx={14} fill="#0b1119" stroke="#1d2a3d" strokeWidth={4}/>
        <circle cx={500} cy={725} r={42} fill="#06090e" stroke="#2b3c55" strokeWidth={4}/>
        <circle cx={500} cy={725} r={26} fill="#0b1119"/><rect x={496} y={690} width={8} height={36} fill={C.red}/>
        {[0,1,2,3,4,5,6].map(i=><rect key={i} x={620+i*28} y={780-(8+Math.abs(Math.sin(f/4+i*1.3))*60)} width={16} height={8+Math.abs(Math.sin(f/4+i*1.3))*60} fill={C.red} opacity={.9}/>)}
        <rect x={600} y={668} width={210} height={14} fill={C.red} opacity={.7}/>
      </g>
      {[0,1,2,3].map(i=>{const p=((f/48)+i/4)%1;return <circle key={i} cx={630} cy={725} r={90+p*520} fill="none" stroke={C.red} strokeWidth={4} opacity={(1-p)*.5}/>;})}
      <Person x={1020} y={840+Math.sin(f/20)*3} h={430} eye="#fff" flip lean={Math.min(f/90,1)*7} armL={-8-Math.min(f/90,1)*45} armR={-6}/>
      <rect x={0} y={1040} width={1920} height={40} fill="#000"/>
    </svg>
  </AbsoluteFill>;
};
