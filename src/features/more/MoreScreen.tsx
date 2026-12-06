import { he } from "../../copy/he";
import type { ThemeName } from "../../lib/theme";
import { Container } from "../../ui/Container";
import { SectionTitle } from "../../ui/SectionTitle";
import { DatesPanel } from "./DatesPanel";
import { InstallPanel } from "./InstallPanel";
import { NetworkPanel } from "./NetworkPanel";
import { CreditsPanel } from "./CreditsPanel";
import { ThemePanel } from "./ThemePanel";
import { TripDetailsPanel } from "./TripDetailsPanel";

export function MoreScreen({ theme, onTheme }: { theme: ThemeName; onTheme: (theme: ThemeName) => void }) {
  return (
    <Container className="pt-6">
      <SectionTitle as="h1" title={he.more.title} size="lg" sub={he.more.sub} />
      <TripDetailsPanel />
      <DatesPanel />
      <InstallPanel />
      <NetworkPanel />
      <ThemePanel theme={theme} onTheme={onTheme} />
      <CreditsPanel />
    </Container>
  );
}
