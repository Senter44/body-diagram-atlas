# Digestive pilot content ledger

Created before implementation, 2026-12-01. Scope: `/digestive/` only. Source JSON is read-only.
Every row is a content obligation; repeated wording may be consolidated, but numbers,
qualifications, mechanisms, tags and citations remain reachable. Destinations below
were checked against the final rendered page after implementation.

Destination key: **label** = always-visible route/figure label; **panel** = selected station;
**disclosure** = native details (also usable without JavaScript); **tile** = visible fact
value, label, full qualification and source, adjacent to the relevant diagram.

## A. Journey inventory (`digestive.json`, `journeys[0].steps`)

All six original `body` paragraphs must also be rendered verbatim in each station's
Read more disclosure. There are no source citations in these journey records.

| ID / original title | Every body fact or mechanism | Verified destination |
|---|---|---|
| 01 mouth / Mouth — Where Digestion Begins | Digestion starts on entry to mouth; 32 teeth; mechanical reduction to smaller pieces = mastication; three pairs of salivary glands; up to 1.5 litres saliva/day; salivary amylase starts starch → simpler sugars immediately | Panel 01 short labels + mechanism; disclosure 01 verbatim |
| 02 esophagus / Esophagus — The Food Highway | Swallowed food = bolus; 25 cm esophagus; peristalsis = waves of muscle contractions; active downward propulsion, including swallowing upside down; lower esophageal sphincter (LES) = one-way valve preventing acid reflux | Panel 02 short labels + mechanism; disclosure 02 verbatim |
| 03 stomach / Stomach — The Acid Vat | Holds 1–1.5 L; hydrochloric acid at pH 1.5 can dissolve zinc; pepsin begins protein breakdown; lining replaces itself every 3–5 days to avoid self-digestion; creamy paste = chyme | Panel 03 short labels + mechanism; disclosure 03 verbatim; acid tile |
| 04 small-intestine / Small Intestine — The Absorption Factory | 6–7 metres; 90% nutrient absorption; villi and microvilli on walls; ~30 m² surface; about half a badminton court; popular tennis-court figure is a myth; liver bile and pancreatic enzymes finish fats, carbs and proteins | Panel 04 + disclosure 04 verbatim; villi area tile |
| 05 large-intestine / Large Intestine — Water Reclamation | 1.5 m colon; water and electrolytes reabsorbed; liquid chyme → solid stool; ~38 trillion bacteria = microbiome; fibre fermentation → short-chain fatty acids; produces vitamins K and B12 | Panel 05 short labels + mechanism; disclosure 05 verbatim |
| 06 rectum / Rectum & Anus — The Final Exit | Final 15 cm stores faecal material until elimination; two sphincters, one involuntary and one voluntary; conscious control of defecation | Panel 06 short labels + mechanism; disclosure 06 verbatim |

Each tag is retained verbatim as a chip; each info label/value is retained verbatim as a
large stat in that station's panel (all panels form a readable list without JavaScript).

| Station | Tags (each retained) | Info stats (each retained) | Destination |
|---|---|---|---|
| 01 | Mechanical digestion; Salivary amylase; pH ~6.8 | Time spent: 30–60 seconds; Saliva/day: 0.75–1.5 L; Chewing force: up to 70 kg/cm²; Enzyme: Salivary amylase | Panel 01 |
| 02 | Peristalsis; 25 cm long; LES valve | Transit time: 4–8 seconds; Length: ~25 cm; Peristalsis: 2–4 cm/sec | Panel 02 |
| 03 | HCl pH 1.5; Pepsin; Chyme | Time spent: 2–4 hours; Capacity: 1–1.5 L; pH: 1.5–3.5; Lining renewal: 3–5 days | Panel 03 |
| 04 | Villi + microvilli; Bile + pancreatic enzymes; pH 7.5 | Time spent: 3–5 hours; Length: 6–7 m; Surface area: ~30 m²; % absorption: ~90% | Panel 04 |
| 05 | Water reabsorption; Microbiome; SCFA production | Time spent: 12–48 hours; Length: ~1.5 m; Bacteria: ~38 trillion; Water reabsorbed: ~1.5 L/day | Panel 05 |
| 06 | ~15 cm; Two sphincters; Voluntary control | Final transit: minutes; Length: ~15 cm; Sphincters: 2 (1 voluntary) | Panel 06 |

