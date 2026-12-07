import React from "react";
import {AbsoluteFill} from "remotion";
import {Svg, Mascot, Person, Sub, Big, C, fontFamily} from "./ui";
import {Watch3D} from "./Watch3D";

export const Room: React.FC<{gray?: boolean}> = ({gray}) => (
  <g filter={gray ? "url(#gray)" : undefined}>
    <rect width="1920" height="700" fill="#CDBB9A" /><rect y="700" width="1920" height="380" fill="#9A6B3F" />
    <rect x="130" y="150" width="260" height="360" fill="#BFE3F5" stroke="#E86A3A" strokeWidth="14" />
    <polygon points="520,820 1400,820 1500,1000 420,1000" fill="#B5362B" /><polygon points="640,850 1280,850 1340,970 580,970" fill="none" stroke="#F6B330" strokeWidth="10" />
    <rect x="1180" y="300" width="400" height="260" fill="#26324A" /><rect x="1700" y="180" width="14" height="520" fill="#333" /><polygon points="1640,180 1774,180 1740,120 1674,120" fill="#EED9A0" />
    <rect x="620" y="520" width="480" height="190" rx="14" fill="#3C5A99" />
  </g>
);
export const Street: React.FC<{gray?: boolean; walk?: number; sat?: number}> = ({gray, walk = 0, sat}) => (
  <g filter={gray ? "url(#gray)" : undefined} style={sat !== undefined ? {filter: `saturate(${sat}) brightness(${0.85 + 0.15 * sat})`} : undefined}>
    <rect width="1920" height="1080" fill="#BCD4EC" />
    {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><rect x={i * 330 - 40} y={80 + (i % 3) * 60} width="300" height="640" fill={["#8FA3C7", "#7C93BD", "#A5B7D6"][i % 3]} />
      {Array.from({length: 18}).map((_, j) => <rect key={j} x={i * 330 + (j % 3) * 85} y={140 + (i % 3) * 60 + Math.floor(j / 3) * 95} width="55" height="60" fill="#DCEBFA" />)}</g>)}
    <rect y="720" width="1920" height="360" fill="#8D96A6" /><rect y="710" width="1920" height="26" fill="#B7BCC6" />
    <Person x={300 + walk} y={640} s={1.4} c="#5F8A6A" pose={20} /><Person x={620 + walk * 0.7} y={650} s={1.4} c="#7A6BA8" /><Person x={1380 - walk} y={640} s={1.4} c="#B88A4A" pose={25} /><Person x={1650 - walk * 0.8} y={650} s={1.4} c="#6B8FB8" />
  </g>
);
export const Class: React.FC<{gray?: boolean; board?: string}> = ({gray, board}) => (
  <g filter={gray ? "url(#gray)" : undefined}>
    <rect width="1920" height="720" fill="#6E8F86" /><rect y="720" width="1920" height="360" fill="#8E6A45" />
    <rect x="380" y="110" width="1160" height="420" rx="10" fill="#27423A" stroke="#B88A4A" strokeWidth="16" />
    {board && <text x="960" y="360" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="150" fill="#E8EEE9" opacity=".9">{board}</text>}
    {[240, 860, 1480].map(x => <g key={x}><rect x={x} y="760" width="360" height="40" fill="#B88A4A" /><rect x={x + 20} y="800" width="14" height="150" fill="#2B2B2B" /><rect x={x + 326} y="800" width="14" height="150" fill="#2B2B2B" /></g>)}
  </g>
);
const Dark = <g><rect width="1920" height="1080" fill="#0F1A33" /><circle cx="960" cy="520" r="620" fill="#1E3A8A" opacity=".45" /></g>;

