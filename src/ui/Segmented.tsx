import type { CSSProperties } from "react";

type SegmentedProps<T extends string> = {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly { value: T; label: string }[];
};

/** One choice out of a few, as equal-width buttons, with a raised thumb that slides to the choice. */
export function Segmented<T extends string>({ label, value, onChange, options }: SegmentedProps<T>) {
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const style = { "--n": options.length, "--idx": index } as CSSProperties;

  return (
    <div
      role="group"
      aria-label={label}
      className="segmented relative grid gap-1 rounded-chip bg-surface-2 p-1"
      style={style}
    >
      <span aria-hidden="true" className="thumb seg-thumb absolute inset-y-1 start-1 rounded-chip bg-surface" />
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={`press relative flex min-h-11 items-center justify-center rounded-chip px-3 text-control font-medium transition-colors duration-200 ${selected ? "text-ink" : "text-ink-3"}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
