import { useEffect, useState } from "react";
import { useTrip } from "../app/TripContext";
import { isIsoDate } from "../domain/calendar";
import { shoppingDaysClosed } from "../domain/itinerary";
import { rangeParts, shortDate } from "../lib/dates";
import { connectionLabel, useOnline } from "../lib/online";
import type { ThemeName } from "../lib/theme";
import { Container, SectionTitle, Segmented } from "../components/ui";

function useInstalled(): boolean {
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(display-mode: standalone)");
    const read = () => {
      const safari =
        "standalone" in navigator && (navigator as Navigator & { standalone?: boolean }).standalone === true;
      setInstalled(media.matches || safari);
    };
    read();
    media.addEventListener("change", read);
    return () => media.removeEventListener("change", read);
  }, []);
  return installed;
}

const STEPS = [
  "בספארי לוחצים על כפתור השיתוף.",
  "בוחרים «הוספה למסך הבית».",
  "Roadbook נפתח במסך מלא, עם הפס העליון שקוף.",
];

export function MoreScreen({ theme, onTheme }: { theme: ThemeName; onTheme: (theme: ThemeName) => void }) {
  const { trip, itinerary, setStart } = useTrip();
  const online = useOnline();
  const installed = useInstalled();
  const { numeric, rest } = rangeParts(itinerary.start, itinerary.end);
  const shoppingClosed = shoppingDaysClosed(itinerary);

  return (
    <Container className="pt-6">
      <SectionTitle
        as="h1"
        id="page-title"
        eyebrow="הטיול"
        title="עוד לדרך"
        size="lg"
        sub="תאריכים, מסך הבית, ורשת. הטיול עצמו נשאר במסלול."
      />

      <section className="panel mt-5 p-4" aria-labelledby="dates-title">
        <h2 id="dates-title" className="micro">
          התאריכים
        </h2>
        <label className="mt-3 block text-[14px] text-ink-2">
          יום היציאה
          <input
            type="date"
            value={itinerary.start}
            onChange={(event) => {
              if (isIsoDate(event.target.value)) setStart(event.target.value);
            }}
            className="mt-1.5 block w-full min-h-[48px] rounded-tile border border-line-2 bg-surface-2 px-3 font-num text-[16px] text-ink"
          />
        </label>
        <p className="mt-3 text-[15px] text-ink">
          <span className="font-num font-bold" dir="ltr">
            {numeric}
          </span>{" "}
          <span className="text-ink-2">{rest}</span>
        </p>
        {shoppingClosed.length > 0 && (
          <p className="mt-3 rounded-tile border border-wait/40 bg-wait/10 px-3 py-2.5 text-[14px] leading-snug text-wait">
            יום הקניות יוצא ביום שהחנויות סגורות ({shoppingClosed.map((day) => shortDate(day.date)).join(", ")}).
          </p>
        )}
        <button
          type="button"
          onClick={() => setStart(null)}
          className="mt-3 inline-flex min-h-[44px] items-center rounded-[10px] border border-line-2 bg-surface-2 px-4 text-[15px] font-semibold text-ink"
        >
          {trip.sample ? "חזרה לתאריכי הדוגמה" : "חזרה לתאריכים המקוריים"}
        </button>
      </section>

      <section className="panel mt-3 p-4" aria-labelledby="install-title">
        <h2 id="install-title" className="micro">
          מסך הבית
        </h2>
        {installed ? (
          <p className="mt-3 text-[15px] leading-relaxed text-ink">Roadbook על מסך הבית. אפשר לסגור את הספארי.</p>
        ) : (
          <>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">
              באייפון אין כפתור התקנה. מוסיפים ממסך השיתוף, וזה נשאר גם בלי רשת.
            </p>
            <ol className="mt-3 grid gap-2 text-[15px] leading-snug text-ink">
              {STEPS.map((step, index) => (
                <li key={step} className="flex gap-2">
                  <span className="font-num text-desk">{String(index + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

      <section className="panel mt-3 p-4" aria-labelledby="net-title">
        <h2 id="net-title" className="micro">
          רשת
        </h2>
        <p className="mt-2 flex items-center gap-2 text-[20px] font-semibold text-ink">
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${online ? "bg-up shadow-[0_0_8px_var(--up-glow)]" : "bg-wait shadow-[0_0_8px_var(--wait-glow)]"}`}
          />
          {connectionLabel(online)}
        </p>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">
          אחרי פתיחה אחת האפליקציה נשארת על המכשיר. בהרים, בלי קליטה, המסלול עדיין כאן.
        </p>
      </section>

      <section className="mt-5" aria-labelledby="theme-title">
        <h2 id="theme-title" className="micro mb-3">
          מראה
        </h2>
        <Segmented
          label="מראה"
          value={theme}
          onChange={onTheme}
          options={[
            { value: "dark", label: "כהה" },
            { value: "light", label: "בהיר" },
          ]}
        />
        <p className="mt-2 text-[13px] text-ink-3">כהה הוא ברירת המחדל. בהיר נשמר על המכשיר.</p>
      </section>
    </Container>
  );
}
