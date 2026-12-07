import { loadFont } from "@remotion/google-fonts/Nunito";

// Казахша әріптер үшін cyrillic-ext міндетті
const { fontFamily } = loadFont("normal", {
  weights: ["800", "900"],
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

export const FONT = fontFamily;
export const C = {
  orangeA: "#FF8A1F",
  orangeB: "#E8590C",
  dark: "#2B2B2B",
  cream: "#FFF1D6",
  gold: "#F5B82E",
  blue: "#1E3A8A",
  ink: "#1B1B1B",
  white: "#FFFFFF",
};
export const FPS = 30;
export const W = 1920;
export const H = 1080;
