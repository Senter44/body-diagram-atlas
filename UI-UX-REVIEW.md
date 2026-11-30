# UI/UX Review — Body Diagram Atlas

Reviewed 2026-11-30 on branch `feat/body-map` (after the see-through body map work).
All 12 pages were checked at **1440px** and **390px** by an automated audit plus a visual
pass over every diagram. Re-run the same checks with `node tests/ui-audit/run.mjs`
(see the header of that file).

Most problems come from **shared components**, so fixing a component fixes it on every
page that uses it. Issues are ordered by how much they hurt understanding.

---

## P0 — Broken or misleading (fix first)

### 1. `SyncedDiagram` layout: tiny trace, huge empty panel (all 11 system pages)
`src/components/SyncedDiagram.astro`
- The two panels sit side by side. The trace SVG renders ~135–145px tall while the anatomy
  SVG renders 420–690px tall, leaving a large empty area under the trace on every page
  (e.g. skeletal 134 vs 647px, digestive 135 vs 691px, lymphatic 135 vs 691px).
- The anatomy SVG scales to the full panel width with no height cap, so simple drawings
  (the skeletal bone, the digestive tract) become enormous.
- Trace labels render at 4–9px (unreadable), and on phones at 3–5px.
- The legend uses `auto-fit minmax(220px)`, so 5 steps lay out as 4 + 1 orphan, and short
  durations wrap mid-value ("Days 1–" / "7", "Months–1" / "yr").

**Fix direction:** put the trace full-width on top with a sensible height, and the anatomy
below (or beside it only when both fit) with a `max-height` (~380px) and centred. Make the
legend a single row of equal steps on desktop (one column per segment) and a vertical list
on phones. No SVG text may render under 11px at any width.

### 2. Stage overlays drawn on top of each other (skeletal, reproductive, respiratory, integumentary)
Each stage's artwork and label is drawn at the same spot, and inactive stages stay at
55% opacity, so every state is visible at once:
- **Skeletal** "Fracture repair": five labels stacked into an unreadable smear
  ("clot / immune cells / cartilage / new bone / reshaped"), five coloured rings merged.
- **Reproductive** "Menstrual cycle": four uterine-lining states stacked into a muddy brown
  blob; labels "shedding / rebuilding / thick / thickest" overlap.
- **Respiratory** "Breath cycle": "full" × "emptying" and "diaphragm flat" × "diaphragm domed".
- **Integumentary** "Thermoregulation": duplicated "HOT HOT" and "COLD COLD" labels;
  "hair up" collides with the panel label.

**Fix direction:** for *state* diagrams (one picture per stage), show only the active
stage's group; show stage 1 by default instead of all stages. Keep the dim-others
behaviour only for *location* diagrams where segments occupy different places
(e.g. the ECG × heart). Add a per-diagram option such as `mode="states" | "regions"`.

### 3. `CrossSection` callouts point at nothing and overlap (9 pages)
`src/components/CrossSection.astro` positions callouts only by `top` % in side columns.
There is no anchor point on the drawing, so leader lines end in empty space, and callouts
with close `top` values overlap. Seen on: long bone (skeletal), neuron (nervous),
heart (circulatory), alveolus (respiratory — three labels stacked on top of each other),
villi (digestive), sarcomere (muscular), kidney + nephron (urinary), skin (integumentary).

