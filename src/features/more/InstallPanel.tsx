import { useInstalled } from "../../lib/useInstalled";
import { Section } from "../../ui/Section";

const STEPS = [
  "בספארי לוחצים על כפתור השיתוף.",
  "בוחרים «הוספה למסך הבית».",
  "Roadbook נפתח במסך מלא, עם הפס העליון שקוף.",
] as const;

/** iPhone has no install prompt, so the steps are spelled out until the app runs from the home screen. */
export function InstallPanel() {
  const installed = useInstalled();

  return (
    <Section title="מסך הבית" framed className="mt-3">
      {installed ? (
        <p className="mt-3 text-body leading-relaxed text-ink">Roadbook על מסך הבית. אפשר לסגור את הספארי.</p>
      ) : (
        <>
          <p className="mt-3 text-small leading-relaxed text-ink-2">
            באייפון אין כפתור התקנה. מוסיפים ממסך השיתוף, וזה נשאר גם בלי רשת.
          </p>
          <ol className="mt-3 grid gap-2 text-body leading-snug text-ink">
            {STEPS.map((step, index) => (
              <li key={step} className="flex gap-2">
                <span className="font-num text-brand">{String(index + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </>
      )}
    </Section>
  );
}
