# Content Inventory — Body Diagram Atlas

A page-by-page catalogue of everything currently in the project, so you can see the full
content at a glance and decide where to add more detail.

**How to read this doc**
- Each system page has the same skeleton: **Hero → Journey → Organs → Infographics → By the Numbers → Tips**.
- The **★ How It Works** marker = the interactive mechanism diagram (static, hover-sync, and Play-to-animate) that shows *how the system works*.
- Stats, titles, and numbers are quoted as they currently appear in the code.
- Want more depth somewhere? Point me at the page + section (e.g. "expand digestive → enzymes") and I'll extend it.

---

## Content depth at a glance

| # | System | Journey steps | Organs | Infographics | Mechanism diagram |
|---|--------|:-:|:-:|:-:|---|
| — | Hub | — | 11 cards | layered body + 8 facts | layer toggle |
| 01 | Digestive | 6 | 6 | 7 | Meal breakdown |
| 02 | Nervous | 5 | 6 | 6 | Reflex arc |
| 03 | Circulatory | 6 | 6 | 5 | ECG × heart |
| 04 | Respiratory | 5 | 6 | 5 | Breath cycle |
| 05 | Skeletal | 5 | 6 | 5 | Bone healing |
| 06 | Muscular | 5 | 6 | 4 | AP × contraction |
| 07 | Endocrine | 5 | 6 | 5 | HPT feedback loop |
| 08 | Lymphatic / Immune | 5 | 6 | 6 | Lymph circulation |
| 09 | Urinary | 6 | 6 | 5 | Nephron filtration |
| 10 | Reproductive | 8 (4F + 4M) | 6 | 8 | Menstrual cycle |
| 11 | Integumentary | 5 | 6 | 6 | Thermoregulation |

> **Consistency note:** the mechanism diagrams on **respiratory, muscular, and endocrine** use a `SyncedDiagram` but are *not* yet tagged with the "★ How It Works" eyebrow (their taglines are "The Rhythm", "Coupled Events", "The Master Pattern"). The other 8 systems use the explicit "★ How It Works" label. Easy to standardise if you want.

---

## Hub — Atlas Landing (`/`)

- **Hero** — "Atlas of the **Human Body**" · *"Eleven interconnected systems working in concert — from the silent symphony of the endocrine glands to the 37 trillion cells they orchestrate."*
  - Stats: **11** Body Systems · **37 T** Cells · **~100k** Heartbeats/day
- **Interactive feature** — a layered body SVG with 11 anatomical overlays and toggle pills (All / Skeletal / Muscular / Circulatory / Nervous / Respiratory / Digestive / Endocrine / Lymphatic / Urinary / Reproductive / Integumentary). Defaults to "All".
- **Systems grid** — 11 cards linking to each page (name · one-line · meta stat).
- **Quick facts** — 37 T Cells · ~100k Heartbeats/day · ~20k Breaths/day · 2 m DNA length · 100k km Blood vessels · ~28 d Skin replaced · 86 B Brain neurons · 60 % Body water.
- **About** — "A Visual Atlas": personal study of anatomy, one editorial page per system, consistent cream/teal language, educational-use disclaimer.

---

## 01 · Digestive (`/digestive`)

- **Hero** — "The Human *Digestive* System" · *"From the first bite to final absorption — a visual journey through 9 metres of the body's most sophisticated chemical factory."*
  - Stats: **9 m** Total Length · **24 h** Full Transit · **30 T** Gut Bacteria
- **Nav**: Journey · Organs · Nutrients · Enzymes · Tips
- **Journey (6)**:
  1. Mouth — Where Digestion Begins (teeth + salivary amylase)
  2. Esophagus — The Food Highway (peristalsis, LES valve)
  3. Stomach — The Acid Vat (HCl pH 1.5, pepsin, chyme)
  4. Small Intestine — The Absorption Factory (villi, ~90% absorption)
  5. Large Intestine — Water Reclamation (microbiome, SCFAs)
  6. Rectum & Anus — The Final Exit (two sphincters)
