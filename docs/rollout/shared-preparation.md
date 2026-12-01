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

## Batch 2 additions — nervous only

- `playback.branches` contains labelled, complete paths with shared station IDs at forks and rejoins. `initialBranch` chooses the initial path; the existing `order` must match it. Branches are distinct from independent tracks and cannot currently be combined with them.
- Each branch button has a persistent `aria-pressed` state. Enter/Space activate it; Left/Right/Home/End move between branch choices. Station arrow navigation and Play follow the selected branch. Clicking an exclusive station selects its branch; shared stations retain the current choice. Reset stops playback and returns to the shared initial station while retaining the chosen branch. Switching branches stops playback.
- Play uses a dynamic accessible label (Play reflex / Play conscious path). This is an optional function in the shared controller; legacy string labels behave identically. Reduced motion continues to prevent automatic advancement.
- All directional paths remain visible. Only station halos and the selected path's halo change opacity. The static reflex never enters the brain; a separate ascending arrow remains visible during reflex playback. There are no physiological duration values in the artwork or playback configuration.
- A page-local station uses an explicit `mechanismId` and a rendered article carrying that ID. It may have empty `stepIds`; missing mappings still fail. All immutable JSON steps must still map exactly once across the page. Nervous has five JSON stations plus three local mechanism stations.
- Build validation additionally rejects unknown or duplicate branch IDs, unknown stations, repeated stations in a branch, duplicate branch paths, inconsistent endpoints, invalid initial state/default order, mixed tracks/branches and orphan stations. Existing mapping and SVG-reference checks remain.
- `nervousNeuronLocator` checks the body → arm nerve → neuron chain. Nerves contain axons; the pictured motor neuron's soma is in the spinal cord. Enlargements are explicitly schematic, without a zoom ratio.
- Optional station references give timing sources and visible uncertainty without modifying JSON. The uncited detection interval remains flagged for review; see the nervous ledger's new issues.
- `nervous-batch.mjs` checks both branch sequences by click, keyboard, playback and touch, plus static edge geometry, the brain bypass, parallel ascending information, labels at 14 px or larger, reduced motion, JavaScript off, all public anchors and content preservation. The digestive regression suite replaces only nervous's obsolete SyncedDiagram checks with equivalent JourneyMap checks on both branches.

## Batch 3 additions — muscular and endocrine only

- Optional `JourneyStation.scaleId` links a station to one checked ScaleLocator view. Station identity, artwork region, playback order and magnification order remain independent. If any station uses scales, all stations must reference valid views. The HTML validator rejects missing views, duplicate configuration views and missing/unknown station mappings.
- A connected locator has figure-scoped anchor IDs, station numbers beside its scales and an `aria-current="location"` highlight that follows selection/playback. Each panel links to its scale; each numbered marker describes that same view. Muscular's process returns to body scale after the sarcomere, while its nested anatomy stays body → muscle → fibre → sarcomere. The fibre locator explicitly includes myofibrils; enlargements say “Magnified,” without a zoom ratio.
- At 390 px the connected four-view chain wraps right, down, then left. Its arrow directions are checked from rendered pseudo-element styles. These styles apply only when connected station scales are supplied; existing digestive, urinary and nervous locators keep their original rendering.
- `JourneyLegendItem.end = 'inhibition'` adds a flat cap to the legend. Endocrine artwork uses two dashed, flat-ended inhibitory connections from circulating T3/T4 to the hypothalamus and anterior pituitary; the solid forward arrows represent hormones in blood. Colour is supplementary.
- The existing `play-once` mode already supports the closed HPT loop: each station is visited once, playback stops at inhibition, and the page states this behavior. No new repeat mode, engine default or timing semantics were introduced. Both new figures retain the illustrative-timing note and reduced-motion behavior.
- `MuscularRoute` and `EndocrineRoute` supply system-specific artwork. `MuscularSarcomere` preserves separate relaxed/contracted teaching with invariant filament lengths. `EndocrineRhythm` preserves the four original curves in a responsive, labelled figure. Only opacity changes in the route artwork; all anatomical paths remain visible before interaction.
- New muscular/endocrine suites share `batch3-journey-checks.mjs` for complete source-content preservation, every station by mouse/keyboard/touch, Play/Stop/Reset, one-cycle completion, reduced motion, native disclosures with JavaScript off, anchors, maps, quiz/flashcards, phone overflow and rendered labels. Page-specific checks cover scale links, anatomical label leaders, equal filament lengths, ATP relaxation and inhibition geometry. Only the two obsolete SyncedDiagram cases in `digestive-pilot.mjs` were replaced with equivalent JourneyMap checks; the remaining legacy and branching checks remain.

Batch 3 measurements, evidence and final results are recorded in [batch3-verification.md](batch3-verification.md).

## Batch 4 additions — circulatory and respiratory only

