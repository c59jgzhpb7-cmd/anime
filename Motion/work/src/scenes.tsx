import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Arrow, Bg, Bubble, C, Caption, Card, Heading, Person, Pop, usePop} from './theme';

// 1 — intro: 3D-looking title (CSS 3D, layered extrusion)
export const S1: React.FC = () => {
  const f = useCurrentFrame();
  const p = usePop(0, 18);
  const rot = interpolate(f, [0, 120], [-35, 12], {extrapolateRight: 'clamp'});
  const layers = Array.from({length: 14}, (_, i) => i);
  return (
    <Bg>
      <Bubble x={200} y={160} delay={10} />
      <Bubble x={1500} y={230} delay={18} size={150} />
      <Bubble x={150} y={420} delay={26} size={110} />
      <Bubble x={1650} y={500} delay={34} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', perspective: 1400}}>
        <div style={{position: 'relative', transformStyle: 'preserve-3d', transform: `rotateY(${rot}deg) rotateX(8deg) scale(${0.7 + 0.3 * p})`, opacity: p}}>
          {layers.map((i) => (
            <div key={i} style={{position: i === 0 ? 'relative' : 'absolute', left: 0, top: 0, transform: `translateZ(${-i * 5}px)`, fontSize: 150, fontWeight: 800, color: i === 0 ? C.white : C.gold, whiteSpace: 'nowrap', opacity: i === 0 ? 1 : 0.9}}>
              Коммуникация
            </div>
          ))}
        </div>
      </AbsoluteFill>
      <Pop delay={60} style={{position: 'absolute', left: 0, right: 0, bottom: 270, textAlign: 'center', fontSize: 48, fontWeight: 500, color: C.soft}}>Компанияны басқарудағы коммуникация</Pop>
      <Pop delay={90} style={{position: 'absolute', left: 0, right: 0, bottom: 190, textAlign: 'center', fontSize: 40, fontWeight: 700, color: C.gold}}>Есімхан</Pop>
    </Bg>
  );
};

// 2 — concept
export const S2: React.FC = () => (
  <Bg>
    <Heading>Коммуникация</Heading>
    <Person x={260} y={420} s={1.7} delay={10} />
    {[0, 1, 2, 3].map((i) => <Person key={i} x={1000 + i * 180} y={520 + (i % 2) * 40} delay={20 + i * 8} color={C.soft} />)}
    <Bubble x={520} y={360} delay={40} label="…" />
    <Bubble x={780} y={430} delay={55} label="✓" size={120} />
    <Arrow x={470} y={600} w={440} delay={45} />
    <Caption delay={70}>ақпарат алмасу + өзара түсіністік</Caption>
  </Bg>
);

// 3 — purpose & types
export const S3: React.FC = () => (
  <Bg>
    <Heading>Коммуникацияның мақсаты</Heading>
    <Card x={120} y={330} w={500} h={230} delay={10}>Ақпарат жеткізу</Card>
    <Card x={710} y={330} w={500} h={230} delay={30}>Сенім қалыптастыру</Card>
    <Card x={1300} y={330} w={500} h={230} delay={50}>Тиімді жұмыс</Card>
    <Card x={320} y={650} w={560} h={200} delay={90} accent>Ішкі</Card>
    <Card x={1040} y={650} w={560} h={200} delay={110} accent>Сыртқы</Card>
  </Bg>
);

// 4 — campaign planning board
export const S4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg>
      <Heading>Коммуникациялық науқан</Heading>
      <Pop delay={10} style={{position: 'absolute', left: 260, top: 300, width: 1400, height: 600}}>
        <div style={{width: '100%', height: '100%', borderRadius: 32, border: `3px solid ${C.gold}`, background: 'rgba(245,185,58,0.08)', boxShadow: `0 0 80px rgba(245,185,58,${0.25 + 0.1 * Math.sin(f / 10)})`, position: 'relative', overflow: 'hidden'}}>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 60, top: 70 + i * 100, height: 46, width: 300 + ((i * 190) % 700), marginLeft: i * 90, borderRadius: 23, background: i % 2 ? C.soft : C.gold, opacity: 0.9, transform: `scaleX(${Math.min(1, Math.max(0, (f - 30 - i * 12) / 20))})`, transformOrigin: 'left'}} />)}
          <div style={{position: 'absolute', left: 0, right: 0, height: 4, background: C.white, opacity: 0.5, top: (f * 6) % 600}} />
        </div>
      </Pop>
      <Caption delay={90}>жоспар · кесте · жарнама</Caption>
    </Bg>
  );
};

