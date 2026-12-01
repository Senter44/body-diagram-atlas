# Circulatory rollout content ledger

Step 0 inventory · 2026-12-01 · source baseline: digestive pilot commit 2b9b6c4.

Scope: **journey + Pulmonary vs Systemic Circulation**, as agreed in Phase 2 · Round 3 and its accepted merge table. ECG, heart cross-section, vessel hierarchy, blood composition, organs, facts and tips remain separate.

The original inventory below is a historical snapshot. Batch 4 keeps the current `381caa8` JSON unchanged and records its new presentation destinations. Every row is a content obligation, not an endorsement of factual accuracy. Preserve all numbers, qualifiers, mechanisms and citations. **New destination is completed for Batch 4.** Resolved Step 0 claims use the corrected `381caa8` content; historical wording is not reintroduced. HTML emphasis is removed below; wording is otherwise preserved.

## A. Journey inventory (src/content/systems/circulatory.json)

| Source field / identity | Original content, in full | New destination |
|---|---|---|
| journeys[0].steps[0] · identity | 01 · right-atrium · Right Atrium — Deoxygenated Return · 🟦 | `#circulatory-journey-marker-receive-right` + `#circulatory-journey-panel-receive-right` heading; source step mapped exactly once. |
| journeys[0].steps[0].body | Blood returning from the body (low in O₂, high in CO₂) enters the right atrium via the superior and inferior vena cava. Pressure here is the lowest in the heart. | `#circulatory-journey-panel-receive-right` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[0].tags[0] | SA node lives here | `#circulatory-journey-panel-receive-right` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[0].tags[1] | Pacemaker | `#circulatory-journey-panel-receive-right` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[0].tags[2] | Low pressure | `#circulatory-journey-panel-receive-right` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[0].info[0] | Source: Vena cavae | `#circulatory-journey-panel-receive-right` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[0].info[1] | O₂ saturation: ~75% | `#circulatory-journey-panel-receive-right` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[0].info[2] | Pressure: 0–5 mmHg | `#circulatory-journey-panel-receive-right` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[1] · identity | 02 · right-ventricle · Right Ventricle — Pump to the Lungs · ⬇️ | `#circulatory-journey-marker-pump-lungs` + `#circulatory-journey-panel-pump-lungs` heading; source step mapped exactly once. |
| journeys[0].steps[1].body | Through the tricuspid valve, blood enters the right ventricle. A muscular contraction pushes it through the pulmonary valve toward the lungs. | `#circulatory-journey-panel-pump-lungs` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[1].tags[0] | Tricuspid valve | `#circulatory-journey-panel-pump-lungs` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[1].tags[1] | Pulmonary valve | `#circulatory-journey-panel-pump-lungs` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[1].tags[2] | Thin wall | `#circulatory-journey-panel-pump-lungs` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[1].info[0] | Pumps to: Pulmonary artery | `#circulatory-journey-panel-pump-lungs` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[1].info[1] | Output: ~70 mL/beat | `#circulatory-journey-panel-pump-lungs` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[1].info[2] | Pressure: 15–25 mmHg | `#circulatory-journey-panel-pump-lungs` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[2] · identity | 03 · lungs · Lungs — Gas Exchange · 🫁 | `#circulatory-journey-marker-exchange-lungs` + `#circulatory-journey-panel-exchange-lungs` heading; source step mapped exactly once. |
| journeys[0].steps[2].body | In the pulmonary capillaries surrounding 480 million alveoli, blood drops CO₂ and picks up O₂. Now bright red and oxygenated, it returns via four pulmonary veins. | `#circulatory-journey-panel-exchange-lungs` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[2].tags[0] | 480 M alveoli | `#circulatory-journey-panel-exchange-lungs` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[2].tags[1] | Pulmonary circulation | `#circulatory-journey-panel-exchange-lungs` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[2].tags[2] | Gas exchange | `#circulatory-journey-panel-exchange-lungs` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[2].info[0] | Capillary length: ~1500 km | `#circulatory-journey-panel-exchange-lungs` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[2].info[1] | Diffusion time: <0.3 sec | `#circulatory-journey-panel-exchange-lungs` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[2].info[2] | O₂ gain: 75% → 98% | `#circulatory-journey-panel-exchange-lungs` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[3] · identity | 04 · left-atrium · Left Atrium — Oxygenated Return · 🟥 | `#circulatory-journey-marker-receive-left` + `#circulatory-journey-panel-receive-left` heading; source step mapped exactly once. |
| journeys[0].steps[3].body | Bright red blood arrives back at the heart through four pulmonary veins, filling the left atrium. | `#circulatory-journey-panel-receive-left` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[3].tags[0] | 4 pulmonary veins | `#circulatory-journey-panel-receive-left` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[3].tags[1] | Mitral valve | `#circulatory-journey-panel-receive-left` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[3].tags[2] | High O₂ | `#circulatory-journey-panel-receive-left` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[3].info[0] | Source: Pulmonary veins | `#circulatory-journey-panel-receive-left` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[3].info[1] | O₂ saturation: ~98% | `#circulatory-journey-panel-receive-left` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[3].info[2] | Pressure: 8–12 mmHg | `#circulatory-journey-panel-receive-left` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[4] · identity | 05 · left-ventricle · Left Ventricle — The Power Pump · ❤️ | `#circulatory-journey-marker-pump-body` + `#circulatory-journey-panel-pump-body` heading; source step mapped exactly once. |
| journeys[0].steps[4].body | The thickest, strongest chamber. With ~3× the wall thickness of the right ventricle, it ejects blood through the aortic valve into the aorta, sending it to every corner of the body. | `#circulatory-journey-panel-pump-body` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[4].tags[0] | Strongest chamber | `#circulatory-journey-panel-pump-body` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[4].tags[1] | Aortic valve | `#circulatory-journey-panel-pump-body` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[4].tags[2] | High pressure | `#circulatory-journey-panel-pump-body` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[4].info[0] | Pumps to: Aorta | `#circulatory-journey-panel-pump-body` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[4].info[1] | Output: 5 L/min at rest | `#circulatory-journey-panel-pump-body` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[4].info[2] | Pressure: 120/80 mmHg | `#circulatory-journey-panel-pump-body` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[5] · identity | 06 · systemic-circulation · Systemic Circulation — Every Cell · 🌐 | `#circulatory-journey-marker-exchange-body` + `#circulatory-journey-panel-exchange-body` heading; source step mapped exactly once. |
| journeys[0].steps[5].body | From the aorta, blood branches through arteries → arterioles → capillaries. Here it delivers O₂ and nutrients, collects CO₂ and waste, then returns through venules → veins → back to the right atrium. | `#circulatory-journey-panel-exchange-body` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[5].tags[0] | 100,000 km vessels | `#circulatory-journey-panel-exchange-body` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[5].tags[1] | Capillaries 1 cell thick | `#circulatory-journey-panel-exchange-body` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[5].tags[2] | Closes the loop | `#circulatory-journey-panel-exchange-body` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[5].info[0] | Total vessels: 100,000 km | `#circulatory-journey-panel-exchange-body` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[5].info[1] | Capillary count: ~10 billion | `#circulatory-journey-panel-exchange-body` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[5].info[2] | Loop time: ~60 sec at rest | `#circulatory-journey-panel-exchange-body` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |

