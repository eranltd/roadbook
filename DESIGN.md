---
name: Roadbook
description: The travel buddy who knows the place. A Hebrew-first family trip app.
colors:
  limestone: "oklch(0.972 0.006 130)"
  surface: "oklch(0.995 0.002 130)"
  surface-2: "oklch(0.95 0.007 130)"
  surface-3: "oklch(0.92 0.009 130)"
  slate-ink: "oklch(0.27 0.025 250)"
  slate-ink-2: "oklch(0.43 0.022 250)"
  slate-ink-3: "oklch(0.52 0.018 250)"
  garda-teal: "oklch(0.5 0.095 205)"
  verona-rose: "oklch(0.52 0.13 15)"
  meadow-green: "oklch(0.5 0.11 150)"
  family-sun: "oklch(0.49 0.12 70)"
  warn: "oklch(0.52 0.13 50)"
  bad: "oklch(0.53 0.17 25)"
  ok: "oklch(0.5 0.12 150)"
  evening-ground: "oklch(0.2 0.018 250)"
  evening-surface: "oklch(0.245 0.02 250)"
  evening-ink: "oklch(0.95 0.008 85)"
  evening-teal: "oklch(0.78 0.1 200)"
typography:
  display:
    fontFamily: "Rubik Variable, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 650
    lineHeight: 1.18
  headline:
    fontFamily: "Rubik Variable, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 650
    lineHeight: 1.18
  title:
    fontFamily: "Rubik Variable, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 650
    lineHeight: 1.18
  body:
    fontFamily: "Rubik Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Rubik Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  chip: "999px"
  tile: "1rem"
  card: "1.375rem"
spacing:
  gutter: "1rem"
  card-padding: "1rem"
  section: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.garda-teal}"
    textColor: "{colors.surface}"
    rounded: "{rounded.chip}"
    height: "3rem"
  chip-filter:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.slate-ink-2}"
    rounded: "{rounded.chip}"
    height: "2.75rem"
  chip-filter-on:
    backgroundColor: "{colors.garda-teal}"
    textColor: "{colors.surface}"
    rounded: "{rounded.chip}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "1rem"
  input:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.tile}"
    height: "3rem"
---

# Design System: Roadbook

Written from the built redesign (December 2026). Source of truth for the values: `src/index.css`.

## Overview

**Creative North Star: "The Sunlit Roadbook"** _(chosen by the autonomous run; confirm or rename)_

A family's trip notebook carried through an Italian summer. Every screen is anchored in the landscape it
describes: real photos of Verona, Lake Garda and the Dolomites, and one colour per base that follows the trip
through the route, the day rail and the places list. Surfaces are soft and light, as if read outdoors; the
evening theme is a calm slate night, composed rather than inverted.

It is an app, not a magazine (Impeccable Operate mode): one rounded Hebrew family, fixed rem steps, standard
controls, and motion that explains state rather than decorates.

**Key Characteristics:**

- Light by default; evening (dark) theme on request, remembered on the device.
- One family, Rubik, for Hebrew and Latin; no uppercase, no tracked labels.
- Rounded cards with offset, soft shadows; never a card inside a card.
- Photos are real, credited and self-hosted; a place with no real photo gets an icon, never a stand-in.
- Base colours carry meaning (which part of the trip), not decoration.

## Colors

A pale Dolomite-limestone ground, slate ink, one action teal, and three base hues taken from the places.

### Primary

- **Garda Teal** (oklch(0.5 0.095 205), evening oklch(0.78 0.1 200)): actions, the active tab, links, focus
  rings, selected filters, icons in card headers.

### Secondary

- **Verona Rose** (oklch(0.52 0.13 15)), **Garda Teal** (shared with primary) and **Meadow Green**
  (oklch(0.5 0.11 150)): the three base tones, `--base-1..3`, in route order. Dots, the route ribbon line,
  the day rail marker, date numbers in the day list, icon tiles for places without a photo.

### Tertiary

- **Family Sun** (oklch(0.49 0.12 70)): family recommendations only (the hand-heart, "recommended by").

### Neutral

- **Limestone** (oklch(0.972 0.006 130)): page ground. A breath of green keeps it off the cream cluster.
- **Surface / Surface 2 / Surface 3**: cards; quiet wells, rails and inputs; photo placeholders.
- **Slate Ink 1–3**: text, secondary text (7.5:1), tertiary text (5:1 on the ground).
- **Lines** (ink at 8 / 14 / 26%): dividers inside cards, dashed sample chips, input borders.

### Named Rules

**The Base Colour Rule.** A base hue marks which part of the trip something belongs to. Never use it for
emphasis or decoration.
**The One Voice Rule.** Teal is the only action colour; status colours (ok, warn, bad) appear as dots, icons
and tinted notices, never as buttons.

## Typography

