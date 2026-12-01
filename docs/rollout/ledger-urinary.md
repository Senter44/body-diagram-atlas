# Urinary rollout content ledger

Created 2026-12-01 for Step 0. Source JSON is unchanged. All New destination cells are deliberately empty for the later batch. Every source number, qualifier, tag and mechanism remains an obligation even when repeated elsewhere.

Scope: Journey + Filtration · Reabsorption · Secretion + A nephron, end to end. The kidney cross-section remains separate; its blood/filtrate caption is reviewed below because it conflicts with this merge. Composition, water balance, organ cards, facts, tips and quiz remain outside the merge.

## A. Journey inventory

Source: `src/content/systems/urinary.json`. Body paragraphs retain the complete wording; only HTML emphasis tags are removed for this table. Step identities, track labels and original ordering are preserved.

### Identity and titles

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (renal-artery).id / num / title | renal-artery / 01 / Renal Artery — Blood Arrives |  |
| journeys[0].steps[0] (renal-artery).emoji (presentation marker) | 🩸 |  |
| journeys[0].steps[1] (glomerulus).id / num / title | glomerulus / 02 / Glomerulus — Coarse Filter |  |
| journeys[0].steps[1] (glomerulus).emoji (presentation marker) | 🔬 |  |
| journeys[0].steps[2] (proximal-tubule).id / num / title | proximal-tubule / 03 / Proximal Tubule — Reabsorb the Good |  |
| journeys[0].steps[2] (proximal-tubule).emoji (presentation marker) | ⬇️ |  |
| journeys[0].steps[3] (loop-of-henle).id / num / title | loop-of-henle / 04 / Loop of Henle — Concentrate |  |
| journeys[0].steps[3] (loop-of-henle).emoji (presentation marker) | 🔁 |  |
| journeys[0].steps[4] (distal-tubule).id / num / title | distal-tubule / 05 / Distal Tubule + Collecting Duct — Fine Tune |  |
| journeys[0].steps[4] (distal-tubule).emoji (presentation marker) | 🎛️ |  |
| journeys[0].steps[5] (ureter-bladder-urethra).id / num / title | ureter-bladder-urethra / 06 / Ureter → Bladder → Urethra |  |
| journeys[0].steps[5] (ureter-bladder-urethra).emoji (presentation marker) | 💧 |  |

### Every body fact, number, qualification and mechanism

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (renal-artery).body | Each kidney receives ~25% of cardiac output through the renal artery. That's ~1.2 L of blood per minute, just for filtering. |  |
| journeys[0].steps[1] (glomerulus).body | In Bowman's capsule, the glomerulus (a knot of capillaries) leaks ~180 L of plasma per day under pressure — water, salts, glucose, urea, amino acids all pass through. Cells and proteins stay in blood. |  |
| journeys[0].steps[2] (proximal-tubule).body | ~65% of the filtrate is reclaimed here. Glucose, amino acids, most water, sodium — all actively transported back into blood. Without this, you'd urinate sugar. |  |
| journeys[0].steps[3] (loop-of-henle).body | A counter-current system that builds a salt gradient in the medulla. Water exits in the descending limb; sodium pumps out in the ascending. Lets the body produce concentrated urine when dehydrated. |  |
| journeys[0].steps[4] (distal-tubule).body | Hormones (ADH for water, aldosterone for sodium, parathyroid for calcium) make final adjustments. The final concentration of urine depends on hydration state. |  |
| journeys[0].steps[5] (ureter-bladder-urethra).body | Urine drains through 25 cm ureters (peristalsis pushes it) to the bladder (holds 400–600 mL), then out via the urethra during voluntary voiding. |  |

