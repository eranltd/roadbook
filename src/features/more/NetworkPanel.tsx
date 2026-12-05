import { he } from "../../copy/he";
import { useOnline } from "../../lib/online";
import { Section } from "../../ui/Section";

export function NetworkPanel() {
  const online = useOnline();

  return (
    <Section title={he.more.network.title} framed className="mt-3">
      <p className="mt-2 flex items-center gap-2 text-lead font-semibold text-ink">
        <span
          aria-hidden="true"
          className={`size-2 rounded-full ${online ? "bg-ok shadow-[0_0_8px_var(--ok-glow)]" : "bg-warn shadow-[0_0_8px_var(--warn-glow)]"}`}
        />
        {online ? he.more.network.online : he.more.network.offline}
      </p>
      <p className="mt-2 text-small leading-relaxed text-ink-2">{he.more.network.note}</p>
    </Section>
  );
}
