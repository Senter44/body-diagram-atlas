# Body Diagram Atlas — Project Plan

A visual editorial atlas of the 11 major human body systems, built with Astro for static
generation now and easy external-data integration later (Wikipedia, medical APIs, CMS).

---

## 1 · Goals

- **One page per major body system** — 11 systems, each with hero, journey/map, organ
  detail cards, system-specific visuals, key facts, and care tips.
- **One hub page** linking all systems, with a layered interactive body diagram.
- **One companion page** (`neuro-ml-complete.html`) preserved as a deep-dive from the
  nervous system page (brain × AI/ML comparison).
- **Consistent visual language** — cream paper, teal ink, Playfair Display serif,
  DM Sans / DM Mono — editorial, calm, intentional.
- **Static today, dynamic-ready tomorrow** — content lives in a typed data module so
  external sources (Wikipedia API, anatomical CMS) can replace local arrays later
  without page-level rewrites.
- **Infographic-first storytelling** *(core principle)* — each system page should
  *show* how the system works, not tell. Paragraphs are a fallback when a diagram
  cannot carry the meaning. Target: **3–5 dedicated infographics per system page**,
  plus the body diagram in the hero, plus the visual journey timeline. Captions,
  callouts, and labels do the heavy lifting; prose stays short and editorial.

### Infographic-first checklist (apply to every page)

- [ ] Hero has an anatomical body diagram (interactive where it adds clarity)
- [ ] Journey/timeline is *visual* — numbered nodes, arrows, colour coding
- [ ] At least **one signature interactive infographic** (synced diagram, animation, or layered cross-section)
- [ ] At least **one comparison visual** (table-as-diagram, side-by-side, donut/bar chart)
- [ ] At least **one cross-section or anatomy zoom** (showing inner structure)
- [ ] Numbers presented as visual statcards, not buried in sentences
- [ ] Tips are scan-friendly cards with emoji + short body

---

## 2 · Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro 4** | Content-first, ships zero JS by default, components for DRY, drop-in islands for future interactivity. |
| Language | TypeScript (in data) + Astro components | Light typing where it pays off (content schemas), HTML elsewhere. |
| Styling | Plain CSS with custom properties (no Tailwind) | Matches existing aesthetic, no extra dependency, easy to tweak. |
| Hosting | Static — works on Netlify / Vercel / GitHub Pages | No server, no DB. |
| Future data | Astro `getStaticPaths` + `fetch()` at build time | When ready, swap local data array for API call; pages still render as static HTML. |

---

## 3 · File structure

```
z-Body-diagram/
├── package.json
├── astro.config.mjs
├── tsconfig.json
├── PLAN.md                      ← this file
├── legacy/                       ← original HTML files preserved
│   ├── human-digestive-system.html
│   └── index.html
├── public/
│   └── neuro-ml-complete.html    ← served at /neuro-ml-complete.html
├── src/
│   ├── styles/
│   │   └── tokens.css            ← cream/teal palette, fonts, base styles
│   ├── data/
│   │   └── systems.ts            ← typed content for all 11 systems
│   ├── components/
│   │   ├── Nav.astro             ← shared sticky nav
│   │   ├── Footer.astro          ← shared footer
│   │   ├── Hero.astro            ← title + stats + slot for body diagram
│   │   ├── SectionHeader.astro   ← eyebrow tag + serif title + body
│   │   ├── JourneyStep.astro     ← numbered circle + content + info box (visual timeline)
│   │   ├── OrganCard.astro       ← icon + name + latin + stats (image-led card)
│   │   ├── FactCard.astro        ← stat value + label + description
│   │   ├── TipCard.astro         ← emoji + title + body
│   │   ├── BodyDiagram.astro     ← reusable SVG body silhouette (slot for organs)
│   │   ├── SyncedDiagram.astro   ← ⭐ reusable: trace SVG + anatomy SVG + segment legend
│   │   │                            with static / hover-sync / play-animation modes
│   │   ├── CrossSection.astro    ← framed anatomical cross-section with callout labels
│   │   ├── LayerStack.astro      ← stacked horizontal layers (skin, atmosphere-style)
│   │   ├── CycleDiagram.astro    ← circular cycle (cardiac, menstrual, sleep)
│   │   ├── BarChart.astro        ← horizontal bars (composition, capacity, etc.)
│   │   ├── DonutChart.astro      ← donut (blood composition, microbiome makeup)
│   │   ├── Timeline.astro        ← horizontal phase timeline (immune response, healing)
│   │   ├── ComparisonGrid.astro  ← N-column comparison (muscle types, innate vs adaptive)
│   │   └── HotspotImage.astro    ← background SVG/image with hoverable hotspot dots
│   ├── layouts/
│   │   └── BaseLayout.astro      ← <html>, fonts, tokens, nav, footer wrapper
│   └── pages/
│       ├── index.astro                  ← hub (atlas landing page)
│       ├── digestive.astro
│       ├── nervous.astro                ← general anatomy, links to /neuro-ml-complete.html
│       ├── circulatory.astro
│       ├── respiratory.astro
│       ├── skeletal.astro
│       ├── muscular.astro
│       ├── endocrine.astro
│       ├── lymphatic-immune.astro
│       ├── urinary.astro
│       ├── reproductive.astro
│       └── integumentary.astro
└── dist/                         ← Astro build output (gitignored)
```

