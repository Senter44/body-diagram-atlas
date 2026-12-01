# Lymphatic–immune rollout content ledger

Step 0 inventory · 2026-12-01 · source baseline: digestive pilot commit 2b9b6c4.

Scope: **journey + Immune Response Timeline**, as agreed in Phase 2 · Round 3 and its accepted merge table. Lymph drainage/circulation, node distribution, white-cell comparison, innate/adaptive comparison, antibody drawing, organs, facts and tips remain separate. The journey is immune response, not a route taken by lymph.

Source JSON and page content are unchanged. Every row is a content obligation, not an endorsement of factual accuracy. Preserve all numbers, qualifiers, mechanisms and citations. **New destination is deliberately blank** for the owner-reviewed batch. HTML emphasis is removed below; wording is otherwise preserved.

## A. Journey inventory (src/content/systems/lymphatic-immune.json)

| Source field / identity | Original content, in full | New destination |
|---|---|---|
| journeys[0].steps[0] · identity | 01 · physical-barriers · Physical Barriers · 🛡️ |  |
| journeys[0].steps[0].body | Skin (your largest organ), mucus, stomach acid, tears, saliva — most pathogens never get past these. Skin alone blocks 99% of would-be invaders. |  |
| journeys[0].steps[0].tags[0] | Skin |  |
| journeys[0].steps[0].tags[1] | Mucus |  |
| journeys[0].steps[0].tags[2] | Acid |  |
| journeys[0].steps[0].tags[3] | Tears |  |
| journeys[0].steps[0].info[0] | Skin barrier: ~2 m² |  |
| journeys[0].steps[0].info[1] | Stomach pH: 1.5 |  |
| journeys[0].steps[1] · identity | 02 · innate-response · Innate Response — Within Minutes · 🚨 |  |
| journeys[0].steps[1].body | If a pathogen breaches the barrier, innate immune cells (neutrophils, macrophages) recognise generic "pathogen patterns" and attack within minutes. Inflammation, fever, swelling. |  |
| journeys[0].steps[1].tags[0] | Neutrophils |  |
| journeys[0].steps[1].tags[1] | Macrophages |  |
| journeys[0].steps[1].tags[2] | Inflammation |  |
| journeys[0].steps[1].tags[3] | Non-specific |  |
| journeys[0].steps[1].info[0] | Response time: minutes |  |
| journeys[0].steps[1].info[1] | Memory: None |  |
| journeys[0].steps[2] · identity | 03 · antigen-presentation · Antigen Presentation · 🎯 |  |
| journeys[0].steps[2].body | Dendritic cells gulp the pathogen and carry pieces (antigens) to lymph nodes, where they display them to T cells. |  |
| journeys[0].steps[2].tags[0] | Dendritic cells |  |
| journeys[0].steps[2].tags[1] | Antigen display |  |
| journeys[0].steps[2].tags[2] | Lymph nodes |  |
| journeys[0].steps[2].info[0] | Travel time: hours |  |
| journeys[0].steps[2].info[1] | Antigens: unique to pathogen |  |
| journeys[0].steps[3] · identity | 04 · adaptive-response · Adaptive Response — Specific Strike · 🧬 |  |
| journeys[0].steps[3].body | T cells that match the antigen multiply and coordinate the attack. B cells produce antibodies targeting the specific pathogen. Takes ~1 week first time. |  |
| journeys[0].steps[3].tags[0] | T cells |  |
| journeys[0].steps[3].tags[1] | B cells |  |
| journeys[0].steps[3].tags[2] | Antibodies |  |
| journeys[0].steps[3].tags[3] | Specific |  |
| journeys[0].steps[3].info[0] | First exposure: ~7–14 days |  |
| journeys[0].steps[3].info[1] | Antibody types: 5 |  |
| journeys[0].steps[4] · identity | 05 · memory-cells · Memory Cells · 🧠 |  |
| journeys[0].steps[4].body | After the threat clears, some T and B cells become memory cells. Next exposure to the same pathogen — response is faster (hours) and stronger. This is how vaccines work. |  |
| journeys[0].steps[4].tags[0] | Memory cells |  |
| journeys[0].steps[4].tags[1] | Lifelong protection |  |
| journeys[0].steps[4].tags[2] | Vaccination |  |
| journeys[0].steps[4].info[0] | Second response: hours |  |
| journeys[0].steps[4].info[1] | Duration: years–life |  |

## B. Page-local inventory

All locations below refer to src/pages/lymphatic-immune.astro. Textual labels and captions are listed separately from artwork relationships; pixel coordinates and colour values are layout, not scientific measurements.

### Journey header

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/lymphatic-immune.astro:49 · tagline | Defense in Depth |  |
| src/pages/lymphatic-immune.astro:49 · title | The Five-Stage Defense |  |
| src/pages/lymphatic-immune.astro:50 · body | Your immune system doesn't have one strategy — it has five overlapping layers, from passive barriers to lifelong memory. |  |