- Optional `JourneyPlayback.closeLoop` extends a `play-once` sequence by returning to its first station once, then stopping. `order` still contains each station once; the repeated arrival is playback, not a duplicated station or JSON mapping. The validator requires all stations, a matching initial station, and no branches/tracks for this option. Existing repeat, play-once, branch and track defaults are unchanged. The shared stage controller and JourneyMap markup/styles are unchanged.
- Circulatory uses six stations and one continuous circuit through four chambers. Its two loops are joined at that heart. Solid/dashed blood paths and separate dotted gas-exchange arrows encode different meanings without colour; valve symbols and the linked cross-section show one-way flow. ECG stays an independent SyncedDiagram.
- Respiratory uses five source stations; its bronchi station highlights six branch-level regions together. Anatomy branching does not introduce artificial playback branches. Solid bidirectional arrows show bulk airflow, while dotted O₂/CO₂ arrows alone cross the barrier to a separate capillary. All seven corrected tree subdivisions remain labelled and their full descriptions remain in a native branch guide.
- `respiratoryAlveolusLocator` registers the checked body → lungs → alveolus chain, consumed by the retained alveolus CrossSection. Both enlargements say Magnified, without a numerical ratio. Existing locator entries and ScaleLocator rendering are unchanged.
- `CirculatoryECG` and `RespiratoryBreath` retain the separate teaching figures and original segment data. Their labels and layouts fit a phone; extracted components stay below 400 lines. No scientific number was changed to solve layout or content concerns.
- New `circulatory-batch.mjs` / `respiratory-batch.mjs` share a Batch 4 browser harness. They retain one independent SyncedDiagram per page, check all source content and fact citations, every station via pointer/keyboard/touch, complete playback (including return to start), Reset/Stop, reduced motion, no-JS native disclosures, anchors and label geometry. Existing suites and assertions are unchanged. Closed-circuit validation gains an additional regression test.

Evidence, limitations and measurements: [Batch 4 verification](batch4-verification.md).

## Batch 5 additions — skeletal and integumentary only

- Both maps use the existing `select-only` mode, with an empty playback order. Station order supports keyboard navigation; anatomical regions and depth are independent of that order. There is no Play button, automatic progression, timing note or flow-arrow marker. Reset returns to the first station. Captions explicitly say the numbers are a tour order, not a flow.
- Optional `JourneyStation.kind` distinguishes a depth layer from a structure within layers. Optional `links` connect a station to its retained teaching figure. Neither field renders on existing stations. The legend's accessible name becomes “Selection key” only for selection mode. Controllers, playback behavior and validation are unchanged.
- `SkeletalRoute` encodes axial bones with solid outlines and appendicular bones with hatching and dashed outlines. Seven anatomical regions support five source stations; the limb station selects shoulder girdles, upper limbs and lower limbs together. Regional/fused counts remain in panels, distinct from adult division counts and the 206 total.
- `IntegumentaryRoute` shows three depth layers and two gland structures. The eccrine coil spans deep dermis/upper hypodermis with a duct to a pore; the sebaceous duct opens into the follicle in the dermis. The hair-bearing thin-skin patch has four epidermal strata. The five-stratum thick-skin view remains separate, with an explicit site-comparison qualification.
- Checked ScaleLocator entries connect body → femur → bone tissue and body → skin patch → epidermis. Enlargements say “Magnified”; no scale ratio is asserted. The first sits in the long-bone figure; the second precedes the epidermal layer stack. Source references and anatomical mapping notes are kept with each entry.
- Extracted `SkeletalHealing`, `IntegumentaryThermo` and `IntegumentaryMelanin` keep the independent teaching figures readable on phones. Thermoregulation absorbs the former hot/cold cards while retaining both `#how` and `#thermo`. All source journey paragraphs, stats, tags and fact citations remain intact; both JSON files are unchanged.
- New suites cover every station by mouse, keyboard and touch; Reset, reduced motion, JavaScript off, native disclosures, all old public section anchors, maps, quiz/flashcards, scale links and the anatomical distinctions above. Full text bounding boxes are tested against drawing strokes, including gaps between letters, for every route selection and retained SyncedDiagram state. Existing suites and diagram validation were not weakened or edited.

Evidence, measurements and source concerns: [Batch 5 verification](batch5-verification.md).


## Batch 6 additions — lymphatic–immune and reproductive only

- Optional `JourneyTimeAxis` labels a shared schematic axis. Each station supplies `timeBand.start/end` percentages and a `location`; these are layout positions, never measured day values. Selection highlights a band, while Play visits the stations once in the configured order. `ImmuneRoute` renders all bands and location cues before JavaScript, with no lymph-flow arrows. The five JSON stages map once each; local 04b separates adaptive activation in a node from effector action in blood / tissue.
- Build validation requires finite ordered bounds within 0–100, complete locations, at least one overlap, and a rendered band matching each configured interval. A shared time axis cannot be combined with independent tracks or branches. Browser checks measure actual horizontal overlap, not just config values.
- `artworkTracks` renders a named artwork slot per independent track, with its own SVG and station tablist. Both panels remain visible. Track switches support arrows / Home / End; station keys stay in their track, Play uses only its explicit track order, and Reset returns to that track's first spatial station. The stage controller's optional `resetId` preserves all previous default reset behavior. Every track must include exactly its members once, and every station must have a valid track. Rendered artwork groups must match the configured tracks.
- Reproductive female transport runs fimbriae → tube → uterus only; cervix / vagina remain an organ station for sperm entry and menstrual exit. Male production (~74 days in testes), epididymal maturation, duct transport, fluid-adding glands and urethral exit are distinguished. Its M5 exit is local mechanism content; all eight JSON steps are mapped once. No path or clock joins the two panels.
- `ImmuneLymphFlow`, `ImmuneAntibody` and `ReproductiveCycle` retain separate teaching figures and corrected text, reflowing their labels for phones. Existing Timeline, SyncedDiagram, scale/loop/branch/closeLoop/select-only implementations retain their default behavior. Both JSON files and other system pages are unchanged. All sixteen fact records go to contextual FactTiles.
- New page suites reuse the unmodified Batch 5 stroke/label geometry checker. They cover every station with pointer, keyboard and touch, both track controls, Play / Stop / Reset, reduced motion, JS off, anchors, source body / stats / tags / citations, and all retained SyncedDiagram states. Additional fixture tests isolate independent-track reset/keyboard/playback behavior, with focused validation tests for malformed bands/tracks.

Evidence, words, source concerns and retained reference-image treatment: [Batch 6 verification](batch6-verification.md).
