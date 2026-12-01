# Circulatory rollout content ledger

Step 0 inventory · 2026-12-01 · source baseline: digestive pilot commit 2b9b6c4.

Scope: **journey + Pulmonary vs Systemic Circulation**, as agreed in Phase 2 · Round 3 and its accepted merge table. ECG, heart cross-section, vessel hierarchy, blood composition, organs, facts and tips remain separate.

Source JSON and page content are unchanged. Every row is a content obligation, not an endorsement of factual accuracy. Preserve all numbers, qualifiers, mechanisms and citations. **New destination is deliberately blank** for the owner-reviewed batch. HTML emphasis is removed below; wording is otherwise preserved.

## A. Journey inventory (src/content/systems/circulatory.json)

| Source field / identity | Original content, in full | New destination |
|---|---|---|
| journeys[0].steps[0] · identity | 01 · right-atrium · Right Atrium — Deoxygenated Return · 🟦 |  |
| journeys[0].steps[0].body | Blood returning from the body (low in O₂, high in CO₂) enters the right atrium via the superior and inferior vena cava. Pressure here is the lowest in the heart. |  |
| journeys[0].steps[0].tags[0] | SA node lives here |  |
| journeys[0].steps[0].tags[1] | Pacemaker |  |
| journeys[0].steps[0].tags[2] | Low pressure |  |
| journeys[0].steps[0].info[0] | Source: Vena cavae |  |
| journeys[0].steps[0].info[1] | O₂ saturation: ~75% |  |
| journeys[0].steps[0].info[2] | Pressure: 0–5 mmHg |  |
| journeys[0].steps[1] · identity | 02 · right-ventricle · Right Ventricle — Pump to the Lungs · ⬇️ |  |
| journeys[0].steps[1].body | Through the tricuspid valve, blood enters the right ventricle. A muscular contraction pushes it through the pulmonary valve toward the lungs. |  |
| journeys[0].steps[1].tags[0] | Tricuspid valve |  |
| journeys[0].steps[1].tags[1] | Pulmonary valve |  |
| journeys[0].steps[1].tags[2] | Thin wall |  |
| journeys[0].steps[1].info[0] | Pumps to: Pulmonary artery |  |
| journeys[0].steps[1].info[1] | Output: ~70 mL/beat |  |
| journeys[0].steps[1].info[2] | Pressure: 15–25 mmHg |  |
| journeys[0].steps[2] · identity | 03 · lungs · Lungs — Gas Exchange · 🫁 |  |
| journeys[0].steps[2].body | In the pulmonary capillaries surrounding 480 million alveoli, blood drops CO₂ and picks up O₂. Now bright red and oxygenated, it returns via four pulmonary veins. |  |
| journeys[0].steps[2].tags[0] | 480 M alveoli |  |
| journeys[0].steps[2].tags[1] | Pulmonary circulation |  |
| journeys[0].steps[2].tags[2] | Gas exchange |  |
| journeys[0].steps[2].info[0] | Capillary length: ~1500 km |  |
| journeys[0].steps[2].info[1] | Diffusion time: <0.3 sec |  |
| journeys[0].steps[2].info[2] | O₂ gain: 75% → 98% |  |
| journeys[0].steps[3] · identity | 04 · left-atrium · Left Atrium — Oxygenated Return · 🟥 |  |
| journeys[0].steps[3].body | Bright red blood arrives back at the heart through four pulmonary veins, filling the left atrium. |  |
| journeys[0].steps[3].tags[0] | 4 pulmonary veins |  |
| journeys[0].steps[3].tags[1] | Mitral valve |  |
| journeys[0].steps[3].tags[2] | High O₂ |  |
| journeys[0].steps[3].info[0] | Source: Pulmonary veins |  |
| journeys[0].steps[3].info[1] | O₂ saturation: ~98% |  |
| journeys[0].steps[3].info[2] | Pressure: 8–12 mmHg |  |
| journeys[0].steps[4] · identity | 05 · left-ventricle · Left Ventricle — The Power Pump · ❤️ |  |
| journeys[0].steps[4].body | The thickest, strongest chamber. With ~3× the wall thickness of the right ventricle, it ejects blood through the aortic valve into the aorta, sending it to every corner of the body. |  |
| journeys[0].steps[4].tags[0] | Strongest chamber |  |
| journeys[0].steps[4].tags[1] | Aortic valve |  |
| journeys[0].steps[4].tags[2] | High pressure |  |
| journeys[0].steps[4].info[0] | Pumps to: Aorta |  |
| journeys[0].steps[4].info[1] | Output: 5 L/min at rest |  |
| journeys[0].steps[4].info[2] | Pressure: 120/80 mmHg |  |
| journeys[0].steps[5] · identity | 06 · systemic-circulation · Systemic Circulation — Every Cell · 🌐 |  |
| journeys[0].steps[5].body | From the aorta, blood branches through arteries → arterioles → capillaries. Here it delivers O₂ and nutrients, collects CO₂ and waste, then returns through venules → veins → back to the right atrium. |  |
| journeys[0].steps[5].tags[0] | 100,000 km vessels |  |
| journeys[0].steps[5].tags[1] | Capillaries 1 cell thick |  |
| journeys[0].steps[5].tags[2] | Closes the loop |  |
| journeys[0].steps[5].info[0] | Total vessels: 100,000 km |  |
| journeys[0].steps[5].info[1] | Capillary count: ~10 billion |  |
| journeys[0].steps[5].info[2] | Loop time: ~60 sec at rest |  |

