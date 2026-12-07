import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "./theme";

export const FontTest: React.FC = () => (
  <AbsoluteFill style={{ background: C.orangeA, alignItems: "center", justifyContent: "center", gap: 40 }}>
    {[900, 800].map((w) => (
      <div key={w} style={{ fontFamily: FONT, fontWeight: w, fontSize: 110, color: C.white }}>
        Әә Ғғ Ққ Ңң Өө Ұұ Үү Һһ Іі ₸ 15 000
      </div>
    ))}
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 110, color: C.dark }}>
      ТАҚИЯ ШЕ? Сұрақ қой.
    </div>
  </AbsoluteFill>
);
