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
- [ ] **Lymphatic / Immune (08)**
- [ ] **Urinary (09)**
- [ ] **Reproductive (10)**
- [ ] **Integumentary (11)**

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
