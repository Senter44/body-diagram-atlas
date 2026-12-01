# Urinary rollout content ledger

Created 2026-12-01 for Step 0. Batch 1 completed the New destination cells below against the corrected content at 2771ede. Source JSON remains unchanged during this batch. Every source number, qualifier, tag and mechanism remains an obligation even when repeated elsewhere.

Scope: Journey + Filtration · Reabsorption · Secretion + A nephron, end to end. The kidney cross-section remains separate; its blood/filtrate caption is reviewed below because it conflicts with this merge. Composition, water balance, organ cards, tips and quiz remain separate. Surrounding figure prose is consolidated; all eight facts move to nearby FactTiles.

## A. Journey inventory

Source: `src/content/systems/urinary.json`. Body paragraphs retain the complete wording; only HTML emphasis tags are removed for this table. Step identities, track labels and original ordering are preserved.

### Identity and titles

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (renal-artery).id / num / title | renal-artery / 01 / Renal Artery — Blood Arrives | #urinary-journey-panel-arrive: original num/title retained; JSON id retained in stepIds; UI station id is independent. |
| journeys[0].steps[0] (renal-artery).emoji (presentation marker) | 🩸 | #urinary-journey-panel-arrive: emoji replaced by the accessible numbered station marker (presentation only). |
| journeys[0].steps[1] (glomerulus).id / num / title | glomerulus / 02 / Glomerulus — Coarse Filter | #urinary-journey-panel-filter: original num/title retained; JSON id retained in stepIds; UI station id is independent. |
| journeys[0].steps[1] (glomerulus).emoji (presentation marker) | 🔬 | #urinary-journey-panel-filter: emoji replaced by the accessible numbered station marker (presentation only). |
| journeys[0].steps[2] (proximal-tubule).id / num / title | proximal-tubule / 03 / Proximal Tubule — Reabsorb the Good | #urinary-journey-panel-reclaim: original num/title retained; JSON id retained in stepIds; UI station id is independent. |
| journeys[0].steps[2] (proximal-tubule).emoji (presentation marker) | ⬇️ | #urinary-journey-panel-reclaim: emoji replaced by the accessible numbered station marker (presentation only). |
| journeys[0].steps[3] (loop-of-henle).id / num / title | loop-of-henle / 04 / Loop of Henle — Concentrate | #urinary-journey-panel-gradient: original num/title retained; JSON id retained in stepIds; UI station id is independent. |
| journeys[0].steps[3] (loop-of-henle).emoji (presentation marker) | 🔁 | #urinary-journey-panel-gradient: emoji replaced by the accessible numbered station marker (presentation only). |
| journeys[0].steps[4] (distal-tubule).id / num / title | distal-tubule / 05 / Distal Tubule + Collecting Duct — Fine Tune | #urinary-journey-panel-tune: original num/title retained; JSON id retained in stepIds; UI station id is independent. |
| journeys[0].steps[4] (distal-tubule).emoji (presentation marker) | 🎛️ | #urinary-journey-panel-tune: emoji replaced by the accessible numbered station marker (presentation only). |
| journeys[0].steps[5] (ureter-bladder-urethra).id / num / title | ureter-bladder-urethra / 06 / Ureter → Bladder → Urethra | #urinary-journey-panel-drain: original num/title retained; JSON id retained in stepIds; UI station id is independent. |
| journeys[0].steps[5] (ureter-bladder-urethra).emoji (presentation marker) | 💧 | #urinary-journey-panel-drain: emoji replaced by the accessible numbered station marker (presentation only). |

