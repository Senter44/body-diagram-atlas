# Respiratory rollout content ledger

Step 0 inventory · 2026-12-01 · source baseline: digestive pilot commit 2b9b6c4.

Scope: **journey + Bronchial Tree, with the linked alveolus enlargement**, as agreed in Phase 2 · Round 3 and its accepted merge table. Breathing mechanics, lung capacities, gas transport, disruptions, organs, facts and tips remain separate. The alveolus enlargement remains a linked teaching view.

The original inventory below is a historical snapshot. Batch 4 keeps the current `381caa8` JSON unchanged and records its new presentation destinations. Every row is a content obligation, not an endorsement of factual accuracy. Preserve all numbers, qualifiers, mechanisms and citations. **New destination is completed for Batch 4.** Resolved Step 0 claims use the corrected `381caa8` content; historical wording is not reintroduced. HTML emphasis is removed below; wording is otherwise preserved.

## A. Journey inventory (src/content/systems/respiratory.json)

| Source field / identity | Original content, in full | New destination |
|---|---|---|
| journeys[0].steps[0] · identity | 01 · nose-sinuses · Nose & Sinuses — Filter, Warm, Humidify · 👃 | `#respiratory-journey-marker-condition` + `#respiratory-journey-panel-condition` heading; source step mapped exactly once. |
| journeys[0].steps[0].body | Air enters through nostrils lined with hair and mucus that filter dust and microbes. Sinuses warm the air to body temperature and humidify it. Olfactory receptors here also give you smell. | `#respiratory-journey-panel-condition` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[0].tags[0] | Filter | `#respiratory-journey-panel-condition` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[0].tags[1] | Warm | `#respiratory-journey-panel-condition` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[0].tags[2] | Humidify | `#respiratory-journey-panel-condition` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[0].info[0] | Sinus cavities: 4 pairs | `#respiratory-journey-panel-condition` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[0].info[1] | Olfactory receptors: ~10–20 M | `#respiratory-journey-panel-condition` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[0].info[2] | Mucus production: ~1 L/day | `#respiratory-journey-panel-condition` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[1] · identity | 02 · pharynx-larynx · Pharynx & Larynx — Shared Path, Then Split · 🗣️ | `#respiratory-journey-marker-protect` + `#respiratory-journey-panel-protect` heading; source step mapped exactly once. |
| journeys[0].steps[1].body | The pharynx is a shared chamber for both food and air. The larynx contains your vocal cords AND the epiglottis — a flap that closes off the airway when you swallow. | `#respiratory-journey-panel-protect` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[1].tags[0] | Vocal cords | `#respiratory-journey-panel-protect` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[1].tags[1] | Epiglottis | `#respiratory-journey-panel-protect` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[1].tags[2] | Voice production | `#respiratory-journey-panel-protect` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[1].info[0] | Vocal cord length: 1.5–2.5 cm | `#respiratory-journey-panel-protect` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[1].info[1] | Pitch range: 2 octaves typical | `#respiratory-journey-panel-protect` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[2] · identity | 03 · trachea · Trachea — The Windpipe · 🪈 | `#respiratory-journey-marker-conduct` + `#respiratory-journey-panel-conduct` heading; source step mapped exactly once. |
| journeys[0].steps[2].body | A 12 cm tube lined with cartilage rings (which keep it from collapsing) and cilia that sweep mucus upward. The trachea splits into the left and right primary bronchi. | `#respiratory-journey-panel-conduct` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[2].tags[0] | Cartilage rings | `#respiratory-journey-panel-conduct` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[2].tags[1] | Mucociliary escalator | `#respiratory-journey-panel-conduct` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[2].tags[2] | Splits at carina | `#respiratory-journey-panel-conduct` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[2].info[0] | Length: ~12 cm | `#respiratory-journey-panel-conduct` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[2].info[1] | Diameter: ~2 cm | `#respiratory-journey-panel-conduct` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[2].info[2] | Cartilage rings: 16–20 C-shaped | `#respiratory-journey-panel-conduct` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[3] · identity | 04 · bronchi-bronchioles · Bronchi & Bronchioles — Branching Tree · 🌳 | `#respiratory-journey-marker-branch` + `#respiratory-journey-panel-branch` heading; source step mapped exactly once. |
| journeys[0].steps[3].body | Each main bronchus splits into smaller bronchi, then bronchioles — over 23 generations of branching. The smallest bronchioles are under 1 mm wide and lined with smooth muscle that can constrict (asthma) or dilate. | `#respiratory-journey-panel-branch` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[3].tags[0] | 23 branches | `#respiratory-journey-panel-branch` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[3].tags[1] | Smooth muscle | `#respiratory-journey-panel-branch` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[3].tags[2] | Bronchodilation | `#respiratory-journey-panel-branch` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[3].info[0] | Branching levels: ~23 | `#respiratory-journey-panel-branch` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[3].info[1] | Smallest diameter: <1 mm | `#respiratory-journey-panel-branch` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[4] · identity | 05 · alveoli · Alveoli — Where Air Meets Blood · 🫧 | `#respiratory-journey-marker-exchange` + `#respiratory-journey-panel-exchange` heading; source step mapped exactly once. |
| journeys[0].steps[4].body | 480 million alveoli — tiny grape-cluster sacs only one cell thick — provide the final gas exchange surface. O₂ diffuses into capillaries; CO₂ diffuses out. Total surface area: ~70 m² (estimates range up to ~140 m²) — about a third of a tennis court, not a whole one as often claimed. | `#respiratory-journey-panel-exchange` · full paragraph verbatim in native Read more; unique mechanisms also in short labels. |
| journeys[0].steps[4].tags[0] | 480 M sacs | `#respiratory-journey-panel-exchange` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[4].tags[1] | 70 m² total surface | `#respiratory-journey-panel-exchange` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[4].tags[2] | Single-cell wall | `#respiratory-journey-panel-exchange` · `.jm-tags` chip, unchanged current JSON. |
| journeys[0].steps[4].info[0] | Diameter: ~0.2 mm each | `#respiratory-journey-panel-exchange` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[4].info[1] | Surface area: ~70 m² | `#respiratory-journey-panel-exchange` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |
| journeys[0].steps[4].info[2] | Diffusion time: <0.3 sec | `#respiratory-journey-panel-exchange` · `.jm-stats` big value + label, unchanged current JSON (including prior content corrections). |

