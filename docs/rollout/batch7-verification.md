# Batch 7 verification: habits and hub

2026-12-01. Working tree on **feat/visual-journey**, unchanged HEAD **6c741b519fcddfd1ed0d308207a178fe44db068a**. The baseline worktree at that commit serves port 4325; this repository's built `dist/` serves port 4323. Nothing committed or pushed. No dependency added.

## Delivery

- **A: done.** All 66 tips on all 11 pages use the same `HabitList` / `HabitRow` components. Each native list item contains the original title, decorative action icon, body-part/process tag, short outcome, visible context and a native Why disclosure. All 66 original body strings are retained verbatim. Rows are two columns on desktop and one on phones; new row text is at least 14 px at 390 px. Summary controls have visible keyboard focus and a title-specific accessible name.
- **B: done.** All 11 hub cards remain single, keyboard-reachable links, with original numbers, names, Latin names and measurements. Text-free route thumbnails and short function labels replace the paragraphs. Eight hub facts retain their exact values, labels, descriptions, qualifications and existing vessel citation; six have links to their system context. About prose is shortened; the educational-use disclaimer is verbatim.
- The hub Hero and BodyExplorer source and behaviour are retained. JourneyMap, route artwork, body maps, navigation locator, quiz/flashcards and SyncedDiagram source are untouched. The nervous tips section gains the missing `tips` ID. No old component, validation or test was deleted or weakened.
- All 11 `src/content/systems/*.json` files were compared byte-for-byte with HEAD and are unchanged. `package.json` and the lockfile are unchanged.

## Editorial boundaries

[batch7-tips-mapping.md](batch7-tips-mapping.md) records each title, body part, outcome, exact source sentence and visible context. Mappings are keyed by immutable title in `src/data/habit-rows.ts`; missing mappings fail the build. Cross-system tags are limited to systems/organs actually mentioned or directly identified by the source.

The nervous Omega-3 tip gives composition and food examples, but no explicit health outcome. Its outcome field therefore states **DHA is a brain fat** instead of inventing a disease-prevention benefit. Vitamin D rows retain association language and the older-adult / deficiency conditions. Existing doubtful advice is preserved, not silently repaired.

[batch7-issues.md](batch7-issues.md) contains **26 sourced content-review entries**, including grouped concerns and qualifications that need review. These are not 26 confirmed factual errors. No new source number from that ledger was added to the UI.

## Verification results

- `npm run build`: **exit 0**, 12 routes built; mappings and namespaced SVG IDs validated on 13 HTML files. The inherited Vite dependency-scanner warning about parent-directory access / aria-query / axobject-query precedes the successful static build. No dependency/config workaround was added. Final log: `tests/ui-audit/out/batch7-final-verification.log`.
- TypeScript: `tsc --noEmit` passes. Existing diagram-validation and Batch 6 validation tests: **28 passing**. `git diff --check` passes.
- Existing 11 browser suites: **2,254 checks passing**: digestive 88, urinary 106, nervous 173, muscular 154, endocrine 141, circulatory 152, respiratory 147, skeletal 172, integumentary 200, lymphatic-immune 522, reproductive 399. **No existing suite or old-tip-card expectation was changed.** The muscle/reproductive suites were rerun after the final wording refinements. Logs: `tests/ui-audit/out/batch7-existing/` and `batch7-final-verification.log`.
- New Batch 7 suite: **1,268 checks passing**, all 66 rows at both widths, with 18 visual captures. Artifact: `tests/ui-audit/out/batch7-tips-hub/report.json`.
- Full UI audit: **0 issues across all 12 routes at 1440 and 390 px**, both before and after the final wording refinements. Final artifact: `tests/ui-audit/out/batch7-audit-final.json`.
- Untouched-section comparison: **24 route/width cases, 266 sections passing**. Pixel comparison: **24 cases plus a six-case final repeat**, with 0 significant differences in all 106 existing diagram crops.

Early concurrent browser runs encountered a navigation timeout / closed target, without an application assertion failure. The complete suite sequence passed when rerun serially. Later, the normal shell launcher returned `CreateProcessWithLogonW 1909`; verification continued through the available Node runner. That runner cannot fetch Google Fonts (`connect EACCES`), so its final baseline/current captures both use fallback fonts. Earlier font-loaded captures were visually reviewed at both widths and the first comparison had no significant changes in existing diagram crops. Final fallback-font word counts match those earlier measurements except the documented final tip wording changes. This is a capture-environment limitation; no font, font URL or site typography declaration was changed. Testing used headless Edge with desktop/touch emulation, not a physical phone or spoken screen-reader session.

