# Batch 6 verification — lymphatic–immune and reproductive

2026-12-01. Working tree on **feat/visual-journey**, unchanged HEAD **bb2a0657d21398275efae2f23f3832cad512dcdf**. Baseline bb2a065 serves port 4325; the final built working tree serves port 4323. Nothing committed or pushed. No dependencies added.

## Delivery

| Page | 1. Unified figure | 2. Say it once | 3. Facts in place | 4. Per-system artwork |
|---|---|---|---|---|
| Lymphatic–immune | Done: five source stages plus adaptive effector mechanism, visibly overlapping bands and explicit locations | Done: journey / response timeline consolidated, full source paragraphs in native Read more | Done: all 8 FactTiles near their teaching context | Done: ImmuneRoute |
| Reproductive | Done: two independent anatomy panels / tracks, nine stations mapping all eight source steps plus urethral exit | Done: anatomy / journeys consolidated; source paragraphs preserved | Done: all 8 FactTiles near their teaching context | Done: ReproductiveRoute |

Both source JSON files are byte-unchanged. Current corrected source bodies, titles, tags and stats are asserted against rendered DOM, including all fact values, descriptions and citations. The old Step 0 ledger snapshots are explicitly historical: resolved claims are not restored. All 58 immune and 82 reproductive destination cells are filled.

## Shared behavior and anatomy

Optional time-axis / band / location data and independent artwork slots extend JourneyMap. Build validation requires real overlapping intervals, complete locations, exact rendered band metadata, complete isolated tracks and matching artwork groups. Track switch arrows / Home / End, station-key navigation, Play / Stop / Reset are isolated by track. All existing branch / loop / closeLoop / scale / select-only defaults remain. The extensions are documented in [shared-preparation.md](shared-preparation.md).

Immune response is a set of overlapping activities, not lymph moving through vessels. Skin/tissue, lymph-node and blood/tissue locations are explicit; memory begins during the response and can persist afterwards. The old lymph loop remains an independently linked SyncedDiagram. NK cells remain innate. The Army Lives, node map, White Cell Zoo, Innate vs Adaptive and antibody figure remain separate. The antibody binding arrow ends beside a surface antigen.

Female arrow: fimbriae → tube → uterus, with possible implantation only if fertilised. Cervix/vagina are an organ station for sperm entry and menstrual exit; no egg arrow continues into them. Male arrows follow testis → epididymis → vas / ejaculatory duct → urethra, with accessory gland fluids joining the route. The dashed duct passes behind the bladder. ~74 days is labelled at the testes; epididymal maturation follows separately. The two SVGs have no shared path or biological clock. The retained cycle starts the follicular phase on menses day 1 and distinguishes egg lifespan from the fertile window. HPG, spermatogenesis, fertilisation/implantation, contraception and pregnancy remain separate.

## Checks

- Build: `npm run build` exited **0**, generated all 12 routes, and validated mappings / SVG IDs on 13 HTML files. The sandbox logs a Vite dependency-optimizer error (parent-directory access denied and related aria-query / axobject-query imports) before the successful static build. No dependency or config workaround was added. Artifact: `tests/ui-audit/out/batch6-build-final.log`.
- Existing nine suites: **1,333 passing checks** — digestive 88, urinary 106, nervous 173, muscular 154, endocrine 141, circulatory 152, respiratory 147, skeletal 172, integumentary 200. Existing tests are unmodified. Artifact: `batch6-regressions-final.log`.
- Shared preparation: **21 passing**; build-validation tests: **28 passing**; independent-track runtime fixture: **3 passing**. Fixtures first reproduced missing band validation and a male Reset returning to the female track, before the extensions.
- New page suites: **522 immune checks / 12 station audits** and **399 reproductive checks / 18 station audits**, all passing. Artifacts: `out/{lymphatic-immune-batch,reproductive-batch}/report.json` and `batch6-new-suites-final.log`.
- Final full UI audit: **0 issues**, all **12 routes × 2 widths (1440 / 390)**. Artifact: `tests/ui-audit/out/batch6-audit-final/report.json`.

Both new suites check every station by click and keyboard, Play/Stop/Reset, both track controls, touch, reduced motion, JS off, preserved anchors, body maps / locator, quiz / flashcards, and exact source-content retention. They measure DOM band overlap and confirm no route joins tracks / extends an egg path beyond the uterus. The unchanged Batch 5 label-geometry helper checks whole text boxes against drawing strokes, including spaces between letters, in every new station and every retained SyncedDiagram state. New and retained SVG labels measure at least 14 px at 390 px. All new / extended components are below 400 lines (largest: JourneyMap, 202).

