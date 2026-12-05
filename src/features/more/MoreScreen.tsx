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
      <SectionTitle
        as="h1"
        eyebrow="הטיול"
        title="עוד לדרך"
        size="lg"
        sub="תאריכים, מסך הבית, ורשת. הטיול עצמו נשאר במסלול."
      />
      <DatesPanel />
      <InstallPanel />
      <NetworkPanel />
      <ThemePanel theme={theme} onTheme={onTheme} />
    </Container>
  );
}
