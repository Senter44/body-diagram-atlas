# Reproductive rollout content ledger

Created 2026-12-01 for Step 0; Batch 6 destinations completed against **bb2a065**. Source JSON remains unchanged by this batch. The inventory is the historical Step 0 snapshot: corrections in f5723f2 / 2771ede and the content-fixes log supersede obsolete wording. Current corrected paragraphs, tags and stats are preserved. All 82 destination cells are filled.

Scope: Two Anatomies + Two Paths, preserving two independent panels/tracks. The menstrual anatomy cycle and hormone timeline, HPG axis, spermatogenesis, fertilisation/implantation, contraception and pregnancy views remain separate; selected cycle/fertility conflicts are reviewed below without expanding the merge.

## A. Journey inventory

Source: `src/content/systems/reproductive.json`. Body paragraphs retain the complete wording; only HTML emphasis tags are removed for this table. Step identities, track labels and original ordering are preserved.

### Identity and titles

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].track | Female · Egg's Path | Independent female track / switch, “Female · Organs & egg transport”; original F1–F4 tour order. Corrected R4 wording retained. |
| journeys[0].steps[0] (ovary).id / num / title | ovary / F1 / Ovary — Egg Released | `#reproductive-journey-panel-release` → source number / full title, distinct anatomical region and original source step ID. |
| journeys[0].steps[0] (ovary).emoji (presentation marker) | 🌸 | `#reproductive-journey-panel-release` → presentation emoji replaced by the existing source-number marker; no scientific meaning removed. |
| journeys[0].steps[1] (fallopian-tube).id / num / title | fallopian-tube / F2 / Fallopian Tube — Transport | `#reproductive-journey-panel-carry` → source number / full title, distinct anatomical region and original source step ID. |
| journeys[0].steps[1] (fallopian-tube).emoji (presentation marker) | ➰ | `#reproductive-journey-panel-carry` → presentation emoji replaced by the existing source-number marker; no scientific meaning removed. |
| journeys[0].steps[2] (uterus).id / num / title | uterus / F3 / Uterus — The Nest | `#reproductive-journey-panel-receive` → source number / full title, distinct anatomical region and original source step ID. |
| journeys[0].steps[2] (uterus).emoji (presentation marker) | 🏠 | `#reproductive-journey-panel-receive` → presentation emoji replaced by the existing source-number marker; no scientific meaning removed. |
| journeys[0].steps[3] (cervix-vagina).id / num / title | cervix-vagina / F4 / Cervix → Vagina | `#reproductive-journey-panel-lower` → source number / full title, distinct anatomical region and original source step ID. |
| journeys[0].steps[3] (cervix-vagina).emoji (presentation marker) | ⬇️ | `#reproductive-journey-panel-lower` → presentation emoji replaced by the existing source-number marker; no scientific meaning removed. |
| journeys[1].track | Male · Sperm's Path | Independent male track / switch, “Male · Sperm path”; M1–M4 preserved, local urethral exit M5 follows. |
| journeys[1].steps[0] (testes).id / num / title | testes / M1 / Testes — Sperm Production | `#reproductive-journey-panel-produce` → source number / full title, distinct anatomical region and original source step ID. |
| journeys[1].steps[0] (testes).emoji (presentation marker) | 🥚 | `#reproductive-journey-panel-produce` → presentation emoji replaced by the existing source-number marker; no scientific meaning removed. |
| journeys[1].steps[1] (epididymis).id / num / title | epididymis / M2 / Epididymis — Maturation | `#reproductive-journey-panel-mature` → source number / full title, distinct anatomical region and original source step ID. |
| journeys[1].steps[1] (epididymis).emoji (presentation marker) | 🌀 | `#reproductive-journey-panel-mature` → presentation emoji replaced by the existing source-number marker; no scientific meaning removed. |
| journeys[1].steps[2] (vas-deferens).id / num / title | vas-deferens / M3 / Vas Deferens — The Highway | `#reproductive-journey-panel-transport` → source number / full title, distinct anatomical region and original source step ID. |
| journeys[1].steps[2] (vas-deferens).emoji (presentation marker) | 📏 | `#reproductive-journey-panel-transport` → presentation emoji replaced by the existing source-number marker; no scientific meaning removed. |
| journeys[1].steps[3] (glands-urethra).id / num / title | glands-urethra / M4 / Glands → Urethra | `#reproductive-journey-panel-glands` → source number / full title, distinct anatomical region and original source step ID. |
| journeys[1].steps[3] (glands-urethra).emoji (presentation marker) | 💧 | `#reproductive-journey-panel-glands` → presentation emoji replaced by the existing source-number marker; no scientific meaning removed. |

