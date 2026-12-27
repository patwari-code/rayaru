// Apple Human Interface–style design tokens, with light and dark palettes.
import { useColorScheme } from "react-native";

const light = {
  bg: "#F2F2F7", // systemGroupedBackground
  card: "#FFFFFF", // secondarySystemGroupedBackground
  fill: "rgba(118,118,128,0.12)", // tertiarySystemFill
  label: "#000000",
  secondary: "rgba(60,60,67,0.6)",
  tertiary: "rgba(60,60,67,0.3)",
  separator: "rgba(60,60,67,0.18)",
  tint: "#5856D6", // systemIndigo
  tintSoft: "rgba(88,86,214,0.12)",
  green: "#34C759",
  red: "#FF3B30",
  orange: "#FF9500",
  shadow: "#1C1A4A",
};

const dark = {
  bg: "#000000",
  card: "#1C1C1E",
  fill: "rgba(118,118,128,0.24)",
  label: "#FFFFFF",
  secondary: "rgba(235,235,245,0.6)",
  tertiary: "rgba(235,235,245,0.3)",
  separator: "rgba(84,84,88,0.6)",
  tint: "#5E5CE6",
  tintSoft: "rgba(94,92,230,0.22)",
  green: "#30D158",
  red: "#FF453A",
  orange: "#FF9F0A",
  shadow: "#000000",
};

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  return { c: isDark ? dark : light, isDark };
}

// Apple's text styles (size / line height / weight)
export const type = {
  largeTitle: { fontSize: 34, lineHeight: 41, fontWeight: "700", letterSpacing: 0.37 },
  title1: { fontSize: 28, lineHeight: 34, fontWeight: "700", letterSpacing: 0.36 },
  title2: { fontSize: 22, lineHeight: 28, fontWeight: "700", letterSpacing: 0.35 },
  title3: { fontSize: 20, lineHeight: 25, fontWeight: "600", letterSpacing: 0.38 },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: "600", letterSpacing: -0.41 },
  body: { fontSize: 17, lineHeight: 24, fontWeight: "400", letterSpacing: -0.41 },
  callout: { fontSize: 16, lineHeight: 21, fontWeight: "400", letterSpacing: -0.32 },
  subhead: { fontSize: 15, lineHeight: 20, fontWeight: "400", letterSpacing: -0.24 },
  footnote: { fontSize: 13, lineHeight: 18, fontWeight: "400", letterSpacing: -0.08 },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: "400" },
};

// Vivid accent pairs for topic tiles (Apple system colors).
const ACCENTS = [
  ["#0A84FF", "#5AC8FA"], // blue
  ["#5856D6", "#AF52DE"], // indigo → purple
  ["#FF2D55", "#FF6482"], // pink
  ["#FF9500", "#FFCC00"], // orange → yellow
  ["#30B0C7", "#64D2FF"], // teal
  ["#34C759", "#A2E85B"], // green
  ["#AF52DE", "#DA8FFF"], // purple
  ["#FF3B30", "#FF9500"], // red → orange
];

export function accentFor(name = "") {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return ACCENTS[h % ACCENTS.length];
}

export const withAlpha = (hex, alpha) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
};
