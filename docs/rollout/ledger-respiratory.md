# Respiratory rollout content ledger

Step 0 inventory · 2026-12-01 · source baseline: digestive pilot commit 2b9b6c4.

Scope: **journey + Bronchial Tree, with the linked alveolus enlargement**, as agreed in Phase 2 · Round 3 and its accepted merge table. Breathing mechanics, lung capacities, gas transport, disruptions, organs, facts and tips remain separate. The alveolus enlargement remains a linked teaching view.

Source JSON and page content are unchanged. Every row is a content obligation, not an endorsement of factual accuracy. Preserve all numbers, qualifiers, mechanisms and citations. **New destination is deliberately blank** for the owner-reviewed batch. HTML emphasis is removed below; wording is otherwise preserved.

## A. Journey inventory (src/content/systems/respiratory.json)

| Source field / identity | Original content, in full | New destination |
|---|---|---|
| journeys[0].steps[0] · identity | 01 · nose-sinuses · Nose & Sinuses — Filter, Warm, Humidify · 👃 |  |
| journeys[0].steps[0].body | Air enters through nostrils lined with hair and mucus that filter dust and microbes. Sinuses warm the air to body temperature and humidify it. Olfactory receptors here also give you smell. |  |
| journeys[0].steps[0].tags[0] | Filter |  |
| journeys[0].steps[0].tags[1] | Warm |  |
| journeys[0].steps[0].tags[2] | Humidify |  |
| journeys[0].steps[0].info[0] | Sinus cavities: 4 pairs |  |
| journeys[0].steps[0].info[1] | Olfactory receptors: ~10–20 M |  |
| journeys[0].steps[0].info[2] | Mucus production: ~1 L/day |  |
| journeys[0].steps[1] · identity | 02 · pharynx-larynx · Pharynx & Larynx — Shared Path, Then Split · 🗣️ |  |
| journeys[0].steps[1].body | The pharynx is a shared chamber for both food and air. The larynx contains your vocal cords AND the epiglottis — a flap that closes off the airway when you swallow. |  |
| journeys[0].steps[1].tags[0] | Vocal cords |  |
| journeys[0].steps[1].tags[1] | Epiglottis |  |
| journeys[0].steps[1].tags[2] | Voice production |  |
| journeys[0].steps[1].info[0] | Vocal cord length: 1.5–2.5 cm |  |
| journeys[0].steps[1].info[1] | Pitch range: 2 octaves typical |  |
| journeys[0].steps[2] · identity | 03 · trachea · Trachea — The Windpipe · 🪈 |  |
| journeys[0].steps[2].body | A 12 cm tube lined with cartilage rings (which keep it from collapsing) and cilia that sweep mucus upward. The trachea splits into the left and right primary bronchi. |  |
| journeys[0].steps[2].tags[0] | Cartilage rings |  |
| journeys[0].steps[2].tags[1] | Mucociliary escalator |  |
| journeys[0].steps[2].tags[2] | Splits at carina |  |
| journeys[0].steps[2].info[0] | Length: ~12 cm |  |
| journeys[0].steps[2].info[1] | Diameter: ~2 cm |  |
| journeys[0].steps[2].info[2] | Cartilage rings: 16–20 C-shaped |  |
| journeys[0].steps[3] · identity | 04 · bronchi-bronchioles · Bronchi & Bronchioles — Branching Tree · 🌳 |  |
| journeys[0].steps[3].body | Each main bronchus splits into smaller bronchi, then bronchioles — over 23 generations of branching. The smallest bronchioles are under 1 mm wide and lined with smooth muscle that can constrict (asthma) or dilate. |  |
| journeys[0].steps[3].tags[0] | 23 branches |  |
| journeys[0].steps[3].tags[1] | Smooth muscle |  |
| journeys[0].steps[3].tags[2] | Bronchodilation |  |
| journeys[0].steps[3].info[0] | Branching levels: ~23 |  |
| journeys[0].steps[3].info[1] | Smallest diameter: <1 mm |  |
| journeys[0].steps[4] · identity | 05 · alveoli · Alveoli — Where Air Meets Blood · 🫧 |  |
| journeys[0].steps[4].body | 480 million alveoli — tiny grape-cluster sacs only one cell thick — provide the final gas exchange surface. O₂ diffuses into capillaries; CO₂ diffuses out. Total surface area: ~70 m² (estimates range up to ~140 m²) — about a third of a tennis court, not a whole one as often claimed. |  |
| journeys[0].steps[4].tags[0] | 480 M sacs |  |
| journeys[0].steps[4].tags[1] | 70 m² total surface |  |
| journeys[0].steps[4].tags[2] | Single-cell wall |  |
| journeys[0].steps[4].info[0] | Diameter: ~0.2 mm each |  |
| journeys[0].steps[4].info[1] | Surface area: ~70 m² |  |
| journeys[0].steps[4].info[2] | Diffusion time: <0.3 sec |  |

