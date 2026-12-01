import * as React from "react";
import { Moon, Sparkles, Sun, ZapOff } from "lucide-react";
import {
  Badge,
  FlarisProvider,
  ToastProvider,
  Tooltip,
  type FlarisAccent,
  type FlarisMotionMode,
  type FlarisTheme,
} from "flaris-ui";
import { ComponentPageLayout } from "./components/ComponentPageLayout";
import { SidebarTree } from "./components/SidebarTree";
import { MotionPage, OverviewPage } from "./pages/overviewPages";
import {
  componentPageMap,
  getPageMeta,
  orderedPageIds,
  parseRouteFromHash,
  sidebarGroups,
} from "./pages/registry";

const ACCENT_OPTIONS: {
  id: FlarisAccent;
  label: string;
  color: string;
  darkColor?: string;
}[] = [
  { id: "cobalt", label: "Cobalt", color: "#3B5BDB" },
  { id: "emerald", label: "Emerald", color: "#0D9488" },
  { id: "ember", label: "Ember", color: "#D94E28" },
  { id: "monochrome", label: "Mono", color: "#111318", darkColor: "#F4F5F7" },
];

export function App() {
  const [theme, setTheme] = React.useState<FlarisTheme>("light");
  const [accent, setAccent] = React.useState<FlarisAccent>("cobalt");
  const [motion, setMotion] = React.useState<FlarisMotionMode>("full");
  const [activePageId, setActivePageId] = React.useState<string>(() =>
    typeof window !== "undefined" ? parseRouteFromHash(window.location.hash) : "overview"
  );

  React.useEffect(() => {
    const onHashChange = () => {
      setActivePageId(parseRouteFromHash(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigateTo = React.useCallback((id: string) => {
    const meta = getPageMeta(id);
    if (window.location.hash !== meta.href) {
      window.location.hash = meta.href;
    } else {
      setActivePageId(id);
    }
    window.scrollTo({ top: 0 });
  }, []);

  const activeComponent = componentPageMap.get(activePageId);
  const currentIdx = orderedPageIds.indexOf(activePageId);
  const prevMeta = currentIdx > 0 ? getPageMeta(orderedPageIds[currentIdx - 1]) : undefined;
  const nextMeta =
    currentIdx >= 0 && currentIdx < orderedPageIds.length - 1
      ? getPageMeta(orderedPageIds[currentIdx + 1])
      : undefined;

  return (
    <FlarisProvider theme={theme} accent={accent} motion={motion}>
      <Tooltip.Provider delay={160}>
        <ToastProvider>
          <div className="sc-shell">
            <header className="sc-header">
              <div className="sc-header-inner">
                <a
                  href="#/overview"
                  className="sc-brand"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo("overview");
                  }}
                >
                  <span className="sc-logo-mark">F</span>
                  <span className="sc-brand-name">FlarisUI</span>
                  <Badge variant="neutral" size="sm">
                    Showcase
                  </Badge>
                </a>

                <div className="sc-toolbar">
                  <div className="sc-control-pill" role="group" aria-label="Vurgu rengi">
                    {ACCENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="sc-pill-btn"
                        data-active={accent === opt.id}
                        onClick={() => setAccent(opt.id)}
                      >
                        <span
                          className="sc-accent-dot"
                          style={{
                            background:
                              theme === "dark" && opt.darkColor ? opt.darkColor : opt.color,
                          }}
                          aria-hidden="true"
                        />
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  <div className="sc-control-pill" role="group" aria-label="Animasyon modu">
                    <button
                      type="button"
                      className="sc-pill-btn"
                      data-active={motion === "full"}
                      onClick={() => setMotion("full")}
                    >
                      <Sparkles size={13} aria-hidden="true" />
                      Tam
                    </button>
                    <button
                      type="button"
                      className="sc-pill-btn"
                      data-active={motion === "reduced"}
                      onClick={() => setMotion("reduced")}
                    >
                      Azaltılmış
                    </button>
                    <button
                      type="button"
                      className="sc-pill-btn"
                      data-active={motion === "none"}
                      onClick={() => setMotion("none")}
                    >
                      <ZapOff size={13} aria-hidden="true" />
                      Kapalı
                    </button>
                  </div>

                  <div className="sc-control-pill" role="group" aria-label="Tema seçimi">
                    <button
                      type="button"
                      className="sc-pill-btn"
                      data-active={theme === "light"}
                      onClick={() => setTheme("light")}
                    >
                      <Sun size={13} aria-hidden="true" />
                      Açık
                    </button>
                    <button
                      type="button"
                      className="sc-pill-btn"
                      data-active={theme === "dark"}
                      onClick={() => setTheme("dark")}
                    >
                      <Moon size={13} aria-hidden="true" />
                      Koyu
                    </button>
                  </div>
                </div>
              </div>
            </header>

            <div className="sc-body">
              <SidebarTree
                groups={sidebarGroups}
                activeId={activePageId}
                onNavigate={navigateTo}
              />

              <main>
                {activePageId === "overview" ? (
                  <OverviewPage onNavigate={navigateTo} />
                ) : activePageId === "motion" ? (
                  <MotionPage />
                ) : activeComponent ? (
                  <ComponentPageLayout
                    page={activeComponent}
                    prev={prevMeta}
                    next={nextMeta}
                    onNavigate={navigateTo}
                  />
                ) : (
                  <OverviewPage onNavigate={navigateTo} />
                )}
              </main>
            </div>
          </div>
        </ToastProvider>
      </Tooltip.Provider>
    </FlarisProvider>
  );
}

export default App;
