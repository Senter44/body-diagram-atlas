# Endocrine rollout content ledger

Created 2026-12-01 for Step 0. Source JSON is unchanged. Batch 3 fills every New destination cell. The obligation column remains the historical Step 0 snapshot; destinations preserve the corrections made in f5723f2. Every source number, qualifier, tag and mechanism remains an obligation even when repeated elsewhere.

Scope: Journey + Negative Feedback in Action, with the thyroid axis explicitly an example. Gland map, hormone reference table, daily rhythm, insulin/glucagon figure, facts, tips and quiz remain separate.

## A. Journey inventory

Source: `src/content/systems/endocrine.json`. Body paragraphs retain the complete wording; only HTML emphasis tags are removed for this table. Step identities, track labels and original ordering are preserved.

### Identity and titles

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (hypothalamus).id / num / title | hypothalamus / 01 / Hypothalamus — The Brain's Switchboard | Station 1 (release): original title and number; source ID mapped explicitly through stepIds. |
| journeys[0].steps[0] (hypothalamus).emoji (presentation marker) | 🧠 | Decorative emoji replaced by Station 1 (release)'s numbered marker and named anatomy. |
| journeys[0].steps[1] (pituitary).id / num / title | pituitary / 02 / Pituitary — The Conductor | Station 2 (relay): original title and number; source ID mapped explicitly through stepIds. |
| journeys[0].steps[1] (pituitary).emoji (presentation marker) | 🧪 | Decorative emoji replaced by Station 2 (relay)'s numbered marker and named anatomy. |
| journeys[0].steps[2] (target-gland).id / num / title | target-gland / 03 / Target Gland Receives | Station 3 (thyroid): original title and number; source ID mapped explicitly through stepIds. E1 correction retained; historical wording is not restored. |
| journeys[0].steps[2] (target-gland).emoji (presentation marker) | 🎯 | Decorative emoji replaced by Station 3 (thyroid)'s numbered marker and named anatomy. E1 correction retained; historical wording is not restored. |
| journeys[0].steps[3] (hormone-released).id / num / title | hormone-released / 04 / Hormone Released to Tissues | Station 4 (tissues): original title and number; source ID mapped explicitly through stepIds. E3 correction retained; historical wording is not restored. |
| journeys[0].steps[3] (hormone-released).emoji (presentation marker) | ⚗️ | Decorative emoji replaced by Station 4 (tissues)'s numbered marker and named anatomy. E3 correction retained; historical wording is not restored. |
| journeys[0].steps[4] (negative-feedback).id / num / title | negative-feedback / 05 / Negative Feedback | Station 5 (inhibit): original title and number; source ID mapped explicitly through stepIds. E2 correction retained; historical wording is not restored. |
| journeys[0].steps[4] (negative-feedback).emoji (presentation marker) | 🔁 | Decorative emoji replaced by Station 5 (inhibit)'s numbered marker and named anatomy. E2 correction retained; historical wording is not restored. |

### Every body fact, number, qualification and mechanism

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (hypothalamus).body | A small region at the base of the brain that monitors body state (temperature, salt, hunger) and sends releasing hormones to the pituitary. | Station 1 (release): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. |
| journeys[0].steps[1] (pituitary).body | A pea-sized gland that the hypothalamus instructs. Anterior pituitary releases 6 hormones (GH, TSH, ACTH, FSH, LH, prolactin); posterior releases ADH and oxytocin. | Station 2 (relay): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. |
| journeys[0].steps[2] (target-gland).body | Pituitary hormones travel through the blood to specific target glands (thyroid, adrenals, gonads), which then make their own hormones. | Station 3 (thyroid): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. E1 correction retained; historical wording is not restored. |
| journeys[0].steps[3] (hormone-released).body | The target gland releases its hormone (thyroxine, cortisol, oestrogen, testosterone) into the bloodstream, where it reaches every cell with the right receptor. | Station 4 (tissues): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. E3 correction retained; historical wording is not restored. |
| journeys[0].steps[4] (negative-feedback).body | High hormone levels signal back to hypothalamus + pituitary to stop releasing more. This negative feedback loop keeps everything in balance. | Station 5 (inhibit): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. E2 correction retained; historical wording is not restored. |