## B. Page-local inventory

All locations below refer to src/pages/respiratory.astro. Textual labels and captions are listed separately from artwork relationships; pixel coordinates and colour values are layout, not scientific measurements.

### Journey header

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/respiratory.astro:55 · tagline | The Path of a Breath | `#journey` SectionHeader title/tagline; original ~1-second / 480-million sentence retained in Branch anatomy notes. |
| src/pages/respiratory.astro:56 · title | From Nostril to Alveolus | `#journey` SectionHeader title/tagline; original ~1-second / 480-million sentence retained in Branch anatomy notes. |
| src/pages/respiratory.astro:58 · body | A single inhale takes ~1 second to reach 480 million tiny sacs at the depths of your lungs. Here's the path. | `#journey` SectionHeader title/tagline; original ~1-second / 480-million sentence retained in Branch anatomy notes. |

### Bronchial Tree

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/respiratory.astro:89 · tagline | A Fractal Inside You | `.branch-guide` opening sentence retains “A Fractal Inside You”. |
| src/pages/respiratory.astro:90 · title | The Bronchial Tree | `#respiratory-journey` figure title; old `#tree` anchor aliases this unified section. |
| src/pages/respiratory.astro:92 · body | The airway branches like an inverted tree — 23 generations from trachea to alveolus. Hover any branch to see what lives there. | JourneyMap view description names the Weibel-style 23-generation model and variation; `.branch-guide` preserves the inverted-tree comparison. |
| src/pages/respiratory.astro:95 · record | id: trachea; label: Trachea (G0); description: ~12 cm windpipe with cartilage rings. Splits at the carina into left & right main bronchi. | `RespiratoryRoute.astro` permanent matching branch label + `.branch-guide` labelled description; current corrected G0–G23 model retained (R1). |
| src/pages/respiratory.astro:96 · record | id: mainbronchi; label: Main bronchi (G1); description: Right bronchus is wider and more vertical — why aspirated objects usually end up on the right. | `RespiratoryRoute.astro` permanent matching branch label + `.branch-guide` labelled description; current corrected G0–G23 model retained (R1). |
| src/pages/respiratory.astro:97 · record | id: lobar; label: Lobar bronchi (G2); description: One per lung lobe: 3 on the right, 2 on the left. | `RespiratoryRoute.astro` permanent matching branch label + `.branch-guide` labelled description; current corrected G0–G23 model retained (R1). |
| src/pages/respiratory.astro:98 · record | id: segmental; label: Segmental bronchi (G3–4); description: Supply individual bronchopulmonary segments — surgically resectable units. | `RespiratoryRoute.astro` permanent matching branch label + `.branch-guide` labelled description; current corrected G0–G23 model retained (R1). |
| src/pages/respiratory.astro:99 · record | id: bronchioles; label: Bronchioles (G5–16); description: No cartilage; smooth muscle controls airway diameter (bronchodilation/constriction). | `RespiratoryRoute.astro` permanent matching branch label + `.branch-guide` labelled description; current corrected G0–G23 model retained (R1). |
| src/pages/respiratory.astro:100 · record | id: terminal; label: Terminal bronchioles (G17–19); description: Last conducting airways — past this, gas exchange begins. | `RespiratoryRoute.astro` permanent matching branch label + `.branch-guide` labelled description; current corrected G0–G23 model retained (R1). |
| src/pages/respiratory.astro:101 · record | id: alveolarsac; label: Alveolar sacs (G20–23); description: Clusters of 480 M alveoli — the actual respiratory surface. | `RespiratoryRoute.astro` permanent matching branch label + `.branch-guide` labelled description; current corrected G0–G23 model retained (R1). |

