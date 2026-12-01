# Batch 4 verification — 2026-12-01

Working tree on feat/visual-journey, based on 381caa82ada8404730d56c38952efe1e66068b5d. No commit or push. No dependencies added. Source content JSON is byte-for-byte unchanged in Git, including the f5723f2 corrections. No other system page was edited.

## Delivery status

| Page | 1. Unified journey + mechanism | 2. Say it once | 3. Facts in place | 4. Per-system artwork |
|---|---|---|---|---|
| Circulatory | Done | Done | Done | Done |
| Respiratory | Partly done: the requested journey/tree and scale link are complete; the page-wide mobile rule has the reference-plate exception below | Done | Done | Done |

The circulatory JourneyMap is one continuous circuit through four chambers, with pulmonary and systemic loops visibly joined at the same heart. Dashed O₂-poor versus solid O₂-rich blood, explicitly labelled pulmonary artery/veins, four valve symbols and separate dotted O₂/CO₂ exchange arrows remain visible before interaction. Play completes one lap, returns to station 01 and stops. The original approximate one-minute wording and illustrative playback note remain. ECG, heart cross-section, blood composition and vessel hierarchy stay separate.

The respiratory JourneyMap has five source stations and multiple anatomical branch regions. Seven finer branch groups remain labelled, with all corrected descriptions in Branch anatomy notes. Solid two-ended airway arrows and dotted opposing diffusion arrows do not join air to blood. The separate alveolus figure has a checked body → lungs → alveolus ScaleLocator with Magnified labels and no ratio. Breath cycle, capacities, gas transport and System Disruptions remain separate.

All source steps map exactly once (6 circulatory, 5 respiratory). Full source paragraphs are verbatim in native Read more; source info values are large stats, tags are chips and paragraph-only details have short labels. All eight facts per system retain exact values, qualifications and existing sources. All 70 circulatory and 69 respiratory ledger destination cells are filled.

### Remaining mobile exception

The original respiratory reference illustration in The real anatomy still uses its inherited 760 px internal scrolling frame at 390 px. It remains unchanged in this batch. Consequently the strict page-wide no-sideways-scroll requirement is **not fully met**. The new JourneyMap, standalone alveolus, breath cycle, capacities and gas-transport figures fit; page-level overflow is zero even when overflow clipping is disabled. The new suite's internal-scrolling and 14 px checks cover these teaching figures, not text embedded in the untouched external reference SVG. Do not interpret the zero audit result as clearing this exception.

## Shared implementation

JourneyPlayback adds opt-in closeLoop. The JourneyMap adapter appends the initial station to that playback sequence. Validation requires play-once, every station exactly once in the supplied order, the initial station first, and no mixed branches/tracks. All existing modes retain their original path. JourneyMap.astro, StageController, SyncedDiagram, FactTiles and ScaleLocator rendering were not changed.

The respiratory ScaleLocator adds one explicitly sourced mapping; existing mappings are unchanged. SVG IDs still pass the original namespacing and dangling-reference validation. New components are 75–157 lines; both edited pages remain below 400 lines. No additional animation properties were introduced.

## Checks

| Check | Result |
|---|---:|
| npm run build | Pass, 12 routes; diagram validator checked 13 generated HTML files including 404 |
| Diagram-validation tests | 22 passed |
| Full UI audit, 12 routes × 1440/390 px | 24 cases, 0 issues |
| digestive-pilot | 88 passed |
| urinary-batch | 106 passed |
| nervous-batch | 173 passed |
| muscular-batch | 154 passed |
| endocrine-batch | 141 passed |
| circulatory-batch | 152 passed; 12 station audits, 0 issues |
| respiratory-batch | 147 passed; 10 station audits, 0 issues |

The seven UI interaction suites total **961 passing checks**. New suites cover every station by click, keyboard and emulated touch; focus, Home/End/wrap, Play/Stop/Reset, one-lap closure, reduced motion, JavaScript disabled, native disclosures, old anchors, stats/tags/paragraphs/facts/citations, label size and collisions, figure layout, unmasked document overflow, body/nav maps, quiz and flashcards. Page-specific assertions check connected vessel endpoints, one-way valves, oxygenation exceptions, gas directions, branching geometry, finer labels and scale mapping. The unchanged digestive suite also exercises Play/Reset on the retained SyncedDiagrams.

Full-page and cropped screenshots of both pages at both widths were inspected, including journeys, ECG/heart section, alveolus and breath cycle. Labels were checked against their named parts and drawing outlines; route label halos, leader lines, numeric markers and capillary exchange directions were inspected. Touch is emulated in Edge; this is not a physical-device or screen-reader certification.