---

## 4 · Design system

### Palette (CSS custom properties on `:root`)

| Token | Hex | Used for |
|---|---|---|
| `--cream` | `#faf6ef` | Page background |
| `--cream2` | `#f3ede2` | Card backgrounds |
| `--cream3` | `#ede4d3` | Subtle dividers |
| `--teal` | `#1a6b5a` | Primary ink, headings accents |
| `--teal2` | `#2a8a72` | Secondary teal |
| `--teal3` | `#3eac8f` | Light teal accents |
| `--amber` / `--amber2` | `#c8681a` / `#e07a25` | Warm accents |
| `--rose` / `--rose2` | `#c24e4e` / `#d9605f` | Reds (heart, blood) |
| `--gold` | `#c49a3a` | Endocrine/gland |
| `--plum` | `#6d3f6b` | Nervous |
| `--indigo` | `#3b4d8a` | Respiratory |
| `--moss` | `#5b7a3a` | Integumentary |
| `--terracotta` | `#b25c3d` | Muscular |
| `--muted2` | `#a89880` | Skeletal |
| `--text` | `#2a1f1a` | Body copy |
| `--muted` | `#7a6a5e` | Secondary text |

### Per-system accent color

| System | Primary accent |
|---|---|
| Digestive | `--teal` |
| Nervous | `--plum` |
| Circulatory | `--rose` |
| Respiratory | `--indigo` |
| Skeletal | `--muted2` |
| Muscular | `--terracotta` |
| Endocrine | `--gold` |
| Lymphatic / Immune | `--teal2` |
| Urinary | `--amber` |
| Reproductive | `--rose2` |
| Integumentary | `--moss` |

### Typography

- Serif (headings, editorial titles): **Playfair Display** — 700 / 900 / 700-italic
- Sans (body, UI): **DM Sans** — 300 / 400 / 500 / 600
- Mono (labels, measurements, eyebrows): **DM Mono** — 400 / 500

### Layout grammar

Every system page follows the same skeleton:

1. **Fixed top nav** — system name + section anchors
2. **Hero** — split 2-col: left = eyebrow + title + sub + 3 hero stats; right = system-specific SVG body diagram with hover tooltips
3. **Chapter 01 · The Journey** — numbered vertical timeline of major organs/steps with inline info boxes
4. **Chapter 02 · Key Organs** — 3-col card grid (icon, name, latin, description, mini-stats)
5. **Chapter 03 · System-specific visual** — varies per system (see §6)
6. **Chapter 04 · By the Numbers** — fact card grid
7. **Chapter 05 · Care & Curiosities** — 6-tip grid + fun facts banner
8. **Footer** — disclaimer

---

## 5 · Content per system

Every system page follows the same infographic-first skeleton:

1. **Hero** — body diagram with system-specific anatomy
2. **Journey** — visual numbered timeline
3. **Organs** — icon-led card grid
4. **3–5 dedicated infographics** (the meat of the page)
5. **Numbers** — visual statcards
6. **Tips** — emoji card grid

Below, each system lists its specific infographics.

### 01 · Digestive (port existing rich content)