### Every body fact, number, qualification and mechanism

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (renal-artery).body | Each kidney receives ~25% of cardiac output through the renal artery. That's ~1.2 L of blood per minute, just for filtering. | #urinary-journey-panel-arrive: complete current JSON body, word for word in native Read more; unique mechanisms also in short labels. U2 corrected two-kidney scope and values retained. |
| journeys[0].steps[1] (glomerulus).body | In Bowman's capsule, the glomerulus (a knot of capillaries) leaks ~180 L of plasma per day under pressure — water, salts, glucose, urea, amino acids all pass through. Cells and proteins stay in blood. | #urinary-journey-panel-filter: complete current JSON body, word for word in native Read more; unique mechanisms also in short labels. U3 filtrate/day wording retained. |
| journeys[0].steps[2] (proximal-tubule).body | ~65% of the filtrate is reclaimed here. Glucose, amino acids, most water, sodium — all actively transported back into blood. Without this, you'd urinate sugar. | #urinary-journey-panel-reclaim: complete current JSON body, word for word in native Read more; unique mechanisms also in short labels. U4 corrected transport wording replaces the historical entry. |
| journeys[0].steps[3] (loop-of-henle).body | A counter-current system that builds a salt gradient in the medulla. Water exits in the descending limb; sodium pumps out in the ascending. Lets the body produce concentrated urine when dehydrated. | #urinary-journey-panel-gradient: complete current JSON body, word for word in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[4] (distal-tubule).body | Hormones (ADH for water, aldosterone for sodium, parathyroid for calcium) make final adjustments. The final concentration of urine depends on hydration state. | #urinary-journey-panel-tune: complete current JSON body, word for word in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[5] (ureter-bladder-urethra).body | Urine drains through 25 cm ureters (peristalsis pushes it) to the bladder (holds 400–600 mL), then out via the urethra during voluntary voiding. | #urinary-journey-panel-drain: complete current JSON body, word for word in native Read more; unique mechanisms also in short labels. |

### Tags (one row per tag)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (renal-artery).tags[0] | 25% of cardiac output | #urinary-journey-panel-arrive: current JSON tag rendered as a chip. U2 corrected two-kidney scope and values retained. |
| journeys[0].steps[0] (renal-artery).tags[1] | Renal artery | #urinary-journey-panel-arrive: current JSON tag rendered as a chip. U2 corrected two-kidney scope and values retained. |
| journeys[0].steps[1] (glomerulus).tags[0] | Pressure-driven | #urinary-journey-panel-filter: current JSON tag rendered as a chip. |
| journeys[0].steps[1] (glomerulus).tags[1] | 180 L/day | #urinary-journey-panel-filter: current JSON tag rendered as a chip. U3 filtrate/day wording retained. |
| journeys[0].steps[2] (proximal-tubule).tags[0] | Active transport | #urinary-journey-panel-reclaim: current JSON tag rendered as a chip. U4 corrected transport wording replaces the historical entry. |
| journeys[0].steps[2] (proximal-tubule).tags[1] | Glucose reabsorbed | #urinary-journey-panel-reclaim: current JSON tag rendered as a chip. U4 corrected transport wording replaces the historical entry. |
| journeys[0].steps[2] (proximal-tubule).tags[2] | 99% of useful stuff | #urinary-journey-panel-reclaim: current JSON tag rendered as a chip. U4 corrected transport wording replaces the historical entry. |
| journeys[0].steps[3] (loop-of-henle).tags[0] | Counter-current | #urinary-journey-panel-gradient: current JSON tag rendered as a chip. |
| journeys[0].steps[3] (loop-of-henle).tags[1] | Concentration gradient | #urinary-journey-panel-gradient: current JSON tag rendered as a chip. |
| journeys[0].steps[4] (distal-tubule).tags[0] | Hormone-controlled | #urinary-journey-panel-tune: current JSON tag rendered as a chip. |
| journeys[0].steps[4] (distal-tubule).tags[1] | ADH + aldosterone | #urinary-journey-panel-tune: current JSON tag rendered as a chip. |
| journeys[0].steps[5] (ureter-bladder-urethra).tags[0] | Ureters | #urinary-journey-panel-drain: current JSON tag rendered as a chip. |
| journeys[0].steps[5] (ureter-bladder-urethra).tags[1] | Bladder | #urinary-journey-panel-drain: current JSON tag rendered as a chip. |
| journeys[0].steps[5] (ureter-bladder-urethra).tags[2] | Urethra | #urinary-journey-panel-drain: current JSON tag rendered as a chip. |

