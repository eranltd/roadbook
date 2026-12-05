import { useEffect, useRef, useState } from "react";
import { BottomNav, Field, Header } from "./components/shell";
import { navigate, useRoute } from "./app/routing";
import { UpdatePrompt } from "./app/UpdatePrompt";
import { useTabLinks } from "./app/useTabLinks";
import { applyTheme, readTheme, writeTheme, type ThemeName } from "./lib/theme";
import { useOnline } from "./lib/online";
import { DayScreen } from "./screens/DayScreen";
import { MoreScreen } from "./screens/MoreScreen";
import { PlacesScreen } from "./screens/PlacesScreen";
import { RouteScreen } from "./screens/RouteScreen";

export function App() {
  const route = useRoute();
  const tabLinks = useTabLinks(route);
  const [theme, setTheme] = useState<ThemeName>(() => readTheme());
  const online = useOnline();
  const main = useRef<HTMLElement>(null);
  const shownTab = useRef(route.tab);

  const focusPageTitle = () => main.current?.querySelector<HTMLElement>("h1")?.focus();

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Moving to another tab puts focus on its title, so screen readers announce the new screen.
  useEffect(() => {
    if (shownTab.current === route.tab) return;
    shownTab.current = route.tab;
    focusPageTitle();
  }, [route.tab]);

  const chooseTheme = (next: ThemeName) => {
    setTheme(next);
    writeTheme(next);
  };

  return (
    <>
      <Field />
      <button type="button" className="skip" onClick={focusPageTitle}>
        לתוכן
      </button>
      <Header theme={theme} onTheme={() => chooseTheme(theme === "dark" ? "light" : "dark")} />
      {!online && (
        <p
          role="status"
          className="border-b border-wait/40 bg-wait/10 px-4 py-2 text-center text-[13.5px] font-semibold text-wait"
        >
          בלי רשת · המסלול שמור על המכשיר
        </p>
      )}
      <main ref={main} className="pb-[calc(84px+env(safe-area-inset-bottom))]">
        {route.tab === "route" && <RouteScreen />}
        {route.tab === "day" && <DayScreen day={route.day} />}
        {route.tab === "places" && (
          <PlacesScreen baseId={route.baseId} onBase={(baseId) => navigate({ tab: "places", baseId })} />
        )}
        {route.tab === "more" && <MoreScreen theme={theme} onTheme={chooseTheme} />}
      </main>
      <UpdatePrompt />
      <BottomNav current={route.tab} links={tabLinks} />
    </>
  );
}
