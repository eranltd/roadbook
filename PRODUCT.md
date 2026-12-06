# Roadbook: product context

Development notes for designers and agents (Impeccable `init`). Not shipped to the browser.
Facts marked _(inferred)_ were not confirmed in an interview; the autonomous run inferred them from the brief and
the repo, and they should be checked.

## Register

product: an app UI (Impeccable **Operate** mode). People use it to get a job done on a phone, often several times
a day during the trip.

## Users

Israeli parents planning and then driving a self-drive family trip in Europe. The first real trip is the
Dolomites in August 2027 (Verona, Lake Garda, Val Gardena) with two girls, 2 and 5. They read Hebrew, right to
left, on an iPhone. During the trip they open it in the car park, at breakfast, and in bright outdoor light
_(inferred)_; in the evening they plan the next day, often in a dark room with a sleeping child _(inferred)_.

## Job

Know what today looks like, what to do if it fails or rains, when the little one naps, and which nearby places
real families recommended for children these ages. Trust comes from named sources: AI organizes, it never
invents.

## Brand personality

"Your travel buddy who knows the place." Warm, calm, practical, a little playful; never salesy, never a
dashboard. _(inferred: "softer", "warm", "family-travel feel" from the owner's request.)_

## Anti-references

- The previous dark trading-terminal look (near-black, orange glow, condensed uppercase, mono labels).
- Generic travel-booking UI: stat tiles, deal badges, stock "wanderlust" photography.
- The AI cream + serif + terracotta cluster.

## Constraints

- Hebrew first, RTL, `lang="he"`; numbers and Latin place names stay LTR.
- Works offline after one visit (PWA); every asset is self-hosted.
- WCAG AA contrast, 44px targets, reduced-motion respected.
- Private trip data is never sold or shared.
- Images only from Wikimedia Commons or Unsplash, licence checked, credited in the app.