## B. Page-local inventory

All locations below refer to src/pages/circulatory.astro. Textual labels and captions are listed separately from artwork relationships; pixel coordinates and colour values are layout, not scientific measurements.

### Journey header

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/circulatory.astro:50 · tagline | The Loop |  |
| src/pages/circulatory.astro:51 · title | Blood's One-Minute Circuit Around You |  |
| src/pages/circulatory.astro:53 · body | A drop of blood completes the full loop in about 60 seconds at rest. Here's the path it takes. |  |

### Pulmonary vs Systemic Circulation

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/circulatory.astro:305 · tagline | Two Loops, One Pump |  |
| src/pages/circulatory.astro:306 · title | Pulmonary vs Systemic Circulation |  |
| src/pages/circulatory.astro:308 · body | The heart pumps two loops in parallel. The right side handles the short, low-pressure trip to the lungs. The left side handles the long, high-pressure trip to the whole body. |  |
| src/pages/circulatory.astro:311 · aria-label | Blood travels from right ventricle to lungs, left atrium, left ventricle, body and right atrium |  |
| src/pages/circulatory.astro:314 · text text | Lungs |  |
| src/pages/circulatory.astro:315 · text text | CO₂ out · O₂ in |  |
| src/pages/circulatory.astro:318 · text text | Right atrium |  |
| src/pages/circulatory.astro:319 · text text | Right ventricle |  |
| src/pages/circulatory.astro:320 · text text | Left atrium |  |
| src/pages/circulatory.astro:321 · text text | Left ventricle |  |
| src/pages/circulatory.astro:325 · text text | Body tissues |  |
| src/pages/circulatory.astro:331 · text text | Pulmonary arteries |  |
| src/pages/circulatory.astro:332 · text text | Pulmonary veins |  |
| src/pages/circulatory.astro:333 · text text | Venae cavae |  |
| src/pages/circulatory.astro:334 · text text | Aorta |  |
| src/pages/circulatory.astro:335 · text text | Pulmonary circulation |  |
| src/pages/circulatory.astro:336 · text text | Systemic circulation |  |

### Artwork relationships and source citations

| Source | Meaning / obligation | New destination |
|---|---|---|
| Pulmonary vs Systemic SVG | Right atrium → right ventricle → pulmonary arteries → lungs → pulmonary veins → left atrium → left ventricle → aorta → body tissues → venae cavae → right atrium. Blue/red distinguish relatively deoxygenated/oxygenated blood; the circuits are visibly connected. | |
| Citations in inventoried journeys / page-local merge sections | No citation or sourceUrl fields/links occur in these source sections. Research links below are new review evidence, not existing page citations. |  |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / inherited statement | Why it is doubtful | Evidence and correction to consider | Resolution |
|---|---|---|---|---|
| C1 | `circulatory.astro`, Pulmonary vs Systemic header: “two loops in parallel” | The adult pulmonary and systemic circuits are connected in series. The drawing itself connects them, so its wording conflicts with its topology. Parallel flow applies to many systemic organ beds, not the two named circuits. | Describe the two connected circuits in series. [Naeije & Badagliacca, The right ventricle and pulmonary circulation: basic concepts (2010)](https://pubmed.ncbi.nlm.nih.gov/20089229/) explicitly identifies their series relationship and the shared cardiac output. | fixed — [Incorrect; exact changes and evidence](content-fixes.md#c1). |
| C2 | `circulatory.json`, `journeys[0].steps[4].info[2]`: left-ventricle “Pressure: 120/80 mmHg”; right-ventricle pressure elsewhere is an unlabeled 15–25 mmHg | 120/80 usually represents arterial systolic/diastolic pressure, not the LV pressure throughout the cycle. Chamber pressure and arterial pressure need separate labels; the RV range also needs a systolic qualifier. | Label site and phase explicitly; do not place arterial diastolic pressure in an LV chamber stat. [Cardiovascular and Pulmonary Physical Therapy, chapter 5](https://accessphysiotherapy.mhmedical.com/content.aspx?bookid=456&sectionid=39695847) distinguishes ventricular pump pressures (illustratively 120/0 and 25/0) from arterial pressures. Exact replacement values remain an editorial decision. | fixed — [Incorrect; exact changes and evidence](content-fixes.md#c2). |
| C3 | `circulatory.json`, systemic-circulation tags/info: unqualified “100,000 km”; compare `facts[4]` qualification | The same page presents the number as definite in its journey but calls it an inflated, debated historic estimate in its sourced fact record. A merged figure must carry the qualification with the headline number. | Preserve the existing uncertainty and citation rather than promote 100,000 km to a measured total. [Poole et al., August Krogh: Muscle capillary function and oxygen delivery (2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7867635/) explains the extraordinary muscle mass and excessive capillary density behind the estimate; it does not establish a replacement whole-body total. | fixed — [Unresolvable; exact changes and evidence](content-fixes.md#c3). |

## Completeness check

Inventoried 1 journey group(s), 6 stations (48 journey rows), every body paragraph, every tag and every info label/value; 20 page-local text rows. Page coverage: Journey header; Pulmonary vs Systemic Circulation. All new-destination cells remain empty.
