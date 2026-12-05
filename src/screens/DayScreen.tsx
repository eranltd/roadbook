import { Chip, Container, SectionTitle } from "../components/ui";

const LANES = [
  {
    tone: "brand" as const,
    title: "עיקרית",
    text: "התוכנית של היום. אליה מתכננים את השעות, ואת ארוחת הערב בסוף.",
  },
  {
    tone: "wait" as const,
    title: "חלופה",
    text: "אם העיקרית עמוסה, סגורה, או פשוט לא היום. אותה שגרת שנת צהריים.",
  },
  {
    tone: "neutral" as const,
    title: "גשם",
    text: "מקום מקורה קרוב לבסיס. לא מאבדים את היום כי השמים נסגרו.",
  },
];

const RHYTHM = [
  { label: "שנת צהריים", text: "חלון לכל בת, לא «מתישהו אחה״צ»." },
  { label: "ארוחות", text: "בוקר, צהריים, וערב — הערב במקום שבו היום נגמר." },
  { label: "נסיעה", text: "זמן מהבסיס של אותו יום, לא מנקודת ההתחלה של הטיול." },
];

export function DayScreen() {
  return (
    <Container className="pt-6">
      <SectionTitle
        as="h1"
        id="page-title"
        eyebrow="היום"
        title="סדר היום"
        size="lg"
        sub="כל יום נשען על בסיס אחד. מכאן יוצאים, לכאן חוזרים."
      />

      <ol className="mt-5 grid gap-2">
        {LANES.map((lane) => (
          <li key={lane.title} className="panel px-4 py-3.5">
            <Chip tone={lane.tone}>{lane.title}</Chip>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{lane.text}</p>
          </li>
        ))}
      </ol>

      <section className="mt-5" aria-labelledby="rhythm-title">
        <h2 id="rhythm-title" className="micro">
          הקצב של היום
        </h2>
        <ul className="mt-3 grid gap-2">
          {RHYTHM.map((row) => (
            <li key={row.label} className="tile flex items-start gap-3 px-4 py-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-desk" />
              <span>
                <span className="block text-[15px] font-semibold text-ink">{row.label}</span>
                <span className="mt-0.5 block text-[14px] leading-snug text-ink-2">{row.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