Route order, original IDs and numbers 01–06 are preserved. Emoji and editorial titles
are not scientific facts; full original titles remain panel headings.

## B. Original journey and How it works page copy

| Source | Complete meaning / measurements | Destination |
|---|---|---|
| Journey header | Every meal travels through 9 metres; complete organ and transit-time sequence | Route + total-length tile; time stats in panels |
| How header | Mechanical grinding/churning and chemical enzymes/acid/bile occur together | Unified figure takeaway; mechanisms 01, 03, 04 |
| How header interaction | Hover a stage or Play; follow meal, see breakdown and location | One instruction beside JourneyMap controls; selection lights anatomy |
| Caption | Same food transformed stepwise; teeth, acid, enzymes, bile, bacteria have distinct roles | Six action labels; station mechanisms; distinct secretion arrows |
| Hint | Mouth → stomach → intestines; hover or Play digestion; panel explains breakdown and tract highlights location | Full six-station route + one controls hint |
| StepTrace note | Time direction; about a day end to end | Directional route; 24 h average tile beside clock |
| d-mouth label / duration | Mouth — mechanical + amylase; 30–60 s | 01 action / mechanism / Time spent stat |
| d-mouth description | Teeth grind to pulp; salivary amylase starts starch → sugars | 01 mechanism |
| d-stomach label / duration | Stomach — acid + pepsin; 2–4 h | 03 action / mechanism / Time spent stat |
| d-stomach description | Churning muscle + acid (pH 1.5) + pepsin break proteins; liquid chyme | 03 mechanism (retain liquid and creamy descriptions in disclosure) |
| d-small label / duration | Small intestine — bile + enzymes; 3–5 h | 04 mechanism / Time spent stat |
| d-small description | Bile emulsifies fat; pancreatic enzymes finish carbs, protein, fat; villi absorb nutrients into blood | 04 mechanism; distinct incoming secretions and outgoing absorption arrows |
| d-large label / duration | Large intestine — water + microbes; 12–48 h | 05 mechanism / Time spent stat |
| d-large description | Reclaims water + electrolytes; bacteria ferment fibre; waste → solid stool | 05 mechanism |
| d-rectum label / duration | Rectum — store + expel; minutes | 06 action / mechanism / Final transit stat |
| d-rectum description | Stores stool until elimination through anus; journey ends | 06 mechanism + exit label |
| UI headings | Stage of digestion; Where it happens; From bite to waste | Unified route/selected station figure |

Both `#journey` and `#how` must resolve to the unified section. The esophagus is added
as a selectable mechanism stage from its existing journey facts.

## C. Villi / absorption view

| Source | Fact, number or mechanism | Destination |
|---|---|---|
| Header | Small-intestine wall folded repeatedly at microscopic scale | Villi figure takeaway |
| Header | About 30 m² in a 6-metre tube; tennis-court comparison rejected | Visible area tile; Original scale notes disclosure retains 6-metre wording |
| Original title | From organ to nanometre | Scale-notes disclosure records original wording; new locator uses magnified, no numeric zoom claim |
| Caption | Each villus ~1 mm tall | Visible villi callout |
| Caption | Covered in 600+ microvilli | Original scale notes disclosure, explicitly identified as an unverified inherited claim |
| Caption | Surface area multiplied 600× over flat wall | Original scale notes disclosure, explicitly identified as an unverified inherited claim |
| Left callout 1 | Intestinal wall: outer muscular & serosal layers | Visible callout |
| Left callout 2 | Villi: finger-like projections, ~1 mm tall | Visible callout |
| Left callout 3 | Capillary + lacteal: absorbed nutrients enter blood / lymph | Visible callout |
| Right callout 1 | Microvilli (brush border); 10× smaller than villi; final enzymes live here | Enzyme mechanism in visible callout; original size claim in scale-notes disclosure |
| Right callout 2 | Goblet cells secrete protective mucus | Visible callout |
| Right callout 3 | Lymphatic vessel carries absorbed fats as chyle | Visible callout |
| SVG scale | ~1 mm | Visible schematic size label (must not imply calibrated magnification) |
| New locator | Body → small intestine → villus; current region marked; scale change explicit | Visible inset, magnified / schematic |

