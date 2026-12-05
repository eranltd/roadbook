import { he } from "../../copy/he";
import type { ThemeName } from "../../lib/theme";
import { Container } from "../../ui/Container";
import { IconButton } from "../../ui/IconButton";
import { Logo, Wordmark } from "./Logo";
import { ThemeIcon } from "./ThemeIcon";

type HeaderProps = {
  theme: ThemeName;
  onToggleTheme: () => void;
  /** Shows the "sample" tag next to the logo. */
  sample: boolean;
};

export function Header({ theme, onToggleTheme, sample }: HeaderProps) {
  const target: ThemeName = theme === "dark" ? "light" : "dark";
  return (
    <header className="safe-top sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
      <Container className="flex h-14 items-center gap-2.5">
        <a href="#route" className="flex min-w-0 items-center gap-2.5">
          <Logo />
          <Wordmark />
          <span className="sr-only">{he.header.home}</span>
        </a>
        {sample && <span className="chip ms-auto border-dashed border-people/60 text-people">{he.sample.tag}</span>}
        <IconButton label={he.header.switchTo[target]} onClick={onToggleTheme}>
          <ThemeIcon target={target} />
        </IconButton>
      </Container>
    </header>
  );
}
