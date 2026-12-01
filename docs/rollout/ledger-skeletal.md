# Skeletal rollout content ledger

Step 0 inventory · 2026-12-01 · source baseline: digestive pilot commit 2b9b6c4.

Scope: **journey + Axial & Appendicular**, as agreed in Phase 2 · Round 3 and its accepted merge table. Fracture healing, bone cross-section, joints, remodelling, organs, facts and tips remain separate. This is a spatial tour; regional counts are distinct from adult fused-bone totals.

Source JSON and page content are unchanged. Every row is a content obligation, not an endorsement of factual accuracy. Preserve all numbers, qualifiers, mechanisms and citations. **New destination is deliberately blank** for the owner-reviewed batch. HTML emphasis is removed below; wording is otherwise preserved.

## A. Journey inventory (src/content/systems/skeletal.json)

| Source field / identity | Original content, in full | New destination |
|---|---|---|
| journeys[0].steps[0] · identity | 01 · skull · Skull — The Brain's Helmet · 💀 |  |
| journeys[0].steps[0].body | 22 fused bones (8 cranial + 14 facial). The cranium protects the brain; sutures fuse in infancy. The mandible is the only movable skull bone. |  |
| journeys[0].steps[0].tags[0] | 22 bones |  |
| journeys[0].steps[0].tags[1] | Sutures |  |
| journeys[0].steps[0].tags[2] | Mandible movable |  |
| journeys[0].steps[0].info[0] | Cranial bones: 8 |  |
| journeys[0].steps[0].info[1] | Facial bones: 14 |  |
| journeys[0].steps[0].info[2] | Weight: ~1 kg |  |
| journeys[0].steps[1] · identity | 02 · spine · Spine — 33 Stacked Vertebrae · 🦴 |  |
| journeys[0].steps[1].body | Cervical (7) → Thoracic (12) → Lumbar (5) → Sacrum (5 fused) → Coccyx (4 fused). Disks of cartilage between vertebrae absorb shock and allow flexibility. |  |
| journeys[0].steps[1].tags[0] | 33 vertebrae |  |
| journeys[0].steps[1].tags[1] | 5 regions |  |
| journeys[0].steps[1].tags[2] | Disks absorb shock |  |
| journeys[0].steps[1].info[0] | Length: ~70 cm |  |
| journeys[0].steps[1].info[1] | Curves: 4 natural |  |
| journeys[0].steps[1].info[2] | Discs: 23 |  |
| journeys[0].steps[2] · identity | 03 · ribcage · Ribcage — Lung & Heart Shield · 🛡️ |  |
| journeys[0].steps[2].body | 12 pairs of ribs articulating with the thoracic spine. Top 7 connect directly to the sternum; next 3 share cartilage; last 2 are "floating". |  |
| journeys[0].steps[2].tags[0] | 12 pairs |  |
| journeys[0].steps[2].tags[1] | Sternum |  |
| journeys[0].steps[2].tags[2] | Floating ribs |  |
| journeys[0].steps[2].info[0] | True ribs: 7 pairs |  |
| journeys[0].steps[2].info[1] | False ribs: 3 pairs |  |
| journeys[0].steps[2].info[2] | Floating: 2 pairs |  |
| journeys[0].steps[3] · identity | 04 · pelvis · Pelvis — The Bowl · 🦵 |  |
| journeys[0].steps[3].body | Three fused bones each side (ilium, ischium, pubis) form the pelvic girdle. Transfers weight from spine to legs; differs significantly between sexes for childbirth. |  |
| journeys[0].steps[3].tags[0] | 3 fused bones |  |
| journeys[0].steps[3].tags[1] | Weight transfer |  |
| journeys[0].steps[3].tags[2] | Sex differences |  |
| journeys[0].steps[3].info[0] | Diameter: ~25–35 cm |  |
| journeys[0].steps[3].info[1] | Articulates with: Spine + femur |  |
| journeys[0].steps[4] · identity | 05 · limbs · Limbs — Movers & Reachers · 🏃 |  |
| journeys[0].steps[4].body | Each leg = femur + patella + tibia/fibula + 26 foot bones. Each arm = humerus + radius/ulna + 27 hand bones. The femur is the body's longest and strongest bone. |  |
| journeys[0].steps[4].tags[0] | Long bones |  |
| journeys[0].steps[4].tags[1] | Humerus + femur |  |
| journeys[0].steps[4].tags[2] | 120+ small bones |  |
| journeys[0].steps[4].info[0] | Hand bones: 27 each |  |
| journeys[0].steps[4].info[1] | Foot bones: 26 each |  |
| journeys[0].steps[4].info[2] | Femur length: ~46 cm |  |

## B. Page-local inventory

All locations below refer to src/pages/skeletal.astro. Textual labels and captions are listed separately from artwork relationships; pixel coordinates and colour values are layout, not scientific measurements.

### Journey header

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/skeletal.astro:49 · tagline | A Tour |  |
| src/pages/skeletal.astro:49 · title | A Tour of the Skeleton |  |
| src/pages/skeletal.astro:50 · body | From skull to toe — five major regions, each with its own structural job. |  |