export const KEYS: Record<string, () => React.ReactElement> = {
  S1a: () => <><Svg><Street gray /><Mascot x={960} y={470} s={0.55} mood="wow" armL={40} armR={-40} /></Svg></>,
  S1b: () => <><Svg bg="url(#og)"><rect width="1920" height="1080" fill="url(#og)" /><Mascot x={1560} y={720} s={0.42} /></Svg>
    <Big y={150} size={130} lines={[{t: "ЕГЕР СЕН"}, {t: "УАҚЫТТЫ"}, {t: "ТОҚТАТА АЛСАҢ ШЕ?", c: C.gold}]} /></>,
  S1c: () => <><Svg><Room gray /><Person x={420} y={470} s={2.1} c="#8E7AA6" pose={30} />
    <ellipse cx="1230" cy="330" rx="110" ry="30" fill="#8E4FA8" transform="rotate(-12 1230 330)" />{[0, 1, 2].map(i => <line key={i} x1={1380 + i * 40} y1={300 + i * 22} x2={1560 + i * 40} y2={290 + i * 22} stroke="#fff" strokeWidth="6" opacity=".6" />)}
    <Mascot x={1000} y={310} s={0.6} mood="wow" armL={50} armR={-50} /></Svg><Sub t="Ананың тәпішкесі маңдайыңа жеті сантиметр қалғанда тоқтап қалды." /></>,
  S2a: () => <><Svg>{Dark}</Svg><Watch3D rot={0.5} tilt={0.25} /><Sub t="Бір ғана батырмасы бар." /></>,
  S2b: () => <><Svg>{Dark}</Svg><Watch3D rot={-0.7} tilt={-0.2} /><Sub t="Сағатты сен кеше атаңның ескі сандығынан тапқансың." /></>,
  S3a: () => <><Svg><Street gray /><rect width="1920" height="1080" fill="#0F1A33" opacity=".25" /><Mascot x={1350} y={400} s={0.5} mood="smile" run armL={70} armR={-70} /></Svg>
    <div style={{position: "absolute", left: 420, top: 120, fontFamily, fontWeight: 800, fontSize: 420, color: C.gold, textShadow: "0 8px 0 rgba(0,0,0,.35)"}}>1</div><Sub t="Ал сен тоқтамайсың." /></>,
  S3b: () => <><Svg><Street gray /><line x1="880" y1="0" x2="880" y2="380" stroke="#fff" strokeWidth="4" /><line x1="1010" y1="0" x2="1010" y2="400" stroke="#fff" strokeWidth="4" />
    <Person x={940} y={430} s={1.8} c="#6B8FB8" pose={55} /><Mascot x={1450} y={430} s={0.45} /></Svg>
    <Big y={150} size={330} lines={[{t: "2", c: C.gold}]} /><Sub t="Тоқтаған адамды қуыршақ сияқты қозғауға болады." /></>,
  S4a: () => <><Svg><Class /><rect x="700" y="640" width="520" height="130" rx="10" fill="#FFFFFF" /><g stroke="#8AA0C9" strokeWidth="5">{[670, 700, 730].map(y => <line key={y} x1="730" y1={y} x2="1190" y2={y} />)}</g>
    <Mascot x={960} y={330} s={0.42} mood="smile" armL={-10} armR={-100} /></Svg><Sub t="Сен батырманы бастың да, үздік оқитын Мадинаның дәптеріне барып, бәрін көшіріп алдың." /></>,
  S4b: () => <><Svg><rect width="1920" height="1080" fill="#1F2A44" />{Array.from({length: 160}).map((_, i) => <circle key={i} cx={(i * 97) % 1920} cy={40 + ((i * 53) % 380)} r="7" fill={["#F6B330", "#fff", "#E8590C", "#6FA8F5"][i % 4]} />)}
    <rect y="480" width="1920" height="600" fill="#2E9E4F" />{[0, 1, 2, 3].map(i => <rect key={i} y={480 + i * 150} width="1920" height="75" fill="#3AB05C" />)}
    <rect x="680" y="300" width="560" height="170" rx="12" fill="#101828" /><text x="960" y="435" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="130" fill={C.gold}>7 : 0</text>
    <circle cx="560" cy="700" r="34" fill="#fff" /><Mascot x={1250} y={440} s={0.42} run armL={70} armR={-70} /></Svg><Sub t="Қазақстан — Бразилия." /></>,
  S4c: () => <><Svg><rect width="1920" height="1080" fill="#D8D2C4" /><rect y="760" width="1920" height="320" fill="#7C6A55" />{[180, 520, 1400, 1740].map(x => <rect key={x} x={x} y="60" width="80" height="700" fill="#EFE9DA" />)}
    <path d="M730 780 L730 240 Q960 130 1190 240 L1190 780 Z" fill="#7A1F2B" /><rect x="700" y="700" width="520" height="130" rx="14" fill="#5C141E" /><Mascot x={960} y={470} s={0.3} mood="smile" armL={20} armR={-20} /></Svg><Sub t="Сосын Ақордаға кіріп, ең үлкен орындыққа отырдың." /></>,
  S5a: () => <><Svg><Class gray board="ТОҚТАТ" /><Mascot x={960} y={560} s={0.4} mood="sad" armL={10} armR={-10} /></Svg><Sub t="Ешкім жауап бермейді." /></>,
  S5b: () => <><Svg><Street gray /><g filter="url(#gray)">{[260, 700, 1140, 1580].map(x => <rect key={x} x={x} y="470" width="120" height="250" fill="#3B4A5E" />)}</g><rect width="1920" height="1080" fill="#0F1A33" opacity=".35" /><Mascot x={960} y={480} s={0.4} mood="sad" /></Svg><Sub t="Тоқтаған әлемде жабық есік жоқ." /></>,
  S6a: () => <><Svg>{Dark}</Svg><Watch3D rot={0.9} tilt={1.0} /><Sub t="Сағат қолыңнан ұшып, еденге түсті." /></>,
  S6b: () => <><Svg><Room /><rect width="1920" height="1080" fill="#FFD36A" opacity=".18" /><polygon points="130,150 390,150 900,1000 420,1000" fill="#FFF3C4" opacity=".28" /><Mascot x={1000} y={320} s={0.58} mood="smile" armL={150} armR={-150} /></Svg><Sub t="Әлем үшін бір секунд өтті." /></>,
  S7: () => <><Svg bg="url(#og)"><rect width="1920" height="1080" fill="url(#og)" /><Mascot x={960} y={520} s={0.55} /></Svg><Big y={120} size={90} lines={[{t: "ЕГЕР СЕН УАҚЫТТЫ"}, {t: "ТОҚТАТА АЛСАҢ ШЕ?", c: C.gold}]} /></>,
  FONT: () => <AbsoluteFill style={{background: C.orange, justifyContent: "center", alignItems: "center", fontFamily, fontWeight: 800, fontSize: 88, color: "#fff"}}>Әә Ғғ Ққ Ңң Өө Ұұ Үү Һһ Іі ₸ 15 000</AbsoluteFill>,
};
export const Key: React.FC<{k: string}> = ({k}) => <AbsoluteFill>{(KEYS[k] ?? KEYS.S1a)()}</AbsoluteFill>;