- **Hero stats**: 9 m length · 24 h transit · 30 T gut bacteria
- **Journey**: Mouth → Esophagus → Stomach → Small Intestine → Large Intestine → Rectum
- **Organs**: Liver, Gallbladder, Pancreas, Salivary glands, Appendix, Stomach lining
- **Infographics**:
  1. **Nutrient absorption bars** — % absorbed by each organ (BarChart)
  2. **Enzyme map** — where each enzyme acts along the tract (HotspotImage)
  3. **pH journey** — pH per region (mouth 6.8 → stomach 1.5 → SI 7.5 → LI 5.5), line graph
  4. **Villi cross-section** — intestinal wall zoom showing villi + microvilli (CrossSection)
  5. **Digestion clock** — time spent in each organ, circular cycle (CycleDiagram)
  6. **Microbiome donut** — top phyla in healthy gut (DonutChart)
- **Tips**: hydrate, chew, fibre, move, sleep, limit UPF, time-restricted eating

### 02 · Nervous

- **Hero stats**: 86 B neurons · 120 m/s signal speed · 100 T synapses
- **Journey**: Sensory input → Spinal cord → Brain → Motor output (reflex arc + voluntary path)
- **Organs**: Brain (lobes), Spinal cord, Peripheral nerves, Cerebellum, Brainstem, Sense organs
- **Infographics**:
  1. **Brain regions map** — 4 lobes + cerebellum + brainstem, with what each does (HotspotImage)
  2. **Neuron anatomy** — labelled neuron (dendrites, soma, axon, myelin, terminals) (CrossSection)
  3. **Action potential graph** — voltage vs time, with phases labelled (resting → depolarisation → repolarisation → hyperpolarisation)
  4. **Reflex arc synced diagram** — stimulus → sensory neuron → spinal cord → motor neuron → muscle, **SyncedDiagram** with animated pulse
  5. **CNS vs PNS comparison** — split grid showing what's central vs peripheral (ComparisonGrid)
  6. **Senses comparison** — sight / hearing / smell / taste / touch as a comparison table with receptors and processing speed
- **Chapter 05**: link to `/neuro-ml-complete.html` as "Deep dive · Brain × AI"
- **Tips**: sleep, learn, move, social, mindfulness, omega-3

### 03 · Circulatory

- **Hero stats**: 5 L blood · 100,000 km vessels · 100k beats/day
- **Journey**: Right atrium → Right ventricle → Pulmonary → Left atrium → Left ventricle → Body
- **Organs**: Heart (4 chambers + valves), Arteries, Veins, Capillaries
- **Chapter 03 — ⭐ Signature infographic · ECG × Heart anatomy** *(featured visual)*

  A side-by-side reading-key linking the ECG waveform to the heart parts producing each
  segment. Layout: ECG trace across the top (or left); below/beside it, an anatomical
  heart cross-section showing the **conduction system** (SA node → atria → AV node →
  Bundle of His → Bundle branches → Purkinje fibres). Each ECG segment is a labelled
  band that, on hover/highlight, lights up the corresponding region of the heart.

  Segments to cover:

  | ECG segment | Heart region active | What's happening | Duration |
  |---|---|---|---|
  | **P wave** | SA node + both atria | Atrial depolarisation → atria contract | ~80 ms |
  | **PR interval** | AV node (delay) | Electrical signal pauses at AV node so atria empty before ventricles fire | 120–200 ms |
  | **QRS complex** | Bundle of His + branches + Purkinje + ventricles | Ventricular depolarisation → ventricles contract | 70–110 ms |
  | **ST segment** | Ventricles (plateau) | Ventricles fully contracted, isoelectric plateau | 80–120 ms |
  | **T wave** | Ventricles | Ventricular repolarisation → ventricles relax | ~160 ms |
  | **TP interval** | Whole heart at rest | Diastole — chambers refilling with blood | rest |

  **Implementation — three modes in one infographic** *(decided)*:

  1. **Default static** — both SVGs fully labelled, every segment readable as a print
     poster. No interaction required to understand.
  2. **Hover-synced on desktop** — hover an ECG segment, the matching heart region
     lights up (and vice versa). Hover state mirrored both directions.
  3. **Animated playback (button)** — a `▶ Play heartbeat` button starts a ~1 s
     cardiac-cycle loop: a pulse travels along the conduction path (SA → atria →
     AV → His → branches → Purkinje) while the ECG trace scrubs the matching wave
     segment; press again to stop. Respects `prefers-reduced-motion`.

  Built using the generic `<SyncedDiagram>` component (see §3) — circulatory just
  provides the ECG trace SVG, the heart-anatomy SVG, and the segment definitions.

