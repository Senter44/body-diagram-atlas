# Step 0 shared preparation

No rollout batch is enabled. Only digestive consumes the generalized JourneyMap and ScaleLocator. JSON facts are unchanged.

## JourneyMap contract

`src/data/journey-map.ts` separates four concepts:

| Field | Meaning |
|---|---|
| `station.id` | UI identity for marker, selected state and panel |
| `station.stepIds` | Immutable JSON journey steps represented by that station |
| `station.regions` | One or more artwork `data-region` values; multiple stations may share a region |
| `playback.order` | Explicit ordered station IDs, independent of station/region ordering |
| `playback.tracks` | Optional independently ordered tracks; `station.track` identifies membership |

Keyboard order follows station order within the selected track, while Play follows its explicit playback order. Artwork remains slotted: branching anatomy can use shared/multiple regions without inventing a drawing mode. No branch drawing or new system tracks are introduced by Step 0.

Legend labels, line styles and colours, view description and figure caption are props. Digestive supplies its existing values. `DigestiveFactTiles` is renamed `FactTiles`; its markup and styles are unchanged.

Playback modes:

- `select-only`: selection, keyboard and Reset remain; no Play button.
- `play-once`: stops at the last station without wrapping.
- `repeat`: repeats the explicit order. Digestive keeps its existing repeat behavior and interval.

During playback, a short visible note says “Step timing is illustrative, not real duration.” Stop, Reset and reduced motion hide it. Reduced motion prevents automatic advancement and retains manual selection. Legacy SyncedDiagram retains its original repeat default and rendering adapter.

## Build validation and SVG IDs

`astro.config.mjs` registers `src/build/validate-diagrams.mjs`. During `astro build`, rendered HTML is checked against the untouched source JSON and then SVG IDs/references are namespaced by page and SVG figure. The existing locked Astro toolchain supplies `parse5`; no dependency or lockfile was added or changed.

The build throws a contextual error for missing artwork regions; missing, duplicate or unknown JSON step mappings; duplicate/unknown stations; invalid initial station, duration or playback order; inconsistent track membership; duplicate SVG IDs within one figure; duplicate final page IDs; and dangling local SVG references. Reusing an artwork's local IDs in separate figures is safe because each figure gets a distinct namespace.

Presentation-attribute `url(#id)`, fragment `href`/`xlink:href` and ARIA ID references are updated. External HTML headings remain valid ARIA labels, and unambiguous outside links to SVG targets are rewritten. Embedded SVG `<style>` elements are rejected explicitly: use presentation attributes or component CSS classes, not ID selectors tied to names that the build rewrites. Treat SVG IDs as private artwork references; behavior should use data attributes as the current controllers do.

The build validates 12 Astro routes plus the existing static `public/neuro-ml-complete.html` asset. The asset's source is untouched.

## ScaleLocator contract

Mappings live in `src/data/scale-locators.ts`. Every view has its own identity, label, scale note, outline, highlighted region and locator mark, with an optional independent viewBox. Any positive number of views can be horizontal or vertical; `currentView` selects the marked scale. Build-time checks reject invalid identities, viewBoxes, marks or source references. Artwork is constrained to its cell at narrow widths.

Only the existing digestive body → small intestine → villus mapping is registered. New locators are not enabled on other pages.

## Verification

```powershell
node --test tests/ui-audit/diagram-validation.test.mjs
$env:ATLAS_EDGE_RESTRICTED = '1'
node tests/ui-audit/step0-prep.mjs http://127.0.0.1:4323
node tests/ui-audit/digestive-pilot.mjs http://127.0.0.1:4323
node tests/ui-audit/run.mjs --base http://127.0.0.1:4323
```

The new tests cover real invalid mapping/ID failures, shared/multiple regions, independent keyboard/playback order, separate tracks, all playback modes, reduced motion, and four wide locator views at 390px in both orientations. Fixture behavior is tested without enabling any future rollout page. The original digestive pilot test and general audit assertions are unchanged.

## Batch 1 additions — urinary only

The sections above record Step 0. Urinary now also consumes JourneyMap and ScaleLocator:

- Optional JourneyMap `locator` renders a checked scale chain inside the figure; `labelMode="artwork"` uses permanent SVG labels while keeping named, numbered HTML controls. Both props default to the old rendering, so digestive stays unchanged.
- `JourneyLegendItem.style` also accepts `dotted`, for secretion. Filtration is solid and reabsorption dashed; exchange paths remain fully visible when their station is inactive.
- `urinaryNephronLocator` registers body → kidney → nephron. Enlargements say “Magnified”; no calibrated ratio is invented.
- FactTiles accepts `layout="stack"` to put long values, units and complete qualifications above their descriptions in compact rows. The existing default layout is unchanged.
- No stage-controller, SyncedDiagram or build-validator code changes. Urinary uses existing `play-once`, explicit playback order and many-region stations with UI IDs different from JSON step IDs.
- `digestive-pilot.mjs` now checks urinary's replacement JourneyMap instead of requiring its removed SyncedDiagram. All nine remaining legacy routes retain the original checks; the suite passes 84 assertions. `urinary-batch.mjs` adds 106 checks, including full source preservation, geometry/style checks for static exchange arrows, all station controls, Play/Reset, reduced motion, touch, JavaScript off and anchors. Shared preparation still passes 21 checks; build-validator tests pass 13.