### Tags (one row per tag)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (hypothalamus).tags[0] | Master regulator | Station 1 (release): original current JSON tag chip. |
| journeys[0].steps[0] (hypothalamus).tags[1] | Releasing hormones | Station 1 (release): original current JSON tag chip. |
| journeys[0].steps[1] (pituitary).tags[0] | Pea-sized | Station 2 (relay): original current JSON tag chip. |
| journeys[0].steps[1] (pituitary).tags[1] | 8 hormones | Station 2 (relay): original current JSON tag chip. |
| journeys[0].steps[1] (pituitary).tags[2] | Master gland | Station 2 (relay): original current JSON tag chip. |
| journeys[0].steps[2] (target-gland).tags[0] | Blood transport | Station 3 (thyroid): original current JSON tag chip. E1 correction retained; historical wording is not restored. |
| journeys[0].steps[2] (target-gland).tags[1] | Specific receptors | Station 3 (thyroid): original current JSON tag chip. E1 correction retained; historical wording is not restored. |
| journeys[0].steps[3] (hormone-released).tags[0] | Lipid/peptide messengers | Station 4 (tissues): original current JSON tag chip. E3 correction retained; historical wording is not restored. |
| journeys[0].steps[3] (hormone-released).tags[1] | Cell-specific | Station 4 (tissues): original current JSON tag chip. E3 correction retained; historical wording is not restored. |
| journeys[0].steps[4] (negative-feedback).tags[0] | Self-regulating | Station 5 (inhibit): original current JSON tag chip. E2 correction retained; historical wording is not restored. |
| journeys[0].steps[4] (negative-feedback).tags[1] | Homeostasis | Station 5 (inhibit): original current JSON tag chip. E2 correction retained; historical wording is not restored. |

### Info stats (one row per label/value pair)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (hypothalamus).info[0].label / value | Size: ~4 g | Station 1 (release): original current JSON stat label and large value. |
| journeys[0].steps[0] (hypothalamus).info[1].label / value | Hormones: ~10 | Station 1 (release): original current JSON stat label and large value. |
| journeys[0].steps[1] (pituitary).info[0].label / value | Weight: ~500 mg | Station 2 (relay): original current JSON stat label and large value. |
| journeys[0].steps[1] (pituitary).info[1].label / value | Hormones: 8 | Station 2 (relay): original current JSON stat label and large value. |
| journeys[0].steps[2] (target-gland).info[0].label / value | Travel time: <1 minute | Station 3 (thyroid): original current JSON stat label and large value. E1 correction retained; historical wording is not restored. |
| journeys[0].steps[3] (hormone-released).info[0].label / value | Concentration: part-per-trillion | Station 4 (tissues): original current JSON stat label and large value. E3 correction retained; historical wording is not restored. |
| journeys[0].steps[4] (negative-feedback).info[0].label / value | Stability: Tightly held | Station 5 (inhibit): original current JSON stat label and large value. E2 correction retained; historical wording is not restored. |

### Existing citations

No citation/source/sourceUrl field occurs in these journey records. No source URL or bibliography appears in the page-local sections inventoried below. References in Known problems are new review evidence, not citations already present in the source content.

## B. Page-local sections and artwork

Rows include headings, introductions, figure captions, selected-stage explanations and durations, trace notes, short labels, SVG text and shared artwork text. Repeated text is recorded at each source occurrence so consolidation is reviewable. Numeric animation settings and SVG coordinates are implementation data, not physiological measurements.

### From Brain to Body

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/endocrine.astro:48 / tagline | How Hormones Work | #journey SectionHeader retains From Brain to Body and combines it with Negative Feedback in Action. |
| src/pages/endocrine.astro:48 / title | From Brain to Body | #journey SectionHeader retains From Brain to Body and combines it with Negative Feedback in Action. |
| src/pages/endocrine.astro:49 / body | The endocrine system runs on cascades. The brain instructs glands; glands instruct tissues; tissues report back. Here's a typical loop. | E1-corrected scope in JourneyMap title/view note: one HPT example; insulin responds to blood chemistry, other hormones to nerve signals. |