### Linked alveolus enlargement

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/respiratory.astro:170 · tagline | Where Air Meets Blood | `#alveolus` SectionHeader and CrossSection title/tagline remain. |
| src/pages/respiratory.astro:171 · title | Inside a Single Alveolus | `#alveolus` SectionHeader and CrossSection title/tagline remain. |
| src/pages/respiratory.astro:173 · body | At 0.2 mm across, each alveolus is wrapped in pulmonary capillaries. The total gas-exchange membrane is only 1 µm thin — thinner than a sheet of paper. | `#alveolus` concise figure caption + native Barrier & diffusion notes retain the full corrected thin-region description, Fick relation, 0.2 mm and 70 m². |
| src/pages/respiratory.astro:175 · title | The blood–air barrier | `#alveolus` SectionHeader and CrossSection title/tagline remain. |
| src/pages/respiratory.astro:176 · caption | Gas crosses a membrane just 0.5 µm thick — three fused layers. Diffusion follows Fick's Law: rate ∝ (surface area × pressure difference) ÷ membrane thickness. Huge area (70 m²) and a wafer-thin barrier make exchange near-instant. | `#alveolus` concise figure caption + native Barrier & diffusion notes retain the full corrected thin-region description, Fick relation, 0.2 mm and 70 m². |
| src/pages/respiratory.astro:178 · record | label: Alveolar air; description: After inhale: high O₂, low CO₂ | `#alveolus .xs-callouts` retains this corrected label, description and anatomical target; R2 thin-region qualification kept. |
| src/pages/respiratory.astro:179 · record | label: Type I epithelium; description: Flat alveolar cells — the air-side layer. (Type II cells nearby make surfactant.) | `#alveolus .xs-callouts` retains this corrected label, description and anatomical target; R2 thin-region qualification kept. |
| src/pages/respiratory.astro:180 · record | label: Fused basement membrane; description: Shared basement membrane of epithelium + endothelium — the middle layer | `#alveolus .xs-callouts` retains this corrected label, description and anatomical target; R2 thin-region qualification kept. |
| src/pages/respiratory.astro:181 · record | label: Capillary endothelium; description: Single-cell blood-side layer — total barrier ≈ 0.5 µm | `#alveolus .xs-callouts` retains this corrected label, description and anatomical target; R2 thin-region qualification kept. |
| src/pages/respiratory.astro:182 · record | label: O₂ diffusion; description: O₂ moves air → plasma → red cell → haemoglobin (75% → 98% saturated) | `#alveolus .xs-callouts` retains this corrected label, description and anatomical target; R2 thin-region qualification kept. |
| src/pages/respiratory.astro:183 · record | label: Surfactant; description: Thin lipid film lowers surface tension — without it alveoli collapse | `#alveolus .xs-callouts` retains this corrected label, description and anatomical target; R2 thin-region qualification kept. |
| src/pages/respiratory.astro:184 · record | label: CO₂ diffusion; description: CO₂ moves blood → air, ready to be exhaled | `#alveolus .xs-callouts` retains this corrected label, description and anatomical target; R2 thin-region qualification kept. |
| src/pages/respiratory.astro:187 · aria-label | Alveolar air above three thin barrier layers and a blood capillary | `#alveolus .xs-visual` retains this corrected accessible label or SVG text; enlarged layers remain explicitly schematic. |
| src/pages/respiratory.astro:197 · text text | Barrier ≈ 0.5 µm | `#alveolus .xs-visual` retains this corrected accessible label or SVG text; enlarged layers remain explicitly schematic. |
| src/pages/respiratory.astro:198 · text text | Layers enlarged for clarity | `#alveolus .xs-visual` retains this corrected accessible label or SVG text; enlarged layers remain explicitly schematic. |

### Artwork relationships and source citations