### Info stats (one row per label/value pair)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (renal-artery).info[0].label / value | Flow/min: ~1.2 L | #urinary-journey-panel-arrive: current JSON label/value rendered in the stats grid. U2 corrected two-kidney scope and values retained. |
| journeys[0].steps[0] (renal-artery).info[1].label / value | Daily: ~1700 L blood | #urinary-journey-panel-arrive: current JSON label/value rendered in the stats grid. U2 corrected two-kidney scope and values retained. |
| journeys[0].steps[1] (glomerulus).info[0].label / value | GFR: ~125 mL/min | #urinary-journey-panel-filter: current JSON label/value rendered in the stats grid. |
| journeys[0].steps[1] (glomerulus).info[1].label / value | Pore size: ~3 nm | #urinary-journey-panel-filter: current JSON label/value rendered in the stats grid. |
| journeys[0].steps[2] (proximal-tubule).info[0].label / value | % reabsorbed: ~65% | #urinary-journey-panel-reclaim: current JSON label/value rendered in the stats grid. |
| journeys[0].steps[2] (proximal-tubule).info[1].label / value | Glucose: 100% (normally) | #urinary-journey-panel-reclaim: current JSON label/value rendered in the stats grid. |
| journeys[0].steps[3] (loop-of-henle).info[0].label / value | Length: ~10–14 mm | #urinary-journey-panel-gradient: current JSON label/value rendered in the stats grid. |
| journeys[0].steps[3] (loop-of-henle).info[1].label / value | Concentration: up to 4× plasma | #urinary-journey-panel-gradient: current JSON label/value rendered in the stats grid. |
| journeys[0].steps[4] (distal-tubule).info[0].label / value | Final volume: 1–2 L/day | #urinary-journey-panel-tune: current JSON label/value rendered in the stats grid. |
| journeys[0].steps[4] (distal-tubule).info[1].label / value | Concentration: tunable | #urinary-journey-panel-tune: current JSON label/value rendered in the stats grid. |
| journeys[0].steps[5] (ureter-bladder-urethra).info[0].label / value | Bladder capacity: 400–600 mL | #urinary-journey-panel-drain: current JSON label/value rendered in the stats grid. |
| journeys[0].steps[5] (ureter-bladder-urethra).info[1].label / value | Urge at: ~150 mL | #urinary-journey-panel-drain: current JSON label/value rendered in the stats grid. |

### Existing citations

No citation/source/sourceUrl field occurs in these journey records. No source URL or bibliography appears in the page-local sections inventoried below. References in Known problems are new review evidence, not citations already present in the source content.

## B. Page-local sections and artwork

Rows include headings, introductions, figure captions, selected-stage explanations and durations, trace notes, short labels, SVG text and shared artwork text. Repeated text is recorded at each source occurrence so consolidation is reviewable. Numeric animation settings and SVG coordinates are implementation data, not physiological measurements.

### A Drop's Journey Through the Kidney

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/urinary.astro:48 / tagline | From Blood to Urine | Consolidated into #journey title and caption: separate blood and filtrate paths (U1 correction retained). |
| src/pages/urinary.astro:48 / title | A Drop's Journey Through the Kidney | #journey heading and #urinary-journey title; the misleading drop metaphor was already replaced by U1. |
| src/pages/urinary.astro:49 / body | A single drop of blood entering the kidney is filtered, reabsorbed, secreted, and concentrated — emerging minutes later as a few drops of urine. | #urinary-journey caption and two independent SVG paths; original blood-becomes-urine claim superseded by U1. |

