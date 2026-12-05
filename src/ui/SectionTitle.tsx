type TitleSize = "sm" | "md" | "lg";

const SIZE_CLASS: Record<TitleSize, string> = {
  sm: "text-title-sm",
  md: "text-title",
  lg: "text-[clamp(1.875rem,8vw,2.75rem)]",
};

type SectionTitleProps = {
  title: string;
  eyebrow?: string;
  sub?: string;
  /** A screen's title is its h1 and takes focus when the tab changes. */
  as?: "h1" | "h2";
  size?: TitleSize;
  id?: string;
};

export function SectionTitle({ title, eyebrow, sub, as: Tag = "h2", size = "md", id }: SectionTitleProps) {
  return (
    <div className="min-w-0">
      {eyebrow && <p className="kicker mb-1.5">{eyebrow}</p>}
      <Tag id={id} tabIndex={Tag === "h1" ? -1 : undefined} className={`headline outline-none ${SIZE_CLASS[size]}`}>
        {title}
      </Tag>
      {sub && <p className="mt-1.5 max-w-[40ch] text-small leading-snug text-ink-2">{sub}</p>}
    </div>
  );
}
