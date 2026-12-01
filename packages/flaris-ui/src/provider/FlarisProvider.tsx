import * as React from "react";
import type {
  FlarisAccent,
  FlarisMotionMode,
  FlarisResolvedMotion,
  FlarisResolvedTheme,
  FlarisTheme,
} from "../tokens";

export interface FlarisContextValue {
  theme: FlarisTheme;
  resolvedTheme: FlarisResolvedTheme;
  setTheme: (theme: FlarisTheme) => void;
  motion: FlarisMotionMode;
  resolvedMotion: FlarisResolvedMotion;
  setMotion: (motion: FlarisMotionMode) => void;
  animationsEnabled: boolean;
  accent: FlarisAccent;
  setAccent: (accent: FlarisAccent) => void;
}

const FlarisContext = React.createContext<FlarisContextValue | null>(null);

export interface FlarisProviderProps {
  children: React.ReactNode;
  /**
   * Color theme mode. Defaults to "light".
   */
  theme?: FlarisTheme;
  /**
   * Uncontrolled initial theme when `theme` prop is omitted.
   */
  defaultTheme?: FlarisTheme;
  /**
   * Accent color preset. Defaults to "cobalt".
   */
  accent?: FlarisAccent;
  /**
   * Uncontrolled initial accent when `accent` prop is omitted.
   */
  defaultAccent?: FlarisAccent;
  /**
   * Motion preference:
   * - "system": obeys `prefers-reduced-motion`
   * - "full": all purposeful animations enabled
   * - "reduced": shorter transitions, no scale shifts
   * - "none": all animations and transitions disabled (0ms)
   */
  motion?: FlarisMotionMode;
  /**
   * Uncontrolled initial motion mode. Defaults to "system".
   */
  defaultMotion?: FlarisMotionMode;
  /**
   * Convenience shorthand to disable all animations globally.
   */
  disableAnimations?: boolean;
  /**
   * Sync theme, accent, and motion attributes onto `document.documentElement`
   * so portals and root scrollbars inherit tokens. Defaults to `true`.
   */
  applyToRoot?: boolean;
  /**
   * Optional className for the provider wrapper element.
   */
  className?: string;
}

function getSystemTheme(): FlarisResolvedTheme {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getSystemReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function FlarisProvider({
  children,
  theme: controlledTheme,
  defaultTheme = "light",
  accent: controlledAccent,
  defaultAccent = "cobalt",
  motion: controlledMotion,
  defaultMotion = "system",
  disableAnimations = false,
  applyToRoot = true,
  className,
}: FlarisProviderProps) {
  const [uncontrolledTheme, setUncontrolledTheme] = React.useState<FlarisTheme>(defaultTheme);
  const [uncontrolledAccent, setUncontrolledAccent] = React.useState<FlarisAccent>(defaultAccent);
  const [uncontrolledMotion, setUncontrolledMotion] = React.useState<FlarisMotionMode>(defaultMotion);

  const [systemTheme, setSystemTheme] = React.useState<FlarisResolvedTheme>("light");
  const [systemReduced, setSystemReduced] = React.useState<boolean>(false);

  const theme = controlledTheme ?? uncontrolledTheme;
  const accent = controlledAccent ?? uncontrolledAccent;
  const motion: FlarisMotionMode = disableAnimations
    ? "none"
    : (controlledMotion ?? uncontrolledMotion);

  React.useEffect(() => {
    setSystemTheme(getSystemTheme());
    setSystemReduced(getSystemReducedMotion());

    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onDarkChange = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? "dark" : "light");
    const onMotionChange = (e: MediaQueryListEvent) => setSystemReduced(e.matches);

    darkQuery.addEventListener("change", onDarkChange);
    motionQuery.addEventListener("change", onMotionChange);
    return () => {
      darkQuery.removeEventListener("change", onDarkChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  const resolvedTheme: FlarisResolvedTheme = theme === "system" ? systemTheme : theme;
  const resolvedMotion: FlarisResolvedMotion =
    motion === "system" ? (systemReduced ? "none" : "full") : motion;

  React.useEffect(() => {
    if (!applyToRoot || typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-flaris-theme", resolvedTheme);
    root.setAttribute("data-flaris-accent", accent);
    root.setAttribute("data-flaris-motion", resolvedMotion);
  }, [applyToRoot, resolvedTheme, accent, resolvedMotion]);

  const value = React.useMemo<FlarisContextValue>(
    () => ({
      theme,
      resolvedTheme,
      setTheme: setUncontrolledTheme,
      motion,
      resolvedMotion,
      setMotion: setUncontrolledMotion,
      animationsEnabled: resolvedMotion !== "none",
      accent,
      setAccent: setUncontrolledAccent,
    }),
    [theme, resolvedTheme, motion, resolvedMotion, accent]
  );

  return (
    <FlarisContext.Provider value={value}>
      <div
        className={className}
        data-flaris-root=""
        data-flaris-theme={resolvedTheme}
        data-flaris-accent={accent}
        data-flaris-motion={resolvedMotion}
      >
        {children}
      </div>
    </FlarisContext.Provider>
  );
}

const fallbackContext: FlarisContextValue = {
  theme: "light",
  resolvedTheme: "light",
  setTheme: () => {},
  motion: "system",
  resolvedMotion: "full",
  setMotion: () => {},
  animationsEnabled: true,
  accent: "cobalt",
  setAccent: () => {},
};

/**
 * Access current FlarisUI theme, accent, and motion preferences.
 * Safe to call even without a wrapping `<FlarisProvider>`.
 */
export function useFlaris(): FlarisContextValue {
  return React.useContext(FlarisContext) ?? fallbackContext;
}

/**
 * Resolves whether animations are active for a specific component instance.
 * Component-level `disableAnimation` / `animated={false}` always overrides provider state.
 */
export function useFlarisMotion(options?: {
  disableAnimation?: boolean;
  animated?: boolean;
}) {
  const ctx = useFlaris();
  const componentDisabled =
    options?.disableAnimation === true || options?.animated === false;
  const isAnimated = !componentDisabled && ctx.resolvedMotion !== "none";

  return {
    isAnimated,
    resolvedMotion: componentDisabled ? ("none" as const) : ctx.resolvedMotion,
    resolvedTheme: ctx.resolvedTheme,
    accent: ctx.accent,
    motionProps: {
      "data-flaris-animated": isAnimated ? "true" : "false",
    } as const,
    portalProps: {
      "data-flaris-theme": ctx.resolvedTheme,
      "data-flaris-accent": ctx.accent,
      "data-flaris-motion": componentDisabled ? "none" : ctx.resolvedMotion,
      "data-flaris-animated": isAnimated ? "true" : "false",
    } as const,
  };
}
