import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "./theme";
import { Mascot } from "./Mascot";

// Аватар 800×800: YouTube обрезает по кругу — голова и тақия внутри круга.
export const Avatar: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(135deg, ${C.orangeA}, ${C.orangeB})`, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 400, top: 40, transform: "translateX(-50%)" }}>
      <Mascot size={640} />
    </div>
  </AbsoluteFill>
);
