# Batch 5 verification — skeletal and integumentary

2026-12-01. Working tree on `feat/visual-journey`, based on `58b1f78deaf1ed0613ff98c7c348d8e3e1cbe756`. No commit or push. Baseline is that detached commit at http://127.0.0.1:4325; current `dist/` is served at http://127.0.0.1:4323.

## Delivery

| Page | 1. Unified spatial figure | 2. Say it once | 3. Facts in place | 4. System artwork |
|---|---|---|---|---|
| Skeletal | Done: five stations on seven skeletal regions, axial/appendicular distinction, retained anchors and independent healing/bone/joint/remodelling figures | Done: journey and division-map prose consolidated into panels; repeated remodelling introduction/caption combined | Done: all eight FactTiles beside the tour, bone, joints or remodelling | Done: `SkeletalRoute`; responsive `SkeletalHealing` |
| Integumentary | Done: three depth layers plus two structures, attached ducts, retained anchors and thick-skin deeper view; wound/UV remain separate | Done: journey/cross-section merged; hot/cold cards absorbed into five thermoregulation states without losing their unique details | Done: all eight FactTiles beside the tour, appendages, thermoregulation or epidermis | Done: `IntegumentaryRoute`; responsive `IntegumentaryThermo` and `IntegumentaryMelanin` |

All five JSON steps on each page map exactly once. Original titles, stats, tags and complete paragraphs are preserved; native Read more disclosures work without JavaScript. All fact values, qualifications and citations remain intact. Both JSON files and the f5723f2 corrections are unchanged. The destination columns contain 54 skeletal and 105 integumentary entries with no empty cells.

The existing JourneyMap `select-only` mode is used with an empty playback order: numbered links/tabs, arrow-key navigation and Reset, with no automatic movement or Play. Regions are independent of stations; skeletal limbs select three regions, while skin's numerical tour order differs from vertical position. The captions explicitly reject flow semantics and both route SVGs have zero flow-arrow markers. Shared additions are optional layer/structure badges and deeper-view links, plus “Selection key” as the accessible legend name in selection mode. Existing controllers and validation are unchanged.

The skeleton distinguishes solid axial outlines from hatched/dashed appendicular outlines. Its sacrum/coccyx remain axial, between the hip bones. Regional origins, fused-bone counts, adult division counts and the adult 206 total are separate. The skin drawing shows four epidermal strata in hair-bearing thin skin; sweat and sebaceous glands are sibling structures, never extra layers. The eccrine coil is in deep dermis/upper hypodermis and opens at a pore; the sebaceous duct opens into its follicle in the dermis. The thick-skin layer stack explicitly compares another site rather than claiming hair-bearing skin has stratum lucidum.

The checked ScaleLocators link body → femur → bone tissue and body → skin patch → epidermis. Source links accompany both. Enlargements say Magnified without a numerical ratio. Static artwork is readable before interaction; without JavaScript all station panels and descriptions are available, with the retained state diagrams showing one uncluttered example.

## Verification

| Check | Result |
|---|---|
| `npm run build` | Pass; 12 routes built, diagram validation reports 13 HTML pages |
| TypeScript `tsc --noEmit --pretty false` | Pass |
| Diagram-validator unit tests | 22 passed; no validator/test changes |
| Shared preparation | 21 passed |
| General UI audit | 24 cases: 12 routes × 1440/390 px; 0 issues |
| digestive-pilot | 88 passed |
| urinary-batch | 106 passed |
| nervous-batch | 173 passed |
| muscular-batch | 154 passed |
| endocrine-batch | 141 passed |
| circulatory-batch | 152 passed |
| respiratory-batch | 147 passed |
| skeletal-batch | 172 passed; 10 station audits, 0 issues |
| integumentary-batch | 200 passed; 10 station audits, 0 issues |

The nine interaction suites total **1,333 passing checks**. All existing suites are unchanged. The new suites cover every station by click, keyboard and emulated touch; wrapping/Home/End/Enter/Space/focus; Reset; absence of autoplay; reduced motion; JavaScript off/native disclosures; old public anchors; maps, quiz and flashcards; complete source mapping; fact placement; phone layout, unmasked overflow and rendered SVG text of at least 14 px. Anatomical checks cover gland/layer ownership and endpoints, thin/thick strata, skeletal divisions and distinct bone counts. Strict geometry checks test full text bounding boxes against drawing strokes, including gaps between glyphs, for every selection and every retained SyncedDiagram state. UV labels receive the same checks.