## B. Page-local inventory

All locations below refer to src/pages/respiratory.astro. Textual labels and captions are listed separately from artwork relationships; pixel coordinates and colour values are layout, not scientific measurements.

### Journey header

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/respiratory.astro:55 · tagline | The Path of a Breath |  |
| src/pages/respiratory.astro:56 · title | From Nostril to Alveolus |  |
| src/pages/respiratory.astro:58 · body | A single inhale takes ~1 second to reach 480 million tiny sacs at the depths of your lungs. Here's the path. |  |

### Bronchial Tree

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/respiratory.astro:89 · tagline | A Fractal Inside You |  |
| src/pages/respiratory.astro:90 · title | The Bronchial Tree |  |
| src/pages/respiratory.astro:92 · body | The airway branches like an inverted tree — 23 generations from trachea to alveolus. Hover any branch to see what lives there. |  |
| src/pages/respiratory.astro:95 · record | id: trachea; label: Trachea (G0); description: ~12 cm windpipe with cartilage rings. Splits at the carina into left & right main bronchi. |  |
| src/pages/respiratory.astro:96 · record | id: mainbronchi; label: Main bronchi (G1); description: Right bronchus is wider and more vertical — why aspirated objects usually end up on the right. |  |
| src/pages/respiratory.astro:97 · record | id: lobar; label: Lobar bronchi (G2); description: One per lung lobe: 3 on the right, 2 on the left. |  |
| src/pages/respiratory.astro:98 · record | id: segmental; label: Segmental bronchi (G3–4); description: Supply individual bronchopulmonary segments — surgically resectable units. |  |
| src/pages/respiratory.astro:99 · record | id: bronchioles; label: Bronchioles (G5–16); description: No cartilage; smooth muscle controls airway diameter (bronchodilation/constriction). |  |
| src/pages/respiratory.astro:100 · record | id: terminal; label: Terminal bronchioles (G17–19); description: Last conducting airways — past this, gas exchange begins. |  |
| src/pages/respiratory.astro:101 · record | id: alveolarsac; label: Alveolar sacs (G20–23); description: Clusters of 480 M alveoli — the actual respiratory surface. |  |

### Linked alveolus enlargement

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/respiratory.astro:170 · tagline | Where Air Meets Blood |  |
| src/pages/respiratory.astro:171 · title | Inside a Single Alveolus |  |
| src/pages/respiratory.astro:173 · body | At 0.2 mm across, each alveolus is wrapped in pulmonary capillaries. The total gas-exchange membrane is only 1 µm thin — thinner than a sheet of paper. |  |
| src/pages/respiratory.astro:175 · title | The blood–air barrier |  |
| src/pages/respiratory.astro:176 · caption | Gas crosses a membrane just 0.5 µm thick — three fused layers. Diffusion follows Fick's Law: rate ∝ (surface area × pressure difference) ÷ membrane thickness. Huge area (70 m²) and a wafer-thin barrier make exchange near-instant. |  |
| src/pages/respiratory.astro:178 · record | label: Alveolar air; description: After inhale: high O₂, low CO₂ |  |
| src/pages/respiratory.astro:179 · record | label: Type I epithelium; description: Flat alveolar cells — the air-side layer. (Type II cells nearby make surfactant.) |  |
| src/pages/respiratory.astro:180 · record | label: Fused basement membrane; description: Shared basement membrane of epithelium + endothelium — the middle layer |  |
| src/pages/respiratory.astro:181 · record | label: Capillary endothelium; description: Single-cell blood-side layer — total barrier ≈ 0.5 µm |  |
| src/pages/respiratory.astro:182 · record | label: O₂ diffusion; description: O₂ moves air → plasma → red cell → haemoglobin (75% → 98% saturated) |  |
| src/pages/respiratory.astro:183 · record | label: Surfactant; description: Thin lipid film lowers surface tension — without it alveoli collapse |  |
| src/pages/respiratory.astro:184 · record | label: CO₂ diffusion; description: CO₂ moves blood → air, ready to be exhaled |  |
| src/pages/respiratory.astro:187 · aria-label | Alveolar air above three thin barrier layers and a blood capillary |  |
| src/pages/respiratory.astro:197 · text text | Barrier ≈ 0.5 µm |  |
| src/pages/respiratory.astro:198 · text text | Layers enlarged for clarity |  |

