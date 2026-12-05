import type { ThemeName } from "../../lib/theme";
import { Section } from "../../ui/Section";
import { Segmented } from "../../ui/Segmented";

const THEME_OPTIONS = [
  { value: "dark", label: "כהה" },
  { value: "light", label: "בהיר" },
] as const satisfies readonly { value: ThemeName; label: string }[];

export function ThemePanel({ theme, onTheme }: { theme: ThemeName; onTheme: (theme: ThemeName) => void }) {
  return (
    <Section title="מראה" className="mt-5">
      <div className="mt-3">
        <Segmented<ThemeName> label="מראה" value={theme} onChange={onTheme} options={THEME_OPTIONS} />
      </div>
      <p className="mt-2 text-caption text-ink-3">כהה הוא ברירת המחדל. בהיר נשמר על המכשיר.</p>
    </Section>
  );
}