- **Additional infographics**:
  1. **Pulmonary vs systemic loop** — schematic of dual circulation with arrows
  2. **Heart cross-section** — 4 chambers + 4 valves + great vessels labelled (CrossSection)
  3. **Blood composition donut** — RBC ~45%, WBC <1%, platelets <1%, plasma ~55% (DonutChart)
  4. **Vessel hierarchy** — artery → arteriole → capillary → venule → vein, with wall thickness scaling
  5. **BP curve** — systolic/diastolic across the cardiac cycle, annotated
- **Chapter 04 — Numbers**: cardiac output / stroke volume / BP norms / vessel length facts as statcards.
- **Tips**: cardio, salt, smoking, BP monitoring, hydration, omega-3

### 04 · Respiratory

- **Hero stats**: 6 L lung capacity · 480 M alveoli · 12,000 L air/day
- **Journey**: Nose → Pharynx → Larynx → Trachea → Bronchi → Bronchioles → Alveoli
- **Organs**: Lungs, Diaphragm, Trachea, Bronchi, Larynx, Sinuses
- **Infographics**:
  1. **Bronchial tree** — labelled branching diagram from trachea to alveoli (HotspotImage)
  2. **Alveolus close-up** — single alveolus with O₂ in / CO₂ out across the membrane (CrossSection)
  3. **Breath cycle × lung volume** — **SyncedDiagram**: lung volume curve on top, diaphragm + ribs animation below, animated play button shows full inhale/exhale
  4. **Lung capacities** — tidal vol / IRV / ERV / RV / vital capacity stacked bars (BarChart)
  5. **O₂ / CO₂ transport** — schematic showing haemoglobin loading + unloading at lungs and tissues
- **Tips**: cardio, smoke-free, air quality, posture, breathing exercises, allergens

### 05 · Skeletal

- **Hero stats**: 206 bones · 14% body weight · femur strongest
- **Journey**: Skull → Spine → Ribcage → Pelvis → Limbs (axial vs appendicular tour)
- **Organs (bones)**: Skull, Spine, Ribs, Femur, Pelvis, Joints, Bone marrow
- **Infographics**:
  1. **Full skeleton labelled** — front-view with axial (red) vs appendicular (blue) colour split
  2. **Bone cross-section** — long bone showing periosteum / cortical / spongy / marrow / epiphysis (CrossSection)
  3. **Joint types** — 6 joint types as a comparison grid with example bones and motion (ComparisonGrid)
  4. **Spine curves** — labelled cervical / thoracic / lumbar / sacral with normal vs lordosis vs kyphosis examples
  5. **Bone remodelling cycle** — osteoclast → resorption → osteoblast → formation as a cycle (CycleDiagram)
- **Tips**: calcium, vit D, weight-bearing exercise, posture, fall prevention, sleep

### 06 · Muscular

- **Hero stats**: 600+ muscles · 40% body weight · 3 muscle types
- **Journey**: Motor neuron signal → ACh release → calcium release → sliding filaments → contraction
- **Organs**: Biceps, Triceps, Quads, Glutes, Heart, Diaphragm, GI smooth muscle
- **Infographics**:
  1. **Major muscle map** — front + back of body labelled with named muscle groups (HotspotImage)
  2. **3 muscle types comparison** — skeletal / smooth / cardiac side-by-side with cell shape, control, striation (ComparisonGrid)
  3. **Sarcomere mechanics** — relaxed → contracted state with actin / myosin / Z-discs labelled (CrossSection)
  4. **Action potential × contraction** — **SyncedDiagram**: AP graph synced with calcium release + cross-bridge cycle animation
  5. **Antagonistic pair** — biceps vs triceps demo during elbow flexion / extension
- **Tips**: protein, strength training, rest, hydration, stretching, sleep

### 07 · Endocrine