## Visual and word comparison

The final comparison covers **24 route/width pairs**. **Only lymphatic–immune and reproductive differ.** The other **20 full-page captures and all their diagram crops are pixel-identical**, with unchanged visible words and page heights. Both intended pages were recaptured separately at both widths; their final word counts agree exactly with the dedicated suites.

An early skeletal phone diagram crop differed despite a matching full-page image; it was rerun as requested. Both its repeat and final full comparison are pixel-identical. The early hub antialiasing noise also cleared. Final evidence: `tests/ui-audit/out/batch6-compare-final/summary.json`; repeat: `batch6-compare-repeat/summary.json`.

| Page | Width | Baseline bb2a065 | Batch 6 | Visible words saved |
|---|---:|---:|---:|---:|
| Lymphatic–immune | 1440 px | 1,706 | **1,419** | **287 (16.82%)** |
| Reproductive | 1440 px | 1,996 | **1,687** | **309 (15.48%)** |
| Lymphatic–immune | 390 px | 1,713 | **1,410** | **303 (17.69%)** |
| Reproductive | 390 px | 2,031 | **1,682** | **349 (17.18%)** |

Counts use the unchanged Step 0 counter, initial stopped stations, closed native disclosures, source-first flashcard, empty storage, settled fonts / reveals, and decorative loops at t=0. Details remain accessible in native Read more, including without JavaScript. See [word-baseline.md](word-baseline.md).

Full-page and individual-figure captures were inspected at both widths, with the route, lymph loop, antibody and cycle labels reviewed at native resolution. Source-created plots / labels remain separate from notes. The original reproductive raster reference and attribution remain intact; the entire image fits the phone and every embedded label is repeated in a readable 14 px HTML key. The raster itself is not claimed to be a newly typeset SVG.

## New source concerns and anatomical limits

No doubtful number was replaced with prose or a guessed value. Immune ledger L5–L10 record six findings: immune-cell total / ratio, cervical node region/count, tonsil grouping, antibody cross-reactivity / coverage, 3 L filtration versus lymph-return meaning, and the missing coefficient in “~M new immune cells.” Reproductive ledger R7 records the dated / inconsistent typical-use contraception rates. Each issue includes a source; all are left for a separate authorized content review.

The new drawings are schematic, not to scale or calibrated to a common duration. Fixed immune day windows and epididymal duration were deliberately not inferred. The inherited numerical claims above remain the stated uncertainties; no additional unresolved route or organ-location uncertainty was found during the drawing review.

## Files

| Change | Files | Purpose |
|---|---|---|
| Modified | `src/pages/lymphatic-immune.astro`; `src/pages/reproductive.astro` | Unified maps, contextual facts, preserved anchors and editorial labels |
| Modified | `src/components/JourneyMap.astro`; `src/data/journey-map.ts` | Band / location types and independent artwork-track rendering |
| Modified | `src/scripts/journey-map.ts`; `src/scripts/stage-controller.ts` | Band selection, track controls, independent playback and reset |
| Modified | `src/build/validate-diagrams.mjs` | Intervals, overlap, track membership / completeness and rendered-artwork validation |
| Added | `src/components/ImmuneRoute.astro`; `src/components/ReproductiveRoute.astro` | Per-system band and anatomy artwork |
| Added | `src/components/ImmuneLymphFlow.astro`; `src/components/ImmuneAntibody.astro`; `src/components/ReproductiveCycle.astro` | Retained teaching figures with phone-readable labels |
| Added | `tests/ui-audit/lymphatic-immune-batch.mjs`; `tests/ui-audit/reproductive-batch.mjs`; `tests/ui-audit/batch6-journey-checks.mjs` | New page suites and common harness |
| Added | `tests/ui-audit/batch6-validation.test.mjs`; `tests/ui-audit/batch6-tracks.mjs` | Validation regression and independent-track runtime fixtures |
| Modified | `docs/rollout/ledger-lymphatic-immune.md`; `docs/rollout/ledger-reproductive.md` | All 140 historical destinations plus contextual facts and new issues |
| Modified | `docs/rollout/shared-preparation.md`; `docs/rollout/word-baseline.md` | Extension contracts and fixed-state word measurements |
| Added | `docs/rollout/batch6-verification.md` | This verification record |

Local screenshots and JSON reports are under the ignored `tests/ui-audit/out/` folder. No edits were made to other system pages, content JSON, Timeline, FactTiles, ScaleLocator, SyncedDiagram, dependencies or previous suites.
