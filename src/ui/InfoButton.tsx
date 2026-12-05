type InfoButtonProps = {
  open: boolean;
  onClick: () => void;
  /** Id of the note this button shows and hides. */
  controls: string;
  label: string;
};

/** The round (i) that opens a short explanation. */
export function InfoButton({ open, onClick, controls, label }: InfoButtonProps) {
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
        className={`grid size-[22px] place-items-center rounded-full border font-display text-caption leading-none font-bold transition-colors ${open ? "border-brand bg-brand/15 text-brand" : "border-line-3"}`}
      >
        i
      </span>
    </button>
  );
}
