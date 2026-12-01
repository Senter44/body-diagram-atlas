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

## Batch 2 — nervous only, 2026-12-01

Baseline: `cca0080` at port 4325; working tree `dist/` at port 4323. The unchanged Step 0 counter (`visible-words.js`) and fixed-state helpers (`installInitialState` + `prepareCapture`) measure both builds. Source-first flashcard, empty storage, closed disclosures, stopped playback, initial **Reflex / stimulus** station, settled fonts/images, 1440 × 900 desktop and 390 × 844 touch viewport. The historical Step 0 table is retained; it predates the N1–N3 corrections and is not the comparator for this batch.

| Width | Baseline cca0080 | Batch 2 | Visible words saved |
|---|---:|---:|---:|
| 1440 px | 1,780 | **1,507** | **273 (15.34%)** |
| 390 px | 1,793 | **1,504** | **289 (16.12%)** |

The dedicated nervous suite and both nervous comparison captures agree on these counts. Both pathways remain visible before interaction; only the initial station panel is counted. All five complete JSON paragraphs and all reflex mechanisms remain accessible in the station disclosures, including without JavaScript. All eight FactTiles keep their values and full qualifications visible. Missing original citations and the unresolved detection-time interval are labelled explicitly; the old action-potential wording is retained in a flagged disclosure. No percentage reduction was imposed.

Evidence: `tests/ui-audit/out/nervous-batch/report.json`, `compare/summary.json`, `nervous-compare-final/summary.json` and `nervous-compare-repeat/summary.json` (ignored local artifacts). Nervous is the intended large visual difference and was re-captured at both widths. Page height changes from 15,449 to 13,616 px on desktop and 22,744 to 19,277 px on phone. Paired route, neuron and action-potential screenshots at both widths were inspected; route and action-potential labels are at least 14 px at phone width, the voltage axis is proportional, and the static branches, fork/rejoin and arrow directions remain readable.

The final full comparison covers all 24 route/width pairs. The other 22 cases retain identical word counts and page heights; their full pages differ by at most five pixels with maximum channel delta 1. The reproductive phone offscreen anatomy crop showed the previously recorded capture anomaly during the full run, but all its anatomy crops match exactly on repeat (`nervous-reproductive-repeat/summary.json`). A direct visible-viewport check independently finds only two nav-icon pixels at delta 1, identical anatomy DOM/computed styles and no browser errors (`nervous-reproductive-investigation/viewport-diff.json`). No substantive change outside nervous remains in the repeated captures.

## Batch 3 — muscular and endocrine, 2026-12-01

Baseline: **`11a090f`** at `http://127.0.0.1:4325`; current working-tree `dist/` at `http://127.0.0.1:4323`. The baseline worktree HEAD was verified as `11a090facd3ce706bd855da4f2ac925fb9872d4f`. The historical Step 0 and earlier batch tables above are preserved, including their different reference commits.

The unchanged Step 0 `visible-words.js` counter and `installInitialState` / `prepareCapture` helpers run on both builds: 1440 × 900 desktop and 390 × 844 touch viewport, device scale 1, empty storage, source-first front flashcard, closed disclosures, stopped playback, initial station, settled fonts/images/reveals and decorative loops pinned to t=0. Initial new stations are muscular **signal** and endocrine **release**. Legacy baseline diagrams use the same helper's original initial-state rules.

| Page | Width | Baseline 11a090f | Batch 3 | Visible words saved |
|---|---:|---:|---:|---:|
| Muscular | 1440 px | 1,580 | **1,351** | **229 (14.49%)** |
| Muscular | 390 px | 1,587 | **1,344** | **243 (15.31%)** |
| Endocrine | 1440 px | 1,470 | **1,230** | **240 (16.33%)** |
| Endocrine | 390 px | 1,470 | **1,222** | **248 (16.87%)** |

All five complete source paragraphs per page remain verbatim in native Read more disclosures, including without JavaScript. All tags, numeric stats and eight fact tiles per page retain their source wording and citations. The current f5723f2 content corrections are preserved. No percentage target or replacement of numbers with words was used.

The dedicated suites agree with the comparison counts. Evidence: `tests/ui-audit/out/{muscular-batch,endocrine-batch}/report.json` and `batch3-compare/summary.json` (ignored local artifacts). Page heights change from 14,065 → 11,826 px (muscular desktop), 20,725 → 18,082 px (muscular phone), 14,237 → 11,814 px (endocrine desktop) and 21,166 → 17,632 px (endocrine phone).

