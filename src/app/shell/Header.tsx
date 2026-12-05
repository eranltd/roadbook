import { he } from "../../copy/he";
import type { ThemeName } from "../../lib/theme";
import { Chip } from "../../ui/Chip";
import { Container } from "../../ui/Container";
import { IconButton } from "../../ui/IconButton";
import { Moon, Sun } from "../../ui/icons";
import { Logo, Wordmark } from "./Logo";

type HeaderProps = {
  theme: ThemeName;
  onToggleTheme: () => void;
  /** Shows the "sample" tag next to the logo. */
  sample: boolean;
};

export function Header({ theme, onToggleTheme, sample }: HeaderProps) {
  const target: ThemeName = theme === "dark" ? "light" : "dark";
  const Icon = target === "dark" ? Moon : Sun;
  return (
    <header className="safe-top sticky top-0 z-40 bg-bg/88 backdrop-blur-lg">
      <Container className="flex h-15 items-center gap-2.5">
        <a href="#route" className="flex min-w-0 items-center gap-2.5 rounded-tile">
          <Logo />
          <Wordmark />
          <span className="sr-only">{he.header.home}</span>
        </a>
        <span className="ms-auto">{sample && <Chip tone="ghost">{he.sample.tag}</Chip>}</span>
        <IconButton label={he.header.switchTo[target]} onClick={onToggleTheme}>
          <Icon key={target} className="icon-swap size-5" strokeWidth={2} aria-hidden="true" />
        </IconButton>
      </Container>
    </header>
  );
}
