# Batch 3 verification — muscular and endocrine

2026-12-01. Working branch **feat/visual-journey**, unchanged HEAD **11a090f**. Changes remain in the working tree; no commit or push. Astro 4, plain CSS and vanilla JavaScript; no package or lockfile changes.

## Delivery

| Requested item | Muscular | Endocrine |
|---|---|---|
| 1. Unified journey and mechanism | Done: five stations across connected scales, ending with muscle → tendon → bone; separate relaxed/contracted sarcomere | Done: five stations in one clearly labelled HPT example on the body; blood arrows and two inhibitory feedback endpoints |
| 2. Say it once | Done: duplicate journey/coupling presentation removed; unique labels and verbatim native disclosures | Done: duplicate journey/feedback presentation removed; unique labels and verbatim native disclosures |
| 3. Facts in place | Done: all eight source facts beside relevant teaching sections | Done: all eight source facts beside relevant teaching sections |
| 4. Per-system artwork | Done: MuscularRoute | Done: EndocrineRoute |

Muscular's four-view chain is body → muscle → fibre → sarcomere. Each station has a scale link, marker description and matching locator highlight; event order returns to body scale. The separate comparison has equal actin lengths (150 drawing units each) and myosin lengths (170) in both states, with Z-disc spacing 340 → 204. ATP detachment and ATP-dependent calcium return/relaxation remain. The arm is explicitly a concentric example, preserving the corrected qualification that other contractions hold still or resist lengthening.

Endocrine's solid arrows label TRH → TSH → T3/T4 in blood. Two dashed, flat-ended lines show reduced hypothalamic and pituitary drive, distinct without colour. The existing `play-once` engine stops at inhibition after one illustrative cycle. Glands map, Who Makes What, daily rhythm and insulin/glucagon teaching remain separate.

All old public anchors remain, including endocrine `#loop` as an alias at the unified journey. All source JSON paragraphs, numbers, stats, tags, facts and citations are preserved. The M1–M3 and E1–E3 corrections remain; no source JSON was edited. All 90 muscular and 73 endocrine historical ledger rows have destinations.

## Verification results

Current preview: `http://127.0.0.1:4323`; baseline commit 11a090f: `http://127.0.0.1:4325`. Edge tests use `ATLAS_EDGE_RESTRICTED=1` in this restricted Windows environment.

| Check | Result |
|---|---|
| `npm run build` | Pass; 12 routes and validation of 13 HTML pages |
| `node node_modules/typescript/bin/tsc --noEmit` | Pass |
| `node --test tests/ui-audit/diagram-validation.test.mjs` | 21/21 pass |
| `node tests/ui-audit/run.mjs --base http://127.0.0.1:4323 --out tests/ui-audit/out/batch3-audit` | 0 issues; all 12 routes at 1440 and 390 px (24 cases) |
| `node tests/ui-audit/digestive-pilot.mjs http://127.0.0.1:4323` | 88 pass |
| `node tests/ui-audit/urinary-batch.mjs http://127.0.0.1:4323` | 106 pass |
| `node tests/ui-audit/nervous-batch.mjs http://127.0.0.1:4323` | 173 pass |
| `node tests/ui-audit/step0-prep.mjs http://127.0.0.1:4323` | 21 pass |
| `node tests/ui-audit/muscular-batch.mjs http://127.0.0.1:4323` | 154 pass; 10 station/width audits, 0 issues |
| `node tests/ui-audit/endocrine-batch.mjs http://127.0.0.1:4323` | 141 pass; 10 station/width audits, 0 issues |
| `git diff --check` | Pass |

The new suites exercise every station by click, keyboard and touch, playback of one complete cycle, Stop/Reset/focus, reduced motion, JavaScript off, every public anchor, all source content, maps and quiz/flashcards. SVG labels in the new/retained teaching figures are at least 14 rendered pixels at 390 px. Overflow checks temporarily remove document/body clipping to detect hidden sideways overflow. No audit or validation threshold was weakened. The digestive suite replaces only the two removed SyncedDiagram cases with equivalent JourneyMap checks.

