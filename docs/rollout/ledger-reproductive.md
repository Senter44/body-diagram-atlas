# Reproductive rollout content ledger

Created 2026-12-01 for Step 0. Source JSON is unchanged. All New destination cells are deliberately empty for the later batch. Every source number, qualifier, tag and mechanism remains an obligation even when repeated elsewhere.

Scope: Two Anatomies + Two Paths, preserving two independent panels/tracks. The menstrual anatomy cycle and hormone timeline, HPG axis, spermatogenesis, fertilisation/implantation, contraception and pregnancy views remain separate; selected cycle/fertility conflicts are reviewed below without expanding the merge.

## A. Journey inventory

Source: `src/content/systems/reproductive.json`. Body paragraphs retain the complete wording; only HTML emphasis tags are removed for this table. Step identities, track labels and original ordering are preserved.

### Identity and titles

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].track | Female · Egg's Path |  |
| journeys[0].steps[0] (ovary).id / num / title | ovary / F1 / Ovary — Egg Released |  |
| journeys[0].steps[0] (ovary).emoji (presentation marker) | 🌸 |  |
| journeys[0].steps[1] (fallopian-tube).id / num / title | fallopian-tube / F2 / Fallopian Tube — Transport |  |
| journeys[0].steps[1] (fallopian-tube).emoji (presentation marker) | ➰ |  |
| journeys[0].steps[2] (uterus).id / num / title | uterus / F3 / Uterus — The Nest |  |
| journeys[0].steps[2] (uterus).emoji (presentation marker) | 🏠 |  |
| journeys[0].steps[3] (cervix-vagina).id / num / title | cervix-vagina / F4 / Cervix → Vagina |  |
| journeys[0].steps[3] (cervix-vagina).emoji (presentation marker) | ⬇️ |  |
| journeys[1].track | Male · Sperm's Path |  |
| journeys[1].steps[0] (testes).id / num / title | testes / M1 / Testes — Sperm Production |  |
| journeys[1].steps[0] (testes).emoji (presentation marker) | 🥚 |  |
| journeys[1].steps[1] (epididymis).id / num / title | epididymis / M2 / Epididymis — Maturation |  |
| journeys[1].steps[1] (epididymis).emoji (presentation marker) | 🌀 |  |
| journeys[1].steps[2] (vas-deferens).id / num / title | vas-deferens / M3 / Vas Deferens — The Highway |  |
| journeys[1].steps[2] (vas-deferens).emoji (presentation marker) | 📏 |  |
| journeys[1].steps[3] (glands-urethra).id / num / title | glands-urethra / M4 / Glands → Urethra |  |
| journeys[1].steps[3] (glands-urethra).emoji (presentation marker) | 💧 |  |

### Every body fact, number, qualification and mechanism

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (ovary).body | Each month an ovary releases one mature egg (oocyte) during ovulation — around day 14 of the cycle. The egg lives ~24 hours. |  |
| journeys[0].steps[1] (fallopian-tube).body | The fimbriae of the fallopian tube sweep the egg in. Cilia and muscular contractions move it slowly toward the uterus over ~5 days. |  |
| journeys[0].steps[2] (uterus).body | A muscular organ the size of a pear (non-pregnant), 7 cm long. Its inner lining (endometrium) thickens each month to receive a fertilised egg. |  |
| journeys[0].steps[3] (cervix-vagina).body | The cervix is the gateway. Its mucus changes through the cycle: thick most days, thin and stretchy around ovulation (more passable to sperm). |  |
| journeys[1].steps[0] (testes).body | Two testes housed in the scrotum (outside body cavity, 2°C cooler). Produce ~1500 sperm per second through spermatogenesis, which takes ~74 days per sperm. |  |
| journeys[1].steps[1] (epididymis).body | A 6-metre coiled tube on the back of each testis where sperm mature for 2–3 weeks, gaining the ability to swim and fertilise. |  |
| journeys[1].steps[2] (vas-deferens).body | A 30 cm muscular tube that transports sperm from epididymis up to the urethra during ejaculation. Cut here for a vasectomy. |  |
| journeys[1].steps[3] (glands-urethra).body | Three glands (seminal vesicles, prostate, bulbourethral) add fluids that nourish and protect sperm — making semen. Final exit through the urethra. |  |

### Tags (one row per tag)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (ovary).tags[0] | Ovulation |  |
| journeys[0].steps[0] (ovary).tags[1] | ~24h egg lifespan |  |
| journeys[0].steps[1] (fallopian-tube).tags[0] | Fimbriae |  |
| journeys[0].steps[1] (fallopian-tube).tags[1] | Cilia |  |
| journeys[0].steps[1] (fallopian-tube).tags[2] | 5-day transit |  |
| journeys[0].steps[2] (uterus).tags[0] | Endometrium |  |
| journeys[0].steps[2] (uterus).tags[1] | 7 cm |  |
| journeys[0].steps[3] (cervix-vagina).tags[0] | Cervical mucus |  |
| journeys[0].steps[3] (cervix-vagina).tags[1] | Cycle-dependent |  |
| journeys[1].steps[0] (testes).tags[0] | 1500/sec |  |
| journeys[1].steps[0] (testes).tags[1] | 74 days/sperm |  |
| journeys[1].steps[1] (epididymis).tags[0] | Maturation |  |
| journeys[1].steps[1] (epididymis).tags[1] | Storage |  |
| journeys[1].steps[2] (vas-deferens).tags[0] | Vasectomy site |  |
| journeys[1].steps[2] (vas-deferens).tags[1] | 30 cm |  |
| journeys[1].steps[3] (glands-urethra).tags[0] | Seminal vesicles |  |
| journeys[1].steps[3] (glands-urethra).tags[1] | Prostate |  |