## B. Page-local inventory

All locations below refer to src/pages/circulatory.astro. Textual labels and captions are listed separately from artwork relationships; pixel coordinates and colour values are layout, not scientific measurements.

### Journey header

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/circulatory.astro:50 · tagline | The Loop | `#journey` SectionHeader title/tagline; the original about-60-seconds sentence remains immediately below JourneyMap. |
| src/pages/circulatory.astro:51 · title | Blood's One-Minute Circuit Around You | `#journey` SectionHeader title/tagline; the original about-60-seconds sentence remains immediately below JourneyMap. |
| src/pages/circulatory.astro:53 · body | A drop of blood completes the full loop in about 60 seconds at rest. Here's the path it takes. | `#journey` SectionHeader title/tagline; the original about-60-seconds sentence remains immediately below JourneyMap. |

### Pulmonary vs Systemic Circulation

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/circulatory.astro:305 · tagline | Two Loops, One Pump | `#circulatory-journey` title/caption and one connected heart express Two Loops, One Pump without a duplicate section. |
| src/pages/circulatory.astro:306 · title | Pulmonary vs Systemic Circulation | `#circulatory-journey` figure title: Pulmonary vs Systemic Circulation. |
| src/pages/circulatory.astro:308 · body | The heart pumps two loops in parallel. The right side handles the short, low-pressure trip to the lungs. The left side handles the long, high-pressure trip to the whole body. | `#circulatory-journey` caption says “in series” (C1 already fixed); `pump-lungs` / `pump-body` labels preserve short/low-pressure and long/high-pressure trips. |
| src/pages/circulatory.astro:311 · aria-label | Blood travels from right ventricle to lungs, left atrium, left ventricle, body and right atrium | `CirculatoryRoute.astro` accessible title/description + connected `data-blood` edges; four chambers, four valve symbols, two capillary beds and four dotted gas-exchange arrows. |
| src/pages/circulatory.astro:314 · text text | Lungs | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:315 · text text | CO₂ out · O₂ in | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:318 · text text | Right atrium | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:319 · text text | Right ventricle | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:320 · text text | Left atrium | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:321 · text text | Left ventricle | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:325 · text text | Body tissues | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:331 · text text | Pulmonary arteries | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:332 · text text | Pulmonary veins | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:333 · text text | Venae cavae | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:334 · text text | Aorta | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:335 · text text | Pulmonary circulation | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |
| src/pages/circulatory.astro:336 · text text | Systemic circulation | `CirculatoryRoute.astro` permanent SVG label beside its matching chamber, vessel or capillary bed; O₂/CO₂ arrows plus non-colour legend. |

