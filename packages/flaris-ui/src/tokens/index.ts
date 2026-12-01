export type FlarisTheme = "light" | "dark" | "system";
export type FlarisResolvedTheme = "light" | "dark";
export type FlarisMotionMode = "system" | "full" | "reduced" | "none";
export type FlarisResolvedMotion = "full" | "reduced" | "none";
export type FlarisAccent = "cobalt" | "emerald" | "ember" | "monochrome";

export const flarisTokens = {
  brand: "FlarisUI",
  version: "0.1.0",
  motion: {
    easing: {
      outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
      standard: "cubic-bezier(0.2, 0, 0, 1)",
      inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    },
    durationMs: {
      instant: 90,
      fast: 150,
      normal: 220,
      slow: 320,
    },
  },
  radius: {
    xs: "4px",
    sm: "6px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    full: "9999px",
  },
  accents: {
    cobalt: {
      light: "#3B5BDB",
      lightHover: "#324EC7",
      dark: "#5C7CFA",
      darkHover: "#748FFC",
      softLight: "rgba(59, 91, 219, 0.10)",
      softDark: "rgba(92, 124, 250, 0.16)",
    },
    emerald: {
      light: "#0D9488",
      lightHover: "#0F766E",
      dark: "#2DD4BF",
      darkHover: "#5EEAD4",
      softLight: "rgba(13, 148, 136, 0.10)",
      softDark: "rgba(45, 212, 191, 0.16)",
    },
    ember: {
      light: "#D94E28",
      lightHover: "#BF411E",
      dark: "#FF784F",
      darkHover: "#FF8E6B",
      softLight: "rgba(217, 78, 40, 0.10)",
      softDark: "rgba(255, 120, 79, 0.16)",
    },
    monochrome: {
      light: "#111318",
      lightHover: "#262A34",
      dark: "#F4F5F7",
      darkHover: "#E2E5EB",
      softLight: "rgba(17, 19, 24, 0.08)",
      softDark: "rgba(244, 245, 247, 0.12)",
    },
  },
} as const;
