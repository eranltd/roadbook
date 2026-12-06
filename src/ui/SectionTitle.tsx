type TitleSize = "sm" | "md" | "lg";

const SIZE_CLASS: Record<TitleSize, string> = {
  sm: "text-lead",
  md: "text-title-sm",
  lg: "text-display",
};

type SectionTitleProps = {
  title: string;
  sub?: string;
  /** A screen's title is its h1 and takes focus when the tab changes. */
  as?: "h1" | "h2" | "h3";
  size?: TitleSize;
  id?: string;
};

export function SectionTitle({ title, sub, as: Tag = "h2", size = "md", id }: SectionTitleProps) {
  return (
    <div className="min-w-0">
      <Tag id={id} tabIndex={Tag === "h1" ? -1 : undefined} className={`headline outline-none ${SIZE_CLASS[size]}`}>
        {title}
      </Tag>
      {sub && <p className="mt-1.5 max-w-[38ch] text-small text-ink-2">{sub}</p>}
    </div>
  );
}