### Artwork relationships and source citations

| Source | Meaning / obligation | New destination |
|---|---|---|
| Bronchial Tree SVG | Trachea divides into main, lobar, segmental and smaller conducting branches leading to gas-exchange sacs. All seven hotspot subdivisions must survive. Airflow along the airway is distinct from O₂/CO₂ diffusion across a membrane. | |
| Alveolus SVG | Air-side epithelium → shared basement membrane → blood-side endothelium; capillary contains red cells. O₂ points from air toward blood; CO₂ toward air. Drawn layers are enlarged for clarity, not calibrated. | |
| Citations in inventoried journeys / page-local merge sections | No citation or sourceUrl fields/links occur in these source sections. Research links below are new review evidence, not existing page citations. |  |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / inherited statement | Why it is doubtful | Evidence and correction to consider | Resolution |
|---|---|---|---|---|
| R1 | `respiratory.astro` `#tree`, hotspots `bronchioles` (G5–16), `terminal` (G17–19), `alveolarsac` (G20–23); journey tag “23 branches” | The page mixes a 23-generation model with terminal/respiratory-zone labels. In the commonly taught model terminal bronchioles are generation 16, respiratory bronchioles 17–19, then alveolar ducts/sacs. “23 branches” also suggests a total branch count instead of generations. Generation numbers are model-dependent, not a uniform measured depth for every path. | Choose and name one schematic convention; retain the anatomical transition through respiratory bronchioles and alveolar ducts. [University of Michigan, Respiratory Mechanics I, airway-generation table](https://open.umich.edu/sites/default/files/downloads/111208.ldalecy.respmechanicsi.pdf) gives terminal 16 and respiratory 17–19. [NCBI Bookshelf, Anatomy, Thorax, Bronchial](https://www.ncbi.nlm.nih.gov/sites/books/NBK537353/?report=reader) confirms the conducting-to-respiratory transition. | fixed — [Incorrect; exact changes and evidence](content-fixes.md#resp-r1). |
| R2 | `respiratory.astro` `#alveolus` header: barrier “1 µm”; caption, callout and SVG: “0.5 µm” | Two different single values are presented for the same total barrier without distinguishing thin region, average, or measurement method. These can be reasonable approximations in different contexts, but the figure does not supply that context. | Use one explicitly approximate thickness/range and a defined context. [Hsia et al., Bioengineering the Blood-gas Barrier](https://pmc.ncbi.nlm.nih.gov/articles/PMC7366783/) discusses thin portions around 0.3 µm and distinctions between arithmetic/harmonic mean thicknesses. It supports qualification, not declaring either existing rounded number universally false. | fixed — [Imprecise; exact changes and evidence](content-fixes.md#resp-r2). |
| R3 | `respiratory.json`, `journeys[0].steps[0].body`: “Sinuses warm the air to body temperature and humidify it”; smell receptors “here” | This assigns the main conditioning mechanism to the sinuses and leaves the olfactory location ambiguous. The nasal cavity/turbinates are the main conditioning surface; sinuses communicate with it. A route diagram could wrongly put the inhaled stream and smell receptors inside every sinus. | Locate the primary warming/humidification and olfactory regions within the nasal cavity while retaining the sinus relationship. [NCBI Bookshelf, Anatomy, Head and Neck, Nasal Cavity](https://www.ncbi.nlm.nih.gov/sites/books/NBK544232/?report=reader) identifies these locations. [Rouadi et al., human nasal-conditioning measurements (1999)](https://journals.physiology.org/doi/full/10.1152/jappl.1999.87.1.400) provides direct physiological evidence. | fixed — [Imprecise; exact changes and evidence](content-fixes.md#resp-r3). |

## Completeness check

Inventoried 1 journey group(s), 5 stations (38 journey rows), every body paragraph, every tag and every info label/value; 28 page-local text rows. Page coverage: Journey header; Bronchial Tree; Linked alveolus enlargement. All new-destination cells remain empty.
