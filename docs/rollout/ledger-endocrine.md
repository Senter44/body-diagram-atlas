# Endocrine rollout content ledger

Created 2026-12-01 for Step 0. Source JSON is unchanged. All New destination cells are deliberately empty for the later batch. Every source number, qualifier, tag and mechanism remains an obligation even when repeated elsewhere.

Scope: Journey + Negative Feedback in Action, with the thyroid axis explicitly an example. Gland map, hormone reference table, daily rhythm, insulin/glucagon figure, facts, tips and quiz remain separate.

## A. Journey inventory

Source: `src/content/systems/endocrine.json`. Body paragraphs retain the complete wording; only HTML emphasis tags are removed for this table. Step identities, track labels and original ordering are preserved.

### Identity and titles

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (hypothalamus).id / num / title | hypothalamus / 01 / Hypothalamus — The Brain's Switchboard |  |
| journeys[0].steps[0] (hypothalamus).emoji (presentation marker) | 🧠 |  |
| journeys[0].steps[1] (pituitary).id / num / title | pituitary / 02 / Pituitary — The Conductor |  |
| journeys[0].steps[1] (pituitary).emoji (presentation marker) | 🧪 |  |
| journeys[0].steps[2] (target-gland).id / num / title | target-gland / 03 / Target Gland Receives |  |
| journeys[0].steps[2] (target-gland).emoji (presentation marker) | 🎯 |  |
| journeys[0].steps[3] (hormone-released).id / num / title | hormone-released / 04 / Hormone Released to Tissues |  |
| journeys[0].steps[3] (hormone-released).emoji (presentation marker) | ⚗️ |  |
| journeys[0].steps[4] (negative-feedback).id / num / title | negative-feedback / 05 / Negative Feedback |  |
| journeys[0].steps[4] (negative-feedback).emoji (presentation marker) | 🔁 |  |

### Every body fact, number, qualification and mechanism

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (hypothalamus).body | A small region at the base of the brain that monitors body state (temperature, salt, hunger) and sends releasing hormones to the pituitary. |  |
| journeys[0].steps[1] (pituitary).body | A pea-sized gland that the hypothalamus instructs. Anterior pituitary releases 6 hormones (GH, TSH, ACTH, FSH, LH, prolactin); posterior releases ADH and oxytocin. |  |
| journeys[0].steps[2] (target-gland).body | Pituitary hormones travel through the blood to specific target glands (thyroid, adrenals, gonads), which then make their own hormones. |  |
| journeys[0].steps[3] (hormone-released).body | The target gland releases its hormone (thyroxine, cortisol, oestrogen, testosterone) into the bloodstream, where it reaches every cell with the right receptor. |  |
| journeys[0].steps[4] (negative-feedback).body | High hormone levels signal back to hypothalamus + pituitary to stop releasing more. This negative feedback loop keeps everything in balance. |  |

### Tags (one row per tag)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (hypothalamus).tags[0] | Master regulator |  |
| journeys[0].steps[0] (hypothalamus).tags[1] | Releasing hormones |  |
| journeys[0].steps[1] (pituitary).tags[0] | Pea-sized |  |
| journeys[0].steps[1] (pituitary).tags[1] | 8 hormones |  |
| journeys[0].steps[1] (pituitary).tags[2] | Master gland |  |
| journeys[0].steps[2] (target-gland).tags[0] | Blood transport |  |
| journeys[0].steps[2] (target-gland).tags[1] | Specific receptors |  |
| journeys[0].steps[3] (hormone-released).tags[0] | Lipid/peptide messengers |  |
| journeys[0].steps[3] (hormone-released).tags[1] | Cell-specific |  |
| journeys[0].steps[4] (negative-feedback).tags[0] | Self-regulating |  |
| journeys[0].steps[4] (negative-feedback).tags[1] | Homeostasis |  |

### Info stats (one row per label/value pair)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (hypothalamus).info[0].label / value | Size: ~4 g |  |
| journeys[0].steps[0] (hypothalamus).info[1].label / value | Hormones: ~10 |  |
| journeys[0].steps[1] (pituitary).info[0].label / value | Weight: ~500 mg |  |
| journeys[0].steps[1] (pituitary).info[1].label / value | Hormones: 8 |  |
| journeys[0].steps[2] (target-gland).info[0].label / value | Travel time: <1 minute |  |
| journeys[0].steps[3] (hormone-released).info[0].label / value | Concentration: part-per-trillion |  |
| journeys[0].steps[4] (negative-feedback).info[0].label / value | Stability: Tightly held |  |