- **Hero stats**: ~9 major glands · 50+ hormones · part-per-trillion sensitivity
- **Journey**: Hypothalamus → Pituitary → Target gland → Target tissue → Negative feedback
- **Organs (glands)**: Hypothalamus, Pituitary, Thyroid, Parathyroid, Adrenals, Pancreas (islets), Pineal, Thymus, Gonads
- **Infographics**:
  1. **Glands map** — body silhouette with each gland marked + arrow to its hormone (HotspotImage)
  2. **Hypothalamus → pituitary → target loop** — **SyncedDiagram**: feedback loop animated, hover any node to see hormones
  3. **Hormone reference table** — gland · hormone · action grid (ComparisonGrid)
  4. **Diurnal hormone rhythm** — 24-h chart of cortisol, melatonin, GH, testosterone curves
  5. **Glucose regulation cycle** — insulin / glucagon feedback as a cycle (CycleDiagram)
- **Tips**: sleep, light exposure, stress management, blood sugar, screens, exercise

### 08 · Lymphatic / Immune

- **Hero stats**: ~600 lymph nodes · 100 B immune cells · 0 RBC in lymph
- **Journey**: Pathogen → Skin barrier → Innate response → Adaptive response → Memory
- **Organs**: Spleen, Thymus, Tonsils, Lymph nodes, Bone marrow, Peyer's patches, Appendix
- **Infographics**:
  1. **Lymph node distribution** — body silhouette with major node clusters labelled (HotspotImage)
  2. **White cell zoo** — 5 white cell types as visual cards (neutrophil, lymphocyte, monocyte, eosinophil, basophil), each with shape, role, lifespan
  3. **Innate vs adaptive** — side-by-side comparison (speed, specificity, memory, components) (ComparisonGrid)
  4. **Immune response timeline** — day 0 to day 21 phase strip showing innate peak → adaptive peak → memory (Timeline)
  5. **Antibody-antigen binding** — diagram of Y-shaped antibody locking to antigen
  6. **Lymph circulation** — schematic showing lymph drainage path from tissue to subclavian vein
- **Tips**: sleep, vaccinate, hygiene, fibre, exercise, vit D

### 09 · Urinary

- **Hero stats**: 180 L filtered/day · 1.5 L urine/day · ~1M nephrons each kidney
- **Journey**: Renal artery → Glomerulus → Tubule → Loop of Henle → Collecting duct → Ureter → Bladder → Urethra
- **Organs**: Kidneys, Ureters, Bladder, Urethra, Nephron (sub-organ unit)
- **Infographics**:
  1. **Kidney cross-section** — cortex / medulla / pelvis / pyramids / capsule labelled (CrossSection)
  2. **Nephron detail** — Bowman's capsule + PCT + Loop of Henle + DCT + collecting duct (CrossSection)
  3. **Filtration → reabsorption → secretion** — **SyncedDiagram**: nephron stages synced with what enters/leaves the blood at each point
  4. **Urine vs plasma composition** — side-by-side bars showing concentration of urea, creatinine, glucose, Na+, etc. (BarChart)
  5. **Daily water balance** — input (drinks, food, metabolism) vs output (urine, sweat, breath, faeces) bars
- **Tips**: hydrate, salt, BP, blood sugar, NSAIDs, UTI prevention

### 10 · Reproductive

- **Hero stats**: 23 chromosomes per gamete · ~28-day cycle · 300 M sperm / ejaculation
- **Journey** (parallel): Female (ovary → fallopian → uterus → vagina) and Male (testis → epididymis → vas deferens → urethra)
- **Organs**: Ovaries, Uterus, Fallopian tubes, Vagina, Testes, Epididymis, Prostate, Penis
- **Infographics**:
  1. **Side-by-side anatomy** — labelled male and female reproductive anatomy panels (CrossSection ×2)
  2. **Menstrual cycle chart** — 28-day strip showing hormones (FSH, LH, oestrogen, progesterone), follicular phases, and uterine lining thickness in parallel (Timeline)
  3. **Spermatogenesis stages** — spermatogonium → spermatocyte → spermatid → sperm, with chromosome count at each stage
  4. **Fertilisation → implantation** — day 0 to day 7 timeline showing zygote → morula → blastocyst → implantation (Timeline)
  5. **HPG axis loop** — hypothalamus → pituitary → gonads feedback (CycleDiagram)
  6. **Contraception methods overview** — comparison grid: barrier / hormonal / IUD / sterilisation / fertility awareness with typical-use efficacy bars (ComparisonGrid + BarChart)
  7. **Pregnancy trimester timeline** — 40-week strip showing trimester boundaries, key milestones (heartbeat ~6 wk, viability ~24 wk), and fetal-size scale (Timeline)
