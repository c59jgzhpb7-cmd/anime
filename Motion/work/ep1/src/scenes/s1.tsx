import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate} from 'remotion';
import {C,Person,wave} from '../lib';
export const S1:React.FC=()=>{
  const f=useCurrentFrame();
  const z=1+f*0.0006;
  const tIn=interpolate(f,[4,28],[0,1],{extrapolateRight:'clamp',extrapolateLeft:'clamp'});
  const tOut=interpolate(f,[120,150],[1,0],{extrapolateRight:'clamp',extrapolateLeft:'clamp'});
  const bob=Math.sin(f/22)*6;
  return <AbsoluteFill style={{background:`linear-gradient(#050A14 0%,#12203A 45%,#5a1410 68%,#c6301d 74%)`}}>
    <svg width={1920} height={1080} style={{transform:`scale(${z})`,transformOrigin:'960px 700px'}}>
      <defs><radialGradient id="g1"><stop offset="0" stopColor="#ff5a2a" stopOpacity=".85"/><stop offset="1" stopColor="#ff5a2a" stopOpacity="0"/></radialGradient></defs>
      <ellipse cx={1250} cy={740} rx={760} ry={260} fill="url(#g1)"/>
      {[...Array(40)].map((_,i)=><circle key={i} cx={(i*337)%1920} cy={(i*149)%420} r={1+(i%3)*.6} fill="#fff" opacity={.25+(i%4)*.12}/>)}
      {wave(1920,10,140,f/30,760,'#1a0d12')}
      <g transform={`translate(0,${bob}) rotate(${Math.sin(f/40)*.8} 900 800)`}>
        <path d="M520,790 L1330,790 L1250,880 L610,880 Z" fill={C.ink}/>
        <rect x={760} y={700} width={250} height={90} fill={C.ink}/><rect x={820} y={640} width={130} height={62} fill={C.ink}/>
        <rect x={1060} y={690} width={46} height={100} fill={C.ink}/><rect x={650} y={600} width={10} height={190} fill={C.ink}/>
        <rect x={780} y={715} width={26} height={20} fill="#ffb84a" opacity={.8}/><rect x={830} y={715} width={26} height={20} fill="#ffb84a" opacity={.5}/>
        <rect x={840} y={660} width={28} height={22} fill="#ff3b30" opacity={.9}/>
        <Person x={1180} y={792} h={92} eye="#fff" armR={-10+Math.sin(f/18)*10} armL={10}/>
      </g>
      {wave(1920,16,90,f/18,850,'#080810')}
      {wave(1920,22,70,f/12+2,935,C.ink)}
    </svg>
    <AbsoluteFill style={{justifyContent:'center',alignItems:'center',opacity:tIn*tOut,transform:`scale(${.92+tIn*.08+f*.0008})`}}>
      <div style={{fontSize:210,fontWeight:900,letterSpacing:'.04em',color:C.white,textShadow:'0 0 60px rgba(229,37,29,.8),0 8px 30px #000',marginTop:-260}}>АҚЫРЗАМАН</div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
