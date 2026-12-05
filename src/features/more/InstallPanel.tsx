import { he } from "../../copy/he";
import { useInstalled } from "../../lib/useInstalled";
import { Section } from "../../ui/Section";

const { install } = he.more;

/** iPhone has no install prompt, so the steps are spelled out until the app runs from the home screen. */
export function InstallPanel() {
  const installed = useInstalled();

  return (
    <Section title={install.title} framed className="mt-3">
      {installed ? (
        <p className="mt-3 text-body leading-relaxed text-ink">{install.installed}</p>
      ) : (
        <>
          <p className="mt-3 text-small leading-relaxed text-ink-2">{install.intro}</p>
          <ol className="mt-3 grid gap-2 text-body leading-snug text-ink">
            {install.steps.map((step, index) => (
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
