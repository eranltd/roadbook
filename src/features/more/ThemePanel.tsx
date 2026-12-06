import { he } from "../../copy/he";
import type { ThemeName } from "../../lib/theme";
import { SunMoon } from "../../ui/icons";
import { Section } from "../../ui/Section";
import { Segmented } from "../../ui/Segmented";

const { theme: copy } = he.more;
const THEME_OPTIONS = (["light", "dark"] as const).map((value) => ({ value, label: copy.names[value] }));

export function ThemePanel({ theme, onTheme }: { theme: ThemeName; onTheme: (theme: ThemeName) => void }) {
  return (
    <Section title={copy.title} icon={SunMoon} framed className="mt-3">
      <div className="mt-3">
        <Segmented<ThemeName> label={copy.title} value={theme} onChange={onTheme} options={THEME_OPTIONS} />
      </div>
      <p className="mt-2 text-caption text-ink-3">{copy.note}</p>
    </Section>
  );
}