### Artwork relationships and source citations

| Source | Meaning / obligation | New destination |
|---|---|---|
| Pulmonary vs Systemic SVG | Right atrium → right ventricle → pulmonary arteries → lungs → pulmonary veins → left atrium → left ventricle → aorta → body tissues → venae cavae → right atrium. Blue/red distinguish relatively deoxygenated/oxygenated blood; the circuits are visibly connected. | `CirculatoryRoute.astro` accessible title/description + connected `data-blood` edges; four chambers, four valve symbols, two capillary beds and four dotted gas-exchange arrows. |
| Citations in inventoried journeys / page-local merge sections | No citation or sourceUrl fields/links occur in these source sections. Research links below are new review evidence, not existing page citations. | No original citations to relocate in these sections. All facts retain their exact source/sourceUrl in FactTiles; new mapping references are identified separately. |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / inherited statement | Why it is doubtful | Evidence and correction to consider | Resolution |
|---|---|---|---|---|
| C1 | `circulatory.astro`, Pulmonary vs Systemic header: “two loops in parallel” | The adult pulmonary and systemic circuits are connected in series. The drawing itself connects them, so its wording conflicts with its topology. Parallel flow applies to many systemic organ beds, not the two named circuits. | Describe the two connected circuits in series. [Naeije & Badagliacca, The right ventricle and pulmonary circulation: basic concepts (2010)](https://pubmed.ncbi.nlm.nih.gov/20089229/) explicitly identifies their series relationship and the shared cardiac output. | fixed — [Incorrect; exact changes and evidence](content-fixes.md#c1). |
| C2 | `circulatory.json`, `journeys[0].steps[4].info[2]`: left-ventricle “Pressure: 120/80 mmHg”; right-ventricle pressure elsewhere is an unlabeled 15–25 mmHg | 120/80 usually represents arterial systolic/diastolic pressure, not the LV pressure throughout the cycle. Chamber pressure and arterial pressure need separate labels; the RV range also needs a systolic qualifier. | Label site and phase explicitly; do not place arterial diastolic pressure in an LV chamber stat. [Cardiovascular and Pulmonary Physical Therapy, chapter 5](https://accessphysiotherapy.mhmedical.com/content.aspx?bookid=456&sectionid=39695847) distinguishes ventricular pump pressures (illustratively 120/0 and 25/0) from arterial pressures. Exact replacement values remain an editorial decision. | fixed — [Incorrect; exact changes and evidence](content-fixes.md#c2). |
| C3 | `circulatory.json`, systemic-circulation tags/info: unqualified “100,000 km”; compare `facts[4]` qualification | The same page presents the number as definite in its journey but calls it an inflated, debated historic estimate in its sourced fact record. A merged figure must carry the qualification with the headline number. | Preserve the existing uncertainty and citation rather than promote 100,000 km to a measured total. [Poole et al., August Krogh: Muscle capillary function and oxygen delivery (2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7867635/) explains the extraordinary muscle mass and excessive capillary density behind the estimate; it does not establish a replacement whole-body total. | fixed — [Unresolvable; exact changes and evidence](content-fixes.md#c3). |

## Completeness check

Inventoried 1 journey group(s), 6 stations (48 journey rows), every body paragraph, every tag and every info label/value; 20 page-local text rows. Page coverage: Journey header; Pulmonary vs Systemic Circulation. All **70** inventory new-destination cells are filled for Batch 4. Source wording in this inventory remains historical; current corrected content is what the page displays.

## Batch 4 implementation · 2026-12-01

Baseline: `381caa8`. Source JSON, numbers and citations are unchanged. All source steps have exactly one station mapping; stats are big values, tags are chips, paragraph-only mechanisms have short labels, and every full paragraph remains verbatim in native Read more. No JavaScript leaves all station articles readable. Legacy public section anchors remain available.

The journey and former pulmonary/systemic diagram are one `CirculatoryRoute` inside JourneyMap. Its two loops connect through one heart; dashed O₂-poor blood and solid O₂-rich blood remain distinct without colour. Four dotted O₂/CO₂ arrows cross the two capillary beds, separate from the blood path. Valve symbols encode one-way flow; the separate four-chamber cross-section supplies the detailed valve anatomy. `closeLoop` explicitly completes one lap and returns to station 01 before stopping. The original about-60-seconds approximation and shared illustrative-step note remain.

`CirculatoryECG` retains the electrical teaching figure and all six original segment descriptions/durations. Its responsive labels replace sideways scrolling. Heart Cross-Section, Blood By the Numbers and Vessel Hierarchy remain separate. Heart-wall and centrifugation prose is retained in named native disclosures to avoid repeated figure introductions.

Facts: Stroke volume + Cardiac output → journey; Heart rate → ECG; Heart weight → heart cross-section; RBC lifespan → blood composition; BP + Vessel length + Capillary count → vessel hierarchy. All eight descriptions/qualifications and existing source links remain visible.

## New issues found

These are **unresolved and not corrected** in Batch 4. Keeping them in the page does not endorse them.

| ID | Existing claim / location | Evidence and concern | Treatment in this batch |
|---|---|---|---|
| C4 | Heart Cross-Section introduction: “three layers of muscle” | The heart wall has epicardium, myocardium and endocardium; only the middle layer is the main muscle layer. [NCI SEER: Structure of the Heart](https://training.seer.cancer.gov/anatomy/cardiovascular/heart/structure.html). | Full inherited sentence retained in Heart wall notes; no anatomy fact silently rewritten.<br>**Resolution (2026-12-01):** Incorrect; [Round 3 C4](content-fixes.md#round3-c4). |
| C5 | Lung station “Diffusion time: <0.3 sec” | This appears to refer to oxygen equilibration of capillary blood, not the flight time of a molecule across the membrane. Conditions matter. [Wagner, ERJ 2015, physiological basis of pulmonary gas exchange](https://publications.ersnet.org/content/erj/45/1/227) describes about 0.25 s at rest at sea level. | Exact <0.3 sec stat remains. No playback duration is derived from it.<br>**Resolution (2026-12-01):** Imprecise; [Round 3 C5](content-fixes.md#round3-c5). |

Anatomical limits: diagrammatic vessel spacing, enlarged chambers/capillary beds and a single representative systemic bed; the circuit is topologically continuous rather than a measured anatomical projection. No unresolved uncertainty about chamber order, valve direction or pulmonary artery/vein oxygenation was found.

Verification and word measurements: [Batch 4 verification](batch4-verification.md) and [word baseline](word-baseline.md).