- **Organs (6)**: Salivary Glands · Liver · Gallbladder · Pancreas · Stomach Lining · Appendix
- **Infographics (7)**:
  - ★ **How It Works — "Watch a Meal Get Broken Down"** (`SyncedDiagram`): meal transformed station by station (teeth → acid → enzymes → bile → bacteria)
  - The Absorption Map (`BarChart`): % absorbed per nutrient + where
  - Where Each Enzyme Acts (`HotspotImage`): hover the GI tract to see amylase/pepsin/lipase/trypsin
  - pH Across the Tract (custom chart): Mouth 6.8 → Stomach 1.5 → SI 7.4 → Colon 5.5
  - Villi & Microvilli (`CrossSection`): how folding makes 250 m² of surface
  - A Meal's Day-Long Journey (`CycleDiagram`): cumulative time per station, centre "24 h"
  - The Microbiome (`DonutChart`): Firmicutes 55% · Bacteroidetes 30% · Actinobacteria 8% · Proteobacteria 4% · Other 3%
- **By the Numbers (8)**: 9 m Length · 24 h Transit · 1.5 L Saliva/day · 1.5 Stomach pH · 250 m² Absorption area · 30 T Gut bacteria · 1 L Bile/day · 90% Serotonin in gut
- **Tips (6)**: Stay Hydrated · Eat the Rainbow & Fibre · Chew Thoroughly · Move Your Body · Prioritise Sleep · Time-Restricted Eating

---

## 02 · Nervous (`/nervous`)

- **Hero** — "The Human *Nervous* System" · *"86 billion neurons firing at up to 120 m/s — your brain, spinal cord, and a galaxy of peripheral nerves."*
  - Stats: **86 B** Neurons · **120 m/s** Top Signal Speed · **100 T** Synapses
- **Nav**: Signal Path · Brain · Neuron · Reflex Arc · Brain × AI
- **Journey (5)**: Stimulus → Sensory Neuron → Spinal Cord → Brain → Motor Output
- **Organs (6)**: Cerebrum · Cerebellum · Brainstem · Spinal Cord · Peripheral Nerves · Sense Organs
- **Infographics (6)**:
  - What Each Lobe Does (`HotspotImage`): 4 lobes + cerebellum + brainstem functions
  - Anatomy of a Single Neuron (`CrossSection`): dendrites/soma/axon/myelin/terminals
  - How a Neuron Fires (custom SVG graph): action-potential curve + Na⁺/K⁺ events
  - ★ **The Reflex Arc** (`SyncedDiagram`): 5-step ~15 ms withdrawal reflex bypassing the brain
  - Central vs Peripheral (`ComparisonGrid`): CNS vs PNS across 6 attributes
  - Deep Dive · Brain × AI (link card → `/neuro-ml-complete.html`)
- **By the Numbers (8)**: 86 B Neurons · 100 T Synapses · 120 m/s Speed · ~1.4 kg Brain weight · ~45 cm Spinal cord · 12 pairs Cranial nerves · 31 pairs Spinal nerves · 150–250 ms Reaction time
- **Tips (6)**: Protect Sleep · Keep Learning · Move Often · Stay Social · Mindfulness · Omega-3s
- **Companion**: links out to the standalone **Neuro × ML** dashboard

---

## 03 · Circulatory (`/circulatory`)

- **Hero** — "The Human *Circulatory* System" · *"A muscular fist-sized pump moves 5 litres of blood every minute through 100,000 km of vessels."*
  - Stats: **5 L** Blood Volume · **100k km** Total Vessels · **~100k** Beats/Day