// 5 — six planning stages
const steps5 = ['Жағдайды талдау', 'Мақсат қою', 'Аудиторияны анықтау', 'Стратегия әзірлеу', 'Іске асыру', 'Нәтижені бағалау'];
export const S5: React.FC = () => (
  <Bg>
    <Heading>Жоспарлау кезеңдері</Heading>
    <div style={{position: 'absolute', left: 150, top: 500, width: 1620, height: 8, background: 'rgba(255,255,255,0.2)'}} />
    {steps5.map((s, i) => (
      <React.Fragment key={s}>
        <Card x={90 + i * 280} y={i % 2 ? 640 : 330} w={260} h={170} delay={20 + i * 25} accent={i === 5}>
          <div style={{fontSize: 30, opacity: 0.7}}>{i + 1}</div>
          <div style={{fontSize: 28, lineHeight: 1.15}}>{s}</div>
        </Card>
        <Pop delay={20 + i * 25} style={{position: 'absolute', left: 205 + i * 280, top: 484}}>
          <div style={{width: 40, height: 40, borderRadius: 20, background: C.gold}} />
        </Pop>
      </React.Fragment>
    ))}
  </Bg>
);

// 6 — communication process
const nodes6 = ['Жіберуші', 'Хабарлама', 'Арна', 'Қабылдаушы'];
export const S6: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f % 90) / 90;
  return (
    <Bg>
      <Heading>Коммуникация процесі</Heading>
      {nodes6.map((n, i) => (
        <React.Fragment key={n}>
          <Pop delay={15 + i * 25} style={{position: 'absolute', left: 120 + i * 440, top: 380}}>
            <div style={{width: 260, height: 260, borderRadius: 130, background: `radial-gradient(circle at 35% 30%, #fff, ${i % 2 ? C.gold : C.soft} 45%, ${C.bg2})`, boxShadow: '0 30px 60px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.bg1, fontSize: 30, fontWeight: 800, textAlign: 'center'}}>{n}</div>
          </Pop>
          {i < 3 && <Arrow x={395 + i * 440} y={506} w={150} delay={30 + i * 25} />}
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 250 + t * 1320, top: 490, width: 36, height: 36, borderRadius: 18, background: C.white, boxShadow: `0 0 30px ${C.gold}`}} />
      <Pop delay={140} style={{position: 'absolute', left: 300, top: 780, width: 1320, textAlign: 'center', fontSize: 44, fontWeight: 700, color: C.gold}}>← Кері байланыс</Pop>
    </Bg>
  );
};

// 7 — target audience groups
const groups7 = ['Студенттер', 'Бизнес', 'Отбасы', 'Сатып алушылар'];
export const S7: React.FC = () => (
  <Bg>
    <Heading>Мақсатты аудитория</Heading>
    {groups7.map((g, i) => (
      <Card key={g} x={100 + i * 440} y={340} w={400} h={480} delay={15 + i * 25}>
        <svg width="150" height="190" viewBox="0 0 120 150"><circle cx="60" cy="38" r="28" fill={C.gold} /><path d="M8 148 C8 98 112 98 112 148 Z" fill={C.gold} opacity="0.85" /></svg>
        <div style={{fontSize: 38}}>{g}</div>
      </Card>
    ))}
  </Bg>
);

// 8 — segmentation panels
const seg8 = [['Географиялық', 'қала · аймақ'], ['Демографиялық', 'жас · жыныс'], ['Психографиялық', 'қызығушылық'], ['Мінез-құлықтық', 'сатып алу әдеті']];
export const S8: React.FC = () => (
  <Bg>
    <Heading>Аудиторияны сегменттеу</Heading>
    {seg8.map(([a, b], i) => (
      <Card key={a} x={110 + (i % 2) * 880} y={330 + Math.floor(i / 2) * 330} w={820} h={290} delay={15 + i * 25} accent={i === 0}>
        <div style={{fontSize: 52, fontWeight: 800}}>{a}</div>
        <div style={{fontSize: 34, opacity: 0.75, fontWeight: 500}}>{b}</div>
      </Card>
    ))}
  </Bg>
);

// 9 — strategy
const tl9 = ['Бағыт', 'Аудитория', 'Хабарлама', 'Арналар', 'Нәтиже'];
export const S9: React.FC = () => (
  <Bg>
    <Heading size={64}>Коммуникациялық стратегия</Heading>
    <Caption delay={10}>ұзақ мерзімді жоспар</Caption>
    <div style={{position: 'absolute', left: 160, top: 560, width: 1600, height: 8, background: C.gold, borderRadius: 4}} />
    {tl9.map((s, i) => (
      <Pop key={s} delay={20 + i * 22} style={{position: 'absolute', left: 120 + i * 360, top: i % 2 ? 610 : 440, width: 300, textAlign: 'center', fontSize: 40, fontWeight: 700}}>
        {s}
        <div style={{width: 24, height: 24, borderRadius: 12, background: C.white, margin: '10px auto', position: 'absolute', left: 138, top: i % 2 ? -62 : 70}} />
      </Pop>
    ))}
  </Bg>
);

// 10 — message
const props10 = ['Нақты', 'Қысқа', 'Түсінікті', 'Сенімді', 'Қызықты'];
export const S10: React.FC = () => (
  <Bg>
    <Heading>Коммуникациялық хабарлама</Heading>
    <Pop delay={10} style={{position: 'absolute', left: 1100, top: 300, width: 700, height: 440}}>
      <div style={{width: '100%', height: '100%', borderRadius: 32, background: `linear-gradient(135deg, ${C.gold}, #ffdf91)`, color: C.bg1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, fontWeight: 800, textAlign: 'center', boxShadow: '0 30px 70px rgba(0,0,0,0.45)', transform: 'rotate(2deg)'}}>Сіздің<br />слоганыңыз</div>
    </Pop>
    {props10.map((s, i) => (
      <Pop key={s} delay={25 + i * 18} style={{position: 'absolute', left: 120, top: 310 + i * 100, fontSize: 56, fontWeight: 700}}>
        <span style={{color: C.gold}}>✓ </span>{s}
      </Pop>
    ))}
  </Bg>
);

// 11 — channels
const ch11 = ['Әлеуметтік желілер', 'Теледидар', 'Радио', 'Сайттар', 'Тікелей кездесу'];
export const S11: React.FC = () => (
  <Bg>
    <Heading>Коммуникация арналары</Heading>
    {ch11.map((s, i) => (
      <Card key={s} x={90 + i * 355} y={i % 2 ? 600 : 360} w={330} h={240} delay={15 + i * 20} accent={i === 0}>
        <div style={{fontSize: 34}}>{s}</div>
      </Card>
    ))}
  </Bg>
);

// 12 — conclusion collage
export const S12: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = Array.from({length: 11});
  return (
    <Bg>
      {tiles.map((_, i) => {
        const x = 100 + (i % 4) * 450;
        const y = 80 + Math.floor(i / 4) * 330;
        const k = interpolate(f, [i * 6, i * 6 + 25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 400, height: 280, borderRadius: 24, background: i % 3 === 0 ? C.gold : C.card, border: '2px solid rgba(255,255,255,0.18)', opacity: k * 0.55, transform: `scale(${0.7 + 0.3 * k}) rotate(${(i - 5) * 1.5}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, fontWeight: 800, color: i % 3 === 0 ? C.bg1 : C.soft}}>{i + 1}</div>
        );
      })}
      <Pop delay={90} style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center'}}>
        <div style={{display: 'inline-block', padding: '30px 80px', borderRadius: 40, background: C.bg1, border: `4px solid ${C.gold}`, fontSize: 96, fontWeight: 800, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>Назарларыңызға рақмет!</div>
      </Pop>
    </Bg>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