### Tags (one row per tag)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (renal-artery).tags[0] | 25% of cardiac output |  |
| journeys[0].steps[0] (renal-artery).tags[1] | Renal artery |  |
| journeys[0].steps[1] (glomerulus).tags[0] | Pressure-driven |  |
| journeys[0].steps[1] (glomerulus).tags[1] | 180 L/day |  |
| journeys[0].steps[2] (proximal-tubule).tags[0] | Active transport |  |
| journeys[0].steps[2] (proximal-tubule).tags[1] | Glucose reabsorbed |  |
| journeys[0].steps[2] (proximal-tubule).tags[2] | 99% of useful stuff |  |
| journeys[0].steps[3] (loop-of-henle).tags[0] | Counter-current |  |
| journeys[0].steps[3] (loop-of-henle).tags[1] | Concentration gradient |  |
| journeys[0].steps[4] (distal-tubule).tags[0] | Hormone-controlled |  |
| journeys[0].steps[4] (distal-tubule).tags[1] | ADH + aldosterone |  |
| journeys[0].steps[5] (ureter-bladder-urethra).tags[0] | Ureters |  |
| journeys[0].steps[5] (ureter-bladder-urethra).tags[1] | Bladder |  |
| journeys[0].steps[5] (ureter-bladder-urethra).tags[2] | Urethra |  |

### Info stats (one row per label/value pair)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (renal-artery).info[0].label / value | Flow/min: ~1.2 L |  |
| journeys[0].steps[0] (renal-artery).info[1].label / value | Daily: ~1700 L blood |  |
| journeys[0].steps[1] (glomerulus).info[0].label / value | GFR: ~125 mL/min |  |
| journeys[0].steps[1] (glomerulus).info[1].label / value | Pore size: ~3 nm |  |
| journeys[0].steps[2] (proximal-tubule).info[0].label / value | % reabsorbed: ~65% |  |
| journeys[0].steps[2] (proximal-tubule).info[1].label / value | Glucose: 100% (normally) |  |
| journeys[0].steps[3] (loop-of-henle).info[0].label / value | Length: ~10–14 mm |  |
| journeys[0].steps[3] (loop-of-henle).info[1].label / value | Concentration: up to 4× plasma |  |
| journeys[0].steps[4] (distal-tubule).info[0].label / value | Final volume: 1–2 L/day |  |
| journeys[0].steps[4] (distal-tubule).info[1].label / value | Concentration: tunable |  |
| journeys[0].steps[5] (ureter-bladder-urethra).info[0].label / value | Bladder capacity: 400–600 mL |  |
| journeys[0].steps[5] (ureter-bladder-urethra).info[1].label / value | Urge at: ~150 mL |  |

### Existing citations

No citation/source/sourceUrl field occurs in these journey records. No source URL or bibliography appears in the page-local sections inventoried below. References in Known problems are new review evidence, not citations already present in the source content.

## B. Page-local sections and artwork

Rows include headings, introductions, figure captions, selected-stage explanations and durations, trace notes, short labels, SVG text and shared artwork text. Repeated text is recorded at each source occurrence so consolidation is reviewable. Numeric animation settings and SVG coordinates are implementation data, not physiological measurements.

### A Drop's Journey Through the Kidney

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/urinary.astro:48 / tagline | From Blood to Urine |  |
| src/pages/urinary.astro:48 / title | A Drop's Journey Through the Kidney |  |
| src/pages/urinary.astro:49 / body | A single drop of blood entering the kidney is filtered, reabsorbed, secreted, and concentrated — emerging minutes later as a few drops of urine. |  |

### Inside a Single Nephron

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/urinary.astro:117 / tagline | The Functional Unit |  |
| src/pages/urinary.astro:117 / title | Inside a Single Nephron |  |
| src/pages/urinary.astro:118 / body | 1 million per kidney. Each is a microscopic factory that filters, reabsorbs, secretes, and concentrates — independently, in parallel. |  |
| src/pages/urinary.astro:120 / title | A nephron, end to end |  |
| src/pages/urinary.astro:121 / caption | The filtrate's journey: glomerulus → Bowman's capsule → PCT → Loop of Henle → DCT → collecting duct → urine. |  |
| src/pages/urinary.astro:123 / label | Glomerulus |  |
| src/pages/urinary.astro:123 / description | Capillary tuft — coarse filter under pressure |  |
| src/pages/urinary.astro:124 / label | PCT (proximal) |  |
| src/pages/urinary.astro:124 / description | 65% reabsorption — glucose, amino acids, water |  |
| src/pages/urinary.astro:125 / label | Descending limb |  |
| src/pages/urinary.astro:125 / description | Water exits — concentrates the filtrate |  |
| src/pages/urinary.astro:126 / label | Bowman's capsule |  |
| src/pages/urinary.astro:126 / description | Catches the filtrate as it leaks out |  |
| src/pages/urinary.astro:127 / label | Ascending limb |  |
| src/pages/urinary.astro:127 / description | Na⁺ pumps out, water stays — dilutes filtrate |  |
| src/pages/urinary.astro:128 / label | DCT (distal) |  |
| src/pages/urinary.astro:128 / description | Adjusts salt balance before fluid reaches the collecting duct |  |
| src/pages/urinary.astro:129 / label | Collecting duct |  |
| src/pages/urinary.astro:129 / description | ADH-controlled final water reabsorption → urine |  |