- **Nav**: Blood Flow · Anatomy · ECG × Heart · Blood · Tips
- **Journey (6)**: Right Atrium → Right Ventricle → Lungs → Left Atrium → Left Ventricle → Systemic Circulation
- **Organs (6)**: Heart · Arteries · Veins · Capillaries · SA Node · AV Node
- **Infographics (5)**:
  - ★ **ECG × Heart Anatomy** (`SyncedDiagram`, signature): each ECG segment (P, PR, QRS, ST, T, TP) lights up the matching heart region. *This is the project's showcase.*
  - Heart Cross-Section (`CrossSection`): 4 chambers + 4 valves + great vessels
  - Pulmonary vs Systemic Circulation (custom SVG): two parallel loops
  - Blood, By the Numbers (`DonutChart`): Plasma 55% · RBC 44% · WBC 0.7% · Platelets 0.3%
  - The Vessel Hierarchy (custom): Aorta → Arteries → Arterioles → Capillaries → Venules → Veins → Vena cavae
- **By the Numbers (8)**: 60–100 HR (rest) · ~70 mL Stroke volume · 5 L/min Cardiac output · 120/80 BP · 100,000 km Vessels · ~120 days RBC lifespan · ~10 B Capillaries · ~300 g Heart weight
- **Tips (6)**: Move Daily · Mind the Salt · Stay Smoke-Free · Know Your Numbers · Hydrate · Omega-3s

---

## 04 · Respiratory (`/respiratory`)

- **Hero** — "The Human *Respiratory* System" · *"Two lungs containing 480 million alveoli — a gas-exchange surface the size of a tennis court."*
  - Stats: **6 L** Lung Capacity · **480 M** Alveoli · **~20k** Breaths/Day
- **Nav**: Air Path · Bronchial Tree · Alveolus · Breath Cycle · Tips
- **Journey (5)**: Nose & Sinuses → Pharynx & Larynx → Trachea → Bronchi & Bronchioles → Alveoli
- **Organs (6)**: Lungs · Diaphragm · Trachea · Larynx · Bronchi · Alveoli
- **Infographics (5)**:
  - The Bronchial Tree (`HotspotImage`): airway generations G0 → G20–23
  - Inside a Single Alveolus (`CrossSection`): gas exchange across the ~1 µm membrane
  - **Breath Cycle × Lung Volume** (`SyncedDiagram`): lung-volume curve synced with diaphragm + ribs *(mechanism — not yet ★-tagged)*
  - Lung Capacities Explained (`BarChart`): TV, IRV, ERV, RV, VC, Total
  - How Blood Carries Gases (custom cards): O₂ + CO₂ transport percentages
- **By the Numbers (8)**: ~20k Breaths/day · 10,000 L Air/day · 12–18 Resting rate · ~70 m² Lung surface · ~480 M Alveoli · 21% O₂ in air · <0.3 s Diffusion · ~150 L/min Max ventilation
- **Tips (6)**: Cardio · Smoke-Free Life · Air Quality · Breathing Exercises · Sit Tall · Vaccinate

---

## 05 · Skeletal (`/skeletal`)

- **Hero** — "The Human *Skeletal* System" · *"206 living bones — a scaffold that stores minerals, makes blood, and gives every other system shape and support."*
  - Stats: **206** Bones · **14%** Body Weight · **~360** Joints
- **Nav**: Tour · Full Map · Inside a Bone · Joints · Tips
- **Journey (5)**: Skull → Spine → Ribcage → Pelvis → Limbs
- **Organs (6)**: Skull · Vertebral Column · Ribcage · Femur · Bone Marrow · Joints
- **Infographics (5)**:
  - ★ **How It Works — "How a Broken Bone Heals Itself"** (`SyncedDiagram`): clot → inflammation → soft callus → hard callus → remodelling
  - Axial & Appendicular (`HotspotImage`): 80 axial vs 126 appendicular bones
  - Inside a Long Bone (`CrossSection`): epiphysis, growth plate, cortical/spongy, marrow
  - The 6 Joint Types (`ComparisonGrid`): ball & socket, hinge, pivot, saddle, plane, condyloid
  - The Bone Remodelling Cycle (`CycleDiagram`): activation → resorption → reversal → formation → mineralisation
