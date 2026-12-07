import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate} from 'remotion';
import {C,Person} from '../lib';
const Fight:React.FC<{x:number;y:number;w:number;h:number;f:number;k:number}>=({x,y,w,h,f,k})=>{
  const ph=(f/14+k*.37)%1; // соққы циклі
  const hit=ph>.55&&ph<.75;
  const lunge=Math.sin(Math.min(ph/.55,1)*Math.PI/2)*(ph<.75?1:0)*w*.16;
  const recoil=hit?(ph-.55)/.2*w*.07:0;
  const arm=ph<.55?-30-ph*140:-110+(ph-.55)*300;
  const fall=ph>.75?Math.min((ph-.75)*60,18):0;
  const ax=x+w*.3+lunge, bx=x+w*.7+recoil;
  return <g>
    <rect x={x} y={y} width={w} height={h} fill="#2a0a0c"/>
    <rect x={x} y={y} width={w} height={h} fill="#ff2a1d" opacity={.12+.1*Math.sin(f/5+k)+(hit?.25:0)}/>
    <Person x={ax} y={y+h-4} h={h*.78} eye="#fff" lean={lunge/w*40} armR={arm} armL={30} fill="#000"/>
    <Person x={bx} y={y+h-4} h={h*.72} eye={C.red} flip lean={-recoil/w*100+fall} armR={-20-recoil} armL={40+Math.sin(f/3+k)*20} fill="#000"/>
    {hit&&<polygon points={`${x+w*.5},${y+h*.38} ${x+w*.54},${y+h*.3} ${x+w*.58},${y+h*.38} ${x+w*.66},${y+h*.4} ${x+w*.58},${y+h*.46} ${x+w*.54},${y+h*.56} ${x+w*.5},${y+h*.46} ${x+w*.42},${y+h*.4}`} fill="#ffd0c8"/>}
    {[...Array(4)].map((_,i)=><rect key={i} x={x} y={y+((f*7+i*70+k*30)%h)} width={w} height={2} fill="#fff" opacity={.05}/>)}
  </g>;
};
export const S4:React.FC=()=>{
  const f=useCurrentFrame();
  const z=1+f*.0004;
  const black=interpolate(f,[238,250],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const shake=f>100&&f<238?Math.sin(f*3.1)*3:0;
  const point=f>20&&f<110?-125+Math.sin(f/4)*6:-5;
  const lean=interpolate(f,[120,200],[0,10],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const flick=f>228&&f<248&&f%4<2?.4:1;
  return <AbsoluteFill style={{background:'#04070d'}}>
    <svg width={1920} height={1080} style={{transform:`scale(${z}) translate(${shake},${-shake/2})`,transformOrigin:'960px 420px'}}>
      <rect x={0} y={0} width={1920} height={1080} fill="#060b14"/>
      <g opacity={flick}>
      {[0,1,2].map(c=>[0,1].map(r=><g key={c+'-'+r}>
        <rect x={290+c*450-8} y={110+r*300-8} width={436} height={276} fill="#0b1626" stroke="#1d2a3d" strokeWidth={4}/>
        <Fight x={290+c*450} y={110+r*300} w={420} h={260} f={f} k={c+r*3}/>
      </g>))}</g>
      <rect x={0} y={760} width={1920} height={320} fill={C.ink}/>
      <Person x={430} y={1040} h={560} cap eye="#fff" armR={point} armL={6}/>
      <Person x={1500} y={1040} h={620} eye="#fff" flip lean={lean} armL={-4+lean*3} armR={-6}/>
    </svg>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 40%,transparent 35%,#000 100%)`}}/>
    <AbsoluteFill style={{background:'#000',opacity:black}}/>
  </AbsoluteFill>;
};
