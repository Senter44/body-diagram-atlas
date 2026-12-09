# Body Diagram Atlas

A visual editorial atlas of the eleven major human body systems — built with [Astro](https://astro.build).

Cream paper, teal ink, Playfair Display serif, DM Sans / DM Mono. Infographic-first: each system page is built around 4–6 hand-illustrated SVG infographics, not paragraphs.

## What's in this project

| | |
|---|---|
| **Pages** | 12 (1 hub + 11 system pages) |
| **Reusable components** | 17 (layout, content cards, infographic helpers) |
| **Total infographics** | ~55 across all system pages |
| **JS shipped per page** | Near-zero — only small islands for hover-sync & layered diagrams |
| **Tooling** | Astro 4 · TypeScript · plain CSS · no Tailwind / React / D3 |

## Quick start

```bash
npm install         # one-time
npm run dev         # local dev server at http://localhost:4321
npm run build       # static build → ./dist/
npm run preview     # serve the production build locally
```

Requires Node 18.17+ (you have Node 20).

## Live site

**https://senter44.github.io/body-diagram-atlas/**

Every push to `master` rebuilds and redeploys the site through
[.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml).
GitHub Pages serves it under `/body-diagram-atlas/`, so the workflow builds with
`ATLAS_DEPLOY=github-pages`, which sets Astro's `base`. Local `dev`, `build` and
`preview` keep the site at `/`.

Write internal links and `public/` asset paths through `withBase()` from
[src/lib/paths.ts](src/lib/paths.ts), e.g. `href={withBase('/digestive')}`. A bare
`"/digestive"` works locally but breaks on the live site.

## Project layout

```
z-Body-diagram/
├── PLAN.md                       full project plan and content spec
├── README.md                     this file
├── package.json · astro.config.mjs · tsconfig.json
├── legacy/                       original HTML files (digestive + hub) — preserved
├── public/
│   └── neuro-ml-complete.html    standalone Neuro × ML dashboard
│                                 (linked from the nervous system page)
├── src/
│   ├── styles/
│   │   └── tokens.css            cream/teal palette + base styles + per-system accents
│   ├── layouts/
│   │   └── BaseLayout.astro      shared html/head/nav/footer wrapper
│   ├── components/
│   │   ├── Nav.astro             sticky nav with cross-system switcher
│   │   ├── Footer.astro
│   │   ├── Hero.astro            split hero with stats + body diagram slot
│   │   ├── SectionHeader.astro
│   │   ├── JourneyStep.astro     numbered timeline step
│   │   ├── OrganCard.astro
│   │   ├── FactCard.astro
│   │   ├── TipCard.astro
│   │   ├── BodySilhouette.astro  reusable body outline (slots for overlays)
│   │   ├── SyncedDiagram.astro   ⭐ static / hover-sync / animation modes
│   │   ├── CrossSection.astro    labelled anatomical diagram
│   │   ├── LayerStack.astro      stacked layers (skin, atmosphere-style)
│   │   ├── CycleDiagram.astro    circular cycle
│   │   ├── BarChart.astro
│   │   ├── DonutChart.astro
│   │   ├── Timeline.astro        phase strip
│   │   ├── ComparisonGrid.astro
│   │   └── HotspotImage.astro    image + hoverable hotspot dots
│   └── pages/
│       ├── index.astro                  hub — layered interactive body
│       ├── digestive.astro
│       ├── nervous.astro                links to /neuro-ml-complete.html
│       ├── circulatory.astro            ⭐ ECG × heart SyncedDiagram
│       ├── respiratory.astro            breath cycle SyncedDiagram
│       ├── skeletal.astro
│       ├── muscular.astro               AP × contraction SyncedDiagram
│       ├── endocrine.astro              HPT axis SyncedDiagram
│       ├── lymphatic-immune.astro
│       ├── urinary.astro                filtration stages SyncedDiagram
│       ├── reproductive.astro
│       └── integumentary.astro
└── dist/                         build output (gitignored)
```

## See-through body map

The hub, all eleven system heroes, and the navigation locator use the same illustrated body.
On the hub, combine a system pill with the five-stop depth slider, then select an organ on
the drawing or use the labelled structure picker. Enter/Space opens details; Escape or
Close returns focus to the selection. On phones, details appear in a bottom sheet.
Depth is a simplified presentation guide, not a literal anatomical cross-section.

- `src/data/body-map.ts` holds typed structure metadata, system labels and depth order.
- `BodyMap.astro` owns the shared SVG; `BodyMapArt.astro` and `BodyMapOrgan.astro` keep
  the preserved artwork and metadata wrappers small.
- `BodyExplorer.astro` owns hub filtering and accessible selection.
- `Hero.astro` highlights the current system and keeps its original anatomy image,
  hotspots and credit in “The real anatomy” directly below.
- `SyncedDiagram.astro` supports hover, tap, focus and keyboard activation; manual
  selection persists, and reduced motion disables playback.

Browser regression checks and setup are documented in [tests/README.md](tests/README.md).
The app has no additional dependencies.

## Per-system accent colors

Each system page sets a body class (`system-circulatory`, `system-respiratory`, etc.) that swaps the `--accent` CSS variable. The visual language stays consistent; only the accent shifts.

| System | Accent |
|---|---|
| Digestive | teal `#1a6b5a` |
| Nervous | plum `#6d3f6b` |
| Circulatory | rose `#c24e4e` |
| Respiratory | indigo `#3b4d8a` |
| Skeletal | warm grey `#7a6a5e` |
| Muscular | terracotta `#b25c3d` |
| Endocrine | gold `#c49a3a` |
| Lymphatic / Immune | teal2 `#2a8a72` |
| Urinary | amber `#c8681a` |
| Reproductive | rose2 `#d9605f` |
| Integumentary | moss `#5b7a3a` |

## How each system page is structured

Every page follows the same skeleton (see `PLAN.md` §4 for the design grammar):

1. **Hero** — body diagram showing the system in situ + 3 hero stats
2. **The Journey** — visual numbered timeline (`<JourneyStep>` × N)
3. **Key organs** — icon-led card grid (`<OrganCard>` × 6)
4. **3–5 dedicated infographics** — the unique visuals per system, using `<SyncedDiagram>`, `<CrossSection>`, `<HotspotImage>`, `<CycleDiagram>`, `<LayerStack>`, `<Timeline>`, `<ComparisonGrid>`, `<BarChart>`, `<DonutChart>`
5. **By the numbers** — `<FactCard>` × 8
6. **Care & curiosities** — `<TipCard>` × 6

## The signature feature — `<SyncedDiagram>`

A reusable component that combines:
- a **trace** SVG (top — ECG waveform, breath curve, event timeline, etc.)
- an **anatomy** SVG (bottom — heart, lungs, muscle, nephron, etc.)
- a **segment legend** of named phases

Three modes in one:
1. **Static** — fully readable as a print poster
2. **Hover-sync** — hover any segment / region in any of the three areas; matching elements highlight across all three
3. **Animation** — `▶ Play` button cycles through segments; respects `prefers-reduced-motion`

Used by **five pages**:
- Circulatory · ECG × heart conduction system (the showcase)
- Nervous · reflex arc
- Respiratory · breath cycle × diaphragm/lungs
- Muscular · action potential × cross-bridge cycle
- Endocrine · HPT axis cascade
- Urinary · nephron filtration stages

## Extending later — external data

Right now, all content lives inline in the `.astro` pages. The next step (when ready to integrate Wikipedia / a CMS / a medical API) is to move content into `src/data/systems.ts` as typed records, then either:

- **Build-time fetch** — `const summary = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/Human_digestive_system')` in the data module. Astro re-runs this on every `npm run build`. Pages stay static HTML.
- **Client-side fetch** — for live/dynamic data, add a small Astro island that calls the API in the browser.

See `PLAN.md` §7 for the full migration sketch.

## What I deliberately left out (and why)

- **No Tailwind / no CSS framework** — keeps the editorial feel and the bundle tiny
- **No React/Vue/Svelte** — none of the pages need component-level state
- **No D3 / no GSAP** — every chart is hand-built in SVG, every animation is plain CSS or vanilla JS in `<script>` tags
- **No dark mode** — the cream/teal aesthetic is the point
- **No cross-system search** — can be added when external data lands
- **Infographics are illustrative**, not medical-textbook precise. Each one prioritises *clarity* over anatomical accuracy.

## Where to look next

- `PLAN.md` — full project plan including the design system, per-system content spec, and the future-data integration sketch
- `src/components/SyncedDiagram.astro` — the most reusable / interesting piece of code
- `src/pages/circulatory.astro` — the showcase page (ECG × heart)
- `legacy/` — the original vanilla-HTML versions, preserved for reference

## Disclaimer

For educational purposes only. Not a substitute for medical advice. Consult a qualified clinician for any health concern.
