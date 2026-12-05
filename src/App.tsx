import { useEffect, useRef, useState } from "react";
import { BottomNav, Field, Header } from "./components/shell";
import { hashFor, parseHash, type AreaId, type TabId } from "./lib/nav";
import { applyTheme, readTheme, writeTheme, type ThemeName } from "./lib/theme";
import { SAMPLE_TRIP } from "./data/sampleTrip";
import { useOnline } from "./lib/online";
import { readStart, writeStart } from "./lib/tripStart";
import { DayScreen } from "./screens/DayScreen";
import { MoreScreen } from "./screens/MoreScreen";
import { PlacesScreen } from "./screens/PlacesScreen";
import { RouteScreen } from "./screens/RouteScreen";

export function App() {
  const [tab, setTab] = useState<TabId>(() => parseHash(window.location.hash).tab);
  const [day, setDay] = useState(() => parseHash(window.location.hash).day);
  const [area, setArea] = useState<AreaId>(() => parseHash(window.location.hash).area);
  const [theme, setTheme] = useState<ThemeName>(() => readTheme());
  const [start, setStart] = useState(() => readStart(SAMPLE_TRIP.start));
  const online = useOnline();
  const skipFocus = useRef(true);

  useEffect(() => {
    const sync = () => {
      const next = parseHash(window.location.hash);
      setTab(next.tab);
      setDay(next.day);
      setArea(next.area);
    };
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
    const next = hashFor(id, id === "day" ? day : 0, area);
    if (window.location.hash === next || (next === "#day" && (window.location.hash === "" || window.location.hash === "#day"))) {
      document.getElementById("page-title")?.focus();
      setTab(id);
      return;
    }
    window.location.hash = next;
  };

  const openDay = (index: number) => {
    const next = hashFor("day", index);
    if (window.location.hash === next) return;
    window.location.hash = next;
  };

  const openArea = (nextArea: AreaId) => {
    const next = hashFor("places", 0, nextArea);
    if (window.location.hash === next) return;
    window.location.hash = next;
  };

  const chooseTheme = (next: ThemeName) => {
    setTheme(next);
    writeTheme(next);
  };

  const chooseStart = (iso: string) => {
    setStart(iso);
    writeStart(iso);
  };

  return (
    <>
      <Field />
      <button type="button" className="skip" onClick={() => document.getElementById("page-title")?.focus()}>
        לתוכן
      </button>
      <Header theme={theme} onTheme={() => chooseTheme(theme === "dark" ? "light" : "dark")} />
      {!online && (
        <p role="status" className="border-b border-wait/40 bg-wait/10 px-4 py-2 text-center text-[13.5px] font-semibold text-wait">
          בלי רשת · המסלול שמור על המכשיר
        </p>
      )}
      <main id="main" className="pb-[calc(84px+env(safe-area-inset-bottom))]">
        {tab === "route" && <RouteScreen start={start} />}
        {tab === "day" && <DayScreen day={day} onDay={openDay} start={start} />}
        {tab === "places" && <PlacesScreen area={area} onArea={openArea} />}
        {tab === "more" && <MoreScreen theme={theme} onTheme={chooseTheme} start={start} onStart={chooseStart} />}
      </main>
      <BottomNav tab={tab} onTab={go} />
    </>
  );
}
