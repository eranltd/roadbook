import type { LatLng } from "../domain/types";

/**
 * Google Maps directions through the universal URL: it opens the Google Maps app on an iPhone that has it, and
 * the website otherwise. https://developers.google.com/maps/documentation/urls/get-started#directions-action
 */
export function googleMapsUrl({ lat, lng }: LatLng): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

/** Waze, navigating straight away. https://developers.google.com/waze/deeplinks */
export function wazeUrl({ lat, lng }: LatLng): string {
  return `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
}
