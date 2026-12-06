import { he } from "../../copy/he";
import type { LatLng } from "../../domain/types";
import { googleMapsUrl, wazeUrl } from "../../lib/navigate";
import { Navigation } from "../../ui/icons";

type NavButtonsProps = {
  to: LatLng;
  /** The place's name, for screen readers ("נווט אל …"). */
  name: string;
  /** Only the village is known; say so on the button. */
  approximate?: boolean;
  /** The place's own site, as a third, quiet action. */
  site?: { url: string; label: string };
};

/** נווט (Google Maps) first, then Waze, then the site. Links, so they open the apps and work as plain URLs. */
export function NavButtons({ to, name, approximate = false, site }: NavButtonsProps) {
  const copy = he.navigate;
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <a
        href={googleMapsUrl(to)}
        target="_blank"
        rel="noreferrer"
        aria-label={copy.googleLabel(name, approximate)}
        className="press inline-flex min-h-11 items-center gap-1.5 rounded-chip bg-brand px-4 text-small font-semibold text-on-brand"
      >
        <Navigation className="size-4" aria-hidden="true" />
        {approximate ? copy.googleApprox : copy.google}
      </a>
      <a
        href={wazeUrl(to)}
        target="_blank"
        rel="noreferrer"
        aria-label={copy.wazeLabel(name)}
        className="press inline-flex min-h-11 items-center rounded-chip border border-line-3 px-4 text-small font-medium text-ink"
      >
        Waze
      </a>
      {site && (
        <a
          href={site.url}
          target="_blank"
          rel="noreferrer"
          className="press inline-flex min-h-11 items-center rounded-chip px-3 text-small font-medium text-brand underline decoration-line-3 underline-offset-4"
        >
          {site.label} ↗
        </a>
      )}
    </div>
  );
}