- **Tips**: STI prevention, screening, pelvic health, lifestyle, sleep, age awareness

### 11 · Integumentary

- **Hero stats**: ~2 m² skin · 1.5 kg / year shed · 28-day turnover
- **Journey**: Epidermis → Dermis → Hypodermis (layer-by-layer descent)
- **Organs**: Epidermis, Dermis, Sweat glands, Sebaceous glands, Hair follicles, Nails, Melanocytes
- **Infographics**:
  1. **Skin cross-section** — full stack: stratum corneum → granulosum → spinosum → basale → dermis (with vessels, glands, follicles) → hypodermis (LayerStack + CrossSection hybrid)
  2. **Epidermis layers stack** — 5 epidermal layers as a labelled stack (LayerStack)
  3. **Thermoregulation diagram** — vasodilation + sweating (hot) vs vasoconstriction + shivering (cold) side-by-side
  4. **Wound healing stages** — haemostasis → inflammation → proliferation → remodelling timeline (Timeline)
  5. **UV → melanin response** — diagram of melanocyte → keratinocyte melanin transfer
  6. **Skin appendages map** — hair follicle / sweat gland / sebaceous gland / nail as comparison cards
- **Tips**: SPF, hydration, sleep, gentle cleansing, sun avoidance peak hours, mole checks

---

## 6 · Build order

1. ✅ Astro project init (package.json, configs, install) — **done**
2. ✅ Move legacy files into `legacy/` and `public/` — **done**
3. **`src/styles/tokens.css`** — shared design tokens, base styles, scroll-reveal animation
4. **`src/data/systems.ts`** — typed central content module
5. **`src/components/`** core — Nav, Footer, Hero, SectionHeader, JourneyStep, OrganCard, FactCard, TipCard
6. **`src/components/SyncedDiagram.astro`** — generic synced trace+anatomy+legend component (powers ECG-heart in circulatory, and future synced visuals on other pages)
7. **`src/layouts/BaseLayout.astro`** — wraps every page with html/head/nav/footer
8. **`src/pages/index.astro`** — port hub from `legacy/index.html` (use BaseLayout + System cards)
9. **`src/pages/digestive.astro`** — port `legacy/human-digestive-system.html` content into Astro
10. **`src/pages/circulatory.astro`** — *first user of `<SyncedDiagram>` (ECG × heart anatomy)*
11. **`src/pages/nervous.astro`** — new general anatomy page; section linking to `/neuro-ml-complete.html`
12. **`src/pages/respiratory.astro`** — could later add `<SyncedDiagram>` for breath cycle × lung volume
13. **`src/pages/skeletal.astro`**
14. **`src/pages/muscular.astro`** — could later add `<SyncedDiagram>` for action potential × sarcomere
15. **`src/pages/endocrine.astro`** — could later add `<SyncedDiagram>` for hormone feedback loop × glands
16. **`src/pages/lymphatic-immune.astro`**
17. **`src/pages/urinary.astro`** — could later add `<SyncedDiagram>` for nephron filtration stages
18. **`src/pages/reproductive.astro`**
19. **`src/pages/integumentary.astro`**
20. `npm run build` — verify everything compiles, no broken links
21. `npm run dev` — open browser, confirm visually

Note: circulatory is moved earlier in the order so the `<SyncedDiagram>` component is
proven against a real use case before later pages adopt it.

---

## 7 · How external data will plug in later

When ready, the data module becomes a build-time fetch:

```ts
// src/data/systems.ts (future)
const wikipediaSummary = async (title: string) =>
  fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`).then(r => r.json());

export const systems = await Promise.all([
  buildSystem('digestive', await wikipediaSummary('Human_digestive_system')),
  // ...
]);
```

Pages stay identical. Astro re-runs the fetch on every `npm run build`, so the
content auto-refreshes when the site is rebuilt. For per-user dynamic data, we
can later add a small server endpoint or migrate to Astro's SSR mode.

---

## 8 · How to run

```bash
npm run dev      # local dev server (usually http://localhost:4321)
npm run build    # static build to dist/
npm run preview  # serve the production build locally
```