The new `batch7-tips-hub.mjs` checks every source tip at both widths: exact count/title/body, native list/disclosure semantics, decorative icons, every source numeric token outside details, independently enumerated condition phrases, >=14 px text, keyboard Enter/Space with visible focus, phone touch, one-column layout, and overflow with clipping disabled. Hub checks cover whole-card links, forward/reverse Tab order, thumbnails, every fact and citation, fact-value overlap, exact disclaimer, BodyExplorer pill/organ/picker/slider/Escape interactions, reduced motion and JavaScript disabled.

The supplemental `batch7-scope.mjs` compares baseline/current DOM and dimensions of every section outside the permitted regions. It ignores vertical movement below resized tips. Astro scope hashes and generated instance IDs from unchanged HotspotImage, Quiz and SyncedDiagram are normalised; ID references are renamed together so their relationships still compare exactly. SVG geometry attributes are rounded only to a millionth of a CSS pixel: the first pass exposed a runtime leader coordinate of 212.67499999999927 versus 212.67500000000018 after viewport subtraction. Text is never rounded or normalised. The existing pixel comparator and diagram validator are unchanged.

## Visual and word comparison

The final pixel comparison covers **24 route/width pairs** against `6c741b5`. The **106 existing diagram crops have 0 significant differences**: 105 are pixel-identical; the phone hub hero has 50 changed pixels with maximum channel delta 2, unchanged on repeat. The only added diagram crops are the hub system-thumbnail grid at each width. All **266 untouched sections across 24 cases** match in DOM and width/height after the narrowly documented normalisation. Full-page changes are the allowed tips/hub content plus vertical reflow below resized tips; no other section's content or dimensions changed.

Every large full-page difference was captured again after the initial 24-case run. The hub, muscle and reproductive pages also have a final six-case repeat following their last refinements. Both final runs agree on words and page heights for repeated cases. The initial font-loaded comparison and final fallback-font comparison both show 0 significant differences in retained diagrams. Evidence: `tests/ui-audit/out/batch7-compare/summary.json`, `batch7-compare-final/summary.json`, `batch7-compare-repeat/summary.json`, and `batch7-scope/report.json`.

The dedicated suite, final comparison and [word-baseline.md](word-baseline.md) agree on all **24 word counts**. Each route decreases: **303 visible words saved in total at each width** (desktop 16,280 → 15,977; phone 16,254 → 15,951). Original tip sentences and hub fact descriptions remain available in full.

The unchanged Step 0 counter uses 1440 x 900 desktop and 390 x 844 touch, device scale 1, empty storage, source-first front flashcard, closed disclosures, initial stopped journey stations, settled fonts/images/reveals, and decorative loops pinned to t=0. Counts describe visible text in this state, not deleted original content. Final route-by-route measurements are recorded in [word-baseline.md](word-baseline.md).

Manually inspected the digestive, skeletal, lymphatic-immune and reproductive tips at both widths, plus the entire hub through full-page and hero/systems/facts/about captures. The hub's long **Debated** value initially overlapped its explanation; its font size now fits the value column at both widths, with a regression geometry assertion. No text was clipped to conceal overflow.

## Files

| Change | Files | Purpose |
|---|---|---|
| Added | `src/components/HabitList.astro`, `HabitRow.astro` | Shared semantic habit rows and native disclosures |
| Added | `src/data/habit-rows.ts` | 66 source-supported editorial mappings |
| Added | `src/components/SystemThumbnail.astro`, `HubFacts.astro` | Decorative route thumbnails and contextual fact strip |
| Modified | All 11 system files in `src/pages/` | Replace TipCard grids with HabitList; remove only unused tips-grid CSS |
| Modified | `src/pages/index.astro` | Card summaries, thumbnails, fact strip, shorter About |
| Added | `tests/ui-audit/batch7-tips-hub.mjs`, `batch7-contracts.mjs`, `batch7-scope.mjs` | Browser acceptance checks, independent condition inventory, untouched-section comparison |
| Added | `docs/rollout/batch7-tips-mapping.md`, `batch7-issues.md`, `batch7-verification.md` | Mapping evidence, content concerns, verification record |
| Modified | `docs/rollout/word-baseline.md` | Batch 7 fixed-state measurements |

All four new components are below 100 lines; the mapping file and browser suites are below 400 lines. Local screenshots, logs and JSON reports are under ignored `tests/ui-audit/out/`.
