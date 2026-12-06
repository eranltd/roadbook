import { Info } from "./icons";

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
      className={`press -mt-1 -me-2 grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-200 ${open ? "text-brand" : "text-ink-3 hover:text-ink"}`}
    >
      <Info className="size-5" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
