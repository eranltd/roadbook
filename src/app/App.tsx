import { useEffect, useRef, useState } from "react";
import { clampDayIndex } from "../domain/itinerary";
import type { FrameId } from "../data/maps/project";
import { PlaceBackdrop } from "../features/maps/PlaceBackdrop";
import { DayScreen } from "../features/day/DayScreen";
import { MoreScreen } from "../features/more/MoreScreen";
import { PlacesScreen } from "../features/places/PlacesScreen";
import { RouteScreen } from "../features/route/RouteScreen";
import { StaysScreen } from "../features/stays/StaysScreen";
import { he } from "../copy/he";
import { useOnline } from "../lib/online";
import { applyTheme, readTheme, writeTheme, type ThemeName } from "../lib/theme";
import { Notice } from "../ui/Notice";
import { navigate, useRoute } from "./routing";
import { BottomNav } from "./shell/BottomNav";
import { Header } from "./shell/Header";
import { useTrip } from "./TripContext";
import { UpdatePrompt } from "./UpdatePrompt";
import { useTabLinks } from "./useTabLinks";

export function App() {
  const { trip, itinerary, entry } = useTrip();
  const { areaFrame, baseFrame, region } = entry.map;
  const route = useRoute();
  const tabLinks = useTabLinks(route);
  const [theme, setTheme] = useState<ThemeName>(readTheme);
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

  // The faint map behind the screen follows where the screen is about.
  const backdrop: FrameId = (() => {
    if (route.tab === "stays") return areaFrame[route.areaId ?? entry.areas[0]?.id ?? ""] ?? region;
    if (route.tab === "day") {
      const base = itinerary.days[clampDayIndex(route.day, itinerary)]?.base.id;
      return baseFrame[base ?? ""] ?? region;
    }
    if (route.tab === "places") return baseFrame[route.baseId ?? trip.bases[0]?.id ?? ""] ?? region;
    return region;
  })();

  const chooseTheme = (next: ThemeName) => {
    setTheme(next);
    writeTheme(next);
  };

  return (
    <>
      <PlaceBackdrop frame={backdrop} />
      <button type="button" className="skip" onClick={focusPageTitle}>
        {he.app.skipToContent}
      </button>
      <Header
        theme={theme}
        onToggleTheme={() => chooseTheme(theme === "dark" ? "light" : "dark")}
        sample={trip.sample !== undefined}
        tripTitle={entry.title}
        tripShort={entry.short}
        current={route.tab}
        links={tabLinks}
      />
      {!online && (
        <Notice bar role="status">
          {he.app.offlineBar}
        </Notice>
      )}
      <main ref={main} className="pb-[calc(6.5rem+env(safe-area-inset-bottom))] lg:pb-16">
        {/* Keyed by tab, so a new screen plays its entrance; a day or base change inside a tab does not. */}
        <div key={route.tab} className="screen-enter">
          {route.tab === "route" && <RouteScreen />}
          {route.tab === "stays" && (
            <StaysScreen areaId={route.areaId} onArea={(areaId) => navigate({ tab: "stays", areaId })} />
          )}
          {route.tab === "day" && <DayScreen day={route.day} />}
          {route.tab === "places" && (
            <PlacesScreen baseId={route.baseId} onBase={(baseId) => navigate({ tab: "places", baseId })} />
          )}
          {route.tab === "more" && <MoreScreen theme={theme} onTheme={chooseTheme} />}
        </div>
      </main>
      <UpdatePrompt />
      <BottomNav current={route.tab} links={tabLinks} />
    </>
  );
}