### Negative Feedback in Action

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/endocrine.astro:125 / tagline | The Master Pattern | #endocrine-journey title and permanent SVG heading label one thyroid/HPT example. |
| src/pages/endocrine.astro:125 / title | Negative Feedback in Action | #journey SectionHeader tagline. |
| src/pages/endocrine.astro:126 / body | Almost every hormone runs on negative feedback. The body senses 'too much' and shuts off the upstream signal. Press Play to watch the cascade. | JourneyMap caption/view note and station 05: blood transport forward, graded inhibition upstream. E1/E2 corrections retained; cortisol comparison in station 05. |
| src/pages/endocrine.astro:128 / title | Example: thyroid axis (HPT) | #endocrine-journey title and permanent SVG heading label one thyroid/HPT example. |
| src/pages/endocrine.astro:129 / caption | Hypothalamus → Pituitary → Thyroid → Tissues → back to Hypothalamus. The same pattern governs cortisol, sex hormones, growth, and more. | JourneyMap caption/view note and station 05: blood transport forward, graded inhibition upstream. E1/E2 corrections retained; cortisol comparison in station 05. |
| src/pages/endocrine.astro:132 / traceLabel | THE HORMONE CASCADE AND FEEDBACK | Stations 01–05, solid blood arrows, two dashed flat-ended inhibition paths and a permanent inhibition legend. |
| src/pages/endocrine.astro:133 / anatomyLabel | THE AXIS | #endocrine-journey title and permanent SVG heading label one thyroid/HPT example. |
| src/pages/endocrine.astro:135 / note | negative feedback: back to hypothalamus + pituitary | Stations 01–05, solid blood arrows, two dashed flat-ended inhibition paths and a permanent inhibition legend. |
| src/pages/endocrine.astro:137 / label | Hypothalamus | Station 01 release: hypothalamus in head, TRH arrow in portal blood. |
| src/pages/endocrine.astro:137 / sub | TRH | Station 01 release: hypothalamus in head, TRH arrow in portal blood. |
| src/pages/endocrine.astro:138 / label | Pituitary | Station 02 relay: anterior pituitary in head and TSH arrow; all original lobe facts retained. |
| src/pages/endocrine.astro:138 / sub | TSH | Station 02 relay: anterior pituitary in head and TSH arrow; all original lobe facts retained. |
| src/pages/endocrine.astro:139 / label | Thyroid | Station 03 thyroid in neck; T3/T4 blood arrow to station 04 tissues. |
| src/pages/endocrine.astro:139 / sub | T3 T4 | Station 03 thyroid in neck; T3/T4 blood arrow to station 04 tissues. |
| src/pages/endocrine.astro:140 / label | Tissues | Station 04 tissues: permanent body-tissue and Metabolism ↑ labels. |
| src/pages/endocrine.astro:140 / sub | metabolism ↑ | Station 04 tissues: permanent body-tissue and Metabolism ↑ labels. |
| src/pages/endocrine.astro:141 / label | Feedback | Stations 01–05, solid blood arrows, two dashed flat-ended inhibition paths and a permanent inhibition legend. |
| src/pages/endocrine.astro:141 / sub | shut down | Already superseded under E2 in f5723f2; station 05 and permanent SVG labels say reduce TRH/TSH release. |
| src/pages/endocrine.astro:150 / SVG label | hypothalamus | Station 01 release: hypothalamus in head, TRH arrow in portal blood. |
| src/pages/endocrine.astro:154 / SVG label | pituitary | Station 02 relay: anterior pituitary in head and TSH arrow; all original lobe facts retained. |
| src/pages/endocrine.astro:160 / SVG label | thyroid | Station 03 thyroid in neck; T3/T4 blood arrow to station 04 tissues. |
| src/pages/endocrine.astro:166 / SVG label | body tissues | Station 04 tissues: permanent body-tissue and Metabolism ↑ labels. |
| src/pages/endocrine.astro:172 / SVG label | TSH | Station 02 relay: anterior pituitary in head and TSH arrow; all original lobe facts retained. |
| src/pages/endocrine.astro:173 / SVG label | T3/T4 | Station 03 thyroid in neck; T3/T4 blood arrow to station 04 tissues. |
| src/pages/endocrine.astro:178 / SVG label | feedback ↩ | Stations 01–05, solid blood arrows, two dashed flat-ended inhibition paths and a permanent inhibition legend. |