**Display, body and labels:** Rubik Variable (self-hosted, Latin and Hebrew subsets precached), falling back
to the system UI face.

**Character:** rounded terminals and open Hebrew letterforms: friendly without being childish.

### Hierarchy

- **Display** (650, 2rem, 1.18): screen titles (h1).
- **Headline** (650, 1.625rem): section titles on a screen, the day's main title.
- **Title** (650, 1.1875–1.375rem): card titles, place names, base names.
- **Body** (400, 1rem, 1.6): plans, notes; secondary text at 0.875rem.
- **Label** (500, 0.8125rem): dates, source kinds, meta lines. Sentence case, no tracking.

Headings use `text-wrap: balance`, body text `pretty`. Numbers use tabular figures and run LTR inside RTL text.

## Layout

A single phone column, `max-width: 36rem`, 1rem gutters, centred on larger screens. Sticky header (3.75rem)
and fixed bottom tab bar (4rem plus the home indicator). Sections are separated by 2.5–3rem with more space
above a heading than below. Horizontal rails (days, filters) bleed to the screen edge and scroll with snap.

## Elevation & Depth

Lifted, ambient. Cards sit on the ground with a contact shadow plus a soft offset one; the leading card on a
screen and the selected day use the deeper "lift". In the evening theme shadows deepen and a 1px hairline
outlines each card, because shadows alone vanish on dark ground.

### Shadow Vocabulary

- **card** (`0 1px 2px oklch(0.27 0.03 250 / 0.06), 0 10px 28px -14px oklch(0.27 0.04 250 / 0.22)`): every card,
  segmented thumb, unselected filter chip.
- **lift** (`0 2px 4px oklch(0.27 0.03 250 / 0.08), 0 18px 40px -18px oklch(0.27 0.04 250 / 0.32)`): the
  featured card, the selected day.

### Named Rules

**The No Glow Rule.** No zero-offset coloured shadows, text glows, radial halos or grid backdrops.

## Shapes

Generous, consistent rounding: cards 1.375rem, tiles, inputs and photos inside lists 1rem, chips and buttons
fully round. Photos are cropped to fixed ratios (16:9 ribbon, 21:9 day banner, 3:1 places banner, 1:1
thumbnails) so nothing jumps while loading.

## Components

### Buttons

- **Primary:** teal fill, near-white text, fully round, 3rem tall. Press scales to 0.97.
- **Secondary:** Surface 2 fill, ink text, fully round.
- **Icon buttons:** 2.75rem circles on Surface 2.

### Chips

- **Filter:** white with the card shadow and a line icon; on: teal fill, the icon turns into a tick.
- **Info chips:** Surface 2 (neutral), Family Sun tint (family), dashed outline (sample, unverified).

### Cards / Containers

- One level only. Inside a card: rows divided by hairlines, or a quiet Surface 2 "well" with no border or
  shadow. Padding 1rem.

### Inputs / Fields

- Surface 2 fill, 1px line border, 1rem radius, 3rem tall, 16px text (no iOS zoom); focus turns the border
  teal and shows the 2.5px focus ring.

### Navigation

- Bottom tabs with Lucide icons and labels; the active tab is teal with a soft teal pill behind the icon that
  scales in.
- Segmented controls: a raised thumb slides to the choice (RTL aware).

### Route ribbon (signature)

Each base is a photo card in driving order, joined by a line in the base's colour on the start side; the card
says the role, number of days and dates, and opens that base's places.

### Lock screen

The Dolomites photo, a card overlapping it with the lock. Unlocking is the one authored moment: the shackle
swings open (260ms), then the card rises and fades while the photo fades out (about 680ms in all). A wrong
password nudges the card sideways once.

## Motion

- Easing `cubic-bezier(0.16, 1, 0.3, 1)` for entrances; exits use an ease-in and run faster.
- State changes 180–280ms (filters, thumbs, tab pill, day marker); screen entrance 360ms; list items rise with
  a 40ms stagger capped at six items.
- Transform and opacity only.
- Reduced motion keeps the fades (160–200ms) and drops travel, scale, the shake and smooth scrolling.

## Do's and Don'ts

### Do:

- **Do** use real, credited photos of the actual place, self-hosted as AVIF with a WebP fallback, and add the
  credit to `src/data/sample/photos.json` through `npm run photos`.
- **Do** keep Hebrew copy in `src/copy/he.ts` and wrap Latin names, licences and numbers in `dir="ltr"` or
  `<bdi>`.
- **Do** use Lucide icons (or one drawn on the same 24px, 2px round-stroke grid in `src/ui/icons.tsx`).

### Don't:

- **Don't** add eyebrows or kickers above headings, stat tiles, gradient text, glass panels or side-stripe
  accent borders.
- **Don't** put a bordered or shadowed box inside a card.
- **Don't** hotlink images or use stock photos of somewhere else.
- **Don't** animate layout properties (width, height, top, margin).
