import list from "./sample/photos.json";

/** A photo from Wikimedia Commons, with what its licence asks for: the author, the licence, and a link. */
export type Photo = {
  avif: string;
  webp: string;
  /** Hebrew description for a photo that carries meaning; thumbnails beside a name are decorative. */
  alt: string;
  artist: string;
  license: string;
  licenseUrl: string | null;
  page: string;
};

type Entry = {
  file: string;
  kind: "hero" | "thumb";
  alt?: string;
  page: string;
  artist: string;
  license: string;
  licenseUrl: string | null;
};

const entries = list as Record<string, Entry>;
const root = `${import.meta.env.BASE_URL}photos/`;

function toPhoto(key: string, entry: Entry): Photo {
  const name = key.replace(":", "-");
  return {
    avif: `${root}${name}.avif`,
    webp: `${root}${name}.webp`,
    alt: entry.alt ?? "",
    artist: entry.artist,
    license: entry.license,
    licenseUrl: entry.licenseUrl,
    page: entry.page,
  };
}

function lookup(key: string): Photo | undefined {
  const entry = entries[key];
  return entry ? toPhoto(key, entry) : undefined;
}

/** The base's landscape photo, if the trip has one. */
export const basePhoto = (baseId: string) => lookup(`base:${baseId}`);

/** A small square photo of the place, if there is a real one; otherwise the card shows an icon. */
export const placePhoto = (placeId: string) => lookup(`place:${placeId}`);

/** Every photo with its credit, for the credits list. */
export const allPhotos = (): { key: string; photo: Photo }[] =>
  Object.entries(entries).map(([key, entry]) => ({ key, photo: toPhoto(key, entry) }));
