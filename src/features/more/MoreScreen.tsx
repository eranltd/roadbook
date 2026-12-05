import { he } from "../../copy/he";
import type { ThemeName } from "../../lib/theme";
import { Container } from "../../ui/Container";
import { SectionTitle } from "../../ui/SectionTitle";
import { DatesPanel } from "./DatesPanel";
import { InstallPanel } from "./InstallPanel";
import { NetworkPanel } from "./NetworkPanel";
import { ThemePanel } from "./ThemePanel";

export function MoreScreen({ theme, onTheme }: { theme: ThemeName; onTheme: (theme: ThemeName) => void }) {
  return (
    <Container className="pt-6">
      <SectionTitle as="h1" eyebrow={he.more.eyebrow} title={he.more.title} size="lg" sub={he.more.sub} />
      <DatesPanel />
      <InstallPanel />
      <NetworkPanel />
      <ThemePanel theme={theme} onTheme={onTheme} />
    </Container>
  );
}
