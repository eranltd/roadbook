import { describe, expect, it } from "vitest";
import { SAMPLE_TRIP } from "./sample/trip";
import { allPhotos, basePhoto, placePhoto } from "./photos";

// The files in public/photos, by their served path ("/photos/x.avif"). Only the keys are used.
const shipped = new Set(
  Object.keys(import.meta.glob("../../public/photos/*")).map((path) => path.replace("../../public", "")),
);

describe("trip photos", () => {
  it("credit every photo with its author, a free licence and its Commons page", () => {
    for (const { key, photo } of allPhotos()) {
      expect(photo.artist, key).not.toBe("");
      expect(photo.license, key).toMatch(/^(CC0|Public domain|CC BY(-SA)? \d\.\d)/);
      expect(photo.page, key).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    }
  });

  it("ship both files for every photo, from the app itself (no hotlinking)", () => {
    for (const { key, photo } of allPhotos()) {
      expect(shipped.has(photo.avif), `${key} avif`).toBe(true);
      expect(shipped.has(photo.webp), `${key} webp`).toBe(true);
    }
  });

  it("give every sample base a described landscape, and only real places a photo", () => {
    for (const base of SAMPLE_TRIP.bases) expect(basePhoto(base.id)?.alt, base.id).toBeTruthy();
    const placeIds = new Set(SAMPLE_TRIP.places.map((place) => place.id));
    for (const { key } of allPhotos().filter(({ key }) => key.startsWith("place:"))) {
      expect(placeIds.has(key.slice("place:".length)), key).toBe(true);
    }
    expect(placePhoto("malga")).toBeUndefined();
  });
});
