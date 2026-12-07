import {AbsoluteFill} from "remotion";
import {loadFont} from "@remotion/google-fonts/Montserrat";
const {fontFamily} = loadFont("normal", {weights: ["800"], subsets: ["latin", "cyrillic", "cyrillic-ext"]});
export const Test = () => (
  <AbsoluteFill style={{background: "#f97316", justifyContent: "center", alignItems: "center", fontFamily, fontWeight: 800, fontSize: 90, color: "#fff"}}>
    Әә Ғғ Ққ Ңң Өө Ұұ Үү Һһ Іі ₸ 15 000
  </AbsoluteFill>
);