The full comparison covers all 24 route/width pairs. Only muscular and endocrine have substantive differences. The other 20 retain identical word counts and page heights; full-page and diagram captures differ by at most two pixels with maximum channel delta 1. The prior reproductive offscreen-crop anomaly did not recur. Large intended differences are recaptured separately in `batch3-compare-repeat/summary.json`; final verification is in [batch3-verification.md](batch3-verification.md).


## Batch 4 — circulatory and respiratory, 2026-12-01

Baseline: **381caa8** (full HEAD 381caa82ada8404730d56c38952efe1e66068b5d) at http://127.0.0.1:4325. Current working-tree dist at http://127.0.0.1:4323. Earlier tables retain their original baseline commits.

The unchanged Step 0 visible-words.js counter and installInitialState / prepareCapture helpers run on both builds: 1440 × 900 desktop and 390 × 844 touch viewport, device scale 1, empty storage, source-first front flashcard, closed disclosures, stopped playback, initial station, settled fonts/images/reveals and decorative loops pinned to t=0. New initial stations are circulatory **receive-right** and respiratory **condition**. Baseline legacy figures use the same helper's original initial-state rules.

| Page | Width | Baseline 381caa8 | Batch 4 | Visible words saved |
|---|---:|---:|---:|---:|
| Circulatory | 1440 px | 1,819 | **1,476** | **343 (18.86%)** |
| Circulatory | 390 px | 1,849 | **1,482** | **367 (19.85%)** |
| Respiratory | 1440 px | 1,874 | **1,538** | **336 (17.93%)** |
| Respiratory | 390 px | 1,897 | **1,545** | **352 (18.56%)** |

All six circulatory and five respiratory source paragraphs remain verbatim in native Read more disclosures, including with JavaScript disabled. Every original stat, tag, fact value, qualification and existing citation survives. Page-local branch descriptions and unique mechanism prose remain in labelled native notes. No numbers were replaced by words and no percentage target was imposed.

Dedicated suites agree with the comparison counts. Evidence: tests/ui-audit/out/{circulatory-batch,respiratory-batch}/report.json, batch4-compare-final/summary.json and batch4-compare-repeat/summary.json (ignored local artifacts). See [Batch 4 verification](batch4-verification.md) for the final comparison, audit results and the retained respiratory reference-plate scrolling exception. Counts describe the fixed visible state, not removal of disclosed content.

The final comparison covers all 24 cases. Both intended pages reproduce their counts and large visual differences on repeat. The other 20 full-page captures are pixel-identical with unchanged counts/heights. The isolated reproductive offscreen crop discrepancy persists in raw comparison output, but its visible-viewport capture, DOM and computed styles match exactly; the report records this separately from the retained respiratory reference-plate scrolling exception.

## Batch 5 — skeletal and integumentary, 2026-12-01

Baseline: **58b1f78** (full HEAD `58b1f78deaf1ed0613ff98c7c348d8e3e1cbe756`) at http://127.0.0.1:4325. Current working-tree `dist/` at http://127.0.0.1:4323. Earlier tables retain their original baseline commits.

The unchanged Step 0 `visible-words.js` counter and `installInitialState` / `prepareCapture` helpers run on both builds: 1440 × 900 desktop and 390 × 844 touch viewport, device scale 1, empty storage, source-first front flashcard, closed disclosures, stopped playback, settled fonts/images/reveals and decorative loops pinned to t=0. Initial stations are skeletal **head** and integumentary **barrier**. Retained fracture/thermoregulation figures use the same original initial-state rules on both builds. No forced content expansion is counted.

| Page | Width | Baseline 58b1f78 | Batch 5 | Visible words saved |
|---|---:|---:|---:|---:|
| Skeletal | 1440 px | 1,710 | **1,422** | **288 (16.84%)** |
| Skeletal | 390 px | 1,708 | **1,420** | **288 (16.86%)** |
| Integumentary | 1440 px | 1,695 | **1,431** | **264 (15.58%)** |
| Integumentary | 390 px | 1,728 | **1,432** | **296 (17.13%)** |

All five full JSON paragraphs per page remain verbatim in native Read more disclosures, including without JavaScript. Stats, tags, all eight facts per page and citations remain unchanged. Page-local unique details have destinations in the ledgers; thermoregulation retains all hot/cold mechanisms and qualifications. Counts describe the fixed visible state, not removal of disclosed content. No sourced number was replaced by words to reduce the count.

