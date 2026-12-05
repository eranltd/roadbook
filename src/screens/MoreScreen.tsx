import { connectionLabel, useOnline } from "../lib/online";
import type { ThemeName } from "../lib/theme";
import { Container, SectionTitle, Segmented } from "../components/ui";

export function MoreScreen({ theme, onTheme }: { theme: ThemeName; onTheme: (theme: ThemeName) => void }) {
  const online = useOnline();
  return (
    <Container className="pt-6">
      <SectionTitle
        as="h1"
        id="page-title"
        eyebrow="הטיול"
        title="עוד לדרך"
        size="lg"
        sub="רשת, מסך הבית, והמראה. הטיול עצמו נשאר במסלול."
      />

      <section className="panel mt-5 p-4" aria-labelledby="net-title">
        <h2 id="net-title" className="micro">
          רשת
        </h2>
        <p className="mt-2 flex items-center gap-2 text-[20px] font-semibold text-ink">
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${online ? "bg-up shadow-[0_0_8px_var(--up-glow)]" : "bg-wait shadow-[0_0_8px_var(--wait-glow)]"}`}
          />
          <span role="status">{connectionLabel(online)}</span>
        </p>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">
          אחרי פתיחה אחת האפליקציה נשארת על המכשיר. בהרים, בלי קליטה, המסלול עדיין כאן.
        </p>
      </section>

      <section className="panel mt-3 p-4" aria-labelledby="install-title">
        <h2 id="install-title" className="micro">
          מסך הבית
        </h2>
        <ol className="mt-3 grid gap-2 text-[15px] leading-snug text-ink">
          <li className="flex gap-2">
            <span className="font-num text-desk">01</span>
            <span>בספארי: כפתור השיתוף.</span>
          </li>
          <li className="flex gap-2">
            <span className="font-num text-desk">02</span>
            <span>הוספה למסך הבית.</span>
          </li>
          <li className="flex gap-2">
            <span className="font-num text-desk">03</span>
            <span>Roadbook נפתח במסך מלא, עם הפס העליון שקוף.</span>
          </li>
        </ol>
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

      <p className="mt-6 text-[14.5px] leading-relaxed text-ink-2">
        הבינה מסדרת את מה שמשפחות כתבו. היא לא ממציאה מקום, שעה, או המלצה.
      </p>
    </Container>
  );
}