Both full pages and individual teaching figures were visually inspected at 1440 and 390 px, including enlarged label views. Review covered the two tours, fracture states, long bone and locator, joints, remodelling, thermoregulation states, epidermal layers and locator, wound timeline and UV response. New/changed components are 30–177 lines. No dependency was added; new route transitions animate opacity only and are disabled for reduced motion.

The build retains the previously observed restricted-Windows Vite scanner diagnostics about parent-directory access / aria-query / axobject-query, then completes with exit code 0. Early concurrent-browser runs produced a urinary no-JS timing failure and an endocrine Play selection failure; unchanged serial reruns pass. These transient runs did not justify weakening any assertion. Touch is emulated in Edge, not measured on physical hardware.

## Visible words and comparison

The unchanged Step 0 counter and fixed-state helpers use the source-first flashcard, empty storage, closed disclosures, stopped playback, initial stations, settled fonts/images/reveals and decorative animations at t=0. The full paragraphs remain accessible and are not deleted to reduce the visible count.

| Page | Width | Before | After | Saved |
|---|---:|---:|---:|---:|
| Skeletal | 1440 | 1,710 | 1,422 | 288 (16.84%) |
| Skeletal | 390 | 1,708 | 1,420 | 288 (16.86%) |
| Integumentary | 1440 | 1,695 | 1,431 | 264 (15.58%) |
| Integumentary | 390 | 1,728 | 1,432 | 296 (17.13%) |

The comparison covers all **24 route/width pairs**. Only skeletal and integumentary have substantive differences. The other **20 full-page captures** have identical word counts and heights, with at most two changed pixels and maximum channel delta 1. Their diagram crops have no significant differences. The prior reproductive offscreen-crop anomaly did not recur. Raw tiny pixel differences remain in the reports; the unchanged routes are not claimed pixel-identical.

All four intended large differences are repeated in `batch5-compare-repeat`: word counts, heights and full-page changed-pixel totals match exactly. The first skeletal desktop capture preceded the final caption consolidation; it was saved separately and superseded by a final capture in the main report. Final new-suite measurements and the comparison agree. Full measurement conditions and the preserved historical tables are in [word-baseline.md](word-baseline.md#batch-5--skeletal-and-integumentary-2026-12-01).

Page heights: skeletal 14,806 → 12,777 px (desktop), 22,482 → 19,217 px (phone); integumentary 15,029 → 13,347 px (desktop), 21,055 → 18,061 px (phone).

## New issues and anatomy limits

Six inherited concerns were recorded with sources, without changing the claims or substituting numbers:

- Skeletal S5: “only tissue” regeneration claim. S6: ball-and-socket 360° rotation and plane-joint axis classification.
- Integumentary I3: ~1500 cells/cm² versus sensory-receptor measurement identity. I4: ~4 kg and 16% need matched population/compartment definitions. I5: entire skin renewal versus epidermal turnover. I6: a single generic touch-receptor glyph/list does not locate the different receptor subtypes.

See [skeletal ledger](ledger-skeletal.md#new-issues-found) and [integumentary ledger](ledger-integumentary.md#new-issues-found). No unresolved uncertainty remains about the new skeletal division mapping, layer order or gland drainage shown. Receptor subtype placement remains a limitation of the inherited generic callout. Positions, widths, ribs and small bones are schematic; the artwork is not a counting plate or calibrated scale. Thick and thin skin are explicitly different sites. Existing uncertain source claims remain as listed in the ledgers.

## Files

Added:

- `src/components/SkeletalRoute.astro`
- `src/components/SkeletalHealing.astro`
- `src/components/IntegumentaryRoute.astro`
- `src/components/IntegumentaryThermo.astro`
- `src/components/IntegumentaryMelanin.astro`
- `tests/ui-audit/batch5-journey-checks.mjs`
- `tests/ui-audit/batch5-label-geometry.mjs`
- `tests/ui-audit/skeletal-batch.mjs`
- `tests/ui-audit/integumentary-batch.mjs`
- `docs/rollout/batch5-verification.md`

Changed:

- `src/pages/skeletal.astro`
- `src/pages/integumentary.astro`
- `src/components/JourneyMap.astro`
- `src/data/journey-map.ts`
- `src/data/scale-locators.ts`
- `docs/rollout/ledger-skeletal.md`
- `docs/rollout/ledger-integumentary.md`
- `docs/rollout/shared-preparation.md`
- `docs/rollout/word-baseline.md`

Ignored local evidence: `tests/ui-audit/out/batch5-build.log`, `batch5-audit/report.json`, `batch5-compare/summary.json`, `batch5-compare-repeat/summary.json`, and each interaction suite's report/PNGs. All changes are left in the working tree.