| Source | Meaning / obligation | New destination |
|---|---|---|
| Bronchial Tree SVG | Trachea divides into main, lobar, segmental and smaller conducting branches leading to gas-exchange sacs. All seven hotspot subdivisions must survive. Airflow along the airway is distinct from O₂/CO₂ diffusion across a membrane. | `RespiratoryRoute.astro`: bilateral main/lobar branching, all seven finer levels, solid bidirectional bulk airflow and separate dotted gas diffusion. |
| Alveolus SVG | Air-side epithelium → shared basement membrane → blood-side endothelium; capillary contains red cells. O₂ points from air toward blood; CO₂ toward air. Drawn layers are enlarged for clarity, not calibrated. | `#alveolus .xs-visual` retains the corrected barrier layers, separate blood capillary and opposing gas arrows. ScaleLocator adds body → lungs → alveolus. |
| Citations in inventoried journeys / page-local merge sections | No citation or sourceUrl fields/links occur in these source sections. Research links below are new review evidence, not existing page citations. | No original citations to relocate in these sections. All facts retain their exact source/sourceUrl in FactTiles; new mapping references are identified separately. |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / inherited statement | Why it is doubtful | Evidence and correction to consider | Resolution |
|---|---|---|---|---|
| R1 | `respiratory.astro` `#tree`, hotspots `bronchioles` (G5–16), `terminal` (G17–19), `alveolarsac` (G20–23); journey tag “23 branches” | The page mixes a 23-generation model with terminal/respiratory-zone labels. In the commonly taught model terminal bronchioles are generation 16, respiratory bronchioles 17–19, then alveolar ducts/sacs. “23 branches” also suggests a total branch count instead of generations. Generation numbers are model-dependent, not a uniform measured depth for every path. | Choose and name one schematic convention; retain the anatomical transition through respiratory bronchioles and alveolar ducts. [University of Michigan, Respiratory Mechanics I, airway-generation table](https://open.umich.edu/sites/default/files/downloads/111208.ldalecy.respmechanicsi.pdf) gives terminal 16 and respiratory 17–19. [NCBI Bookshelf, Anatomy, Thorax, Bronchial](https://www.ncbi.nlm.nih.gov/sites/books/NBK537353/?report=reader) confirms the conducting-to-respiratory transition. | fixed — [Incorrect; exact changes and evidence](content-fixes.md#resp-r1). |
| R2 | `respiratory.astro` `#alveolus` header: barrier “1 µm”; caption, callout and SVG: “0.5 µm” | Two different single values are presented for the same total barrier without distinguishing thin region, average, or measurement method. These can be reasonable approximations in different contexts, but the figure does not supply that context. | Use one explicitly approximate thickness/range and a defined context. [Hsia et al., Bioengineering the Blood-gas Barrier](https://pmc.ncbi.nlm.nih.gov/articles/PMC7366783/) discusses thin portions around 0.3 µm and distinctions between arithmetic/harmonic mean thicknesses. It supports qualification, not declaring either existing rounded number universally false. | fixed — [Imprecise; exact changes and evidence](content-fixes.md#resp-r2). |
| R3 | `respiratory.json`, `journeys[0].steps[0].body`: “Sinuses warm the air to body temperature and humidify it”; smell receptors “here” | This assigns the main conditioning mechanism to the sinuses and leaves the olfactory location ambiguous. The nasal cavity/turbinates are the main conditioning surface; sinuses communicate with it. A route diagram could wrongly put the inhaled stream and smell receptors inside every sinus. | Locate the primary warming/humidification and olfactory regions within the nasal cavity while retaining the sinus relationship. [NCBI Bookshelf, Anatomy, Head and Neck, Nasal Cavity](https://www.ncbi.nlm.nih.gov/sites/books/NBK544232/?report=reader) identifies these locations. [Rouadi et al., human nasal-conditioning measurements (1999)](https://journals.physiology.org/doi/full/10.1152/jappl.1999.87.1.400) provides direct physiological evidence. | fixed — [Imprecise; exact changes and evidence](content-fixes.md#resp-r3). |

## Completeness check

Inventoried 1 journey group(s), 5 stations (38 journey rows), every body paragraph, every tag and every info label/value; 28 page-local text rows. Page coverage: Journey header; Bronchial Tree; Linked alveolus enlargement. All **69** inventory new-destination cells are filled for Batch 4. Source wording in this inventory remains historical; current corrected content is what the page displays.

## Batch 4 implementation · 2026-12-01

Baseline: `381caa8`. Source JSON, numbers and citations are unchanged. All source steps have exactly one station mapping; stats are big values, tags are chips, paragraph-only mechanisms have short labels, and every full paragraph remains verbatim in native Read more. No JavaScript leaves all station articles readable. Legacy public section anchors remain available.

The journey and Bronchial Tree are one `RespiratoryRoute` inside JourneyMap. Bronchi/bronchioles select several anatomical regions at once; no branch is misrepresented as a separate temporal path. All seven corrected fine labels and their complete descriptions survive in permanent artwork labels plus Branch anatomy notes. Three lobar branches are drawn on the patient's right (viewer left), two on the patient's left. Respiratory bronchioles already bear alveoli. Solid double-ended arrows stay in the airways; dotted gas arrows alone cross the barrier into/out of a separate blood capillary.

`#tree` aliases the unified `#journey` section. `#alveolus` remains a separate CrossSection with its corrected layers, callouts and gas-arrow directions. The checked `respiratoryAlveolusLocator` marks body → lungs → alveolus; both enlargements say Magnified and invent no ratio. The full corrected Fick/thickness/area prose remains in native Barrier & diffusion notes. `RespiratoryBreath` preserves all original phases and durations in a responsive standalone SyncedDiagram. Capacities, gas transport and System Disruptions remain separate; all disruption records are unchanged.

Facts: Air moved + O₂ in air → journey; Surface area + Alveolar count + Diffusion time → alveolus; Breaths/day + Resting rate → breathing mechanics; Max ventilation → capacities. All eight descriptions/qualifications and existing source links remain visible.

## New issues found

These are **unresolved and not corrected** in Batch 4. Original numbers and claims remain available.

| ID | Existing claim / location | Evidence and concern | Treatment in this batch |
|---|---|---|---|
| R4 | Breath-cycle trace runs 0 → 3 L alongside a ~500 mL quiet-breath description | Quiet tidal volume is about 500 mL, and residual volume remains after expiration. The trace's literal 3 L excursion/zero baseline conflicts with that teaching. [OpenStax 22.3, Process of Breathing](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing). | Original 0 and 3 L labels and curve retained in the responsive figure; no invented replacement.<br>**Resolution (2026-12-01):** Incorrect; [Round 3 resp-R4](content-fixes.md#round3-resp-r4). |
| R5 | Capacities claims proportional bars, but Total Lung Capacity has `value:118` and is clamped at 100 | Current 5,900 / 4,700 mL ratio is 1.255; rendered TLC / VC widths are 100 / 94 = 1.064. This is a display defect, not a reason to change the numbers. [OpenStax 22.3](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing) explains TLC = VC + RV. Code evidence: `BarChart.astro` default clamp. | BarChart and all capacity values remain unchanged; resolution needs the separately scoped content/chart fix.<br>**Resolution (2026-12-01):** Incorrect; [Round 3 resp-R5](content-fixes.md#round3-resp-r5). |
| R6 | Alveolus station/fact describe <0.3 sec as crossing the membrane | Oxygen equilibration of capillary blood at rest is commonly about 0.25 s; that does not define one molecule's membrane transit time. [Wagner, ERJ 2015](https://publications.ersnet.org/content/erj/45/1/227). | Exact <0.3 sec / <0.3 s and full fact description retained; schematic playback is explicitly unrelated.<br>**Resolution (2026-12-01):** Imprecise; [Round 3 resp-R6](content-fixes.md#round3-resp-r6). |
| R7 | Bronchi organ card calls the tree “23 generations deep” without the journey's model qualification | Actual branching is asymmetric and variable. The approved R1 correction qualifies the journey and tree but this separate organ-card repeat remains unqualified. [University of Michigan airway-generation model](https://open.umich.edu/sites/default/files/downloads/111208.ldalecy.respmechanicsi.pdf), also used for R1; [Florens et al., anatomical and functional airway model (2011)](https://journals.physiology.org/doi/full/10.1152/japplphysiol.00984.2010) explicitly models branching asymmetry. | Organ JSON unchanged; route keeps the corrected model qualification.<br>**Resolution (2026-12-01):** Imprecise; [Round 3 resp-R7](content-fixes.md#round3-resp-r7). |

Anatomical limits: head in profile, branching lungs in front view, selected paths only; generation counts follow the existing named model. The enlargement is illustrative and not calibrated. No unresolved uncertainty about airflow versus diffusion, the conducting/respiratory transition, or opposing O₂/CO₂ directions was found.

Remaining layout exception: the untouched external reference SVG in The real anatomy retains its inherited 760 px internal scrolling frame on phones. The new journey and named teaching figures fit without sideways scrolling; the strict page-wide mobile requirement is not fully satisfied. See the verification report for the exact test scope.

Verification and word measurements: [Batch 4 verification](batch4-verification.md) and [word baseline](word-baseline.md).