### Related nutrient absorption chart (preserve during surrounding-copy edit)

| Item | Original quantity / qualification | Destination |
|---|---|---|
| Header | Small intestine does 90% of work; segments specialise | One figure takeaway |
| Carbohydrates | ~90%; small intestine (jejunum) | Unchanged bar label |
| Proteins (amino acids) | ~95%; small intestine (duodenum + jejunum) | Unchanged bar label |
| Fats | ~95%; small intestine (jejunum + ileum) | Unchanged bar label |
| Water | ~90%; small intestine (80%) + colon (10%) | Unchanged bar label |
| Vitamin B12 | 100%; ileum (with intrinsic factor) | Unchanged bar label |
| Iron | 10–30%; duodenum | Unchanged bar label |
| Electrolytes (Na+, K+) | ~90%; colon (final reclamation) | Unchanged bar label |
| Scale note | Approximate percentages; varies by health, age, meal composition | Unchanged visible note |

## D. Facts section (all eight records, unchanged)

| Label | Value | Entire qualification | Citation | Destination |
|---|---|---|---|---|
| Total length | 9 m | From mouth to anus — coiled tightly into your torso. | None in source | Tile beside route |
| Transit time | 24 h | Average end-to-end transit for a typical meal. | None in source | Tile beside digestion clock |
| Saliva / day | 1.5 L | Produced by three pairs of salivary glands. | None in source | Tile beside enzyme map |
| Stomach acid pH | 1.5 | Strong enough to dissolve zinc — the lining renews every 3–5 days. | None in source | Tile beside pH chart |
| Absorption area | 30 m² | The small intestine's villi + microvilli surface — about half a badminton court (the 'tennis court' figure is a myth). | Helander & Fändriks, Scand J Gastroenterol 2014; https://pubmed.ncbi.nlm.nih.gov/24694282/ | Tile beside villi |
| Gut bacteria | 38 T | About 38 trillion microbes — roughly on par with your ~30 trillion human cells (the old 10:1 ratio is a myth). | Sender, Fuchs & Milo, PLoS Biology 2016; https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.1002533 | Tile beside microbiome |
| Bile / day | 1 L | The liver makes ~1 L of bile daily; the gallbladder concentrates it 10×. | None in source | Tile beside route secretion arrows |
| Serotonin in gut | 90% | Most of your body's serotonin is produced in the gut — the gut-brain axis. | None in source | Remaining compact number-tile row |

## E. Other page-level obligations

- Enzyme map retains all six hotspots and mechanisms: salivary amylase (mouth, starch →
  maltose); pepsin (stomach, HCl activation, protein → peptides); pancreatic lipase
  (small intestine, triglycerides → fatty acids + monoglycerides); trypsin/chymotrypsin
  (small intestine, continued protein → amino acids); pancreatic amylase (small
  intestine, starch → maltose); lactase/maltase/sucrase (brush border, disaccharides).
- pH map retains mouth 6.8 slightly acidic; stomach 1.5 HCl; duodenum 6.0 bile +
  bicarbonate neutralisation; jejunum 7.4 slightly alkaline; ileum 7.5 neutral to
  alkaline; colon 5.5 bacterial fermentation; acid → base → slightly acidic takeaway.
- Clock retains every station duration and mechanism; typical 24 h; variation with
  meal composition, hydration, exercise and individual physiology. Durations are
  time *at* stations, not cumulative totals.
- Microbiome retains ~38 trillion bacteria, 1000+ species, collective 1–2 kg;
  immune training, vitamin production, brain communication; illustrative-only
  proportions, variation among healthy people, no fixed healthy ratio, Bacteroidetes
  ~0.4–99%; Firmicutes 55%, Bacteroidetes 30%, Actinobacteria 8%, Proteobacteria 4%,
  other 3%, with all existing genus examples and functions.
- Hero retains the existing body map, anatomy, headline stats and 9-metre context;
  existing `explorer`, `subtitle` and `anatomy` props supply the compact visual summary.
  No shared Hero code changed. Illustration attribution is retained; its duplicate
  interaction instruction was removed in the page-level prop.