- **By the Numbers (8)**: 206 Bones (adult) · ~270 Bones (newborn) · Femur Strongest · Stapes Smallest · ~14% Bone weight · ~10%/yr Renewal · ~2 M RBC/sec · ~360 Joints
- **Tips (6)**: Calcium + Vit D · Weight-Bearing Exercise · Posture · Fall Prevention · Sleep · No Smoking

---

## 06 · Muscular (`/muscular`)

- **Hero** — "The Human *Muscular* System" · *"More than 600 muscles — skeletal, smooth, and cardiac — converting the chemistry of food into every motion."*
  - Stats: **600+** Muscles · **40 %** Body Weight · **3** Muscle Types
- **Nav**: Contraction · Muscle Map · 3 Types · Sarcomere · Tips
- **Journey (5)**: Motor Neuron Signal → Acetylcholine Released → Calcium Released → Cross-Bridges Form → Contraction
- **Organs (6)**: Biceps Brachii · Quadriceps · Gluteus Maximus · Cardiac Muscle · Diaphragm · GI Smooth Muscle
- **Infographics (4)**:
  - Major Muscle Groups (`HotspotImage`): 7 muscle groups front view
  - Skeletal · Smooth · Cardiac (`ComparisonGrid`): 3 muscle types across 5 attributes
  - Inside a Sarcomere (`CrossSection`): relaxed (~2.5 µm) vs contracted (~1.5 µm)
  - **Action Potential × Contraction** (`SyncedDiagram`): 5-step excitation–contraction coupling *(mechanism — not yet ★-tagged)*
- **By the Numbers (8)**: 600+ Muscles · ~40% Body mass · Masseter Strongest · Gluteus maximus Largest · ~3 B Cardiac beats · ~20 ms Twitch · 2.5 µm Sarcomere · ~20% Energy at rest
- **Tips (6)**: Adequate Protein · Strength Train · Recover · Hydrate · Stretch & Mobilise · Vitamin D

---

## 07 · Endocrine (`/endocrine`)

- **Hero** — "The Human *Endocrine* System" · *"A quiet network of glands releasing hormones into the bloodstream — slower than nerves, but reaching every cell."*
  - Stats: **~9** Major Glands · **50+** Hormones · **ppt** Sensitivity
- **Nav**: Hormone Path · Glands · Feedback Loop · Daily Rhythm · Tips
- **Journey (5)**: Hypothalamus → Pituitary → Target Gland → Hormone to Tissues → Negative Feedback
- **Organs (6)**: Hypothalamus · Pituitary · Thyroid · Adrenals · Pancreas (islets) · Pineal
- **Infographics (5)**:
  - Where the Glands Live (`HotspotImage`): 9 glands + what each secretes
  - **Negative Feedback in Action** (`SyncedDiagram`): HPT axis cascade *(mechanism — not yet ★-tagged)*
  - Who Makes What (`ComparisonGrid`): 8 glands → hormone → action
  - Hormones Across a Day (custom SVG): cortisol, melatonin, GH, testosterone over 24 h
  - Insulin × Glucagon (`CycleDiagram`): blood glucose homeostasis, centre "70–110 mg/dL"
- **By the Numbers (8)**: ~9 Glands · 50+ Hormones · ppt Sensitivity · ~6–8 am Cortisol peak · ~2–4 am Melatonin peak · ~6 min Insulin half-life · ~30 s Adrenaline burst · All Cells affected
- **Tips (6)**: Protect Sleep · Morning Light · Manage Stress · Stable Blood Sugar · Limit Evening Screens · Exercise

---

## 08 · Lymphatic / Immune (`/lymphatic-immune`)

- **Hero** — "The Human *Immune* System" · *"A standing army of 100 billion cells, 600 lymph nodes, and a memory that lasts a lifetime."*
  - Stats: **~600** Lymph Nodes · **100 B** Immune Cells · **5** White Cell Types
