import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/*
 * THE KIT, ported from stocks-brain site/src/components/ui.jsx.
 * Look: near-black canvas, hairline panels, condensed headlines (white then orange),
 * mono numbers, and one orange glow on the hero. Tokens live in index.css.
 * Stock-only pieces (calls, tables, deltas) stayed in stocks-brain.
 */

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-4 ${className}`}>{children}</div>;
}

const HERO_SIZE: Record<string, string> = {
  lg: "text-[clamp(40px,11vw,88px)]",
  md: "text-[clamp(34px,8.6vw,56px)]",
  sm: "text-[clamp(28px,7.2vw,40px)]",
};

/** Page headline: line 1 in ink, line 2 in the orange brand. */
export function HeroTitle({
  line1,
  line2,
  sub,
  eyebrow,
  as: Tag = "h1",
  size = "md",
  id,
  className = "",
}: {
  line1: string;
  line2?: string;
  sub?: string;
  eyebrow?: string;
  as?: "h1" | "h2";
  size?: "sm" | "md" | "lg";
  id?: string;
  className?: string;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      {eyebrow && (
        <p className="kicker mb-3 flex items-center gap-2">
          <span aria-hidden="true" className="h-px w-6 bg-desk" />
          {eyebrow}
        </p>
      )}
      <Tag id={id} tabIndex={Tag === "h1" ? -1 : undefined} className={`headline outline-none ${HERO_SIZE[size] ?? HERO_SIZE.md}`}>
        <span className="block text-balance text-ink">{line1}</span>
        {line2 && <span className={`mt-1 block text-balance text-desk ${size !== "sm" ? "hero-glow" : ""}`}>{line2}</span>}
      </Tag>
      {sub && <p className="spaced mt-4 max-w-[36ch]">{sub}</p>}
    </div>
  );
}

const SECTION_SIZE: Record<string, string> = {
  sm: "text-[22px]",
  md: "text-[28px]",
  lg: "text-[clamp(30px,8vw,44px)]",
};

export function SectionTitle({
  title,
  eyebrow,
  sub,
  as: Tag = "h2",
  size = "md",
  id,
  className = "",
}: {
  title: string;
  eyebrow?: string;
  sub?: string;
  as?: "h1" | "h2" | "h3";
  size?: "sm" | "md" | "lg";
  id?: string;
  className?: string;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      {eyebrow && <p className="kicker mb-1.5">{eyebrow}</p>}
      <Tag id={id} tabIndex={Tag === "h1" ? -1 : undefined} className={`headline outline-none ${SECTION_SIZE[size] ?? SECTION_SIZE.md}`}>
        {title}
      </Tag>
      {sub && <p className="mt-1.5 max-w-[40ch] text-[14.5px] leading-snug text-ink-2">{sub}</p>}
    </div>
  );
}

export function InfoButton({
  open,
  onClick,
  controls,
  label,
}: {
  open: boolean;
  onClick: () => void;
  controls: string;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      aria-label={label}
      onClick={onClick}
      className="grid size-11 shrink-0 place-items-center rounded-full text-ink-3 transition-colors hover:text-ink"
    >
      <span
        aria-hidden="true"
        className={`grid size-[22px] place-items-center rounded-full border font-display text-[13px] leading-none font-bold transition-colors ${open ? "border-desk bg-desk/15 text-desk" : "border-line-3"}`}
      >
        i
      </span>
    </button>
  );
}

/** An (i) that opens a short note. Closes on an outside tap or Escape. */
export function InfoTip({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const box = useRef<HTMLSpanElement>(null);
  const pop = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const el = pop.current;
    if (!el) return;
    const edge = 16;
    const w = document.documentElement.clientWidth;
    const r = el.getBoundingClientRect();
    const dx = r.right > w - edge ? w - edge - r.right : r.left < edge ? edge - r.left : 0;
    el.style.translate = `${dx}px 0`;
    const down = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <span ref={box} className="relative inline-flex align-middle">
      <InfoButton open={open} onClick={() => setOpen((v) => !v)} controls={id} label={label} />
      {open && (
        <span
          id={id}
          ref={pop}
          role="note"
          className="absolute end-0 top-full z-[35] mt-1 block w-[min(280px,calc(100vw-32px))] animate-pop rounded-tile border border-line-2 bg-surface-2 p-3 text-start text-[13.5px] leading-snug text-ink-2 shadow-2xl"
        >
          {children}
        </span>
      )}
    </span>
  );
}

export function Panel({
  id,
  title,
  eyebrow,
  sub,
  badge,
  info,
  infoLabel = "הסבר",
  hero = false,
  className = "",
  children,
}: {
  id?: string;
  title?: string;
  eyebrow?: string;
  sub?: string;
  badge?: ReactNode;
  info?: ReactNode;
  infoLabel?: string;
  hero?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const hId = id ? `${id}-h` : `p${uid.replace(/[^a-zA-Z0-9_-]/g, "")}-h`;
  const tipId = `${hId}-info`;
  return (
    <section id={id} aria-labelledby={title ? hId : undefined} className={`panel ${hero ? "panel-hero" : ""} ${className}`}>
      {title && (
        <div className="flex items-start gap-2 border-b border-line px-4 py-3">
          <div className="min-w-0 flex-1">
            <SectionTitle id={hId} title={title} eyebrow={eyebrow} sub={sub} size={hero ? "md" : "sm"} />
          </div>
          {badge && <div className="flex shrink-0 items-center pt-0.5">{badge}</div>}
          {info && <InfoButton open={open} onClick={() => setOpen((v) => !v)} controls={tipId} label={infoLabel} />}
        </div>
      )}
      {info && open && (
        <div id={tipId} className="border-b border-line bg-surface-2 px-4 py-3 text-[13.5px] leading-snug text-ink-2">
          {info}
        </div>
      )}
      {children && <div className="p-4">{children}</div>}
    </section>
  );
}

export function StatTile({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="tile flex min-w-0 flex-col p-3">
      <span className="micro truncate text-desk">{label}</span>
      <span className="font-num mt-2 block truncate text-[26px] leading-none font-bold tracking-[-0.03em] text-ink">{value}</span>
      {sub && <span className="mt-1.5 truncate text-[12px] text-ink-3">{sub}</span>}
    </div>
  );
}

const CHIP_TONE: Record<string, string> = {
  neutral: "border-line-2 bg-surface-2 text-ink-2",
  up: "border-up/35 bg-up/10 text-up",
  down: "border-down/35 bg-down/10 text-down",
  wait: "border-wait/40 bg-wait/10 text-wait",
  brand: "border-desk/50 bg-desk/10 text-desk",
  ai: "border-ai/40 bg-ai/10 text-ai",
  people: "border-people/50 bg-people/10 text-people",
  ghost: "border-dashed border-line-3 bg-transparent text-ink-3",
};

export function Chip({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: keyof typeof CHIP_TONE;
  children: ReactNode;
  className?: string;
}) {
  return <span className={`chip ${CHIP_TONE[tone] ?? CHIP_TONE.neutral} ${className}`}>{children}</span>;
}

export function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 gap-1 rounded-[12px] border border-line-2 bg-surface p-1">
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={`relative flex min-h-[44px] items-center justify-center rounded-[9px] px-3 font-display text-[16px] font-bold transition duration-300 ${on ? "bg-surface-3 text-ink shadow-[inset_0_0_0_1px_var(--line-2)]" : "text-ink-3"}`}
          >
            {o.label}
            {on && <span aria-hidden="true" className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-desk" />}
          </button>
        );
      })}
    </div>
  );
}

export function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-line-2 bg-surface-2/80 text-ink-2 transition duration-500 hover:border-line-3 hover:text-ink"
    >
      {children}
    </button>
  );
}