- Organ cards, tips, quiz/flashcards and all other system pages retain their content.

## Verification — 2026-12-01

- **Tasks 0–3 implemented.** Every destination in sections A–E was checked. Native
  disclosures preserve all six original journey paragraphs, verbatim HTML. Browser
  assertions compare every tag and info label/value to the untouched source JSON.
  All eight fact labels, values and descriptions match exactly; both original
  citation texts and URLs are visible and match exactly.
- `src/content/systems/*.json` has no changes. Other system page files, package files,
  Hero, hub, quiz, navigation and the existing audit checks have no changes.
- `npm run build`: passes (12 pages). Strict TypeScript checks for all three stage
  scripts and the locator data module pass.
- Full audit: **0 issues at 1440 px; 0 issues at 390 px**, all 12 routes.
  Evidence: `tests/ui-audit/out/report.json` and the screenshots in that directory.
- Headless Edge pilot checks: **85 passed**, no uncaught browser exceptions.
  Includes all six mouse/touch stations; arrows, Home/End, Enter/Space, visible focus;
  full Play cycle, Stop and Reset; control focus; reduced-motion startup and change;
  both anchors; native disclosures; phone stacking and overflow; JavaScript disabled;
  hover/keyboard/Play/Reset on all ten other system pages; legacy touch; digestive
  flashcards/quiz, hero/locator presence, hub filters/picker/depth and Escape.
  Evidence: `tests/ui-audit/out/digestive-pilot.json`.
- Fair Step 0 remeasurement supersedes the old mixed-counter comparison:
  **1,959 → 1,339 at 1440 px** and **1,960 → 1,340 at 390 px**, saving **620 visible
  words** at either width (31.65% / 31.63%). Both builds use the unchanged rendered-text
  counter, initial stations, source-first flashcard and closed disclosures. See
  [the twelve-route baseline](rollout/word-baseline.md) for the method and all counts.
- The supplied `A-Brainstorm/topic/body-atlas-visual/baseline/` directory was empty.
  Before implementation/build, the original `dist` was captured at both widths in
  `tests/ui-audit/out/before/` (also 0 audit issues). Both full-page before/after PNGs,
  and close-ups of the new route and villi at both widths, were opened and reviewed.
  The six-card stack and separate mechanism figure are now one figure; all route
  labels remain readable. A phone overlap between Rectum and Lymph was found by
  visual inspection and fixed. The final route has no sideways scroll or clipping.

### Anatomy and scope notes

- Route orientation and secretion/absorption direction were checked against
  [NIDDK: Your Digestive System & How it Works](https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works).
  The liver is on the person's right (viewer's left). Solid food arrows traverse
  hollow organs only. Dashed saliva/bile/pancreatic-juice arrows join the tract;
  separate teal absorption arrows leave the small intestine for blood and lymph.
