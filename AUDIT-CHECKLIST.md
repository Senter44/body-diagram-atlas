# Accuracy Audit — Runbook & Checklist

Fact-checking each body-system page against authoritative medical sources, applying
corrections, and adding citations. Pattern proven on digestive + nervous; repeat for the rest.

> Nothing in this work is committed yet. All changes are local.

---

## Status

- 2026-12-02 - Round 4: resolved R3-new-01-R3-new-04; build and 12 suites pass (3,530 checks), 24 UI views have 0 issues. [Changes, sources and comparison details](docs/rollout/content-fixes.md#round-4-round-3-new-issues-2026-12-02). Whole-system statuses unchanged.

- 2026-12-01 — Round 3: resolved the 52 approved rollout IDs (27 imprecise, 25 incorrect); build and 12 suites pass (3,528 checks), 24 route/width audits have 0 issues. Sources, visual checks and 4 new unfixed issues: [content-fixes.md](docs/rollout/content-fixes.md#round-3-rollout-issues-2026-12-01). Remaining whole-system audit statuses are unchanged.

- [x] **Digestive (01)** — full audit · 3 corrections · citations rendering
- [x] **Nervous (02)** — full audit · 2 corrections · citations rendering
- [x] **Circulatory (03)** — full audit (re-verified, all 3-0) · 5 corrections · citations rendering
- [x] **Respiratory (04)** — full audit · 4 corrections · citations rendering
- [x] **Skeletal (05)** — full audit (2 passes, markitdown PDF routing) · 5 corrections · citations rendering
- [x] **Muscular (06)** — full audit (markitdown PDF routing) · 7 corrections · citations rendering
- [x] **Endocrine (07)** — full audit (markitdown PDF routing) · 4 corrections + 2 citations · page was largely accurate
- [x] **Lymphatic / Immune (08)** — full audit (2026-12) · 154 claim records · all 8 facts cited
- [x] **Urinary (09)** — full audit (2026-12) · 163 claim records · all 8 facts cited
- [x] **Reproductive (10)** — full audit (2026-12) · 211 claim records · all 8 facts cited
- [x] **Integumentary (11)** — full audit (2026-12) · 155 claim records · all 8 facts cited

---

## The per-system procedure (proven)

For each system `<id>`:

1. **Extract claims** — read `src/content/systems/<id>.json` and pull every quantitative claim
   (hero stats, journey `info` values, organ `stats`, `facts`). Also grep
   `src/pages/<id>.astro` for figures baked into inline infographics (charts, hotspots, captions).
2. **Run the audit** — invoke `/deep-research` (or `Workflow` name `deep-research`) with args =
   the claim list + "for EACH claim: verdict (Correct/Imprecise/Outdated/Incorrect) + corrected
   value + one-line reason + citation; flag textbook myths" + a **"scrutinize especially"** list
   (see hints below).
3. **Read the report** — focus on `findings` / `confirmed` with 3-0 or 2-1 votes.
4. **Apply corrections** to `src/content/systems/<id>.json` **and** any inline repeats in
   `src/pages/<id>.astro` (grep the old figure to find every occurrence — they often repeat in a
   hotspot/caption/section-header).
5. **Add citations** — give corrected `facts` a `"source"` and `"sourceUrl"`, then make sure
   `src/pages/<id>.astro`'s `facts.map(...)` passes `source={f.source} sourceUrl={f.sourceUrl}`
   (FactCard already renders them). Done for digestive/nervous/circulatory; **needed per page**
   the first time that page gets a citation.
6. **Build + verify**:
   ```
   npm run build
   ```
   Then grep `dist/<id>/index.html`: stale figure → expect 0; corrected figure + citation → present.
7. Tick the box above.

---

## "Scrutinize especially" hints per remaining system (likely myths / imprecisions)

- **Respiratory** — "lung surface area = a tennis court (~70 m²)" (same myth family as the gut;
  real ~40–75 m²?); 480 M alveoli (range 274–790 M); 6 L total lung capacity; ~12,000 L air/day.
- **Skeletal** — 206 bones (adult; infants ~270); "femur is the strongest bone"; bones ~14–15%
  of body weight; bone-remodeling timeline.
- **Muscular** — "600+ muscles" (count varies ~600–650, definition-dependent); "smiling uses
  fewer muscles than frowning" (myth); "strongest muscle" (masseter vs glute vs heart — define);
  muscle ~40% of body weight.
- **Endocrine** — "50+ hormones"; "9 major glands"; part-per-trillion hormone sensitivity;
  pineal/melatonin claims.
- **Lymphatic / Immune** — "~600 lymph nodes" (varies 500–700); lymph volume; immune-cell counts;
  spleen blood-filtering figures.
- **Urinary** — 180 L filtered/day; 1.5 L urine/day; ~1 million nephrons per kidney (declines with
  age); nephron/tubule lengths.
- **Reproductive** — "300 M sperm per ejaculation"; "28-day cycle" (median is ~29, wide variation);
  oocyte counts (born with ~1–2 M, ~300–400 ovulated); egg viability ~12–24 h.
- **Integumentary** — skin ~1.5–2 m²; "largest organ" (true); ~0.5–1 kg skin cells shed/year;
  ~28-day epidermal turnover; "skin regenerates every 28 days" nuance.

---

## Corrections already applied (keep consistent / cite the same way)

| System | Correction |
|---|---|
| Digestive | small-intestine surface 250 m² → **~30 m²** ("half a badminton court", tennis-court is a myth); gut bacteria 30 T → **~38 T** (Sender 2016); microbiome donut reframed as **varies between individuals** |
| Nervous | cerebellum **~70% → ~80%** of neurons (~69 B, Herculano-Houzel 2009); synapses **100 T → "~100 T–1 quadrillion" range** (Tang 2001) |
| Respiratory | lung surface **"70 m² = tennis court" → ~70–140 m², about ⅓ of a tennis court** (PMC8863270); diaphragm **"75% of breathing work" → ~60–75% of tidal volume**; removed unsourced **">250 M air passages"**; olfactory receptors **~12 M → ~10–20 M** (confirmed correct: 480 M alveoli, lobes, tracheal rings, 23 generations, air composition) |
| Circulatory | "blood is 92% water" → **plasma ~92%; whole blood ~80%** (red cells ~45% by volume); hypertension **>140/90 → ≥130/80** (2017 ACC/AHA; older/EU ≥140/90); capillary surface **~600 m² → varies ~350–7,000 m²**; SA node **"fires 60–100" → intrinsic ~100/min, resting 60–100 (vagal tone)**; vessel length **100,000 km flagged as a Krogh-1922 overestimate** (Poole 2021) |
| Endocrine | cortisol peak **~6–8 am → ~8 am** (cortisol awakening response, ~08:30; nadir midnight — Debono); **~9 glands hedged as definition-dependent** (NIH/NCI cites 8, SEER); feedback stability **"within ~10%" → "Tightly held"** (figure unsupported); T4 **~80 µg → 80–100 µg/day**; **50+ hormones** enriched (NIH ">50", up to 200+) + ppt sensitivity cited. No change (confirmed): posterior pituitary stores ADH/oxytocin, master-gland framing, pituitary ~500 mg, melatonin peak ~2–4 am, thymus shrinks/T-cell, ppt "20 Olympic pools" analogy |
| Muscular | skeletal muscle **~40% → ~30–40% body weight** (≈38% men / ≈31% women, MRI; Janssen 2000); strongest muscle masseter **"exceed 100 kg" → up to ~90 kg (200 lb)** + soleus = greatest absolute force (LoC); smallest muscle stapedius **"1 mm" myth → ~5 mm**; muscle count **600+ enriched (~640 central, ~600–840)**; diaphragm **"only skeletal muscle involuntary in sleep" → reworded** (false); hydrate tip **"strength 5–10% + cramp risk" → endurance ~10% vs strength ~2%; dehydration-cramp link is a myth**; sarcopenia **"~1%/yr after 30" → ~3–8%/decade, accelerating after 60**. No change: gluteus largest-by-mass, quads largest group, Ca²⁺ 100×, NMJ ~0.5 ms, ~20% BMR, ~75% water, 3 muscle types |
| Skeletal | femur **"30× body weight" myth removed** → in vivo hip ~2.5× BW walking / ~5.5× jogging / ~8× stumbling; fractures at several kN (Bergmann/OrthoLoad, PMID 11410170); calcium **~1000 → 1,000–1,200 mg/day** age/sex-dependent (IOM 2010 / NIH ODS); sleep **"lowers bone density independent of other factors" → animal-only, human evidence mixed**; bone weight **~14% noted as ~12–15% range** (ICRP Pub 70 / Hickman 2019); joints **~360 flagged soft (~250–360)**. Confirmed accurate (no change): 206 / ~270 / fuse-by-25 / axial 80 + appendicular 126 / skull 22 / hand 27 + foot 26 / ~10%/yr / fracture timeline / pelvis 3 bones |

---

## Infrastructure already in place (no need to rebuild)

- `src/content/config.ts` — `facts` schema has optional `source` + `sourceUrl`.
- `src/components/FactCard.astro` — renders a `.fact-src` citation line (links if `sourceUrl`).
- Quiz auto-inherits corrections (it reads the same collection data) — no separate quiz edits needed.

---

## Commands

```bash
npm run build     # validates all JSON against schema + builds; a bad value fails the build
npm run dev       # preview at http://localhost:4321
```

Verify a correction landed (example):
```bash
# from repo root, after building
grep -c "OLD VALUE" dist/<id>/index.html   # expect 0
grep -c "NEW VALUE" dist/<id>/index.html   # expect > 0
```

---

## Gotchas

- **Session limit**: deep-research runs are heavy (~2–5 M tokens, 100+ agents) and can hit the
  account session limit mid-verification — that degrades a pass (everything defaults to
  "refuted/0-0"). Run them **spaced out / when limits are fresh**; if the verify step failed,
  re-run that system. (This is what happened to circulatory's first pass.)
- **UTF-8, no BOM** for the JSON files (em-dashes, ², ×, · must survive; a BOM breaks `JSON.parse`).
- After a JSON edit, **also grep the page** (`src/pages/<id>.astro`) — figures are often repeated
  in an inline hotspot, chart caption, or section-header body.
- Per page, the **first** citation requires adding `source={f.source} sourceUrl={f.sourceUrl}` to
  that page's `facts.map(...)`.
- **Minor refinements deliberately not applied** (optional, your call later): digestive colon pH
  5.5→~6–7, transit "24 h" is the low end (~23–37 h), serotonin 90%→~90–95%; nervous "60% fat"
  should say *dry weight* + glymphatic sleep-clearance is under active 2024–25 debate.
```


## 2026-12-01 — Step 0 known-problem corrections

The owner authorized content edits limited to the 39 recorded rollout/pilot problems. All 39 were rechecked against authoritative sources: 38 received scoped wording corrections; S3 retained an accepted rib-classification convention. Exact old/new wording, verdicts, changed file:line references, sources, out-of-scope discoveries and build/UI evidence are in [docs/rollout/content-fixes.md](docs/rollout/content-fixes.md). Earlier audit entries and rollout inventories remain historical records.


- **2026-12-01 follow-up:** Rechecked and corrected only U6–U11 and N4–N7 (4 imprecise, 4 incorrect, 2 unsupported measurements replaced cautiously); proportional urinary chart is opt-in. Exact sources, ledger resolutions, N8–N10 deferred issues and validation are in [content-fixes.md](docs/rollout/content-fixes.md#u6). Full-system audit status is unchanged.

- **2026-12-02 — Round 5:** Resolved [R4-new-01](docs/rollout/content-fixes.md#round5-r4-new-01): clarified typical/perfect use using WHO and CDC; chart values unchanged.

## Full audit (2026-12) — Lymphatic / Immune

2026-12-08 · **154 records: 128 Correct, 16 Imprecise, 0 Outdated, 9 Incorrect, 1 Unresolvable.** Includes 43 re-checked records overlapping earlier rounds. Every occurrence, source and reason is in [audit-lymphatic-immune.md](docs/rollout/audit-lymphatic-immune.md).

| System | Correction |
|---|---|
| Lymphatic / Immune | **600 → about 600**; **1.8 T adult → reference adult man**; stomach **pH 1.5 → fasting ~1–3**; axillary **~30 → ~20–30 per side**. [OpenStax](https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems), [Sender 2023](https://doi.org/10.1073/pnas.2308511120); numerical cross-checks in the log. |
| Lymphatic / Immune | **Unique antigen → antigens can be shared**; **one-antigen-only specificity → cross-reactions possible** (new repeat missed by L8); neutralisation **destroys virus → can prevent entry without destruction**; pus **successful battle → infection may persist**. [Specificity review](https://pubmed.ncbi.nlm.nih.gov/30723137/), [OpenStax antibodies](https://openstax.org/books/anatomy-and-physiology-2e/pages/21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies). |
| Lymphatic / Immune | Thymus **childhood peak → puberty**; lymph propulsion **only movement/breathing → also intrinsic vessel contractions**; return site **heart/veins → jugular–subclavian junctions**; **plasma leaks → fluid filters**. Unsupported whole-network **hundreds of km → named thoracic duct ~36–45 cm**; total length remains unresolvable. [Lymphatic pumping review](https://pubmed.ncbi.nlm.nih.gov/15109561/); sources for duct anatomy are in the log. |
| Lymphatic / Immune | Neutrophil **6-hour lifespan → ~6–19 h blood half-life**; monocytes **become → can become macrophages**; eosinophil **8–12 days → in tissue**. **14-day vaccine response → flu-specific ~2 weeks**; variable fever timing; vaccine schedules depend on age/risk/product/location; deficiency correction distinguished from unsupported immune-boosting claims. [CDC flu](https://www.cdc.gov/flu/vaccine-types/). Earlier NK, marrow and antibody-repertoire fixes retained. |

## Full audit (2026-12) — Urinary

2026-12-08 · **163 records: 139 Correct, 23 Imprecise, 0 Outdated, 1 Incorrect, 0 Unresolvable.** Includes 67 re-checked records; U1–U11 remain intact except explicitly logged new qualifications. Details: [audit-urinary.md](docs/rollout/audit-urinary.md).

| System | Correction |
|---|---|
| Urinary | **1.5 L/day → ~1.5 L/day**; **4× concentration → up to ~4× final urine/plasma**; **25 cm → ~25 cm** where stated as fixed; **150 mL urge → first sensation ~150–250 mL**; glomerular **50 mmHg → capillary ~50–55 mmHg**. [OpenStax reabsorption](https://openstax.org/books/anatomy-and-physiology-2e/pages/25-6-tubular-reabsorption), [StatPearls urination](https://www.ncbi.nlm.nih.gov/books/NBK562181/). |
| Urinary | **99% → about 99%**; nephron count qualified for variation/age; **125 mL/min normal → approximate young-adult GFR**; cortex **most of nephron → glomeruli + convoluted tubules**. [GFR](https://www.ncbi.nlm.nih.gov/books/NBK500032/), [Denic 2017](https://pubmed.ncbi.nlm.nih.gov/28614683/). |
| Urinary | Urine colour **proves hydration → often reflects dilution/concentration**; dark-urine kidney stress **→ low volume concentrates stone-forming salts**; **2,300 mg sodium → US guidance**; **annual screening → risk-dependent intervals**; short urethra **the reason → one reason for UTI risk**; habits **protect for life → support kidney health**. Daily water ledger labelled an example. Hub **60% → typical adult ~50–60%**, with citation. [NIDDK](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/prevention), [OpenStax fluid compartments](https://openstax.org/books/anatomy-and-physiology-2e/pages/26-1-body-fluids-and-fluid-compartments). |

## Full audit (2026-12) — Reproductive

2026-12-08 · **211 records: 168 Correct, 32 Imprecise, 1 Outdated, 6 Incorrect, 4 Unresolvable.** Includes 89 re-checked records. Earlier R1–R7, fertile-window, phase and contraception corrections retained; exact new issues are distinguished in [audit-reproductive.md](docs/rollout/audit-reproductive.md).

| System | Correction |
|---|---|
| Reproductive | Purpose-only subtitle **→ reproductive + hormone functions**; birth eggs **~1 M → method-dependent ~0.5–2 M** (three occurrences, unresolvable universal count); uterus **5 L maximum → typical term ~5 L**; testes **2°C → 2–4°C cooler**; epididymis **6 m coiled → ~6 m uncoiled**; vas **30 → ~40–45 cm**; **3 glands → 3 gland types**. [OpenStax testicular anatomy](https://openstax.org/books/anatomy-and-physiology-2e/pages/27-1-anatomy-and-physiology-of-the-testicular-reproductive-system), [2026 ovarian-reserve review](https://doi.org/10.1093/humupd/dmaf031). |
| Reproductive | Prostate **alkaline protection → enzymes + citrate**: measured pH and textbook descriptions conflict, so no categorical pH assertion remains. **Puberty until death → can continue into old age**; sperm **3–5 days → favourable tract conditions**; egg **24 h → ~12–24 h** where presenting a range. **21–35 d → FIGO adult 24–38 d**, naming the convention; 28-day illustration retained. [Menstrual cycle](https://www.ncbi.nlm.nih.gov/books/NBK500020/), [ASRM fertility](https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2022/). |
| Reproductive | FSH **early peak → early rise + mid-cycle surge**; primary spermatocyte **~22 → ~22–24 days**, spermatid **~24 → ~23–24 days**; implantation **complete at day 7 → begins ~6–7 days**; morula reaches uterus, blastocyst forms there; hormonal contraception **always stops ovulation → ovulation and/or cervical mucus**. Published typical-use chart rates retained. [OpenStax embryonic development](https://openstax.org/books/anatomy-and-physiology-2e/pages/28-2-embryonic-development), [WHO 2025](https://www.ncbi.nlm.nih.gov/books/NBK619457/table/ch1.tab1/). |
| Reproductive | **Week 40 birth → approximate due date**; **heartbeat → ultrasound cardiac activity ~week 6**; ambiguous second-trimester lengths **→ week 27 ~37 cm head-to-heel (NHS)**; movement **~18 → ~16–24 weeks**; fixed viability **24 → survival sometimes possible ~22–24 weeks with intensive care**; mature lungs **37 → development continues**. Fertility chance qualified by age/timing, STI screening by risk, body-fat effect by “can”, and pelvic-floor benefits by evidence. [NHS week 27](https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-27/); all pregnancy cross-checks and the single-source size limitation are logged. |

## Full audit (2026-12) — Integumentary

2026-12-08 · **155 records: 108 Correct, 42 Imprecise, 0 Outdated, 5 Incorrect, 0 Unresolvable.** Includes 44 re-checked records. Earlier turnover/shedding fixes retained, with a missed 1 g/day diagram repeat corrected and measurement uncertainty made explicit. Details: [audit-integumentary.md](docs/rollout/audit-integumentary.md).

| System | Correction |
|---|---|
| Integumentary | Area **2 → about 2 m²**; **waterproof → water-resistant** throughout; keratinocytes **95 → ~90–95%**; epidermis **5 layers → 4 thin / 5 thick** in the missed organ stat; collagen **70% → ~70–75% of dry skin mass**; melanocytes **1,500 → ~900–1,500/mm²**, site-dependent; **same counts across races → similar counts, pigment varies**. [OpenStax skin](https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin), [epidermal morphology review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5685878/). |
| Integumentary | Eccrine glands **everywhere → most skin**; **2 types → 2 main types**; sweat **0.5–1 → resting ~0.1–0.2 L/day**, distinct from insensible loss; **10 L maximum → can reach ~10 L in extreme heat**. Sebaceous glands **all open into follicles → most**; activity **peaks → rises at puberty**. Hair **only three hairless sites → examples**, **2–7-year cycle → scalp growth phase**; **nails 3 mm/month → fingernails**. [Sweat review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7125257/), [OpenStax appendages](https://openstax.org/books/anatomy-and-physiology-2e/pages/5-2-accessory-structures-of-the-skin). |
| Integumentary | Basal production **all skin cells → keratinocytes**; granulosum **keratin → keratohyalin granules**; missed shedding repeat **1 → textbook ~1.5 g/day**, with measured variability in page/hub. Skin **fixed 37°C → near ~37°C / usual ~36.5–37.5°C**; vasodilation heat loss conditional on cooler surroundings; tanning **prevents further DNA damage → partial defence, UV damage still occurs**. [Gilbert epidermis](https://www.ncbi.nlm.nih.gov/books/NBK10037/), [CDC UV guidance](https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/sun-exposure-in-travelers.html). |
| Integumentary | Wound phases **sequential/fixed → overlapping, approximate**; early repair **3 days → days to weeks**, remodelling **1 → ~1–2 years**, inflammation **0–3 → ~0–5 days**, scab **certain → may form**, new skin/scar timing qualified. Sleep **night-only repair/causal ageing → daily rhythms/observed association**; sun-protection timing qualified and measures combined. [Wound biology](https://www.ncbi.nlm.nih.gov/books/NBK3938/), [sleep study](https://pubmed.ncbi.nlm.nih.gov/25266053/). |

All four pages: unsupported “fastest way to learn” **→ retrieval practice and spaced review help retention**. All **32 FactTiles** now have `source`/`sourceUrl`; the two checked hub facts are cited. Only expected text in `tests/ui-audit/batch7-contracts.mjs` changed (18 string literals; no assertion logic weakened). Per-system logs contain exact strings, full verification results, source-access limitations and screenshot references. The other seven systems remain outside this edit scope.

**Verification (2026-12-08):** final build and diagram validation passed; all 12 routes at 1440/390 px returned **0 UI issues**; all 13 requested suites passed sequentially (**3,830 reported checks**). Changed diagram/label screenshots were inspected at both widths. Baseline comparison covered all 24 views, repeated every nonzero pair, and isolated a skeletal crop artifact: the final skeletal diagrams matched exactly. Remaining significant differences are on the four audited pages and hub; unchanged pages show at most 1–2 one-level navigation pixels. Build exit was 0 despite nonfatal Vite dependency-optimiser diagnostics from sandbox access restrictions. Full reports and the preserved artifact/recheck evidence are linked in each audit log. Branch remains `audit/four-systems`; no dependencies, commit or push.