- **Nav**: Defense Stages · Lymph Map · White Cells · Response Timeline · Tips
- **Journey (5)**: Physical Barriers → Innate Response → Antigen Presentation → Adaptive Response → Memory Cells
- **Organs (6)**: Spleen · Thymus · Lymph Nodes · Bone Marrow · Tonsils · Lymph Vessels
- **Infographics (6)**:
  - ★ **How It Works — "How Lymph Circulates & Gets Filtered"** (`SyncedDiagram`): leak → capillary → node → vessel → return
  - Lymph Node Distribution (`HotspotImage`): 6 node clusters on the body
  - The White Cell Zoo (custom cards): neutrophil, lymphocyte, monocyte, eosinophil, basophil
  - Innate vs Adaptive (`ComparisonGrid`): two strategies across 6 attributes
  - Immune Response Timeline (`Timeline`): 21-day primary infection, 5 phases
  - Antibody × Antigen (custom SVG): lock-and-key binding
- **By the Numbers (8)**: ~600 Lymph nodes · ~100 B Immune cells · 5 Antibody types · 10¹⁰ Specificities · 4–11 k WBC count · Dead neutrophils = Pus · ~14 days Vaccine response · Years Memory
- **Tips (6)**: Sleep · Vaccinate · Hygiene · Fibre + Diversity · Moderate Exercise · Vitamin D

---

## 09 · Urinary (`/urinary`)

- **Hero** — "The Human *Urinary* System" · *"Two kidneys filter 180 litres of blood every day, distilling waste into urine while keeping water, salt, and pH in balance."*
  - Stats: **180 L** Filtered/Day · **1.5 L** Urine/Day · **~1 M** Nephrons/Kidney
- **Nav**: Filtration Path · Kidney · Nephron · Urine vs Blood · Tips
- **Journey (6)**: Renal Artery → Glomerulus → Proximal Tubule → Loop of Henle → Distal Tubule + Collecting Duct → Ureter/Bladder/Urethra
- **Organs (6)**: Kidneys · Nephron · Ureters · Bladder · Urethra · Glomerulus
- **Infographics (5)**:
  - Kidney Cross-Section (`CrossSection`): cortex, medulla/pyramids, pelvis
  - Inside a Single Nephron (`CrossSection`): glomerulus → Bowman's → PCT → Loop → DCT → collecting duct
  - **Filtration · Reabsorption · Secretion** (`SyncedDiagram`): the 3 jobs in sequence *(mechanism — not yet ★-tagged)*
  - Urine vs Blood Plasma (`BarChart`): concentration ratio for 6 substances
  - Water In, Water Out (custom cards): daily ~2.5 L input vs output ledger
- **By the Numbers (8)**: 180 L Filtered/day · 1–2 L Urine/day · ~1 M Nephrons · 25% Kidney blood flow · 400–600 mL Bladder · ~125 mL/min GFR · 4.5–8.0 Urine pH · Urobilin = yellow colour
- **Tips (6)**: Hydrate · Low Salt · BP & Blood Sugar · NSAID Caution · UTI Prevention · Move

---

## 10 · Reproductive (`/reproductive`)

- **Hero** — "The Human *Reproductive* System" · *"The only body system designed not for the individual, but for the next generation."*
  - Stats: **23** Chromosomes/gamete · **~28** Day cycle · **~74** Days per sperm
- **Nav**: Anatomy · Cycle · Fertilisation · Pregnancy · Tips
- **Journey (8 — two parallel paths)**:
  - Female: Ovary → Fallopian Tube → Uterus → Cervix/Vagina
  - Male: Testes → Epididymis → Vas Deferens → Glands/Urethra