### feedbackSegments

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/endocrine.astro:23 / label | 1. Hypothalamus sends releasing hormone | Station 1 (release): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/endocrine.astro:23 / description | e.g., TRH (thyrotropin-releasing hormone). | Station 1 (release): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/endocrine.astro:24 / label | 2. Pituitary responds | Station 2 (relay): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/endocrine.astro:24 / description | Releases TSH (thyroid-stimulating hormone) into the bloodstream. | Station 2 (relay): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/endocrine.astro:25 / label | 3. Target gland activated | Station 3 (thyroid): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/endocrine.astro:25 / description | Thyroid produces T3 + T4 hormones. | Station 3 (thyroid): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/endocrine.astro:26 / label | 4. Tissue effect | Station 4 (tissues): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/endocrine.astro:26 / description | T3/T4 boost cellular metabolism throughout the body. | Station 4 (tissues): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/endocrine.astro:27 / label | 5. Negative feedback | Station 5 (inhibit): number, panel mechanism, unique-fact labels and permanent artwork. E2 retained: reduces synthesis/release; two dashed flat-ended inhibition paths, no material-return arrow. |
| src/pages/endocrine.astro:27 / description | High T3/T4 signals back: shut down hypothalamus + pituitary. Loop closes. | Station 5 (inhibit): number, panel mechanism, unique-fact labels and permanent artwork. E2 retained: reduces synthesis/release; two dashed flat-ended inhibition paths, no material-return arrow. |