The final dedicated suites agree with the comparison counts. Evidence: `tests/ui-audit/out/{skeletal-batch,integumentary-batch}/report.json`, `batch5-compare/summary.json` and `batch5-compare-repeat/summary.json`. The first skeletal desktop capture preceded the final consolidation of the remodelling caption and was superseded by a fresh capture; its earlier 1,428 count is not the delivered result.

The full comparison covers all 24 route/width pairs. Only these two pages have substantive differences. All 20 other full-page captures keep identical words/heights and differ by at most two pixels with maximum channel delta 1; their diagram crops have no significant differences. No large offscreen-crop anomaly recurred. Both intended pages' large differences are captured again separately. See [Batch 5 verification](batch5-verification.md) for final results and source concerns.


## Batch 6 — lymphatic–immune and reproductive, 2026-12-01

Baseline: **bb2a065** (full HEAD `bb2a0657d21398275efae2f23f3832cad512dcdf`) at http://127.0.0.1:4325. Current working-tree `dist/` at http://127.0.0.1:4323. Earlier tables retain their original commits.

The unchanged Step 0 `visible-words.js` counter and `installInitialState` / `prepareCapture` helpers run on both builds: 1440 × 900 desktop and 390 × 844 touch, device scale 1, empty storage, source-first front flashcard, closed disclosures, stopped playback, settled fonts / images / reveals, and decorative loops pinned to t=0. Initial selections are immune **barriers** and reproductive **female / release**. Retained SyncedDiagrams use their original initial-state rules.

| Page | Width | Baseline bb2a065 | Batch 6 | Visible words saved |
|---|---:|---:|---:|---:|
| Lymphatic–immune | 1440 px | 1,706 | **1,419** | **287 (16.82%)** |
| Reproductive | 1440 px | 1,996 | **1,687** | **309 (15.48%)** |
| Lymphatic–immune | 390 px | 1,713 | **1,410** | **303 (17.69%)** |
| Reproductive | 390 px | 2,031 | **1,682** | **349 (17.18%)** |

All 13 source journey paragraphs remain verbatim in native Read more disclosures, including with JavaScript disabled. All stats, tags and 16 contextual fact records retain their current corrected values and citation fields. Full content is retained; these counts describe a fixed visible state, not deleted content. The reproductive reference image remains intact and gains a readable HTML label key, included in these counts.

Final dedicated suites agree with the repeated comparison counts. Evidence: `tests/ui-audit/out/{lymphatic-immune-batch,reproductive-batch}/report.json`, `batch6-compare-final/summary.json` and `batch6-compare-repeat/summary.json`. Early pre-final reproductive counts (1,656 / 1,659) preceded the reference-label key and are superseded by this table. See [Batch 6 verification](batch6-verification.md) for comparison details, audit totals and source concerns.

The final 24-case comparison changes only the two intended pages. The other 20 full-page captures and every corresponding diagram crop are pixel-identical, with unchanged words and heights. Both intended pages were recaptured at both widths. An early skeletal phone crop anomaly cleared on repeat and in the final full comparison.


## Batch 7 — all tips and hub, 2026-12-01

Baseline: **6c741b5** (full HEAD `6c741b519fcddfd1ed0d308207a178fe44db068a`) at http://127.0.0.1:4325. Current working-tree `dist/` at http://127.0.0.1:4323. Earlier tables keep their original baselines.

The unchanged Step 0 `visible-words.js` counter and `installInitialState` / `prepareCapture` helpers use 1440 × 900 desktop and 390 × 844 touch, device scale 1, empty storage, source-first front flashcard, initial stopped stations, closed native disclosures, settled fonts/images/reveals, and decorative loops pinned to t=0. The hub starts at depth 2 with all systems and no selected organ.