**Fix direction:** give each callout an anchor (`x`,`y` in the drawing's own coordinates),
draw leader lines from the label to that anchor in an overlay, and lay labels out with a
minimum vertical gap so they can never overlap. On phones, switch to numbered markers on
the drawing with a numbered list underneath.

### 4. `HotspotImage` dots sit off the drawing (7 diagrams)
Hotspot dots float in empty space beside the figure instead of on the part they name:
brain lobes (nervous), bronchial tree (respiratory), major muscles (muscular), lymph nodes
(lymphatic), enzyme map (digestive), glands (endocrine), axial/appendicular (skeletal).
Likely cause: `x`/`y` percentages are relative to the padded container, not the SVG box.

**Fix direction:** position dots in the SVG's own coordinate space (render them inside the
SVG, or size the overlay exactly to the SVG's box), then correct each coordinate so the
dot sits on its structure. Number the dots and the legend cards so they match, and
highlight both together on hover/tap/focus.

### 5. Text cut off at diagram edges
"threshold (-…", "resting (-70…" (action potential), "(brain: pain felt later…" (reflex),
"vas defe…", "epididy…" (male anatomy), "…ituitary" (HPT axis), "growth h…" (hormone
day chart). Widen the viewBox or move the labels inside it.

### 6. Text contrast fails across the site
`--muted2` (#a89880) is used for text and measures ~2.4:1 on cream (needs 4.5:1):
fact labels, organ-card stat labels, chart notes, figure captions, flashcard hints.
`--muted` is 4.45:1 (just under). Several system accents fail as text colour:
endocrine gold ~2.4:1, skeletal ~2.6:1, reproductive ~3.4:1, urinary ~3.6:1,
lymphatic ~3.9:1. The footer line "Consult a healthcare professional…" is ~1.1:1 (invisible).

**Fix direction:** keep `--muted2` for decoration only; add darker text tokens
(and an `--accent-text` per system that reaches 4.5:1) and use them for all text.

---

## P1 — Hard to use or inconsistent

7. **Hub explorer is below the fold and small.** The controls stack above the body, so on a
   1440×900 screen the body starts ~550px down; it renders ~260px wide, and at "All" the
   overlapping organs read as one muddy blob. Put the body beside the controls on desktop,
   make it larger (~420px+), and default to a cleaner starting view (e.g. depth "Organs").
   `src/components/BodyExplorer.astro`, `src/pages/index.astro`.
8. **Hero title gap.** Titles with a suffix ("The Human / *Skeletal* / System") show a large
   blank gap before the last line. `src/components/Hero.astro` (h1 with `<br>`s).
9. **"The real anatomy" section is unbalanced.** A small image floats beside a short text
   block with large empty areas, and the hotspot dots are large enough to hide the
   illustration.
10. **Fact cards ("By the numbers") have uneven heights.** In the 4-column grid, short cards
    leave big blank areas next to long ones; value colours rotate through tones that fail
    contrast (gold "Femur", "~9").
11. **Emoji used as diagram icons look arbitrary.** Joint types (horse = saddle, egg =
    condyloid, arrow = plane), digestive clock nodes (lips, blue triangle, swirl), hub
    system cards, tips. Replace with one consistent set of simple inline-SVG line icons, or
    with the joint shape itself for the joint-type table.
12. **Journey steps on phones**: the content column overflows the viewport on every
    system page (`.j-content`), and the step number (10px) collides with the circle.
    `src/components/JourneyStep.astro`.
13. **Chapter eyebrows wrap with an orphan "·"** on phones ("CHAPTER 03 ·" / "THE …").
14. **Phone diagrams are too small to read**: pulmonary vs systemic loop, ECG trace,
    antibody diagram, hormone chart. Give figures a minimum width with horizontal scroll
    (with a visible hint), or a simplified phone layout.
15. **Arrow glyphs may not render in serif headings**: "Blood sugar ↑/↓" rendered as
    "Blood sugar :" in Edge. Use a font that has the glyph (DM Sans) or an inline icon.

---

## P2 — Anatomy drawings that teach the wrong shape

16. **Neuron** (nervous): dendrites float detached from the cell body; the "syn" marker is
    at the dendrites rather than the axon terminals.
17. **Heart cross-section** (circulatory): caption promises four valves but none are drawn;
    the IVC is a box floating outside the heart; great vessels are disconnected stubs.
18. **Kidney** (urinary): ureter leaves from the bottom pole instead of the hilum.
19. **Nephron** (urinary, both diagrams): gaps between tubule segments; labels sit on the lines.
20. **Male anatomy** (reproductive): vas deferens drawn as a huge loop; labels cut off.
21. **Glands map** (endocrine): gonads drawn on the thighs; body has no arms.
22. **Pulmonary vs systemic** (circulatory): arrows run through their own labels
    ("pulm. arteries", "vena cava", "CO₂ out · O₂ in").
23. **Action potential** (nervous): "depolarisation" crosses the curve; "peak" shown twice;
    the K⁺ dot is off the curve.

## P3 — Content that contradicts the audited pages

24. Hub (`src/pages/index.astro`) still says "100,000 km of vessels / would wrap the Earth
    twice" (flagged as a Krogh-1922 overestimate on the circulatory page), "Blood is 92%
    water" (corrected to plasma ~92%, whole blood ~80%), and "the size of a tennis court"
    (corrected to about ⅓ of a tennis court). Make the hub match the audited JSON content.
25. Endocrine "Hormones Across a Day": cortisol peaks around 04:00–05:00 in the chart, but
    the audited content says ~08:00.

---

## What already works well (keep)
- ECG × heart synced diagram (circulatory) — the clearest diagram on the site.
- X-ray body map heroes and the nav locator.
- Remodelling / glucose / HPG cycle diagrams, donut charts, vessel hierarchy cards.
- Flashcards / quiz, tips grid, journey timeline on desktop.
