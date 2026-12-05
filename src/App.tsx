import { useEffect, useRef, useState } from "react";
import { BottomNav, Field, Header } from "./components/shell";
import { hashFor, tabFromHash, type TabId } from "./lib/nav";
import { applyTheme, readTheme, writeTheme, type ThemeName } from "./lib/theme";
import { DayScreen } from "./screens/DayScreen";
import { MoreScreen } from "./screens/MoreScreen";
import { PlacesScreen } from "./screens/PlacesScreen";
import { RouteScreen } from "./screens/RouteScreen";

export function App() {
  const [tab, setTab] = useState<TabId>(() => tabFromHash(window.location.hash));
  const [theme, setTheme] = useState<ThemeName>(() => readTheme());
  const skipFocus = useRef(true);

  useEffect(() => {
    const sync = () => setTab(tabFromHash(window.location.hash));
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (skipFocus.current) {
      skipFocus.current = false;
      return;
    }
    document.getElementById("page-title")?.focus();
  }, [tab]);

  const go = (id: TabId) => {
    const next = hashFor(id);
    if (window.location.hash === next) {
      document.getElementById("page-title")?.focus();
      return;
    }
    window.location.hash = next;
  };

  const chooseTheme = (next: ThemeName) => {
    setTheme(next);
    writeTheme(next);
  };

  return (
    <>
      <Field />
      <button type="button" className="skip" onClick={() => document.getElementById("page-title")?.focus()}>
        לתוכן
      </button>
      <Header theme={theme} onTheme={() => chooseTheme(theme === "dark" ? "light" : "dark")} />
      <main id="main" className="pb-[calc(84px+env(safe-area-inset-bottom))]">
        {tab === "route" && <RouteScreen />}
        {tab === "day" && <DayScreen />}
        {tab === "places" && <PlacesScreen />}
        {tab === "more" && <MoreScreen theme={theme} onTheme={chooseTheme} />}
      </main>
      <BottomNav tab={tab} onTab={go} />
    </>
  );
}