| Route | Width | Baseline 6c741b5 | Batch 7 | Visible words saved |
|---|---:|---:|---:|---:|
| Hub (`/`) | 1440 px | 791 | **637** | **154 (19.47%)** |
| Hub (`/`) | 390 px | 786 | **632** | **154 (19.59%)** |
| Digestive (`/digestive/`) | 1440 px | 1,339 | **1,318** | **21 (1.57%)** |
| Digestive (`/digestive/`) | 390 px | 1,340 | **1,319** | **21 (1.57%)** |
| Nervous (`/nervous/`) | 1440 px | 1,502 | **1,484** | **18 (1.20%)** |
| Nervous (`/nervous/`) | 390 px | 1,499 | **1,481** | **18 (1.20%)** |
| Circulatory (`/circulatory/`) | 1440 px | 1,476 | **1,452** | **24 (1.63%)** |
| Circulatory (`/circulatory/`) | 390 px | 1,482 | **1,458** | **24 (1.62%)** |
| Respiratory (`/respiratory/`) | 1440 px | 1,532 | **1,517** | **15 (0.98%)** |
| Respiratory (`/respiratory/`) | 390 px | 1,539 | **1,524** | **15 (0.97%)** |
| Skeletal (`/skeletal/`) | 1440 px | 1,422 | **1,391** | **31 (2.18%)** |
| Skeletal (`/skeletal/`) | 390 px | 1,420 | **1,389** | **31 (2.18%)** |
| Muscular (`/muscular/`) | 1440 px | 1,351 | **1,345** | **6 (0.44%)** |
| Muscular (`/muscular/`) | 390 px | 1,344 | **1,338** | **6 (0.45%)** |
| Endocrine (`/endocrine/`) | 1440 px | 1,230 | **1,221** | **9 (0.73%)** |
| Endocrine (`/endocrine/`) | 390 px | 1,222 | **1,213** | **9 (0.74%)** |
| Lymphatic–immune (`/lymphatic-immune/`) | 1440 px | 1,419 | **1,406** | **13 (0.92%)** |
| Lymphatic–immune (`/lymphatic-immune/`) | 390 px | 1,410 | **1,397** | **13 (0.92%)** |
| Urinary (`/urinary/`) | 1440 px | 1,100 | **1,096** | **4 (0.36%)** |
| Urinary (`/urinary/`) | 390 px | 1,098 | **1,094** | **4 (0.36%)** |
| Reproductive (`/reproductive/`) | 1440 px | 1,687 | **1,681** | **6 (0.36%)** |
| Reproductive (`/reproductive/`) | 390 px | 1,682 | **1,676** | **6 (0.36%)** |
| Integumentary (`/integumentary/`) | 1440 px | 1,431 | **1,429** | **2 (0.14%)** |
| Integumentary (`/integumentary/`) | 390 px | 1,432 | **1,430** | **2 (0.14%)** |

All 66 original tip bodies remain verbatim in native Why disclosures, including without JavaScript. Source numbers and conditions remain visible beside the action, part/process and outcome. All eight hub facts retain their exact original values, labels, full descriptions and existing citation. No source JSON or citation changed. The reduction is deliberately modest on pages with detailed qualifications; sourced numbers were not replaced with words to lower the count.

Evidence: `tests/ui-audit/out/batch7-tips-hub/report.json`, `batch7-compare-final/summary.json` and `batch7-compare-repeat/summary.json`. The dedicated suite and final comparison agree on every count. Early measurements before the final muscle “most repair” and reproductive “hormonal balance” labels are superseded. See [Batch 7 verification](batch7-verification.md) and the [per-tip mapping](batch7-tips-mapping.md).

## Round 3 content fixes + trim (2026-12-01)

Visible words at 1440 px, same counter and fixed state. Master = 9568207 (after batch 7); Round 3 = 52 fact-check fixes; Trimmed = after Claude's caveat trim.

| Route | Master | Round 3 | Trimmed |
|---|---:|---:|---:|
| Hub | 637 | 670 | 665 |
| Digestive | 1,318 | 1,360 | 1,349 |
| Nervous | 1,484 | 1,544 | 1,537 |
| Circulatory | 1,452 | 1,476 | 1,470 |
| Respiratory | 1,517 | 1,558 | 1,548 |
| Skeletal | 1,391 | 1,391 | 1,391 |
| Muscular | 1,345 | 1,368 | 1,362 |
| Endocrine | 1,221 | 1,243 | 1,237 |
| Lymphatic–immune | 1,406 | 1,480 | 1,452 |
| Urinary | 1,096 | 1,117 | 1,109 |
| Reproductive | 1,681 | 1,753 | 1,743 |
| Integumentary | 1,429 | 1,495 | 1,483 |
| **Total** | **15,977** | **16,455** | **16,346** |

Net effect of the accuracy round: +369 visible words (+2.3%), mostly short qualifiers spread across many labels.
