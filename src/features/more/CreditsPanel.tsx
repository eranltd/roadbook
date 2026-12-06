import { useTrip } from "../../app/TripContext";
import { he } from "../../copy/he";
import { allPhotos } from "../../data/photos";
import { Camera } from "../../ui/icons";
import { PhotoImage } from "../../ui/PhotoImage";
import { Section } from "../../ui/Section";

const { credits } = he.more;

/** Who took each photo and under which licence, as the licences ask. */
export function CreditsPanel() {
  const { trip } = useTrip();
  const nameOf = (key: string) => {
    const [kind, id] = key.split(":");
    const list = kind === "base" ? trip.bases : trip.places;
    return list.find((item) => item.id === id)?.name ?? id;
  };

  return (
    <Section title={credits.title} icon={Camera} framed className="mt-3">
      <p className="mt-2 text-small text-ink-2">{credits.intro}</p>
      <ul className="mt-3 divide-y divide-line">
        {allPhotos().map(({ key, photo }) => (
          <li key={key} className="flex items-center gap-3 py-2.5">
            <PhotoImage photo={photo} width={240} height={240} alt="" className="size-10 shrink-0 rounded-[0.625rem]" />
            <p className="min-w-0 text-caption text-ink-2">
              <span className="block font-medium text-ink">{nameOf(key)}</span>
              <span className="block">
                {credits.photoBy("")}
                <bdi>{photo.artist}</bdi>
              </span>
              <bdi>
                {photo.licenseUrl ? (
                  <a href={photo.licenseUrl} target="_blank" rel="noreferrer" className="underline underline-offset-3">
                    {photo.license}
                  </a>
                ) : (
                  photo.license
                )}
              </bdi>
              {" · "}
              <a href={photo.page} target="_blank" rel="noreferrer" className="text-brand underline underline-offset-3">
                {credits.source}
              </a>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-caption text-ink-3">
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-3"
        >
          {credits.maps}
        </a>
      </p>
      <p className="mt-1 text-caption text-ink-3">{credits.icons}</p>
    </Section>
  );
}