- **Organs (6)**: Ovaries · Uterus · Fallopian Tubes · Testes · Epididymis · Prostate
- **Infographics (8)**:
  - Female & Male Reproductive Anatomy (dual SVG panels): side-by-side labelled anatomy
  - ★ **How It Works — "The Ovary & Uterus, in Sync"** (`SyncedDiagram`): follicle (grow → ovulate → corpus luteum) synced with uterine lining
  - The Menstrual Cycle — Hormones (`Timeline`): 4 phases + FSH/LH/oestrogen/progesterone
  - The HPG Axis (`CycleDiagram`): hypothalamus → pituitary → gonads loop
  - Spermatogenesis (`ComparisonGrid`): 5 development stages
  - Fertilisation → Implantation (`Timeline`): week 1, fertilisation → blastocyst → implantation
  - Contraception Methods (`BarChart` + list): typical-use effectiveness of 7 methods
  - Pregnancy Trimester Timeline (`Timeline`): 40 weeks, 3 trimesters, milestones
- **By the Numbers (8)**: ~100 M Sperm/day · ~1 M Eggs at birth · 3–5 days Sperm lifespan · 21–35 d Cycle · ~74 days Spermatogenesis · ~40 weeks Pregnancy · 23 + 23 Chromosomes · ~20% Monthly fertility
- **Tips (6)**: Safe Sex · Screenings · Diet & Weight · Sleep · No Smoking · Stress & Pelvic Health

---

## 11 · Integumentary (`/integumentary`)

- **Hero** — "The Human *Integumentary* System" · *"Two square metres of skin — your largest organ. A barrier, a thermostat, a sense organ, a vitamin D factory."*
  - Stats: **~2 m²** Skin Area · **~28 d** Turnover · **1.5 kg** Shed/year
- **Nav**: Skin Layers · Cross-Section · Temperature · Wound Healing · Tips
- **Journey (5)**: Epidermis → Dermis → Hypodermis → Sweat Glands → Sebaceous Glands
- **Organs (6)**: Epidermis · Dermis · Melanocytes · Sweat Glands · Sebaceous Glands · Hair Follicles
- **Infographics (6)**:
  - ★ **How It Works — "How Skin Keeps You at 37°C"** (`SyncedDiagram`): vessels, sweat, hair responding across hot → neutral → cold
  - From Surface to Base (`LayerStack`): 5 epidermal micro-layers
  - Skin Cross-Section (`CrossSection`): epidermis + dermis (follicles/glands/receptors) + hypodermis
  - Hot · Cold · Just Right (custom cards): thermoregulation strategies
  - The Wound Healing Timeline (`Timeline`): haemostasis → inflammation → proliferation → remodelling
  - UV → Melanin Response (custom SVG): melanocytes shielding keratinocyte DNA
- **By the Numbers (8)**: ~2 m² Area · ~4 kg Weight · ~28 d Renewal · ~1.5 kg Shed/year · 0.5–1 L Sweat/day · ~100k Hair on head · ~1 cm/mo Hair growth · ~1500 Cells/cm²
- **Tips (6)**: SPF Daily · Hydrate · Sleep · Gentle Cleansing · Avoid Peak Sun · Mole Checks

---

## Standalone companion

- **Neuro × ML — Complete Dashboard** (`/neuro-ml-complete.html`) — a dark-mode interactive dashboard comparing the biological nervous system with machine learning. Linked from the Nervous page as a "Brain × AI" deep dive. Kept as a static file in `public/`, untouched by the Astro build.

---

## Where you could add more detail (ideas)

These are opportunities, not gaps — pick any and I'll expand:

- **Deeper "how it works" copy** on each mechanism diagram (e.g. molecular detail on the QRS complex, or what bile actually does to fat).
- **More journey steps** where a system is compressed (e.g. nervous could add "synapse / neurotransmitters"; circulatory could add "coronary circulation").
- **Condition/disease callouts** per system (e.g. arrhythmia on circulatory, osteoporosis on skeletal, diabetes on endocrine) — currently absent by design.
- **Comparative scale infographics** (e.g. "your blood vessels vs Earth's circumference").
- **Glossary** of bolded terms across the atlas.
- **Citations** linking each fact to a source (currently only a footer disclaimer).
- **Standardise the ★ How It Works tag** on respiratory, muscular, endocrine, urinary so all 11 match.