### Axial & Appendicular

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/skeletal.astro:151 · tagline | Two Divisions |  |
| src/pages/skeletal.astro:152 · title | Axial & Appendicular |  |
| src/pages/skeletal.astro:154 · body | The skeleton splits cleanly into two systems: the axial (head + trunk, 80 bones) protecting vital organs, and the appendicular (limbs + girdles, 126 bones) for movement. |  |
| src/pages/skeletal.astro:157 · record | id: skull; label: Skull · Axial; description: 22 bones — 8 cranial + 14 facial. Protects brain & senses. |  |
| src/pages/skeletal.astro:158 · record | id: spine; label: Vertebral column · Axial; description: 33 vertebrae stacked from neck to tailbone. Houses spinal cord. |  |
| src/pages/skeletal.astro:159 · record | id: rib; label: Ribs · Axial; description: 12 pairs forming the thoracic cage. Protects heart & lungs. |  |
| src/pages/skeletal.astro:160 · record | id: arm; label: Upper limb · Appendicular; description: Humerus + radius/ulna + 27 hand bones (per side). |  |
| src/pages/skeletal.astro:161 · record | id: leg; label: Lower limb · Appendicular; description: Femur + tibia/fibula + patella + 26 foot bones (per side). |  |
| src/pages/skeletal.astro:162 · record | id: pelvis; label: Pelvis · Appendicular; description: Connects spine to legs; transfers all upper-body weight to femurs. |  |
| src/pages/skeletal.astro:163 · record | id: shoulder; label: Shoulder girdle · Appendicular; description: Clavicle + scapula on each side — connects arms to thorax. |  |

### Artwork relationships and source citations

| Source | Meaning / obligation | New destination |
|---|---|---|
| Axial & Appendicular SVG | Warm colours identify skull/spine/ribs; cool colours identify shoulder girdle/arms/pelvic girdle/legs. Seven hotspots refine five journey regions. Retain shoulder and limb subdivisions without implying any travelling substance. | |
| Citations in inventoried journeys / page-local merge sections | No citation or sourceUrl fields/links occur in these source sections. Research links below are new review evidence, not existing page citations. |  |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / inherited statement | Why it is doubtful | Evidence and correction to consider | Resolution |
|---|---|---|---|---|
| S1 | `skeletal.json`, skull body: “22 fused bones”; “sutures fuse in infancy”; same body calls mandible movable | This conflates infant fontanelle closure with fusion of all skull sutures, and contradicts the movable mandible in the same paragraph. Many sutures persist well beyond infancy. | Distinguish skull bone count, fibrous sutures, fontanelles and the mandible. [Jin et al., Development and Growth of the Normal Cranial Vault (2016)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4877539/) explains that fontanelles close while sutures remain for years; [NCBI Bookshelf, Anatomy, Head and Neck, Skull](https://www.ncbi.nlm.nih.gov/books/NBK499834/?report=classic) describes variable later suture fusion. | fixed — [Incorrect; exact changes and evidence](content-fixes.md#s1). |
| S2 | Journey spine title/tag “33”; `#map` spine hotspot “33 vertebrae stacked”; header adult divisions 80 + 126; pelvic journey “3 fused bones each side” | Regional/developmental segments and adult fused-bone counts are mixed. The journey body already qualifies sacral/coccygeal fusion, but its headline and hotspot omit this. A new figure could wrongly add 33 distinct adult spine bones to the 80-bone axial total or count three separate adult hip bones per side. | Keep regional origins visible while distinguishing adult 24 separate vertebrae + sacrum + coccyx. [OpenStax, The Vertebral Column](https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column) documents this distinction. Preserve “each side” and “fused” in the pelvic wording. | fixed — [Imprecise; exact changes and evidence](content-fixes.md#s2). |
| S3 | `skeletal.json`, ribcage `info[1]`: “False ribs: 3 pairs”, beside “Floating: 2 pairs” | The table silently uses mutually exclusive categories, but many anatomy texts classify floating ribs as a subset of false ribs. The underlying 7 + 3 + 2 tally is sound; the unqualified label is ambiguous. | Either label 8–10 as indirectly attached/vertebrochondral and 11–12 as floating, or explicitly explain the subset relationship. [OpenStax, The Thoracic Cage](https://openstax.org/books/anatomy-and-physiology-2e/pages/7-4-the-thoracic-cage) classifies 8–12 as false and 11–12 as floating. | no change: accepted disjoint rib classification — [Correct as is; exact changes and evidence](content-fixes.md#s3). |
| S4 | `skeletal.json`, limbs `tags[2]`: “120+ small bones” | The limbs include large long bones. The page's own hands/feet counts sum to 106, while all four limbs contain 120 bones before girdles. Neither interpretation supports an unexplained “120+ small bones” label. | Name the counted set rather than calling all limb bones small. [OpenStax, Upper Limb](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb) and [Lower Limb](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb) each enumerate 30 bones per limb. The 106 hands/feet subtotal is arithmetic from 2 × 27 + 2 × 26. | fixed — [Incorrect; exact changes and evidence](content-fixes.md#s4). |

## Completeness check

Inventoried 1 journey group(s), 5 stations (39 journey rows), every body paragraph, every tag and every info label/value; 13 page-local text rows. Page coverage: Journey header; Axial & Appendicular. All new-destination cells remain empty.