- The small-intestinal lining → villus → cellular brush border relationship was
  checked against [Ensari & Marsh, Exploring the villus (2018)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6040026/)
  ([publisher PDF via WHO](https://applications.emro.who.int/imemrf/Gastroenterol_Hepatol_Bed%20Bench/Gastroenterol_Hepatol_Bed%20Bench_2018_11_3_181_190.pdf)).
  All locator views are explicitly schematic/magnified; no numeric zoom is claimed.
- The inherited **600+ microvilli per villus**, **600× area increase**, and **10×
  smaller** claims need anatomical editorial review. They remain quoted in Original
  scale notes with an explicit qualification. They are not used as labels on the
  new scale chain. The old arbitrary scale bar became a villus-height label (~1 mm).
  No factual JSON record was corrected or changed as part of this pilot.
- Parallel tracks are supported in the `JourneyStation.track` API. All routes remain
  drawn by the anatomy slot; track controls select a track, and keys/playback stay
  within it. Digestive has one track. Urinary/nervous conversions are out of scope.
- Optional locator props default off in CrossSection and HotspotImage. Only the
  digestive villi CrossSection passes a locator; the enzyme HotspotImage does not.

### Files

Changed:

- `src/pages/digestive.astro`
- `src/components/SyncedDiagram.astro`
- `src/components/CrossSection.astro`
- `src/components/HotspotImage.astro`

Added:

- `docs/pilot-digestive-checklist.md`
- `src/components/JourneyMap.astro`
- `src/components/DigestiveRoute.astro`
- `src/components/DigestiveFactTiles.astro`
- `src/components/ScaleLocator.astro`
- `src/data/scale-locators.ts`
- `src/scripts/stage-controller.ts`
- `src/scripts/synced-diagram.ts`
- `src/scripts/journey-map.ts`
- `tests/ui-audit/browser-session.mjs`
- `tests/ui-audit/digestive-pilot.mjs`
- `tests/ui-audit/visible-words.js`

Reproduce in PowerShell, with the existing preview serving `dist` on port 4323:

```powershell
npm run build
$env:ATLAS_EDGE_RESTRICTED = '1'
node tests/ui-audit/run.mjs --base http://127.0.0.1:4323
node tests/ui-audit/digestive-pilot.mjs http://127.0.0.1:4323
```

`ATLAS_EDGE_RESTRICTED=1` uses the existing audit tool's loopback-only Edge fallback;
the normal sandboxed Edge launch exited before enabling the DevTools Page domain in
this environment. No audit checks were modified. Work remains uncommitted on
`feat/visual-journey`; nothing was pushed or published.

## Known problems — Step 0 review, 2026-12-01

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](rollout/content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / inherited statement | Why it is doubtful | Evidence and correction to consider | Resolution |
|---|---|---|---|---|
| D1 | Original villi caption; current scale notes: each villus “covered in 600+ microvilli” | This gives a count at the wrong anatomical level and risks confusing a multicellular villus with the apical surface of an enterocyte. “600+” is an uninformative lower bound for a whole villus, not a validated villus-level count. | Describe the many enterocytes covering a villus and their individual microvillus brush borders. [Ensari & Marsh, Exploring the villus (2018), p. 182](https://applications.emro.who.int/imemrf/Gastroenterol_Hepatol_Bed%20Bench/Gastroenterol_Hepatol_Bed%20Bench_2018_11_3_181_190.pdf) locates microvilli on individual cells. Its quoted per-cell count is attributed to unpublished work and has problematic printed formatting, so it should not simply replace 600+ with another unsupported exact count. | fixed — [Incorrect; exact changes and evidence](rollout/content-fixes.md#d1). |
| D2 | Original caption; current scale notes: “600×” surface increase over a flat wall, alongside the page's ~30 m² fact | This combines incompatible-looking morphometric conventions without explaining the baseline, included structures or study. A 600-fold textbook figure exists, but that does not automatically validate using it with the revised ~30 m² estimate. | Choose one documented model and state which folds are included. [Helander & Fändriks, Surface area of the digestive tract — revisited (2014)](https://www.tandfonline.com/doi/full/10.3109/00365521.2014.898326) reports villi plus microvilli amplification of 60–120, circular folds about 1.6, and total gut mucosa ~32 m² (~2 m² large intestine). [OpenStax, Small and Large Intestines](https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines) retains the older >600-fold combined-fold statement. This is a source/model discrepancy for the owner to resolve, not proof that all 600-fold statements are fabricated. | fixed — [Unresolvable; exact changes and evidence](rollout/content-fixes.md#d2). |
| D3 | Original microvilli callout; current scale notes: microvilli “10× smaller” than villi | It neither specifies a dimension nor matches the lengths described by the anatomical sources. A tissue projection measured in millimetres and a cell-surface projection measured in micrometres are separated by hundreds to about a thousand in length, not ten. | [OpenStax, Small and Large Intestines](https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines) gives villi about 0.5–1 mm and microvilli about 1 µm; [Ensari & Marsh (2018), p. 182](https://applications.emro.who.int/imemrf/Gastroenterol_Hepatol_Bed%20Bench/Gastroenterol_Hepatol_Bed%20Bench_2018_11_3_181_190.pdf) also gives microvillus length near 1 µm. The 500–1,000 length ratio is an explicit unit-conversion inference, not a calibrated magnification for the illustration. Prefer separate approximate lengths and clearly labelled schematic views. | fixed — [Incorrect; exact changes and evidence](rollout/content-fixes.md#d3). |
