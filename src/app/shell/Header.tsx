import { he } from "../../copy/he";
import type { ThemeName } from "../../lib/theme";
import { Chip } from "../../ui/Chip";
import { Container } from "../../ui/Container";
import { IconButton } from "../../ui/IconButton";
import { ChatPhone, ChevronDown, Moon, Sun } from "../../ui/icons";
import { openPicker } from "../tripChoice";
import { hrefFor } from "../routing";
import { TopNav } from "./BottomNav";
import { Logo, Wordmark } from "./Logo";
import type { TabId } from "../routing";

type HeaderProps = {
  theme: ThemeName;
  onToggleTheme: () => void;
  /** Shows the "sample" tag next to the logo. */
  sample: boolean;
  tripTitle: string;
  tripShort: string;
  current: TabId;
  links: Record<TabId, string>;
};

// Digits only, from a repo variable at build time; unset locally and in CI, which hides the pill.
const WHATSAPP = (import.meta.env.VITE_CONTACT_WHATSAPP ?? "").replace(/\D/g, "");

export function Header({ theme, onToggleTheme, sample, tripTitle, tripShort, current, links }: HeaderProps) {
  const target: ThemeName = theme === "dark" ? "light" : "dark";
  const Icon = target === "dark" ? Moon : Sun;
  return (
    <header className="safe-top sticky top-0 z-40 bg-bg/88 backdrop-blur-lg">
      <Container wide className="flex h-15 items-center gap-2.5">
        <a href={hrefFor({ tab: "route" })} className="flex min-w-0 items-center gap-2.5 rounded-tile">
          <Logo />
          <span className="sr-only">
            <Wordmark />
            {he.header.home}
          </span>
        </a>
        <button
          type="button"
          onClick={openPicker}
          aria-label={he.picker.switchLabel(tripTitle)}
          className="press inline-flex min-h-11 shrink-0 items-center gap-1 rounded-chip px-1.5 text-small font-semibold text-ink"
        >
          {tripShort}
          <ChevronDown className="size-4 text-ink-3" aria-hidden="true" />
        </button>
        <span className="ms-auto flex items-center gap-2">
          <TopNav current={current} links={links} />
          {sample && <Chip tone="ghost">{he.sample.tag}</Chip>}
        </span>
        {WHATSAPP && (
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noreferrer"
            aria-label={he.header.contactLabel}
            className="press relative inline-flex h-9 shrink-0 items-center gap-1 rounded-chip border border-line-3 px-2.5 text-caption font-semibold text-brand before:absolute before:-inset-x-0.5 before:-inset-y-1 before:content-['']"
          >
            <ChatPhone className="size-4" aria-hidden="true" />
            {he.header.contact}
          </a>
        )}
        <IconButton label={he.header.switchTo[target]} onClick={onToggleTheme}>
          <Icon key={target} className="icon-swap size-5" strokeWidth={2} aria-hidden="true" />
        </IconButton>
      </Container>
    </header>
  );
}