### Every body fact, number, qualification and mechanism

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (ovary).body | Each month an ovary releases one mature egg (oocyte) during ovulation — around day 14 of the cycle. The egg lives ~24 hours. | `#reproductive-journey-panel-release` → native Read more, complete current corrected JSON paragraph verbatim; mechanism and short labels above. |
| journeys[0].steps[1] (fallopian-tube).body | The fimbriae of the fallopian tube sweep the egg in. Cilia and muscular contractions move it slowly toward the uterus over ~5 days. | `#reproductive-journey-panel-carry` → native Read more, complete current corrected JSON paragraph verbatim; mechanism and short labels above. |
| journeys[0].steps[2] (uterus).body | A muscular organ the size of a pear (non-pregnant), 7 cm long. Its inner lining (endometrium) thickens each month to receive a fertilised egg. | `#reproductive-journey-panel-receive` → native Read more, complete current corrected JSON paragraph verbatim; mechanism and short labels above. |
| journeys[0].steps[3] (cervix-vagina).body | The cervix is the gateway. Its mucus changes through the cycle: thick most days, thin and stretchy around ovulation (more passable to sperm). | `#reproductive-journey-panel-lower` → native Read more, complete current corrected JSON paragraph verbatim; mechanism and short labels above. |
| journeys[1].steps[0] (testes).body | Two testes housed in the scrotum (outside body cavity, 2°C cooler). Produce ~1500 sperm per second through spermatogenesis, which takes ~74 days per sperm. | `#reproductive-journey-panel-produce` → native Read more, complete current corrected JSON paragraph verbatim; mechanism and short labels above. |
| journeys[1].steps[1] (epididymis).body | A 6-metre coiled tube on the back of each testis where sperm mature for 2–3 weeks, gaining the ability to swim and fertilise. | `#reproductive-journey-panel-mature` → native Read more, complete current corrected JSON paragraph verbatim; mechanism and short labels above. |
| journeys[1].steps[2] (vas-deferens).body | A 30 cm muscular tube that transports sperm from epididymis up to the urethra during ejaculation. Cut here for a vasectomy. | `#reproductive-journey-panel-transport` → native Read more, complete current corrected JSON paragraph verbatim; mechanism and short labels above. |
| journeys[1].steps[3] (glands-urethra).body | Three glands (seminal vesicles, prostate, bulbourethral) add fluids that nourish and protect sperm — making semen. Final exit through the urethra. | `#reproductive-journey-panel-glands` → native Read more, complete current corrected JSON paragraph verbatim; mechanism and short labels above. |

