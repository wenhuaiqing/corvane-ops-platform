import { createContext, useContext, useEffect, useState } from "react";

// Corvane Constructions' palette. Corvane is a fictional builder; the colours
// were designed for this demo (site steel, hi-vis orange), not taken from any
// real company.
//
//   ink    #16212B   chrome: sidebar, hero tiles, primary buttons
//   hi-vis #F2711C   the logo's marker; brand accents - active nav, card
//                    rules, button hover. Chrome only: never the only signal
//                    of a status, and badges always carry their label.
//   steel  #1D5C87   links, controls and the first chart series (7.2:1 on white)
//   violet #5847C9   anything the AI produced, so "the model said this" is
//                    never confused with "the data says this"

export const light = {
  name: "light",
  bg: "#F4F3F0",
  surface: "#FFFFFF",
  surfaceRaised: "#FAF9F7",
  border: "rgba(0,0,0,0.11)",
  borderBright: "rgba(0,0,0,0.26)",
  accent: "#1D5C87",
  accentText: "#FFFFFF",
  accentGlow: "rgba(29,92,135,0.12)",
  accent2: "#5847C9",
  accent2Glow: "rgba(88,71,201,0.10)",
  brand: "#F2711C",
  text: "#16212B",
  textMuted: "rgba(22,33,43,0.66)",
  textDim: "rgba(22,33,43,0.34)",

  sidebarBg: "#16212B",
  sidebarText: "rgba(255,255,255,0.80)",
  sidebarActive: "rgba(242,113,28,0.22)",
  sidebarActiveText: "#FFFFFF",
  sidebarBorder: "rgba(255,255,255,0.12)",
  sidebarMark: "#F2711C",
  sidebarMuted: "rgba(255,255,255,0.62)",
  sidebarGroup: "rgba(255,255,255,0.48)",

  headerBg: "#FFFFFF",
  headerText: "#16212B",
  headerMuted: "rgba(22,33,43,0.62)",
  headerBorder: "rgba(0,0,0,0.10)",
  headerAccent: "#1D5C87",

  ctaBg: "#16212B",
  ctaText: "#FFFFFF",
  ctaHoverBg: "#F2711C",
  ctaHoverText: "#16212B",

  cardRule: "#F2711C",
  tableHead: "#EEECE8",
  statHeroBg: "#16212B",
  statHeroText: "#FFFFFF",
  statHeroMuted: "rgba(255,255,255,0.74)",
  rowHover: "rgba(29,92,135,0.06)",
  rowDivider: "rgba(0,0,0,0.08)",
  grid: "rgba(0,0,0,0.09)",
  code: "rgba(0,0,0,0.06)",
  labelColBg: "rgba(0,0,0,0.05)",
  series: ["#1D5C87", "#16212B", "#9AA3AB", "#C95A12"],
  status: { good: "#1F7A5A", warning: "#8A6410", serious: "#B4562A", critical: "#B0122B", neutral: "#566266", ai: "#5847C9" },
  statusBg: {
    good: "rgba(31,122,90,0.10)", warning: "rgba(227,162,59,0.20)", serious: "rgba(180,86,42,0.12)",
    critical: "rgba(176,18,43,0.09)", neutral: "rgba(0,0,0,0.06)", ai: "rgba(88,71,201,0.10)",
  },
  // Tokens the assistant panel inherited from the template it came from.
  dot: { grey: "rgba(22,33,43,0.20)", green: "#1F7A5A", yellow: "#8A6410", blue: "#1D5C87", red: "#B0122B" },
  dotGlow: { green: "rgba(31,122,90,0.14)", yellow: "rgba(227,162,59,0.20)", blue: "rgba(29,92,135,0.14)", red: "rgba(176,18,43,0.09)" },
};

export const dark = {
  name: "dark",
  bg: "#0E1419",
  surface: "#161E25",
  surfaceRaised: "#1C262E",
  border: "rgba(226,232,237,0.12)",
  borderBright: "rgba(226,232,237,0.26)",
  accent: "#7DB3DD",
  accentText: "#0B1218",
  accentGlow: "rgba(125,179,221,0.16)",
  accent2: "#A99BFF",
  accent2Glow: "rgba(169,155,255,0.14)",
  brand: "#F2711C",
  text: "#E9EDF0",
  textMuted: "rgba(233,237,240,0.66)",
  textDim: "rgba(233,237,240,0.32)",

  sidebarBg: "#0B1116",
  sidebarText: "rgba(233,237,240,0.78)",
  sidebarActive: "rgba(242,113,28,0.26)",
  sidebarActiveText: "#FFFFFF",
  sidebarBorder: "rgba(233,237,240,0.12)",
  sidebarMark: "#F2711C",
  sidebarMuted: "rgba(233,237,240,0.60)",
  sidebarGroup: "rgba(233,237,240,0.44)",

  headerBg: "#121A20",
  headerText: "#E9EDF0",
  headerMuted: "rgba(233,237,240,0.62)",
  headerBorder: "rgba(233,237,240,0.10)",
  headerAccent: "#7DB3DD",

  ctaBg: "#F2711C",
  ctaText: "#16212B",
  ctaHoverBg: "#FFFFFF",
  ctaHoverText: "#16212B",

  cardRule: "#F2711C",
  tableHead: "#1D2730",
  statHeroBg: "#1F3A50",
  statHeroText: "#FFFFFF",
  statHeroMuted: "rgba(255,255,255,0.76)",
  rowHover: "rgba(125,179,221,0.08)",
  rowDivider: "rgba(233,237,240,0.08)",
  grid: "rgba(233,237,240,0.10)",
  code: "rgba(233,237,240,0.08)",
  labelColBg: "rgba(0,0,0,0.26)",
  series: ["#7DB3DD", "#E9EDF0", "#7F8B95", "#F2913F"],
  status: { good: "#5FCFA4", warning: "#E6B655", serious: "#E0935F", critical: "#F0808F", neutral: "#A9B8BA", ai: "#A99BFF" },
  statusBg: {
    good: "rgba(95,207,164,0.14)", warning: "rgba(230,182,85,0.16)", serious: "rgba(224,147,95,0.16)",
    critical: "rgba(240,128,143,0.14)", neutral: "rgba(233,237,240,0.08)", ai: "rgba(169,155,255,0.16)",
  },
  dot: { grey: "rgba(255,255,255,0.22)", green: "#5FCFA4", yellow: "#E6B655", blue: "#7DB3DD", red: "#F0808F" },
  dotGlow: { green: "rgba(95,207,164,0.14)", yellow: "rgba(230,182,85,0.16)", blue: "rgba(125,179,221,0.16)", red: "rgba(240,128,143,0.14)" },
};

const Ctx = createContext(null);
const KEY = "corvane-demo:theme";

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    try { return localStorage.getItem(KEY) === "dark"; } catch { return false; }
  });
  useEffect(() => {
    try { localStorage.setItem(KEY, isDark ? "dark" : "light"); } catch { /* storage blocked */ }
    document.body.style.background = (isDark ? dark : light).bg;
  }, [isDark]);
  return (
    <Ctx.Provider value={{ t: isDark ? dark : light, isDark, toggle: () => setIsDark((v) => !v) }}>
      {children}
    </Ctx.Provider>
  );
}

export function useTheme() {
  return useContext(Ctx);
}