The build still prints the existing restricted-environment Vite dependency-scan diagnostics before completing successfully; no dependency workaround was introduced. One earlier urinary run, concurrent with other browser work, timed out waiting for playback. The unchanged suite passed on its standalone rerun. The screenshot review caught and fixed a connected-locator mobile arrow specificity issue; rendered right/down/left directions now have a regression check.

## Visual comparison and word counts

`compare.mjs --old http://127.0.0.1:4325 --new http://127.0.0.1:4323 --out tests/ui-audit/out/batch3-compare` covers all 24 route/width pairs. Only muscular and endocrine have substantive differences. Every other page retains identical word counts and page heights, with at most **2 changed pixels, maximum channel delta 1**, in full-page/diagram captures. This is not a claim of byte-for-byte screenshot equality. The previous reproductive offscreen-crop anomaly did not recur.

The two intended large page changes are recaptured at both widths with `--routes /muscular/,/endocrine/ --out tests/ui-audit/out/batch3-compare-repeat`. A final two-page audit/capture in `batch3-final-audit` follows the chapter-label renumbering after the merged sections. Screenshots of both full pages, journey figures, the relaxed/contracted sarcomeres, daily hormone rhythm and glucose cycle were visually reviewed at both widths. Phone arrows and anatomical label leaders were checked against the parts they name.

| Page | Width | Before | After | Saved |
|---|---:|---:|---:|---:|
| Muscular | 1440 | 1,580 | 1,351 | 229 |
| Muscular | 390 | 1,587 | 1,344 | 243 |
| Endocrine | 1440 | 1,470 | 1,230 | 240 |
| Endocrine | 390 | 1,470 | 1,222 | 248 |

The unchanged Step 0 counter and fixed UI state are documented in [word-baseline.md](word-baseline.md#batch-3--muscular-and-endocrine-2026-12-01). Evidence is in the ignored `tests/ui-audit/out/` directories: `batch3-audit`, `batch3-final-audit`, `batch3-compare`, `batch3-compare-repeat`, `muscular-batch`, `endocrine-batch`, `urinary-batch` and `nervous-batch`. Shared suite reports are `out/digestive-pilot.json` and `out/step0-prep.json`; `out/batch3-build.log` records the build.

## Open content questions and anatomy limits

Four claims were logged with sources and left unchanged: muscular **M4** force/fibre ~30 µN lacks measurement context; **M5** NMJ delay ~0.5 ms lacks endpoint/conditions; endocrine **E4** concentration/sensitivity units and free/total fractions are ambiguous; **E5** the retained glucose caption implies insulin/glucagon mutual exclusion. See the sourced “New issues found” sections in [ledger-muscular.md](ledger-muscular.md#new-issues-found) and [ledger-endocrine.md](ledger-endocrine.md#new-issues-found).

No additional unresolved structural mapping was found after checking the source anatomy. The drawings remain schematic: the elbow is not a precise tendon attachment atlas, intracellular membranes and head glands are enlarged for clarity, and the scale chain has no calibrated zoom ratio. The HPT route illustrates one axis, not the wiring of every gland.

## Files

Added:

- `src/components/MuscularRoute.astro`
- `src/components/MuscularSarcomere.astro`
- `src/components/EndocrineRoute.astro`
- `src/components/EndocrineRhythm.astro`
- `tests/ui-audit/batch3-journey-checks.mjs`
- `tests/ui-audit/muscular-batch.mjs`
- `tests/ui-audit/endocrine-batch.mjs`
- `docs/rollout/batch3-verification.md`

Changed:

- `src/pages/muscular.astro`, `src/pages/endocrine.astro`
- `src/components/JourneyMap.astro`, `src/components/ScaleLocator.astro`
- `src/data/journey-map.ts`, `src/data/scale-locators.ts`
- `src/scripts/journey-map.ts`, `src/build/validate-diagrams.mjs`
- `tests/ui-audit/diagram-validation.test.mjs`, `tests/ui-audit/digestive-pilot.mjs`
- `docs/rollout/ledger-muscular.md`, `docs/rollout/ledger-endocrine.md`
- `docs/rollout/shared-preparation.md`, `docs/rollout/word-baseline.md`

All components remain below 400 lines. Other system page sources, the stage controller, SyncedDiagram, quiz/flashcard components, JSON content, package manifest and lockfile are unchanged.