### Tags (one row per tag)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (ovary).tags[0] | Ovulation | `#reproductive-journey-panel-release` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[0].steps[0] (ovary).tags[1] | ~24h egg lifespan | `#reproductive-journey-panel-release` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[0].steps[1] (fallopian-tube).tags[0] | Fimbriae | `#reproductive-journey-panel-carry` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[0].steps[1] (fallopian-tube).tags[1] | Cilia | `#reproductive-journey-panel-carry` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[0].steps[1] (fallopian-tube).tags[2] | 5-day transit | `#reproductive-journey-panel-carry` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[0].steps[2] (uterus).tags[0] | Endometrium | `#reproductive-journey-panel-receive` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[0].steps[2] (uterus).tags[1] | 7 cm | `#reproductive-journey-panel-receive` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[0].steps[3] (cervix-vagina).tags[0] | Cervical mucus | `#reproductive-journey-panel-lower` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[0].steps[3] (cervix-vagina).tags[1] | Cycle-dependent | `#reproductive-journey-panel-lower` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[1].steps[0] (testes).tags[0] | 1500/sec | `#reproductive-journey-panel-produce` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[1].steps[0] (testes).tags[1] | 74 days/sperm | `#reproductive-journey-panel-produce` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[1].steps[1] (epididymis).tags[0] | Maturation | `#reproductive-journey-panel-mature` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[1].steps[1] (epididymis).tags[1] | Storage | `#reproductive-journey-panel-mature` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[1].steps[2] (vas-deferens).tags[0] | Vasectomy site | `#reproductive-journey-panel-transport` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[1].steps[2] (vas-deferens).tags[1] | 30 cm | `#reproductive-journey-panel-transport` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[1].steps[3] (glands-urethra).tags[0] | Seminal vesicles | `#reproductive-journey-panel-glands` → unchanged current JSON tag chip (R3–R5 corrections preserved). |
| journeys[1].steps[3] (glands-urethra).tags[1] | Prostate | `#reproductive-journey-panel-glands` → unchanged current JSON tag chip (R3–R5 corrections preserved). |

### Info stats (one row per label/value pair)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (ovary).info[0].label / value | Total eggs at birth: ~1 M | `#reproductive-journey-panel-release` → large stat value and label, unchanged from current corrected JSON. |
| journeys[0].steps[0] (ovary).info[1].label / value | Released per cycle: 1 | `#reproductive-journey-panel-release` → large stat value and label, unchanged from current corrected JSON. |
| journeys[0].steps[1] (fallopian-tube).info[0].label / value | Length: ~10 cm | `#reproductive-journey-panel-carry` → large stat value and label, unchanged from current corrected JSON. |
| journeys[0].steps[2] (uterus).info[0].label / value | Capacity (pregnant): up to 5 L | `#reproductive-journey-panel-receive` → large stat value and label, unchanged from current corrected JSON. |
| journeys[0].steps[3] (cervix-vagina).info[0].label / value | Cervix length: ~3 cm | `#reproductive-journey-panel-lower` → large stat value and label, unchanged from current corrected JSON. |
| journeys[0].steps[3] (cervix-vagina).info[1].label / value | Vagina length: ~10 cm | `#reproductive-journey-panel-lower` → large stat value and label, unchanged from current corrected JSON. |
| journeys[1].steps[0] (testes).info[0].label / value | Daily output: ~100 M | `#reproductive-journey-panel-produce` → large stat value and label, unchanged from current corrected JSON. |
| journeys[1].steps[0] (testes).info[1].label / value | Optimal temp: ~34°C | `#reproductive-journey-panel-produce` → large stat value and label, unchanged from current corrected JSON. |
| journeys[1].steps[1] (epididymis).info[0].label / value | Length: ~6 m coiled | `#reproductive-journey-panel-mature` → large stat value and label, unchanged from current corrected JSON. |
| journeys[1].steps[1] (epididymis).info[1].label / value | Sperm storage: days–weeks | `#reproductive-journey-panel-mature` → large stat value and label, unchanged from current corrected JSON. |
| journeys[1].steps[2] (vas-deferens).info[0].label / value | Length: ~30 cm | `#reproductive-journey-panel-transport` → large stat value and label, unchanged from current corrected JSON. |
| journeys[1].steps[3] (glands-urethra).info[0].label / value | Ejaculate vol.: 2–5 mL | `#reproductive-journey-panel-glands` → large stat value and label, unchanged from current corrected JSON. |
| journeys[1].steps[3] (glands-urethra).info[1].label / value | Sperm count: ~200 M | `#reproductive-journey-panel-glands` → large stat value and label, unchanged from current corrected JSON. |

