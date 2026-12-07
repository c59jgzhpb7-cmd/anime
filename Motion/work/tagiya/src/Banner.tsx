import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "./theme";
import { Mascot } from "./Mascot";

// YouTube-баннер 2560×1440. Безопасная зона (видна везде): 1546×423 по центру → x 507–2053, y 508–931.
export const Banner: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(135deg, ${C.orangeA}, ${C.orangeB})`, overflow: "hidden" }}>
    {/* фон: мягкие круги — виден только на широких экранах */}
    {[
      { x: 150, y: 300, r: 260, o: 0.08 },
      { x: 2380, y: 1150, r: 330, o: 0.08 },
      { x: 2300, y: 220, r: 140, o: 0.1 },
      { x: 330, y: 1180, r: 170, o: 0.1 },
    ].map((c, i) => (
      <div key={i} style={{ position: "absolute", left: c.x - c.r, top: c.y - c.r, width: c.r * 2, height: c.r * 2, borderRadius: "50%", background: C.cream, opacity: c.o }} />
    ))}
    {/* маскот в безопасной зоне */}
    <div style={{ position: "absolute", left: 655, top: 530, transform: "translateX(-50%)", transformOrigin: "50% 0" }}>
      <Mascot size={250} />
    </div>
    {/* название и слоган */}
    <div style={{ position: "absolute", left: 850, top: 548, fontFamily: FONT, fontWeight: 900, fontSize: 190, lineHeight: 1, color: C.white, textShadow: "0 9px 0 rgba(0,0,0,0.18)", whiteSpace: "nowrap" }}>
      ТАҚИЯ <span style={{ color: C.gold }}>ШЕ?</span>
    </div>
    <div style={{ position: "absolute", left: 856, top: 770, fontFamily: FONT, fontWeight: 800, fontSize: 70, color: C.cream, textShadow: "0 5px 0 rgba(0,0,0,0.18)", whiteSpace: "nowrap" }}>
      Сұрақ қой. Жауап тап.
    </div>
  </AbsoluteFill>
);