Build output contains the previously observed restricted-Windows Vite dependency-scanner access diagnostics (parent-directory/aria-query/axobject-query resolution), then completes successfully with exit code 0. Earlier captures run during a rebuild were discarded for final verification; one showed skeletal as a temporary 404. No production behavior is inferred from those invalid captures. Initial digestive Reset and urinary no-JS failures were rerun unchanged and passed. No existing test was weakened or removed.

## Baseline comparison and words

Baseline 381caa8: http://127.0.0.1:4325. Current dist: http://127.0.0.1:4323. Fixed state uses the unchanged Step 0 counter, source-first flashcard, empty storage, initial stations, stopped playback, closed disclosures, settled reveal/images/fonts and decorative animations at t=0.

| Page | Width | Before | After | Saved |
|---|---:|---:|---:|---:|
| Circulatory | 1440 | 1,819 | 1,476 | 343 (18.86%) |
| Circulatory | 390 | 1,849 | 1,482 | 367 (19.85%) |
| Respiratory | 1440 | 1,874 | 1,538 | 336 (17.93%) |
| Respiratory | 390 | 1,897 | 1,545 | 352 (18.56%) |

The final comparison covers all **24 route/width pairs**. Only circulatory and respiratory differ in full-page screenshots; all **20 other full-page captures are pixel-identical**, with unchanged visible words and heights. The four intended large differences were repeated once and match the first final run exactly (pixel counts, words and heights).

Two crop-only differences were investigated without changing the comparison suite. The hub phone crop had 50 pixels at maximum channel delta 2 (zero significant pixels) and is pixel-identical on repeat. The reproductive phone anatomy crop retained 89,755 changed pixels on repeat although its full-page image is identical. A separate capture after scrolling that anatomy into the visible viewport is **pixel-identical (0 changed pixels)**, with identical DOM/computed styles and no browser errors. Evidence: batch4-hub-repeat/summary.json, batch4-reproductive-repeat/summary.json and batch4-reproductive-viewport/summary.json. The raw offscreen crop anomaly remains in the reports; it is not treated as a site change or silently removed.

Page heights: circulatory 14,881 → 12,505 px (desktop), 22,188 → 18,572 px (phone); respiratory 15,489 → 13,511 px (desktop), 22,040 → 18,665 px (phone).

## New issues and anatomy limits

Unresolved inherited issues, with sources in the ledgers; no numerical or factual repair was made:

- Circulatory C4: heart wall described as three layers of muscle. C5: less-than-0.3-second diffusion stat may conflate blood equilibration with individual membrane transit.
- Respiratory R4: quiet-breath curve spans 0–3 L while the explanation says about 500 mL. R5: capacity bars clamp TLC at 100, making the stated proportional widths incorrect. R6: the same diffusion-time ambiguity. R7: the separate bronchi organ card omits the generation-model qualification.

See [circulatory ledger](ledger-circulatory.md#new-issues-found) and [respiratory ledger](ledger-respiratory.md#new-issues-found). The diagrams deliberately use schematic chamber positions, one representative systemic bed and selected airway paths; the head is in profile and the lungs in front view. No unresolved uncertainty was found about chamber/valve order, pulmonary vessel oxygenation, conducting-to-respiratory transition or opposing O₂/CO₂ directions. The new visual mapping is not a calibrated anatomical scale.

## Files

Added:

- src/components/CirculatoryRoute.astro
- src/components/RespiratoryRoute.astro
- src/components/CirculatoryECG.astro
- src/components/RespiratoryBreath.astro
- tests/ui-audit/batch4-journey-checks.mjs
- tests/ui-audit/circulatory-batch.mjs
- tests/ui-audit/respiratory-batch.mjs
- docs/rollout/batch4-verification.md

Changed:

- src/pages/circulatory.astro
- src/pages/respiratory.astro
- src/data/journey-map.ts
- src/scripts/journey-map.ts
- src/data/scale-locators.ts
- src/build/validate-diagrams.mjs
- tests/ui-audit/diagram-validation.test.mjs
- docs/rollout/ledger-circulatory.md
- docs/rollout/ledger-respiratory.md
- docs/rollout/shared-preparation.md
- docs/rollout/word-baseline.md

Ignored local evidence: tests/ui-audit/out/batch4-audit-final/report.json; batch4-compare-final/summary.json; batch4-compare-repeat/summary.json; each system suite's report and PNGs; batch4-work/build.log. No generated audit artifacts are staged.
