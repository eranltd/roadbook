import { he } from "../../copy/he";
import { useOnline } from "../../lib/online";
import { Wifi, WifiOff } from "../../ui/icons";
import { Section } from "../../ui/Section";

export function NetworkPanel() {
  const online = useOnline();

  return (
    <Section title={he.more.network.title} icon={online ? Wifi : WifiOff} framed className="mt-3">
      <p className="mt-2 flex items-center gap-2 text-body font-medium text-ink">
        <span aria-hidden="true" className={`size-2.5 rounded-full ${online ? "bg-ok" : "bg-warn"}`} />
        {online ? he.more.network.online : he.more.network.offline}
      </p>
      <p className="mt-1.5 text-small text-ink-2">{he.more.network.note}</p>
    </Section>
  );
}
