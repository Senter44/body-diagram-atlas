# Fair visible-word baseline

Step 0 · 2026-12-01. Pre-pilot: commit `193204d`, port 4325. Current: digestive pilot `2b9b6c4` plus Step 0 working-tree preparation, port 4323. This table is the baseline for every later batch.

**Digestive saves 620 visible words at each width:** 1,959 → 1,339 at 1440 px (**31.65%**); 1,960 → 1,340 at 390 px (**31.63%**). The former 1,881 → 1,339 comparison used different counters and is superseded. Other systems have no imposed percentage target.

| Route | Width (px) | Old | Current | Saved |
|---|---:|---:|---:|---:|
| Hub | 1440 | 786 | 786 | 0 |
| Digestive | 1440 | 1,959 | 1,339 | 620 |
| Nervous | 1440 | 1,766 | 1,766 | 0 |
| Circulatory | 1440 | 1,814 | 1,814 | 0 |
| Respiratory | 1440 | 1,847 | 1,847 | 0 |
| Skeletal | 1440 | 1,673 | 1,673 | 0 |
| Muscular | 1440 | 1,564 | 1,564 | 0 |
| Endocrine | 1440 | 1,450 | 1,450 | 0 |
| Lymphatic–immune | 1440 | 1,665 | 1,665 | 0 |
| Urinary | 1440 | 1,510 | 1,510 | 0 |
| Reproductive | 1440 | 1,900 | 1,900 | 0 |
| Integumentary | 1440 | 1,687 | 1,687 | 0 |
| Hub | 390 | 781 | 781 | 0 |
| Digestive | 390 | 1,960 | 1,340 | 620 |
| Nervous | 390 | 1,779 | 1,779 | 0 |
| Circulatory | 390 | 1,844 | 1,844 | 0 |
| Respiratory | 390 | 1,870 | 1,870 | 0 |
| Skeletal | 390 | 1,671 | 1,671 | 0 |
| Muscular | 390 | 1,571 | 1,571 | 0 |
| Endocrine | 390 | 1,450 | 1,450 | 0 |
| Lymphatic–immune | 390 | 1,672 | 1,672 | 0 |
| Urinary | 390 | 1,523 | 1,523 | 0 |
| Reproductive | 390 | 1,935 | 1,935 | 0 |
| Integumentary | 390 | 1,720 | 1,720 | 0 |

## Measurement contract

- The unchanged `tests/ui-audit/visible-words.js` runs in Edge on both rendered builds. It counts whitespace-separated visible text tokens, including SVG labels; standalone symbols follow that same existing counting rule.
- Device scale 1; 1440 × 900 desktop, 390 × 844 mobile; touch enabled only at mobile width. Fonts and images are settled.
- Empty local/session storage on every navigation. `Math.random = () => 0.999999999` leaves Fisher–Yates source order intact: first source flashcard, front side, Flashcards mode, no answers submitted.
- JourneyMap starts at its configured initial station; legacy region diagrams start unselected and state diagrams at their first state. Playback is stopped. Disclosures are closed.
- The `run.mjs` scroll/reveal sequence is reused: 600 ms after load, 500 px scroll steps separated by 50 ms, reveal classes set, return to top, 900 ms settling. Infinite decorative animations are pinned to t=0 for image comparisons.
- Closed details, hidden panels, screen-reader-only text and card backs are excluded by the same counter. The timing note is hidden initially, so it adds no baseline words.

## Reproduce and compare later batches

```powershell
$env:ATLAS_EDGE_RESTRICTED = '1'
node tests/ui-audit/compare.mjs --old http://127.0.0.1:4325 --new http://127.0.0.1:4323
```

The script writes all 24 counts, UI state snapshots, paired full-page and diagram PNGs, pixel-difference images and review crops to `tests/ui-audit/out/compare/` (gitignored). `summary.json` is the machine-readable record. Diagram pairs follow the audit's DOM order; labels and boxes remain in the report so additions or removals can be reviewed as structural changes.

For later batches retain this table, archive each capture directory, and run the same counter and state helper against the Step 0 and batch builds. Compare widths separately. Do not substitute static HTML counts or counts from a different station, flashcard or disclosure state.

## Batch 1 — urinary only, 2026-12-01

Measured with the unchanged counter and the exact state helper above (`installInitialState` + `prepareCapture`). Initial station `arrive`, source-first flashcard, empty storage, closed disclosures, stopped playback, fonts/images settled. All eight facts remain visible. The other five complete station paragraphs remain available in their native Read more disclosures, including without JavaScript.

| Width | Requested Step 0 reference | Live pre-batch 2771ede (4325) | Batch 1 (4323) | Saved vs Step 0 | Saved vs 2771ede |
|---|---:|---:|---:|---:|---:|
| 1440 px | 1,510 | 1,537 | **1,059** | 451 (29.9%) | 478 (31.1%) |
| 390 px | 1,523 | 1,550 | **1,057** | 466 (30.6%) | 493 (31.8%) |

The historical table is preserved. Its 1,510 / 1,523 values predate the approved content corrections; the current 2771ede baseline has 27 more visible words at each width. Do not attribute that intervening change to Batch 1. The urinary interaction suite and two historical comparison runs agree on the new counts.

Evidence: `tests/ui-audit/out/urinary-batch/report.json`, `urinary-compare/summary.json` and `urinary-compare-repeat/summary.json` (ignored local artifacts). Full-page height changes from 14,090 to 10,015 px at 1440 px, and 20,104 to 14,469 px at 390 px. Only urinary has a substantive full-page difference; other route counts and heights remain identical. The reproductive phone **offscreen diagram crop** has a background-paint difference that persists on repeat (`urinary-reproductive-repeat/summary.json`). Its corresponding full page, inspected DOM/styles and direct visible-viewport capture match: the viewport has only the same 2 nav-icon pixels, maximum channel delta 1, as other unchanged pages. This bounds the anomaly to offscreen capture; the raw crop comparison is not claimed pixel-identical. See `urinary-reproductive-investigation/viewport-diff.json` and paired viewport PNGs.