### Info stats (one row per label/value pair)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (ovary).info[0].label / value | Total eggs at birth: ~1 M |  |
| journeys[0].steps[0] (ovary).info[1].label / value | Released per cycle: 1 |  |
| journeys[0].steps[1] (fallopian-tube).info[0].label / value | Length: ~10 cm |  |
| journeys[0].steps[2] (uterus).info[0].label / value | Capacity (pregnant): up to 5 L |  |
| journeys[0].steps[3] (cervix-vagina).info[0].label / value | Cervix length: ~3 cm |  |
| journeys[0].steps[3] (cervix-vagina).info[1].label / value | Vagina length: ~10 cm |  |
| journeys[1].steps[0] (testes).info[0].label / value | Daily output: ~100 M |  |
| journeys[1].steps[0] (testes).info[1].label / value | Optimal temp: ~34°C |  |
| journeys[1].steps[1] (epididymis).info[0].label / value | Length: ~6 m coiled |  |
| journeys[1].steps[1] (epididymis).info[1].label / value | Sperm storage: days–weeks |  |
| journeys[1].steps[2] (vas-deferens).info[0].label / value | Length: ~30 cm |  |
| journeys[1].steps[3] (glands-urethra).info[0].label / value | Ejaculate vol.: 2–5 mL |  |
| journeys[1].steps[3] (glands-urethra).info[1].label / value | Sperm count: ~200 M |  |

### Existing citations

No citation/source/sourceUrl field occurs in these journey records. No source URL or bibliography appears in the page-local sections inventoried below. References in Known problems are new review evidence, not citations already present in the source content.

## B. Page-local sections and artwork

Rows include headings, introductions, figure captions, selected-stage explanations and durations, trace notes, short labels, SVG text and shared artwork text. Repeated text is recorded at each source occurrence so consolidation is reviewable. Numeric animation settings and SVG coordinates are implementation data, not physiological measurements.

### Female & Male Reproductive Anatomy

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/reproductive.astro:49 / tagline | Two Anatomies |  |
| src/pages/reproductive.astro:50 / title | Female & Male Reproductive Anatomy |  |
| src/pages/reproductive.astro:52 / body | Both systems share an embryonic origin and many parallel structures, but specialise around different roles in reproduction. |  |
| src/pages/reproductive.astro:56 / panel heading | Female |  |
| src/pages/reproductive.astro:84 / SVG label | ovary |  |
| src/pages/reproductive.astro:86 / SVG label | fallopian tube |  |
| src/pages/reproductive.astro:88 / SVG label | uterus |  |
| src/pages/reproductive.astro:90 / SVG label | cervix |  |
| src/pages/reproductive.astro:92 / SVG label | vagina |  |
| src/pages/reproductive.astro:97 / panel heading | Male |  |
| src/pages/reproductive.astro:98 / aria-label | Male reproductive pathway in side view |  |
| src/pages/reproductive.astro:99 / SVG label | Side view · schematic |  |
| src/pages/reproductive.astro:101 / SVG label | Bladder |  |
| src/pages/reproductive.astro:120 / SVG label | Vas deferens |  |
| src/pages/reproductive.astro:120 / SVG label | Seminal vesicle |  |
| src/pages/reproductive.astro:121 / SVG label | Prostate |  |
| src/pages/reproductive.astro:121 / SVG label | Epididymis |  |
| src/pages/reproductive.astro:122 / SVG label | Testis |  |
| src/pages/reproductive.astro:122 / SVG label | Urethra |  |
| src/pages/reproductive.astro:123 / SVG label | Dashed duct passes behind the bladder. |  |

### The Female + Male Reproductive Paths

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/reproductive.astro:136 / tagline | Two Paths |  |
| src/pages/reproductive.astro:136 / title | The Female + Male Reproductive Paths |  |
| src/pages/reproductive.astro:137 / body | The egg's monthly journey and the sperm's ~74-day journey — each system runs in parallel. |  |

### Relationships and retained anchors

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| Female artwork / labelled structures | Uterus with endometrium, paired tubes/fimbriae and ovaries; cervix connects to vagina. This is anatomy, not evidence that an intact egg travels to the vagina. |  |
| Male artwork / continuity | Deferens leaves epididymis, ascends and passes behind the bladder to join the ejaculatory route. Seminal vesicle behind bladder joins the duct; urethra runs from bladder through prostate and penis. Testis lies in scrotum. Preserve the dashed-behind-bladder convention and side-view qualification. |  |
| Tracks and anchors | Keep Female · Egg's Path and Male · Sperm's Path separate, with original F1–F4/M1–M4 ordering. Keep #anatomy; Two Paths currently has no id. Cycle #how/#cycle and other separate anchors stay outside this merge. |  |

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