### Inside a Single Nephron

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/urinary.astro:117 / tagline | The Functional Unit | #urinary-journey ScaleLocator and organ card Nephron (functional unit). |
| src/pages/urinary.astro:117 / title | Inside a Single Nephron | #nephron aliases #journey; the magnified nephron is inside the single JourneyMap. |
| src/pages/urinary.astro:118 / body | 1 million per kidney. Each is a microscopic factory that filters, reabsorbs, secretes, and concentrates — independently, in parallel. | Kidney-adjacent FactTiles: Nephrons / kidney (~1 M, microscopic, parallel); six station mechanisms explain the work. |
| src/pages/urinary.astro:120 / title | A nephron, end to end | Folded into #urinary-journey; all nephron anatomy is on its continuous filtrate route. |
| src/pages/urinary.astro:121 / caption | The filtrate's journey: glomerulus → Bowman's capsule → PCT → Loop of Henle → DCT → collecting duct → urine. | UrinaryRoute capsule-to-tubule path and collecting output; a separate blood path contains the glomerulus. |
| src/pages/urinary.astro:123 / label | Glomerulus | UrinaryRoute glomerular capillaries; filter panel title. |
| src/pages/urinary.astro:123 / description | Capillary tuft — coarse filter under pressure | filter panel mechanism + Pressure-driven tag; its original title retains Coarse Filter. |
| src/pages/urinary.astro:124 / label | PCT (proximal) | UrinaryRoute Proximal tubule and reclaim panel title (PCT expanded). |
| src/pages/urinary.astro:124 / description | 65% reabsorption — glucose, amino acids, water | reclaim panel stats, mechanism and labels; U4 corrected water/solute wording retained. |
| src/pages/urinary.astro:125 / label | Descending limb | UrinaryRoute downward loop arrow; gradient panel Descending limb label. |
| src/pages/urinary.astro:125 / description | Water exits — concentrates the filtrate | gradient panel short label: water exits and filtrate concentrates. |
| src/pages/urinary.astro:126 / label | Bowman's capsule | UrinaryRoute capsule label and filter panel. |
| src/pages/urinary.astro:126 / description | Catches the filtrate as it leaks out | filter panel mechanism; the complete corrected glomerulus paragraph remains in Read more. |
| src/pages/urinary.astro:127 / label | Ascending limb | UrinaryRoute upward loop arrow; gradient panel Ascending limb label. |
| src/pages/urinary.astro:127 / description | Na⁺ pumps out, water stays — dilutes filtrate | gradient panel short label retains Na+ out, water stays and dilution; unchanged source nuance flagged under New issues. |
| src/pages/urinary.astro:128 / label | DCT (distal) | UrinaryRoute Distal tubule and tune panel title (DCT expanded). |
| src/pages/urinary.astro:128 / description | Adjusts salt balance before fluid reaches the collecting duct | tune panel mechanism: distal salt adjustment before collecting-duct water reabsorption. |
| src/pages/urinary.astro:129 / label | Collecting duct | UrinaryRoute Collecting duct and tune panel title. |
| src/pages/urinary.astro:129 / description | ADH-controlled final water reabsorption → urine | tune panel mechanism and hydration label retain ADH-controlled final water reabsorption. |

### Filtration · Reabsorption · Secretion

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/urinary.astro:140 / tagline | Three Processes | #journey tagline: the three named exchanges. |
| src/pages/urinary.astro:140 / title | Filtration · Reabsorption · Secretion | #journey tagline, five-entry legend and three directed exchange arrows. |
| src/pages/urinary.astro:141 / body | The kidney does three jobs in sequence. Watch each step light up on the nephron as it happens. | JourneyMap single instruction group plus schematic note: teaching stops, overlapping processes (U5 retained). |
| src/pages/urinary.astro:143 / title | What happens at each nephron stage | #urinary-journey title and six source-mapped stations; no duplicate process selector. |
| src/pages/urinary.astro:144 / caption | 180 L of plasma enters as filtrate. ~178.5 L is reabsorbed. 1.5 L exits as urine — concentrated waste. | Journey-adjacent Filtrate / day and Urine / day FactTiles; U3 current ~180 L/day (both kidneys) and 1-2 L/day replace obsolete 178.5 L/1.5 L arithmetic. |
| src/pages/urinary.astro:147 / traceLabel | STAGES OF URINE FORMATION | #journey tagline and JourneyMap legend; the redundant StepTrace is removed. |
| src/pages/urinary.astro:148 / anatomyLabel | NEPHRON LOCATIONS | UrinaryRoute Nephron magnified heading, locator and named anatomy. |
| src/pages/urinary.astro:152 / label | Blood in | arrive station and Renal artery route entry. |
| src/pages/urinary.astro:153 / label | Filter | filter station and solid filtration arrow. |
| src/pages/urinary.astro:154 / label | Reabsorb | reclaim station and dashed tubule-to-blood arrow. |
| src/pages/urinary.astro:155 / label | Secrete | reclaim/tune panels and dotted blood-to-tubule arrow at an overlapping site. |
| src/pages/urinary.astro:156 / label | Concentrate | gradient/tune panels and collecting duct route. |