### Relationships and retained anchors

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| Artwork / feedback semantics | Downstream arrows run from hypothalamus/pituitary to thyroid to body tissues. A separate dashed return arrow is feedback, meaning inhibition upstream, not a parcel of material flowing back from the tissue. | EndocrineRoute: TRH → TSH → T3/T4 in blood; dashed flat-ended inhibition from circulating T3/T4 to both head glands. No reverse transport arrow. |
| Existing anchors | Keep #journey and #loop reachable. | #journey retained; #loop aliases the unified figure. #map, #rhythm, #tips and #test remain. |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / current statement | Why doubtful or unclear | Source-supported correction to consider | Resolution |
|---|---|---|---|---|
| E1 | `endocrine.json`, pituitary → target-gland → tissue journey; `endocrine.astro`, journey header and feedback caption | The thyroid figure is labelled as an example, but the general journey can imply every hormone follows a brain → pituitary → peripheral-gland cascade. Outputs such as insulin also respond directly to humoral stimuli. | Keep the HPT example label beside the route and qualify which systems share its pattern; distinguish hormonal, humoral and neural stimuli. [NCBI Bookshelf: Chapter 9 Endocrine System](https://www.ncbi.nlm.nih.gov/sites/books/NBK595005/). | fixed — [Imprecise; exact changes and evidence](content-fixes.md#e1). |
| E2 | JSON `negative-feedback.body`; `feedbackSegments.feedback`; StepTrace feedback sub-label and return-arrow artwork | Stop releasing more / shut down suggests an all-or-nothing switch; the return arrow can read as material returning from tissues. Feedback changes synthesis/secretion through inhibitory regulation. | Label the return connection as inhibition/reduced upstream drive and distinguish it from downstream hormone transport. [Endotext: Physiology of the Hypothalamic-Pituitary-Thyroid Axis](https://www.ncbi.nlm.nih.gov/books/NBK278958/). | fixed — [Imprecise; exact changes and evidence](content-fixes.md#e2). |
| E3 | `endocrine.json`, `hormone-released.tags`: Lipid/peptide messengers, paired with thyroxine in its body | The tag omits amino-acid-derived hormones despite using thyroxine as the example, and conflates chemical class with membrane solubility. | Distinguish steroid, peptide/protein and amino-acid-derived classes where relevant; thyroid hormone is tyrosine-derived. [NCBI Bookshelf: Physiology, Endocrine Hormones](https://www.ncbi.nlm.nih.gov/sites/books/NBK538498/). | fixed — [Imprecise; exact changes and evidence](content-fixes.md#e3). |

## Completeness check

- 1 journey group(s), 5 complete body paragraphs, 11 individual tags and 7 info label/value pairs inventoried.
- 38 page-local text occurrences and 2 artwork/anchor obligations recorded. 73 content rows in total.
- Separate sections named in Scope remain preservation obligations for their own later work. This is a preservation ledger and targeted discrepancy review, not a claim that every uncited quantity has been independently validated.

## Batch 3 destinations and retained content

All **73/73 historical inventory rows** have destinations. The source at `11a090f` is rendered verbatim in five station disclosures; tags and info pairs stay in their panels. No JSON facts, numbers or citations were edited. Known M1–M3 / E1–E3 resolutions remain in force.

| Source fact | New destination | Preservation |
|---|---|---|
| Major glands — ~9 | FactTiles beside Major Endocrine Glands | Full description, source label and linked citation. |
| Hormones — 50+ | FactTiles beside Who Makes What | Full description, source label and linked citation. |
| Sensitivity — ppt | FactTiles beside #journey | Full description, source label and linked citation. |
| Cortisol peak — ~8 am | FactTiles beside #rhythm | Full description, source label and linked citation. |
| Melatonin peak — ~2–4 am | FactTiles beside #rhythm | Full description. |
| Insulin half-life — ~6 min | FactTiles beside Insulin × Glucagon | Full description. |
| Adrenaline burst — ~30 s | FactTiles beside Who Makes What | Full description. |
| Cells affected — All | FactTiles beside #journey | Full description. |

The glands map and Who Makes What entries remain. Hormones Across a Day retains the same four curves with an affine horizontal resize, HTML legend and visible 0–24 h axis instead of a sideways scroller; no peak value changed. Insulin × Glucagon / Blood glucose homeostasis retains its content, with page-scoped label sizing and padding only.

## New issues found

Recorded for review only; no values or claims below were changed.

| ID | Current claim and location | Concern and evidence | Status |
|---|---|---|---|
| E4 | `endocrine.json`, hormone-released info: Concentration **part-per-trillion**; Sensitivity fact equates ppt with picomolar | The unit basis and hormone fraction are unspecified. Mass fraction and molar concentration are different quantities; total and free thyroid hormone also differ substantially. [Endotext, Assay of Thyroid Hormone and Related Substances](https://www.ncbi.nlm.nih.gov/sites/books/NBK279113/) distinguishes nanomolar total T3/T4 from picomolar free fractions. The broad source tile must not be taken as one measured concentration for this HPT example. | Original stat/fact and citation preserved; no replacement number invented.<br>**Resolution (2026-12-01):** Incorrect; [Round 3 E4](content-fixes.md#round3-e4). |
| E5 | `endocrine.astro`, Blood glucose homeostasis caption: the body uses insulin or glucagon, “one or the other” | This suggests mutual exclusion. Basal secretion of both contributes to glucose balance. [Endotext, Glucagon Physiology](https://www.ncbi.nlm.nih.gov/sites/books/NBK279127/) explains the balance; a [human study of synchronous basal secretion](https://pubmed.ncbi.nlm.nih.gov/6759209/) also demonstrates coexistence. | Original separate figure retained; correction deferred.<br>**Resolution (2026-12-01):** Incorrect; [Round 3 E5](content-fixes.md#round3-e5). |

Anatomy review: the HPT blood/feedback mapping was checked against [Endotext's axis diagram](https://www.ncbi.nlm.nih.gov/sites/books/NBK278958/figure/physio-hypo-pit-syst.F10/) and [OpenStax, pituitary and hypothalamus](https://openstax.org/books/anatomy-and-physiology-2e/pages/17-3-the-pituitary-gland-and-hypothalamus). The head glands are enlarged for clarity. Both feedback endpoints are inhibitory; they do not trace hormone transport from tissues. No additional unresolved structural mapping was found.