### Existing citations

No citation/source/sourceUrl field occurs in these journey records. No source URL or bibliography appears in the page-local sections inventoried below. References in Known problems are new review evidence, not citations already present in the source content.

## B. Page-local sections and artwork

Rows include headings, introductions, figure captions, selected-stage explanations and durations, trace notes, short labels, SVG text and shared artwork text. Repeated text is recorded at each source occurrence so consolidation is reviewable. Numeric animation settings and SVG coordinates are implementation data, not physiological measurements.

### Female & Male Reproductive Anatomy

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/reproductive.astro:49 / tagline | Two Anatomies | `#anatomy` tagline “Two Independent Tracks”; original distinction made explicit. |
| src/pages/reproductive.astro:50 / title | Female & Male Reproductive Anatomy | `#anatomy` title, unchanged. |
| src/pages/reproductive.astro:52 / body | Both systems share an embryonic origin and many parallel structures, but specialise around different roles in reproduction. | Native “Shared development” disclosure immediately after the unified figure; complete original paragraph. |
| src/pages/reproductive.astro:56 / panel heading | Female | Separate female / male artwork panel heading and track switch. |
| src/pages/reproductive.astro:84 / SVG label | ovary | `ReproductiveRoute` female SVG label next to its named structure: ovary. |
| src/pages/reproductive.astro:86 / SVG label | fallopian tube | `ReproductiveRoute` female SVG label next to its named structure: fallopian tube. |
| src/pages/reproductive.astro:88 / SVG label | uterus | `ReproductiveRoute` female SVG label next to its named structure: uterus. |
| src/pages/reproductive.astro:90 / SVG label | cervix | `ReproductiveRoute` female SVG label next to its named structure: cervix. |
| src/pages/reproductive.astro:92 / SVG label | vagina | `ReproductiveRoute` female SVG label next to its named structure: vagina. |
| src/pages/reproductive.astro:97 / panel heading | Male | Separate female / male artwork panel heading and track switch. |
| src/pages/reproductive.astro:98 / aria-label | Male reproductive pathway in side view | `ReproductiveRoute` male aria-label and visible “Side view · schematic”. |
| src/pages/reproductive.astro:99 / SVG label | Side view · schematic | `ReproductiveRoute` male aria-label and visible “Side view · schematic”. |
| src/pages/reproductive.astro:101 / SVG label | Bladder | `ReproductiveRoute` male SVG label / leader next to its named structure: Bladder. |
| src/pages/reproductive.astro:120 / SVG label | Vas deferens | `ReproductiveRoute` male SVG label / leader next to its named structure: Vas deferens. |
| src/pages/reproductive.astro:120 / SVG label | Seminal vesicle | `ReproductiveRoute` male SVG label / leader next to its named structure: Seminal vesicle. |
| src/pages/reproductive.astro:121 / SVG label | Prostate | `ReproductiveRoute` male SVG label / leader next to its named structure: Prostate. |
| src/pages/reproductive.astro:121 / SVG label | Epididymis | `ReproductiveRoute` male SVG label / leader next to its named structure: Epididymis. |
| src/pages/reproductive.astro:122 / SVG label | Testis | `ReproductiveRoute` male SVG label / leader next to its named structure: Testis. |
| src/pages/reproductive.astro:122 / SVG label | Urethra | `ReproductiveRoute` male SVG label / leader next to its named structure: Urethra. |
| src/pages/reproductive.astro:123 / SVG label | Dashed duct passes behind the bladder. | Male panel note “Dashed duct: behind bladder”, plus vas deferens panel short label; dashed duct preserved. |