### Filtration · Reabsorption · Secretion

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/urinary.astro:140 / tagline | Three Processes |  |
| src/pages/urinary.astro:140 / title | Filtration · Reabsorption · Secretion |  |
| src/pages/urinary.astro:141 / body | The kidney does three jobs in sequence. Watch each step light up on the nephron as it happens. |  |
| src/pages/urinary.astro:143 / title | What happens at each nephron stage |  |
| src/pages/urinary.astro:144 / caption | 180 L of plasma enters as filtrate. ~178.5 L is reabsorbed. 1.5 L exits as urine — concentrated waste. |  |
| src/pages/urinary.astro:147 / traceLabel | STAGES OF URINE FORMATION |  |
| src/pages/urinary.astro:148 / anatomyLabel | NEPHRON LOCATIONS |  |
| src/pages/urinary.astro:152 / label | Blood in |  |
| src/pages/urinary.astro:153 / label | Filter |  |
| src/pages/urinary.astro:154 / label | Reabsorb |  |
| src/pages/urinary.astro:155 / label | Secrete |  |
| src/pages/urinary.astro:156 / label | Concentrate |  |

### filtrationSegments

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/urinary.astro:23 / label | 1. Blood arrives at glomerulus |  |
| src/pages/urinary.astro:23 / description | Renal artery → afferent arteriole → glomerular capillaries. High pressure. |  |
| src/pages/urinary.astro:24 / label | 2. Filtration into Bowman's capsule |  |
| src/pages/urinary.astro:24 / description | Water + small solutes (urea, glucose, salts) cross. Cells + proteins stay. |  |
| src/pages/urinary.astro:25 / label | 3. Reabsorption in tubules |  |
| src/pages/urinary.astro:25 / description | Glucose, amino acids, most water + Na⁺ pulled back into blood. ~99% of filtrate reclaimed. |  |
| src/pages/urinary.astro:26 / label | 4. Secretion |  |
| src/pages/urinary.astro:26 / description | Additional waste (K⁺, H⁺, some drugs) actively dumped from blood INTO the tubule. |  |
| src/pages/urinary.astro:27 / label | 5. Concentration in collecting duct |  |
| src/pages/urinary.astro:27 / description | ADH controls water reabsorption — concentrated urine when dehydrated. |  |

### Shared nephron artwork, used twice

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/components/Nephron.astro:7 / aria-label | Continuous nephron tubule from the renal corpuscle to the collecting duct |  |
| src/components/Nephron.astro:10 / SVG label | 1 · Blood in |  |
| src/components/Nephron.astro:16 / SVG label | 2 · Filter |  |
| src/components/Nephron.astro:23 / SVG label | 3 · Reabsorb |  |
| src/components/Nephron.astro:26 / SVG label | 4 · Secrete |  |
| src/components/Nephron.astro:31 / SVG label | 5 · Concentrate |  |

### Relationships and retained anchors

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| Artwork / transport semantics | The corpuscle connects continuously to PCT → descending limb → ascending limb → DCT → collecting duct. Afferent/efferent vessels remain a blood path distinct from the tubule. Reabsorption is tubule → blood; secretion is blood → tubule. The current process drawing highlights regions but does not draw those two exchange paths. |  |
| Existing anchors | Keep #journey and #nephron reachable; process section currently has no id. |  |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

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
- Separate sections named in Scope remain preservation obligations for their own later work. This is a preservation ledger and targeted discrepancy review, not a claim that every uncited quantity has been independently validated.