### Existing citations

No citation/source/sourceUrl field occurs in these journey records. No source URL or bibliography appears in the page-local sections inventoried below. References in Known problems are new review evidence, not citations already present in the source content.

## B. Page-local sections and artwork

Rows include headings, introductions, figure captions, selected-stage explanations and durations, trace notes, short labels, SVG text and shared artwork text. Repeated text is recorded at each source occurrence so consolidation is reviewable. Numeric animation settings and SVG coordinates are implementation data, not physiological measurements.

### From Brain to Body

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/endocrine.astro:48 / tagline | How Hormones Work |  |
| src/pages/endocrine.astro:48 / title | From Brain to Body |  |
| src/pages/endocrine.astro:49 / body | The endocrine system runs on cascades. The brain instructs glands; glands instruct tissues; tissues report back. Here's a typical loop. |  |

### Negative Feedback in Action

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/endocrine.astro:125 / tagline | The Master Pattern |  |
| src/pages/endocrine.astro:125 / title | Negative Feedback in Action |  |
| src/pages/endocrine.astro:126 / body | Almost every hormone runs on negative feedback. The body senses 'too much' and shuts off the upstream signal. Press Play to watch the cascade. |  |
| src/pages/endocrine.astro:128 / title | Example: thyroid axis (HPT) |  |
| src/pages/endocrine.astro:129 / caption | Hypothalamus → Pituitary → Thyroid → Tissues → back to Hypothalamus. The same pattern governs cortisol, sex hormones, growth, and more. |  |
| src/pages/endocrine.astro:132 / traceLabel | THE HORMONE CASCADE AND FEEDBACK |  |
| src/pages/endocrine.astro:133 / anatomyLabel | THE AXIS |  |
| src/pages/endocrine.astro:135 / note | negative feedback: back to hypothalamus + pituitary |  |
| src/pages/endocrine.astro:137 / label | Hypothalamus |  |
| src/pages/endocrine.astro:137 / sub | TRH |  |
| src/pages/endocrine.astro:138 / label | Pituitary |  |
| src/pages/endocrine.astro:138 / sub | TSH |  |
| src/pages/endocrine.astro:139 / label | Thyroid |  |
| src/pages/endocrine.astro:139 / sub | T3 T4 |  |
| src/pages/endocrine.astro:140 / label | Tissues |  |
| src/pages/endocrine.astro:140 / sub | metabolism ↑ |  |
| src/pages/endocrine.astro:141 / label | Feedback |  |
| src/pages/endocrine.astro:141 / sub | shut down |  |
| src/pages/endocrine.astro:150 / SVG label | hypothalamus |  |
| src/pages/endocrine.astro:154 / SVG label | pituitary |  |
| src/pages/endocrine.astro:160 / SVG label | thyroid |  |
| src/pages/endocrine.astro:166 / SVG label | body tissues |  |
| src/pages/endocrine.astro:172 / SVG label | TSH |  |
| src/pages/endocrine.astro:173 / SVG label | T3/T4 |  |
| src/pages/endocrine.astro:178 / SVG label | feedback ↩ |  |

### feedbackSegments

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/endocrine.astro:23 / label | 1. Hypothalamus sends releasing hormone |  |
| src/pages/endocrine.astro:23 / description | e.g., TRH (thyrotropin-releasing hormone). |  |
| src/pages/endocrine.astro:24 / label | 2. Pituitary responds |  |
| src/pages/endocrine.astro:24 / description | Releases TSH (thyroid-stimulating hormone) into the bloodstream. |  |
| src/pages/endocrine.astro:25 / label | 3. Target gland activated |  |
| src/pages/endocrine.astro:25 / description | Thyroid produces T3 + T4 hormones. |  |
| src/pages/endocrine.astro:26 / label | 4. Tissue effect |  |
| src/pages/endocrine.astro:26 / description | T3/T4 boost cellular metabolism throughout the body. |  |
| src/pages/endocrine.astro:27 / label | 5. Negative feedback |  |
| src/pages/endocrine.astro:27 / description | High T3/T4 signals back: shut down hypothalamus + pituitary. Loop closes. |  |

### Relationships and retained anchors

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| Artwork / feedback semantics | Downstream arrows run from hypothalamus/pituitary to thyroid to body tissues. A separate dashed return arrow is feedback, meaning inhibition upstream, not a parcel of material flowing back from the tissue. |  |
| Existing anchors | Keep #journey and #loop reachable. |  |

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
