import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate} from 'remotion';
import {C,Person} from '../lib';
export const S3:React.FC=()=>{
  const f=useCurrentFrame();
  const vx=960,vy=470;
  const fl=Math.sin(f/3)>0.55?.35:1;
  const shake=f>150?Math.sin(f*2.3)*(3+(f-150)*.05):0;
  const z=1+f*.0014;
  const feet=[...Array(9)].map((_,i)=>{const d=i/9;const y=vy+90+d*d*420+i*6;return {x:vx+(i%2?26:-26)*(.2+d*2.6)+Math.sin(i)*20,y,s:.15+d*d*1.5};});
  return <AbsoluteFill style={{background:'#04070d'}}>
    <svg width={1920} height={1080} style={{transform:`scale(${z})`,transformOrigin:`${vx}px ${vy}px`}}>
      <polygon points={`0,0 1920,0 ${vx+120},${vy-80} ${vx-120},${vy-80}`} fill="#070d17"/>
      <polygon points={`0,1080 1920,1080 ${vx+120},${vy+90} ${vx-120},${vy+90}`} fill="#0a121f"/>
      <polygon points={`0,0 ${vx-120},${vy-80} ${vx-120},${vy+90} 0,1080`} fill="#0b1626"/>
      <polygon points={`1920,0 ${vx+120},${vy-80} ${vx+120},${vy+90} 1920,1080`} fill="#0b1626"/>
      {/* ақырғы есік */}
      <g transform={`translate(${shake},0)`}>
        <rect x={vx-120} y={vy-80} width={240} height={170} fill="#050810"/>
        <rect x={vx-120} y={vy-80} width={240} height={170} fill="none" stroke={C.red} strokeWidth={5} opacity={.35+.4*Math.abs(Math.sin(f/6))}/>
        <rect x={vx-100} y={vy-60} width={200} height={150} fill="#0a0e18" stroke="#1d2a3d" strokeWidth={4}/>
        <circle cx={vx+70} cy={vy+20} r={7} fill="#2b3c55"/>
      </g>
      {/* шамдар */}
      {[0,1,2].map(i=>{const d=i/3;const y=vy-100-(1-d)*(1-d)*320;const w=40+(1-d)*(1-d)*120;return <rect key={i} x={vx-w/2} y={y} width={w} height={8+(1-d)*10} fill="#cfe1ff" opacity={fl*(.35+.15*i)}/>;})}
      {/* қан іздері */}
      {feet.map((p,i)=><ellipse key={i} cx={p.x} cy={p.y} rx={26*p.s+4} ry={11*p.s+2} fill="#8e0f0f" opacity={.85}/>)}
      <ellipse cx={vx-250} cy={vy+420} rx={260} ry={46} fill="#6e0a0a" opacity={.6}/>
      <Person x={vx-260} y={1040+Math.abs(Math.sin(f/7))*8} h={470} back armL={Math.sin(f/7)*14} armR={-Math.sin(f/7)*14} lean={Math.sin(f/7)*1.5}/>
    </svg>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 45%,transparent 30%,#000 100%)`}}/>
    <AbsoluteFill style={{background:C.red,opacity:interpolate(f,[148,152,160],[0,.18,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>
  </AbsoluteFill>;
};
