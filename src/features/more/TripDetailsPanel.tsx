import { useTrip } from "../../app/TripContext";
import { openPicker } from "../../app/tripChoice";
import { partyText } from "../../copy/format";
import { he } from "../../copy/he";
import { Route } from "../../ui/icons";
import { Section } from "../../ui/Section";

/** The trip and who travels, with the way back into the setup sheet. */
export function TripDetailsPanel() {
  const { entry, party } = useTrip();
  return (
    <Section title={entry.title} icon={Route} framed className="mt-6">
      <p className="mt-2 text-small text-ink-2">{partyText(party.adults, party.childAges)}</p>
      <button
        type="button"
        onClick={openPicker}
        className="press mt-3 inline-flex min-h-11 items-center rounded-chip bg-brand px-5 text-body font-semibold text-on-brand"
      >
        {he.picker.edit}
      </button>
    </Section>
  );
}
