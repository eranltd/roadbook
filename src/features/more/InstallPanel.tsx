import { he } from "../../copy/he";
import { useInstalled } from "../../lib/useInstalled";
import { Smartphone } from "../../ui/icons";
import { Section } from "../../ui/Section";

const { install } = he.more;

/** iPhone has no install prompt, so the steps are spelled out until the app runs from the home screen. */
export function InstallPanel() {
  const installed = useInstalled();

  return (
    <Section title={install.title} icon={Smartphone} framed className="mt-3">
      {installed ? (
        <p className="mt-3 text-body text-ink">{install.installed}</p>
      ) : (
        <>
          <p className="mt-3 text-small text-ink-2">{install.intro}</p>
          <ol className="mt-3 grid gap-2.5 text-body text-ink">
            {install.steps.map((step, index) => (
              <li key={step} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="font-num grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-caption font-semibold text-brand"
                >
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </>
      )}
    </Section>
  );
}
