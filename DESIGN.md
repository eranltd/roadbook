---
name: Roadbook
description: The travel buddy who knows the place. A Hebrew-first family trip app.
colors:
  paper: "oklch(0.985 0.004 135)"
  surface: "oklch(1 0 0)"
  surface-2: "oklch(0.965 0.006 135)"
  ink: "oklch(0.27 0.012 160)"
  ink-2: "oklch(0.43 0.012 160)"
  ink-3: "oklch(0.52 0.012 160)"
  sage: "oklch(0.49 0.05 150)"
  base-rose: "oklch(0.5 0.08 15)"
  base-teal: "oklch(0.48 0.06 205)"
  base-meadow: "oklch(0.48 0.07 135)"
  gold: "oklch(0.5 0.085 75)"
  bad: "oklch(0.5 0.13 25)"
  evening-paper: "oklch(0.21 0.012 160)"
  evening-ink: "oklch(0.94 0.012 95)"
  evening-sage: "oklch(0.8 0.06 150)"
typography:
  display:
    fontFamily: "Assistant, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
  headline:
    fontFamily: "Assistant, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Assistant, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Assistant, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  script:
    fontFamily: "Gveret Levin, cursive"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1.1
rounded:
  chip: "999px"
  tile: "0.875rem"
  card: "1.25rem"
spacing:
  gutter: "1rem"
  card-padding: "1.25rem"
  section: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.surface}"
    rounded: "{rounded.chip}"
    height: "3rem"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "1.25rem"
  input:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    height: "3rem"
---

# Design System: Roadbook

Source of truth for the values: `src/index.css`. Written December 2026.

## Overview

**Creative North Star: "The Invitation Card"** _(chosen by the autonomous run; confirm or rename)_

Calm white paper, thin hairlines, one typeface throughout and one handwritten line per screen, like a wedding invitation
for a family trip. The job is decisions, not browsing: short tables, one clear pick, every fact with its source.
Impeccable Operate mode: fixed rem steps, standard controls, motion that explains state.

**Key Characteristics:**

- Near-white paper with a breath of green (kept off the cream cluster), white cards with a hairline and a faint
  shadow.
- One accent, sage: the Dolomite meadows and Garda's olive groves. Dusty rose is the wedding cliché and gold
  cannot carry text at 4.5:1.
- Assistant for headings and body (hierarchy from weight and size), Gveret Levin handwriting for one short line per screen.
- Tables for comparison, cards for detail; never a card inside a card.
- Light is the main theme; "evening" (dark) is a composed deep-ink variant, kept because tokens are roles.

## Colors

- **Sage** (oklch(0.49 0.05 150); evening oklch(0.8 0.06 150)): actions, links, the active tab, the pick
  marker, the handwriting.
- **Base tones** rose / teal / meadow (`--base-1..3`): which part of the trip something belongs to; dots and the
  day rail only.
- **Gold** (oklch(0.5 0.085 75)): family recommendations and the "estimate" marker.
- **Paper, surface, ink 1–3, lines** (ink at 9 / 15 / 28%): ground, cards, text, hairlines.

**The One Accent Rule.** Sage is the only action colour. Status colours never fill buttons.

## Typography

- **Display** Assistant 700, 2.25rem / 1.15: screen titles.
- **Headline** Assistant 600, 1.5rem / 1.2: card titles, place names, area names. No tracking: negative
  letter-spacing crowds Hebrew.
- **Figures** (nights, prices) Assistant 600 at the title size, tabular.
- **Body** Assistant 400, 17px / 1.6; secondary text 15px; labels 13px.
- **Script** Gveret Levin 400, 2.5rem (`text-script`): one line per screen (the start of the route, the area and
  its nights, the lock greeting, the day name). Its digits read like letters, so numbers inside it fall back to
  Assistant.

Both are OFL-1.1, self-hosted as subsets made by `npm run fonts` (Hebrew plus basic Latin, about 29 KB in
all, precached). Numbers use tabular figures and run LTR inside RTL text.

## Layout

One phone column, `max-width: 36rem`, 1rem gutters. Sticky header, fixed bottom tabs (מסלול / לינה / ימים /
מקומות / עוד). Comparison tables have at most three columns so they fit a 402px screen without sideways
scrolling; everything else lives in the card below.

## Elevation & Depth

Paper barely lifts off the table: a 1px hairline does the work, with a faint ambient shadow
(`--shadow-card`). The evening theme deepens the shadow.

**The No Glow Rule.** No coloured glows, gradient text, radial halos or grid backdrops.

## Shapes

Cards 1.25rem, tiles and inputs 0.875rem, chips and buttons fully round. The lock photo is an arch.

## Components

- **Comparison table:** hairline rows, the pick row tinted sage with a tick, estimates starred in gold.
- **Stay card:** name and "best for" chip, the one-line verdict, the price with its source and date, five
  amenity chips (yes / € paid / struck through no / dashed "not listed"), distance and kid fit, details on
  demand, a link to the place's own site.
- **Buttons:** sage fill, white text, fully round, 3rem; secondary outlined with a hairline.
- **Lock screen:** an invitation card: inset hairline frame (an outline, not a nested box), arched photo,
  handwritten welcome, bold title, a hairline rule with the lock.

## Maps

A sense of place without a tile server: `npm run maps` (scripts/maps/build-maps.mjs) draws one-colour line
SVGs per frame (region, Verona, Garda, Dolomites) from OpenStreetMap via Overpass (© OpenStreetMap
contributors, ODbL), clipped, merged and simplified. The app paints them through CSS masks in theme colours
(water sage, land ink-3), so one file serves both themes.

- **Backdrop:** the frame for the current screen, blurred, 11–16% opacity, faded at the edges, drifting slower
  than the page (off with reduced motion). Decorative (`aria-hidden`); cards stay opaque above it.
- **Route map:** the route drawn in sage ink (stroke-dashoffset), Gveret Levin labels with the nights.
- **Stays map:** numbered sage pins (numbers match the table, 44px tap area) that mark and scroll to the
  card; dashed pins are village-level locations; landmarks are quiet grey dots.

## Motion

- Entrances ease out (`cubic-bezier(0.16, 1, 0.3, 1)`); exits ease in and run faster.
- Screens fade up 6px (480ms); list items rise 8px with a 60ms stagger capped at six.
- The handwriting is uncovered from its start like ink (1100ms).
- Reduced motion keeps short fades and drops travel, the ink reveal's wipe and smooth scrolling.

## Do's and Don'ts

### Do:

- **Do** give every real price a source and the day it was read, or mark it as an estimate; say "not listed"
  rather than guess an amenity.
- **Do** keep Hebrew copy in `src/copy/he.ts`; wrap Latin names and numbers in `dir="ltr"` or `<bdi>`.
- **Do** use real, credited, self-hosted photos (`npm run photos`).

### Don't:

- **Don't** add eyebrows, stat tiles, gradient text, glass panels or side-stripe borders.
- **Don't** put a bordered box inside a card; don't let a table scroll sideways.
- **Don't** use the handwriting for more than one short line per screen, or for numbers.