### filtrationSegments

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/urinary.astro:23 / label | 1. Blood arrives at glomerulus | arrive station. |
| src/pages/urinary.astro:23 / description | Renal artery → afferent arteriole → glomerular capillaries. High pressure. | arrive panel mechanism retains artery, afferent arteriole, glomerular capillaries and high pressure. |
| src/pages/urinary.astro:24 / label | 2. Filtration into Bowman's capsule | filter station. |
| src/pages/urinary.astro:24 / description | Water + small solutes (urea, glucose, salts) cross. Cells + proteins stay. | filter panel labels and mechanism; current most-proteins qualification retained. |
| src/pages/urinary.astro:25 / label | 3. Reabsorption in tubules | reclaim station. |
| src/pages/urinary.astro:25 / description | Glucose, amino acids, most water + Na⁺ pulled back into blood. ~99% of filtrate reclaimed. | reclaim panel mechanism, sodium/glucose/amino-acid label, whole-nephron ~99% label and unmodified U4 paragraph. |
| src/pages/urinary.astro:26 / label | 4. Secretion | Dotted secretion arrow and its legend entry; reclaim and tune panels. |
| src/pages/urinary.astro:26 / description | Additional waste (K⁺, H⁺, some drugs) actively dumped from blood INTO the tubule. | tune panel short label retains K+, H+, drugs and overlapping exchange sites; U5 current wording retained. |
| src/pages/urinary.astro:27 / label | 5. Concentration in collecting duct | tune station. |
| src/pages/urinary.astro:27 / description | ADH controls water reabsorption — concentrated urine when dehydrated. | tune panel mechanism and hydration/dehydration label. |

### Shared nephron artwork, used twice

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/components/Nephron.astro:7 / aria-label | Continuous nephron tubule from the renal corpuscle to the collecting duct | UrinaryRoute accessible title/description describes both continuous paths and all three exchange directions. |
| src/components/Nephron.astro:10 / SVG label | 1 · Blood in | arrive station, renal artery and directed blood path. |
| src/components/Nephron.astro:16 / SVG label | 2 · Filter | filter station and solid blood-to-capsule arrow. |
| src/components/Nephron.astro:23 / SVG label | 3 · Reabsorb | reclaim station and dashed tubule-to-blood arrow. |
| src/components/Nephron.astro:26 / SVG label | 4 · Secrete | Dotted blood-to-tubule arrow; reclaim/tune panels describe overlapping sites. |
| src/components/Nephron.astro:31 / SVG label | 5 · Concentrate | gradient/tune stations, loop and collecting duct. |

### Relationships and retained anchors

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| Artwork / transport semantics | The corpuscle connects continuously to PCT → descending limb → ascending limb → DCT → collecting duct. Afferent/efferent vessels remain a blood path distinct from the tubule. Reabsorption is tubule → blood; secretion is blood → tubule. The current process drawing highlights regions but does not draw those two exchange paths. | UrinaryRoute permanent blood and filtrate paths, direction arrowheads and three styled exchanges; station regions only highlight, never replace a path. Covered by urinary-batch.mjs static checks. |
| Existing anchors | Keep #journey and #nephron reachable; process section currently has no id. | #journey retained; #nephron is a colocated alias. #kidney, #composition, #tips, #test and existing hero/nav locator targets remain. Hash navigation is tested. |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory wording remains a historical snapshot: corrected U1-U5 values, not obsolete quantities in that snapshot, are what Batch 1 preserves. New destination cells identify both the current display and superseded statements.