### The Female + Male Reproductive Paths

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/reproductive.astro:136 / tagline | Two Paths | `#reproductive-journey` title and independent-track controls; duplicate Two Paths heading consolidated. |
| src/pages/reproductive.astro:136 / title | The Female + Male Reproductive Paths | `#reproductive-journey` title and independent-track controls; duplicate Two Paths heading consolidated. |
| src/pages/reproductive.astro:137 / body | The egg's monthly journey and the sperm's ~74-day journey — each system runs in parallel. | Corrected R3/R5 statements in release / produce / mature panels; ~74 days next to testes, subsequent epididymal maturation separate. Caption explicitly says there is no shared clock. |

### Relationships and retained anchors

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| Female artwork / labelled structures | Uterus with endometrium, paired tubes/fimbriae and ovaries; cervix connects to vagina. This is anatomy, not evidence that an intact egg travels to the vagina. | `ReproductiveRoute` female panel: paired ovaries / fimbriae / tubes, uterus and lining, cervix and vagina. Transport arrow only fimbriae → tube → uterus; implantation conditional. |
| Male artwork / continuity | Deferens leaves epididymis, ascends and passes behind the bladder to join the ejaculatory route. Seminal vesicle behind bladder joins the duct; urethra runs from bladder through prostate and penis. Testis lies in scrotum. Preserve the dashed-behind-bladder convention and side-view qualification. | `ReproductiveRoute` male panel: continuous sperm-duct route; deferens dashed behind bladder, seminal vesicle joins it, urethra through prostate / penis, testis within scrotum. |
| Tracks and anchors | Keep Female · Egg's Path and Male · Sperm's Path separate, with original F1–F4/M1–M4 ordering. Keep #anatomy; Two Paths currently has no id. Cycle #how/#cycle and other separate anchors stay outside this merge. | `#anatomy` + `#reproductive-journey`, two separate SVGs and independent keyboard / Play / Reset sequences. All original public anchors retained; cycle / HPG and other teaching figures stay separate. |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / current statement | Why doubtful or unclear | Source-supported correction to consider | Resolution |
|---|---|---|---|---|
| R1 | `reproductive.astro`, `cycleSegments.c-ovulation.description` and hormone Timeline ovulation detail: ~24-hour fertile window | Conflates oocyte fertilisability with the interval in which intercourse can result in conception. Sperm survival extends that interval before ovulation. | Keep oocyte lifespan separate. The prospective Wilcox study associated conception with intercourse within six days ending on estimated ovulation, not only the following 24 hours. [Wilcox, Weinberg & Baird, NEJM 1995](https://www.nejm.org/doi/full/10.1056/NEJM199512073332301). | fixed — [Incorrect; exact changes and evidence](content-fixes.md#repro-r1). |
| R2 | `reproductive.astro`, `c-follicular` label/duration and hormone Timeline: Follicular phase Days 6–13 | The ovarian follicular phase is drawn as starting after menstruation. Menstruation is an endometrial event during the early follicular phase. | Separate ovarian phases from uterine phases; follicular phase starts on the first day of menses and ends at ovulation. [Endotext: The Normal Menstrual Cycle and the Control of Ovulation](https://ncbi.nlm.nih.gov/sites/books/NBK279054/). | fixed — [Incorrect; exact changes and evidence](content-fixes.md#repro-r2). |
| R3 | `reproductive.json`, `ovary.body`: each month, one egg, around day 14; Two Paths header and cycle day-14 labels | Reads as a universal monthly route although ovulation timing varies and an ovulatory cycle is a condition of this example. One oocyte is typical rather than an absolute. | Mark day 14 as an example within a 28-day ovulatory cycle. Preserve variability rather than using the diagram as a fertility predictor. [Endotext: The Normal Menstrual Cycle and the Control of Ovulation](https://ncbi.nlm.nih.gov/sites/books/NBK279054/). | fixed — [Imprecise; exact changes and evidence](content-fixes.md#repro-r3). |
| R4 | `reproductive.json`, Female · Egg's Path, `fallopian-tube.body/tags` (~5 days), uterus → cervix-vagina ordering | Conflates an unfertilised oocyte with an embryo. Placing cervix/vagina after uterus suggests an inevitable continuous egg destination. Five-day transit needs a fertilisation/development context. | Keep anatomical stations independent of an inevitable route; distinguish oocyte lifespan, cleavage-stage embryo transport and possible implantation. [National Academies: Contraceptive Research and Development, Female Methods](https://www.ncbi.nlm.nih.gov/books/NBK232761/). | fixed — [Incorrect; exact changes and evidence](content-fixes.md#repro-r4). |
| R5 | `reproductive.astro`, Two Paths header: sperm's ~74-day journey; JSON `testes.body` and `epididymis.body` | The header applies ~74 days to the whole path although the records add an epididymal maturation interval. Start/end events differ. | Label ~74 days as testicular spermatogenesis, with subsequent epididymal maturation/transit and storage distinct. Review the fixed 2–3-week interval before using it as a clock. [The cell biology of fertilization: Gamete attachment and fusion, review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8406655/). | fixed — [Imprecise; exact changes and evidence](content-fixes.md#repro-r5). |
| R6 | `reproductive.astro`, HPG Axis header/caption and Feedback step; separate cycle LH-surge explanation | HPG feedback is described only as negative and high sex hormones shutting down upstream activity, omitting the positive-feedback phase behind the preovulatory LH surge. | Qualify the baseline negative-feedback example and retain the estradiol positive-feedback exception. [Endotext: The Normal Menstrual Cycle and the Control of Ovulation](https://ncbi.nlm.nih.gov/sites/books/NBK279054/). | fixed — [Imprecise; exact changes and evidence](content-fixes.md#repro-r6). |

## Completeness check

- 2 journey group(s), 8 complete body paragraphs, 17 individual tags and 13 info label/value pairs inventoried.
- 23 page-local text occurrences and 3 artwork/anchor obligations recorded. 82 content rows in total.
- Separate sections named in Scope remain preservation obligations for their own later work. This is a preservation ledger and targeted discrepancy review, not a claim that every uncited quantity has been independently validated.


## Batch 6 fact placement and retained figures

| Original fact | New destination |
|---|---|
| Eggs at birth; Sperm lifespan | FactTiles immediately after unified `#anatomy` |
| Cycle length | FactTiles at `#cycle` |
| Sperm / day; Spermatogenesis | FactTiles beside the separate Spermatogenesis figure |
| Chromosomes; Monthly fertility | FactTiles at `#fertilization` |
| Pregnancy | FactTiles at `#pregnancy` |

All eight values, details and existing citation fields remain intact. `ReproductiveCycle` retains the independent `#how` SyncedDiagram with all four corrected segment descriptions and trace notes. The menstrual hormone Timeline, HPG Axis (including positive-feedback exception), Spermatogenesis, Fertilisation → Implantation (“The first week after fertilisation”), contraception and pregnancy figures remain separate. Repeated overview prose is consolidated into each retained figure caption or its adjacent facts; unique details remain. The original reference photograph and credit remain; the full plate fits the phone, with all embedded labels also transcribed in a 14 px HTML key.

## New issues found

Review only; no content values were changed in Batch 6.

| ID | Inherited claim / location | Evidence and unresolved question |
|---|---|---|
| R7 | Contraception chart, labelled typical use: implant 99.95%, pills / patch / ring 91%, condoms 85%; IUD 99.8% groups products | [CDC contraception overview](https://www.cdc.gov/contraception/about/) currently lists typical-use failure rates of 0.1% for implant, 7% for pills / patch / ring, 13% for external condoms, and different rates for hormonal versus copper IUDs. The chart needs a dated source and a consistent method / product definition before any effectiveness values are revised. Original values remain visible.<br>**Resolution (2026-12-01):** Imprecise; [Round 3 repro-R7](content-fixes.md#round3-repro-r7). |
