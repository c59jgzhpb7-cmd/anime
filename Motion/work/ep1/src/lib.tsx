import React,{useEffect,useState} from 'react';
import {AbsoluteFill,continueRender,delayRender,staticFile,useCurrentFrame,interpolate} from 'remotion';
export const C={bg:'#050A14',deep:'#0E1B33',red:'#E5251D',white:'#F4F6FA',ink:'#02050B'};
export const FPS=30;

export const FontGate:React.FC<{children:React.ReactNode}>=({children})=>{
  const [h]=useState(()=>delayRender('font'));
  useEffect(()=>{const f=new FontFace('M',`url(${staticFile('Montserrat.ttf')})`,{weight:'100 900'});
    f.load().then(()=>{document.fonts.add(f);continueRender(h);});},[h]);
  return <AbsoluteFill style={{fontFamily:'M'}}>{children}</AbsoluteFill>;
};

// Силуэт: (x,y) — аяқ тұсы, h — биіктік
export const Person:React.FC<{x:number;y:number;h:number;eye?:string;glow?:string;cap?:boolean;lean?:number;flip?:boolean;back?:boolean;fill?:string;armL?:number;armR?:number}>=
({x,y,h,eye='#fff',glow,cap,lean=0,flip,back,fill='#02050B',armL=8,armR=-8})=>(
  <g transform={`translate(${x},${y}) scale(${(flip?-1:1)*h/300},${h/300}) rotate(${lean})`}>
    <path d="M-60,0 L-54,-165 Q-52,-206 -20,-210 L20,-210 Q52,-206 54,-165 L60,0 Z" fill={fill}/>
    <g transform={`translate(-52,-190) rotate(${armL})`}><path d="M-14,0 L-34,125 L-14,130 L12,20 Z" fill={fill}/></g>
    <g transform={`translate(52,-190) rotate(${armR})`}><path d="M14,0 L34,125 L14,130 L-12,20 Z" fill={fill}/></g>
    <circle cx={0} cy={-255} r={34} fill={fill}/>
    {cap&&<path d="M-38,-262 Q0,-310 38,-262 L52,-258 L-52,-258 Z" fill={fill}/>}
    {!back&&<>
      <ellipse cx={-12} cy={-256} rx={6} ry={4.6} fill={eye}/>
      <ellipse cx={12} cy={-256} rx={6} ry={4.6} fill={eye}/>
      {glow&&<><ellipse cx={-12} cy={-256} rx={11} ry={8} fill={glow} opacity={.5}/><ellipse cx={12} cy={-256} rx={11} ry={8} fill={glow} opacity={.5}/></>}
    </>}
  </g>
);

export type Cap={a:number;b:number;t:string};
export const caps:Cap[]=[
{a:0.1,b:2.24,t:'Ақырзаман мұхит ортасында басталды.'},
{a:2.79,b:4.55,t:'Менің атым — *Алекс Волков*.'},
{a:4.96,b:6.34,t:'Мен кеменің механигімін.'},
{a:7.03,b:9.8,t:'Бір түнде радиодан қорқынышты хабар естілді:'},
{a:10.32,b:13.39,t:'— *Ешкімді* бортқа алмаңдар!'},
{a:14.01,b:17.2,t:'Жағаға *жақындамаңдар!*'},
{a:17.71,b:18.66,t:'Бірнеше минуттан кейін төменгі палубадан айқай шықты.'},
{a:19.16,b:20.95,t:'Мен жүгіріп бардым.'},
{a:21.52,b:23.83,t:'Дәлізде *қан* іздері жатты.'},
{a:24.42,b:25.94,t:'Ал есіктің ар жағынан біреу соққылап тұрды.'},
{a:26.36,b:26.84,t:'Кенет капитан хабарласты:'},
{a:27.15,b:28.02,t:'— *Алекс!* Тез көпірге кел!'},
{a:28.49,b:32.33,t:'Монитордан экипаж мүшелерінің бір-біріне *шабуыл* жасап жатқанын көрдім.'},
{a:32.87,b:34.75,t:'Сол сәтте жарық сөніп қалды.'},
{a:35.36,b:36.91,t:'Радиодан бір дауыс естілді:'},
{a:37.49,b:39.69,t:'— Алекс… *төменге түспе…*'},
{a:40.23,b:41.65,t:'Мен бұл дауысты таныдым.'},
{a:42.22,b:45.57,t:'Бұл — үш күн бұрын теңізге жоғалып кеткен *інім* еді.'},
{a:46.32,b:48.15,t:'Кенет көпірдің есігі ашылды.'},
{a:48.77,b:51.03,t:'Ал табалдырықта менің інім тұрды…'},
{a:51.89,b:54.32,t:'Бірақ ол енді *адам емес* еді.'},
{a:55.48,b:57.47,t:'Жалғасы келесі бөлімде…'},
];
export const Subs:React.FC=()=>{
  const f=useCurrentFrame();const t=f/FPS;
  const c=caps.find(c=>t>=c.a&&t<c.b+0.3);
  if(!c) return null;
  const o=interpolate(t,[c.a,c.a+0.12],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const parts=c.t.split('*');
  return <div style={{position:'absolute',left:140,right:140,bottom:86,textAlign:'center',opacity:o,transform:`translateY(${(1-o)*14}px)`}}>
    <span style={{fontSize:58,fontWeight:800,lineHeight:1.2,color:C.white,textShadow:'0 4px 18px #000,0 0 6px #000'}}>
      {parts.map((p,i)=>i%2?<span key={i} style={{color:C.red,textShadow:'0 0 24px rgba(229,37,29,.6),0 4px 12px #000'}}>{p}</span>:p)}
    </span></div>;
};
export const useLocal=()=>useCurrentFrame();
export const wave=(w:number,amp:number,len:number,ph:number,y0:number,fill:string)=>{
  let d=`M0,1080 L0,${y0}`;
  for(let x=0;x<=w;x+=40) d+=` L${x},${y0+Math.sin(x/len+ph)*amp}`;
  return <path d={d+` L${w},1080 Z`} fill={fill}/>;
};
