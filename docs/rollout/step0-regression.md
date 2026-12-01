# Step 0 visual regression report

2026-12-01 · branch `feat/visual-journey` · no commit or push.

**No visible regressions found on the hub or ten untouched systems.** The digestive differences from the pre-pilot build are the intended pilot redesign. Step 0 itself preserves digestive's initial appearance and behavior; its only visible addition is the short illustrative-timing note while playing.

## Capture contract and evidence

- Old: `193204d` (`fix/ui-ux`), http://127.0.0.1:4325. Read-only reference; its source worktree was not edited.
- New: `2b9b6c4` plus Step 0 working-tree changes, http://127.0.0.1:4323.
- Edge, device scale 1, 1440 × 900 and 390 × 844; mobile/touch flags match `run.mjs`. Both builds use the same scroll/reveal handling and settling delays. Fonts/images are awaited, decorative infinite animations are pinned to t=0, storage is cleared, first source flashcard stays on its front, stations retain their initial state and disclosures are closed.
- `compare.mjs` captures both origins sequentially in the same fresh Edge session per route/width. PNGs are decoded and compared through Edge canvas, without added npm dependencies. Raw pixel differences are retained; there is no masking of diagrams or text.
- Final evidence: `tests/ui-audit/out/compare/summary.json`, **24 full-page pairs + 104 diagram pairs = 128 pairs / 256 source PNGs**, plus difference images and old/new/diff review crops. `out/` is gitignored.
- Before-preparation captures remain in `out/compare/before/`. `compare-saved.mjs` compares their current-side PNGs to the final current-side PNGs in `out/compare/shared-prep/`.

Initial separate-process captures produced font-edge noise on several phone pages. Repeating circulatory in one Edge session reduced 4,475 changed pixels to one; an old-versus-old control also differed by one pixel. The final shared-session capture retains only the nav-icon noise described below. Large review-image payloads originally exceeded the DevTools message limit; the script now retrieves PNGs individually and releases canvas/browser memory between comparisons. These were capture-tool issues, not application regressions.

## Route-by-route results

“Identical” means zero changed pixels. “Differs: nav raster” means the listed one or two pixels differ by **1/255 maximum channel value**, around the small nav body locator; the crops were opened and show no visible change. All corresponding non-digestive page heights and word counts match. The same nav noise may also appear in the hero crop because the fixed nav overlaps its screenshot.

| Route | Width | Result | Full-page changed pixels |
|---|---:|---|---:|
| `/` | 1440 | identical | 0 |
| `/digestive/` | 1440 | differs: intended digestive pilot, detailed below | 12,292,914 |
| `/nervous/` | 1440 | identical | 0 |
| `/circulatory/` | 1440 | identical | 0 |
| `/respiratory/` | 1440 | identical | 0 |
| `/skeletal/` | 1440 | identical | 0 |
| `/muscular/` | 1440 | differs: nav raster; visually identical | 2 |
| `/endocrine/` | 1440 | differs: nav raster; visually identical | 1 |
| `/lymphatic-immune/` | 1440 | identical | 0 |
| `/urinary/` | 1440 | differs: nav raster; visually identical | 2 |
| `/reproductive/` | 1440 | differs: nav raster; visually identical | 2 |
| `/integumentary/` | 1440 | differs: nav raster; visually identical | 2 |
| `/` | 390 | identical | 0 |
| `/digestive/` | 390 | differs: intended digestive pilot, detailed below | 6,538,450 |
| `/nervous/` | 390 | identical | 0 |
| `/circulatory/` | 390 | differs: nav raster; visually identical | 1 |
| `/respiratory/` | 390 | differs: nav raster; visually identical | 2 |
| `/skeletal/` | 390 | differs: nav raster; visually identical | 2 |
| `/muscular/` | 390 | differs: nav raster; visually identical | 2 |
| `/endocrine/` | 390 | identical | 0 |
| `/lymphatic-immune/` | 390 | differs: nav raster; visually identical | 2 |
| `/urinary/` | 390 | differs: nav raster; visually identical | 2 |
| `/reproductive/` | 390 | differs: nav raster; visually identical | 2 |
| `/integumentary/` | 390 | differs: nav raster; visually identical | 2 |

Every non-digestive difference crop was inspected. No page-specific content/layout patch or shared-controller regression fix was needed.

## Digestive: intended historical differences and Step 0 preservation

The old/new screenshots show the agreed pilot: a shorter hero description, six journey cards and the separate five-stage mechanism replaced by one six-station body route; one selected station panel; relocated fact tiles; shorter figure introductions; the body → intestine → villus locator; qualified scale notes in a disclosure; and “Time spent” replacing the misleading “Cumulative time” clock heading. The enzyme diagram retains its hotspots with a new takeaway above it. Existing charts retain their data; some chart-edge pixels differ because the pilot changes the figures' document positions and subpixel crop origins. These are inherited pilot differences, not Step 0 edits.

The page becomes 16,952 → 13,961 px tall at 1440 and 24,920 → 18,649 px at 390. Paired mechanism, enzyme, villus, clock and microbiome crops were inspected at both widths. No clipping or new label overlap was found.

The separate pre-/post-preparation comparison proves the narrower Step 0 requirement:

| Digestive capture | 1440 | 390 |
|---|---|---|
| Full page | 2 nav pixels, maximum delta 1/255 | 2 nav pixels, maximum delta 1/255 |
| JourneyMap and five other diagram captures | all identical | all identical except the hero's same 2 nav pixels |
| Initial visible words | 1,339 → 1,339 | 1,340 → 1,340 |

The real playing-state screenshots (`out/digestive-playing-1440.png` and `out/digestive-playing-390.png`) were inspected. The short note is readable and unobtrusive. It hides on Stop/Reset and in the initial state.

## Shared preparation defects found and fixed

These were review findings in the new API preparation, not regressions in the old system pages:

- SVG namespacing initially missed embedded stylesheet references and outside fragment links. Outside links/ARIA references are now handled, and unsupported embedded SVG styles fail clearly instead of silently breaking. Regression tests reproduced the failures before the fix and pass afterward.
- A four-view locator with wide viewBoxes initially overlapped at 390px. Constraining each SVG to its grid cell fixes it. The same browser fixture now fits within 390px, with separate 69px-wide artwork boxes. Digestive's existing locator does not change.

## Checks and scope

| Check | Result |
|---|---|
| `npm run build` | exit 0; 12 routes built; mapping/SVG validation completed on 12 routes plus the existing static HTML asset |
| Strict TypeScript: controller/adapters and both data modules | pass |
| `node --test tests/ui-audit/diagram-validation.test.mjs` | 13/13 pass |
| `ATLAS_EDGE_RESTRICTED=1 node tests/ui-audit/step0-prep.mjs ...` | 21/21 pass |
| Existing `digestive-pilot.mjs` | 85/85 pass, including all ten legacy SyncedDiagram routes, keyboard/touch, Play/Reset, reduced motion, JavaScript off, hub, locator and quiz checks |
| Existing `run.mjs`, all 12 routes × two widths | 24/24 cases; **0 issues**; 104 diagram captures |
| Historical comparison | 24/24 pairs; 128 paired full/diagram captures; no visible unintended difference |
| Before/after shared preparation | 14 digestive screenshot pairs; no visible change in initial state |
| Source/dependency scope | JSON, all ten non-digestive system pages, hub page, `package.json`, lockfile, original audit/pilot assertions and word counter unchanged |
| Git | same branch; no commits or pushes; `git diff --check` passes |

Build-log qualification: Vite's preliminary dependency optimizer prints access-denied/resolution diagnostics for the parent directory and `aria-query`/`axobject-query` in this restricted Windows environment. The subsequent static/client builds and new validation finish successfully with exit 0; the generated site passes the full audits above. No dependency files or permission settings were changed to suppress these diagnostics.

## Ledgers and known problems

All ten remaining systems have complete scoped journey/page-local ledgers, with empty New destination columns and sourced, owner-decision issue lists. Source facts were not corrected.

| Ledger | Content rows | Known problems |
|---|---:|---:|
| [Urinary](ledger-urinary.md) | 96 | 5 |
| [Nervous](ledger-nervous.md) | 85 | 3 |
| [Muscular](ledger-muscular.md) | 90 | 3 |
| [Endocrine](ledger-endocrine.md) | 73 | 3 |
| [Circulatory](ledger-circulatory.md) | 70 | 3 |
| [Respiratory](ledger-respiratory.md) | 69 | 3 |
| [Skeletal](ledger-skeletal.md) | 54 | 4 |
| [Integumentary](ledger-integumentary.md) | 105 | 2 |
| [Lymphatic–immune](ledger-lymphatic-immune.md) | 58 | 4 |
| [Reproductive](ledger-reproductive.md) | 82 | 6 |
| [Existing digestive ledger](../pilot-digestive-checklist.md) | existing inventory retained | 3 scale problems added |

Total: **782 content-obligation rows across the ten new ledgers; 39 known problems including digestive**. These are targeted discrepancy reviews, not independent certification of every uncited quantity.

## Files added and changed

Added:

- `docs/rollout/step0-regression.md`, `word-baseline.md`, `shared-preparation.md` and the ten `ledger-<system>.md` files linked above.
- `src/build/validate-diagrams.mjs`; `src/data/journey-map.ts`.
- `tests/ui-audit/capture-state.mjs`, `compare.mjs`, `compare-saved.mjs`, `pixel-diff.js`, `diagram-validation.test.mjs`, `step0-prep.mjs`.

Changed:

- `astro.config.mjs` registers build validation.
- `src/components/DigestiveFactTiles.astro` renamed to `FactTiles.astro`, with identical component contents.
- `src/components/JourneyMap.astro`, `ScaleLocator.astro`; `src/data/scale-locators.ts`; `src/scripts/journey-map.ts`, `stage-controller.ts`.
- `src/pages/digestive.astro`: renamed import and explicit generic props/mappings only.
- `tests/ui-audit/browser-session.mjs`: loopback-safe cross-origin navigation and clearer DevTools-close diagnostics.
- `docs/pilot-digestive-checklist.md`: fair counts replace the old mixed-counter statement; three sourced scale problems added.

See [shared API preparation](shared-preparation.md) and [word baseline](word-baseline.md) for the contracts and reproduction commands. Batch 1 has not started.