| ID | Where / current statement | Why doubtful or unclear | Source-supported correction to consider | Resolution |
|---|---|---|---|---|
| U1 | `urinary.astro`, journey header: a drop of blood emerges as urine | Conflates circulating blood with a plasma ultrafiltrate; the blood remains in vessels. A single drop becoming a few drops is also a misleading volume metaphor. | Describe filtration of part of plasma into Bowman space, followed by tubular modification of that filtrate; keep blood and tubule routes separate. [NCBI Bookshelf: Physiology, Glomerular Filtration Rate](https://www.ncbi.nlm.nih.gov/sites/books/NBK500032/?report=reader). | fixed — [Incorrect; exact changes and evidence](content-fixes.md#u1). |
| U2 | `urinary.json`, `renal-artery` body/tags/info; kidney cross-section Renal artery callout | Each kidney is assigned ~25% of cardiac output / ~1.2 L per minute. Those approximate adult renal-flow figures refer to both kidneys together. | Make the two-kidney scope explicit and distinguish blood flow from filtrate production. [NCBI Bookshelf: Histology, Nephron](https://www.ncbi.nlm.nih.gov/books/NBK554411/). | fixed — [Incorrect; exact changes and evidence](content-fixes.md#u2). |
| U3 | `urinary.astro`, kidney caption (~90 L of blood per kidney/day) and process caption (180 L of plasma, no daily unit); `glomerulus` JSON body | Mixes renal blood throughput, filtrate volume and one-versus-two-kidney totals. | The cited adult approximation is 180 L/day of glomerular filtrate for both kidneys, with most reabsorbed. A 90 L split would concern filtrate, not blood flow. Restore the daily unit if that value is retained. [NCBI Bookshelf: Anatomy, Abdomen and Pelvis: Kidneys](https://www.ncbi.nlm.nih.gov/sites/books/NBK482385/?report=reader). | fixed — [Incorrect; exact changes and evidence](content-fixes.md#u3). |
| U4 | `urinary.json`, `proximal-tubule.body` and tags: all actively transported; 99% of useful stuff | Water is not actively pumped. The 99% has no defined denominator and can be mistaken for the proximal-tubule fraction (~65%). | Separate solute transport from osmotically coupled water movement; specify the substance and nephron extent for each percentage. [Renal water transport in health and disease, review](https://pmc.ncbi.nlm.nih.gov/articles/PMC9338902/). | fixed — [Incorrect; exact changes and evidence](content-fixes.md#u4). |
| U5 | `urinary.astro`, Three Processes header: three jobs in sequence; `filtrationSegments` | Reabsorption and secretion are presented as successive exclusive jobs, although both occur at overlapping tubular sites. The PCT itself both reabsorbs and secretes. | Present five teaching selections, not exclusive biological phases, and retain opposite exchange directions. [NCBI Bookshelf: Histology, Nephron](https://www.ncbi.nlm.nih.gov/books/NBK554411/). | fixed — [Imprecise; exact changes and evidence](content-fixes.md#u5). |

## Completeness check

- 1 journey group(s), 6 complete body paragraphs, 14 individual tags and 12 info label/value pairs inventoried.
- 50 page-local text occurrences and 2 artwork/anchor obligations recorded. 96 content rows in total.
- All 96 destination cells are filled. The interaction suite compares all six current JSON paragraphs, 14 tags, 12 stat pairs, original titles and all eight facts directly with the rendered page. Historical U1–U5 wording above is not reintroduced.
- This is a preservation ledger and targeted discrepancy review, not a full accuracy audit.

## C. Facts and surrounding figures — Batch 1

All eight facts retain their exact JSON values and complete descriptions, including approximation marks, two-kidney scope, rest, normality and diet qualifications. No urinary fact currently has a source/sourceUrl field; none was removed or invented. FactTiles supports both fields when supplied. The added ScaleLocator anatomy reference is visible.

| Source | New destination |
|---|---|
| facts[0], Filtrate / day | FactTiles immediately after JourneyMap, beside the filtration mechanism. |
| facts[1], Urine / day | Same row, beside collecting-duct and urine output. |
| facts[2], Nephrons / kidney | FactTiles immediately after the kidney cross-section; microscopic parallel work retained. |
| facts[3], Kidney blood flow | Same kidney row; both kidneys and at-rest qualification visible. |
| facts[4], Bladder capacity | JourneyMap fact row, beside its body-scale bladder/voiding route. |
| facts[5], GFR (normal) | JourneyMap fact row, beside the glomerular filter. |
| facts[6], Urine pH | FactTiles immediately after the composition figure; diet qualification visible. |
| facts[7], Yellow color from | Same composition row; haemoglobin origin and hydration/concentration wording visible. |
| hero, anatomy image and credit | Unchanged JSON-driven Hero, body map and supplied artwork. |
| organs (six complete records) | Unchanged OrganCards. Their descriptions, Latin names, stats and qualifications remain visible. |
| Kidney header + caption | One caption preserves the existing “three layers” statement and named regions; ~180 L/day is now the journey fact. Nephron cortex/medulla location is in the checked locator. See U7 below. |
| Kidney callouts and artwork | All six callouts and the original SVG retained. No geometry changes. |
| Composition header + figure | Header introduction moved to the single figure caption. All six ratios, labels, sublabels and the scale note retained. See U10–U11 below. |
| Water balance | One ADH takeaway. All input/output values and conditions retained: ~2.5 L/day, 1.6 L drinks, 700 mL food, 200 mL metabolic, 1.5 L urine, 700 mL insensible, 100–200 mL sweat (more in heat/exercise), 100 mL faeces. |
| Tips, quiz and flashcards | Unchanged data and controls. Quiz/flashcard behavior is exercised by urinary-batch.mjs. |

## New issues found

These inherited claims remain unchanged, as requested. They need a separate content decision; Batch 1 does not complete the unchecked urinary accuracy audit. No replacement measurement is inferred from the drawing.

**2026-12-01 follow-up:** The owner subsequently approved these rows. Resolutions below supersede their historical retained-status text; this is not a full-system recertification.

| ID | Retained claim / location | Review concern and source | Resolution (2026-12-01) |
|---|---|---|---|
| U6 | glomerulus info: “Pore size: ~3 nm” | Does not identify a barrier layer, radius versus diameter, or a functional pore model. Different dimensions describe different parts of the filter. [Deen, What determines glomerular capillary permeability?](https://pmc.ncbi.nlm.nih.gov/articles/PMC525751/) discusses those distinctions; it does not justify one unqualified 3 nm pore. | **Unresolvable.** Removed the unsupported pore measurement; Filter / Layered barrier. [Exact changes and sources](content-fixes.md#u6). |
| U7 | Kidney caption: “three layers” including the renal pelvis | Cortex and medulla are tissue regions; the pelvis belongs to the collecting space. The original count/wording is retained in the consolidated caption pending correction. [Histology, Nephron — Structure](https://www.ncbi.nlm.nih.gov/sites/books/NBK554411/?report=reader) identifies two renal regions. | **Incorrect.** Caption distinguishes cortex and medulla from the collecting pelvis. [Exact changes and sources](content-fixes.md#u7). |
| U8 | Loop paragraph / ascending-limb label: “sodium pumps out in the ascending” | A whole-limb label does not distinguish thin and thick ascending segments or their transport mechanisms. The source specifically locates NKCC2 transport in the thick ascending limb. [Histology, Nephron — Loop of Henle](https://www.ncbi.nlm.nih.gov/sites/books/NBK554411/?report=reader). The existing ~10–14 mm length is also not independently validated here. | **Imprecise.** Thin/thick ascending transport distinguished in the body; short label says salt exits. Unqualified loop length replaced by Short or long. [Exact changes and sources](content-fixes.md#u8). |
| U9 | Nephron organ description includes collecting duct | Classification needs a stated convention: the reference distinguishes the nephron's connecting tubule from the shared collecting system. The source organ description remains verbatim; the route simply shows its drainage connection. [Histology, Nephron — Connecting and Collecting Tubules](https://www.ncbi.nlm.nih.gov/sites/books/NBK554411/?report=reader). | **Imprecise.** Organ description explicitly separates the nephron from its shared collecting duct. [Exact changes and sources](content-fixes.md#u9). |
| U10 | Composition bars: ~60× urea and ~140× creatinine; “Bar widths show concentration ratio” | The generic [BarChart implementation](../../src/components/BarChart.astro) clamps values at 100, so the drawn widths are 60:100 rather than 60:140. This predates Batch 1. Numeric labels and chart code remain unchanged. The absolute ratios also lack a stated hydration/sample context; no fresh validation of those estimates was performed. | **Incorrect.** Replaced unsupported ratios with rounded 24-hour study means; opt-in data maximum makes bar lengths proportional. Caption defines context and 0–120× scale. [Exact changes and sources](content-fixes.md#u10). |
| U11 | Composition: “reclaiming everything useful”; Protein: “Too big to filter” | Both are absolute shorthand. The corrected glomerular paragraph already says **most** proteins remain, while filtration depends on more than size alone. The original chart wording remains visible, not hidden in Read more. [OpenStax A&P 2e, 25.4: filtration membrane](https://openstax.org/books/anatomy-and-physiology-2e/pages/25-4-microscopic-anatomy-of-the-kidney). | **Imprecise.** Removed the all-useful/all-protein absolutes; glucose repeats say nearly all and near-zero rows are qualified. [Exact changes and sources](content-fixes.md#u11). |

### Artwork anatomy checks and limits

- Body → kidney → nephron uses named views and “magnified”, with no zoom ratio. The kidney inset marks a cortical corpuscle and a loop extending toward medulla. The output is collecting duct → calyces → renal pelvis → ureter, then bladder and urethra.
- Blood runs independently from renal artery through glomerular and peritubular capillaries to renal vein. Reabsorption and secretion are drawn in opposite directions at overlapping tubular sites. Arteriolar branching, vasa recta, interstitium and connecting tubules are simplified rather than drawn at anatomical scale.
- The large figure is explicitly **unfolded**: Bowman's capsule is drawn beside the glomerular tuft to make exchange readable. The visible note states that it surrounds the glomerulus in the kidney. No blood-to-urine identity transformation is depicted.
- Checked against [NIDDK's blood and tubule overview](https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work), [Histology, Nephron](https://www.ncbi.nlm.nih.gov/sites/books/NBK554411/?report=reader) and [OpenStax microscopic anatomy](https://openstax.org/books/anatomy-and-physiology-2e/pages/25-4-microscopic-anatomy-of-the-kidney). These support the spatial/transport mapping, not every inherited numerical claim. No clinical reviewer, screen reader or physical phone test is claimed.

## Batch 1 validation and handoff

Implemented on `feat/visual-journey`, HEAD `2771ede`. No commit or push. No source JSON, other system page, dependency, stage controller, SyncedDiagram or build-validator edits.

| Check | Result |
|---|---|
| `npm run build` | Exit 0; all 12 routes built; journey mappings and SVG IDs validated on 13 HTML files. The restricted Windows environment emits nonfatal Vite dependency-scan errors (`Cannot read directory ../../../..`, aria-query/axobject-query resolution); the static build then completes. Exact log: `tests/ui-audit/out/urinary-build-final.log`. No toolchain/config workaround was added. |
| Diagram-validation tests | 13/13 pass; validator unchanged. |
| Shared preparation checks | 21/21 pass. |
| Digestive pilot | 84/84 pass, including nine remaining SyncedDiagram routes, urinary replacement smoke checks, body map, hub and quiz. Digestive visible words remain 1,339 / 1,340. |
| Urinary batch | 106/106 pass. Six stations checked by mouse, keyboard and touch; native disclosures; one-pass playback and stopping; Reset/focus; reduced motion; JS-off station content/links; old anchors; source paragraphs/tags/stats/facts; static paths, arrow directions, distinct dash patterns, readable labels, locator and collecting output. The fixture explicitly starts with normal motion and waits for Play's state before checking its note. |
| All-route audit | 24 route/width cases, 12 routes at 1440 and 390 px: 0 issues. |
| Words | Step 0 reference 1,510 / 1,523; live 2771ede baseline 1,537 / 1,550; final 1,059 / 1,057. See [word-baseline.md](word-baseline.md). |
| Manual visual review | Journey at both widths, all six expanded phone station panels, kidney/composition figures and fact rows at both widths, plus water balance. New route labels fit, both paths and exchange directions remain visible, facts retain full units/qualifications, phone figure precedes its panel without clipping. |
| Full-page comparison | 24 cases / 128 full-page and diagram pairs. Only urinary has substantive full-page changes; the other 22 full pages retain identical heights and words, with at most 1–2 nav-icon pixels differing by one colour-channel level. Urinary rerun at both widths gives the same changed-pixel counts, heights and words. |
| Separate crop exception | The reproductive 390px anatomy crop has 89,751 changed pixels (background), also on repeat, despite its full page matching apart from 2 nav pixels. A direct on-screen viewport comparison and inspected DOM/styles match; only those 2 nav pixels remain (0 significant pixels). This is evidence of an offscreen capture artifact, not a pixel-identical raw crop result. No reproductive source was changed. |
| Working tree | `git diff --check` passes under the repository's existing line-ending configuration. All 96 original ledger rows have destinations; all eight fact records are accounted for. |

Local ignored evidence directories under `tests/ui-audit/out/`:

- `urinary-batch/`: report, both initial journey widths, all six open phone panels.
- `urinary-final-audit/`: final route audit and screenshots.
- `urinary-sections/`: kidney, composition, water and fact-row screenshots.
- `urinary-compare/` and `urinary-compare-repeat/`: full comparison and repeated urinary cases.
- `urinary-reproductive-repeat/` and `urinary-reproductive-investigation/`: crop exception, matched styles and direct viewport comparison.

Reproduce using `$env:ATLAS_EDGE_RESTRICTED='1'` and the commands in the task. `node tests/ui-audit/urinary-batch.mjs http://127.0.0.1:4323` writes its own report and screenshots. This batch is ready for the agreed owner/Claude review; no later system batch was started.