### Immune Response Timeline

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/lymphatic-immune.astro:271 · tagline | Day by Day |  |
| src/pages/lymphatic-immune.astro:271 · title | Immune Response Timeline |  |
| src/pages/lymphatic-immune.astro:272 · body | A typical primary infection — say flu. Innate peaks first; adaptive takes ~7 days to ramp up; memory persists for years. |  |
| src/pages/lymphatic-immune.astro:274 · title | Primary infection — 21 days |  |
| src/pages/lymphatic-immune.astro:275 · caption | Innate response is immediate but capped. Adaptive arrives late but precisely. Memory forms in the final week. |  |
| src/pages/lymphatic-immune.astro:276 · startLabel | Day 0 — exposure |  |
| src/pages/lymphatic-immune.astro:277 · totalLabel | Day 21 — recovery |  |
| src/pages/lymphatic-immune.astro:279 · record | label: Innate Response; anchor: Day 0–5; detail: Fast, generic — neutrophils + macrophages + inflammation. Symptoms peak.; relative strip width: 5 |  |
| src/pages/lymphatic-immune.astro:280 · record | label: Antigen Presentation; anchor: Day 3–5; detail: Dendritic cells travel to lymph nodes, display antigens to T cells.; relative strip width: 2 |  |
| src/pages/lymphatic-immune.astro:281 · record | label: Adaptive Activation; anchor: Day 5–10; detail: T and B cells specific to this antigen clone and arm. First antibodies appear ~Day 7.; relative strip width: 5 |  |
| src/pages/lymphatic-immune.astro:282 · record | label: Adaptive Peak; anchor: Day 10–14; detail: Antibody flood, infected cells killed by cytotoxic T cells. Pathogen cleared.; relative strip width: 5 |  |
| src/pages/lymphatic-immune.astro:283 · record | label: Memory Formation; anchor: Day 14–21+; detail: Most cells die. A small fraction become memory T/B cells — protection for years.; relative strip width: 4 |  |
| src/pages/lymphatic-immune.astro:286 · record | name: Fever; description: Peaks early; clears with infection |  |
| src/pages/lymphatic-immune.astro:287 · record | name: Antibodies; description: Detectable ~Day 7 |  |
| src/pages/lymphatic-immune.astro:288 · record | name: Memory cells; description: Persist for years |  |

### Artwork relationships and source citations

| Source | Meaning / obligation | New destination |
|---|---|---|
| Timeline phase widths / overlap | Weights 5, 2, 5, 5, 4 sum to 21. The actual labels overlap (Day 0–5 and Day 3–5), while Timeline renders adjacent bands. Preserve overlapping processes and distinguish an illustrative 21-day example from a universal recovery time. | |
| Citations in inventoried journeys / page-local merge sections | No citation or sourceUrl fields/links occur in these source sections. Research links below are new review evidence, not existing page citations. |  |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / inherited statement | Why it is doubtful | Evidence and correction to consider | Resolution |
|---|---|---|---|---|
| L1 | `lymphatic-immune.json`, physical-barriers body: “Skin alone blocks 99% of would-be invaders” | No source, denominator, exposure type or measurement supports a universal 99%. Epithelial barriers are effective, but effectiveness is not one fixed percentage across pathogens and entry routes. | Retain qualitative barrier protection unless an appropriately scoped empirical source is supplied. [Janeway et al., The course of the adaptive response to infection](https://www.ncbi.nlm.nih.gov/sites/books/NBK27125/) states that the proportion of infections handled by innate mechanisms is unknown. This supports removing unjustified precision; it does not establish a replacement percentage. | fixed — [Unresolvable; exact changes and evidence](content-fixes.md#l1). |
| L2 | Innate-response `info[1]`: “Memory: None” | This is an absolute contrast that excludes trained innate immunity. It can teach the conventional adaptive-memory distinction only if qualified. | Distinguish antigen-specific adaptive memory from innate training instead of asserting no possible memory. [Netea et al., Defining trained immunity and its role in health and disease (2020)](https://pubmed.ncbi.nlm.nih.gov/32132681/) reviews enhanced innate responses after earlier exposure and their epigenetic/metabolic basis. | fixed — [Incorrect; exact changes and evidence](content-fixes.md#l2). |
| L3 | `#timeline`: “Primary infection — 21 days”, recovery at day 21, adjacent phase widths; caption puts memory formation only in final week; antigen presentation “Day 3–5” versus journey travel “hours” | A generic primary infection has no fixed 21-day recovery. Time to travel is not the same as the onset/duration of antigen presentation. Existing day bands overlap even though the strip renders them sequentially; exclusive start/stop times and delayed-only memory are too rigid. | Label a chosen illustrative infection and show overlapping bands with approximate windows; separate travel time from response timing. [Janeway et al., adaptive response course](https://www.ncbi.nlm.nih.gov/sites/books/NBK27125/) describes innate recruitment, antigen presentation and expanding adaptive responses as interacting events; [Introduction to the Immune Response](https://pmc.ncbi.nlm.nih.gov/articles/PMC7184560/) distinguishes early phases from the later clonal response. Neither validates the exact universal day labels. | fixed — [Imprecise; exact changes and evidence](content-fixes.md#l3). |
| L4 | Memory-cell tag “Lifelong protection”, info “years–life”, body “hours”; journey header “lifelong memory”; timeline “protection for years” | Persistence of memory cells, antibody levels, response speed and effective protection are different endpoints. They vary with pathogen, antigen and person; memory does not guarantee lifelong protection against reinfection. | Qualify duration and speed, and distinguish immune memory from guaranteed protection. [Amanna et al., Duration of Humoral Immunity to Common Viral and Vaccine Antigens (2007)](https://www.nejm.org/doi/abs/10.1056/NEJMoa066092) measured different antibody persistence across antigens; [Antia et al., Heterogeneity and longevity of antibody memory (2018)](https://journals.plos.org/plosbiology/article?id=10.1371%2Fjournal.pbio.2006601) distinguishes protective thresholds and individual variation. | fixed — [Imprecise; exact changes and evidence](content-fixes.md#l4). |

## Completeness check

Inventoried 1 journey group(s), 5 stations (38 journey rows), every body paragraph, every tag and every info label/value; 18 page-local text rows. Page coverage: Journey header; Immune Response Timeline. All new-destination cells remain empty.
