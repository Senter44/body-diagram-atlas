# Batch 7: reviewed habit mappings

Round 3 update (2026-12-01): the 27 changed tip rows below now quote the corrected source and visible mapping. All unchanged rows retain the rollout wording. Sources, qualifiers and decisions: [Round 3 content fixes](content-fixes.md#round-3-rollout-issues-2026-12-01).

Baseline: 6c741b519fcddfd1ed0d308207a178fe44db068a. Reviewed 2026-12-01. All 66 titles and full bodies come from unchanged src/content/systems/*.json. Editorial mappings live in src/data/habit-rows.ts, keyed by system and original title. Each title maps once; missing mappings fail the build.

Each row below was checked against its own source text. The complete supporting sentence is quoted to retain the context for review. This checks fidelity to existing content, not independent medical validity; doubtful source claims are listed in [batch7-issues.md](batch7-issues.md) without correcting the source. Full original wording remains verbatim in native Why? details. The last column is always visible.

Direct implications are limited to the stated mechanism: avoiding a named hazard, supporting the named process, or early detection. Vitamin D association rows retain linked language and do not promise supplementation will prevent infection or falls. The brain-fat row states DHA is a brain fat; it does not invent a disease-prevention benefit. Cross-system tags use only organs/processes actually mentioned or directly identified by the source (continence = urinary; GI = gut). No figure adds a new anatomical or numerical claim.

The independent test contracts enumerate conditions separately from production data; the UI suite additionally extracts every numeric token from each original body and checks it outside details. Every body is compared verbatim, with no whitespace-normalisation of the preserved sentence.

## digestive

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Stay Hydrated | Saliva · stomach · waste | Fluids and lubrication | Water is essential for saliva, gastric juices, and lubricating waste. About 2–2.5 L of fluids daily is a rough guide for healthy adults without a prescribed fluid limit — more if active or in heat. | ~2–2.5 L of fluids daily for healthy adults without a prescribed fluid limit; more if active or in heat. |
| Eat the Rainbow & Fibre | Gut microbiome | Variety linked with diversity | 30+ different plant foods per week was linked with greater gut microbiome diversity in an observational study, not established as a universal target. Soluble + insoluble fibre regulates transit and feeds beneficial bacteria. | 30+ plant foods per week: observational association, not a universal target; soluble + insoluble fibre. |
| Chew Thoroughly | Digestion | Slower eating; breaks food up | 20–30 chews per bite can be a cue to slow down, not a universal target; food texture matters. Chewing is voluntarily controlled and breaks food up for digestion — it is not the only digestive action you can control. | 20–30 chews per bite as a cue, not a universal target; texture matters. Voluntary, but not the only consciously controlled digestive action. |
| Move Your Body | Gut transit · microbiome | Less constipation; more diversity | Exercise speeds gut transit, reduces constipation risk, and increases microbiome diversity. Athletes have notably more diverse gut bacteria. | Exercise; athletes have more diverse gut bacteria. |
| Prioritise Sleep | Gut barrier · microbiome | Barrier function + diversity | Your gut has its own circadian rhythm. 7–9 hours supports microbiome diversity and gut barrier function. | 7–9 hours; the gut has a circadian rhythm. |
| Try Time-Restricted Eating | Gut cleaning wave | Leaves an overnight fast | A 10–12 hour eating window leaves an overnight fast. The gut's Migrating Motor Complex (the cleaning wave) works between meals; this specific window is not proven to improve it. | 10–12 hour eating window; overnight fast. Migrating Motor Complex works between meals; this window is not proven to improve it. |

## nervous

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Protect Sleep | Brain · glymphatic system | Sleep-linked brain-fluid movement | During deep sleep, brain-fluid movement changes; how this affects waste clearance, including amyloid-β, is still being studied. Chronic sleep loss is linked with neurodegenerative disease, but causation and direction are complex. | Deep sleep; amyloid-β clearance is still being studied. Chronic sleep loss is linked with neurodegenerative disease, not a proven one-way cause. |
| Keep Learning | Synapses | New connections at any age | Novelty and challenge build new synapses at any age (neuroplasticity). Languages, instruments, dance — anything that stretches you mentally. | Novelty + mental challenge: languages, instruments, dance. |
| Move Often | Neurons · BDNF | Cognitive gains | Aerobic exercise boosts BDNF (brain-derived neurotrophic factor) — essentially fertilizer for neurons. Even 20 min/day shows measurable cognitive gains. | Aerobic exercise; even 20 min/day. |
| Stay Social | Cognition | Linked to healthy brain aging | Social connection is linked with cognitive health in aging. Loneliness is associated with higher dementia risk in observational studies; comparisons with smoking concern mortality, not equivalent dementia risk. | In aging; loneliness is associated with dementia in observational studies. Smoking comparisons concern mortality, not dementia equivalence. |
| Mindfulness | Prefrontal cortex · amygdala | Possible functional MRI changes | Regular meditation has been linked with changes in amygdala-related activity on functional MRI after 8 weeks in some studies. Prefrontal cortex thickening after this short course is not consistently demonstrated. | Regular meditation; some studies after 8 weeks. Amygdala-related function may change; cortical thickening is not consistently shown. |
| Omega-3s & Antioxidants | Brain | DHA is a brain fat | Brain is ~60% fat by dry weight; DHA is one of its important fatty acids. Oily fish, walnuts, flax. Berries and dark leafy greens for antioxidants. | ~60% fat by dry weight; DHA is one important fatty acid. Fish, walnuts, flax; berries + greens for antioxidants. |

## circulatory

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Move Daily | Heart | Lower resting rate; better stroke volume | 150 min/week of moderate cardio (brisk walk, swim, cycle) can lower resting heart rate and improve stroke volume. This activity level was linked with ~30% lower cardiovascular mortality than inactivity in adult cohort analyses, not a guaranteed personal reduction. | 150 min/week moderate cardio: ~30% lower cardiovascular mortality risk versus inactivity in adult cohort analyses, not a personal guarantee. |
| Mind the Salt | Blood pressure | Limit sodium-driven pressure rises | Excess sodium raises blood pressure. Aim for <2,300 mg/day. Reading food labels finds hidden sodium in bread, sauces, processed foods. | <2,300 mg/day; check bread, sauces and processed-food labels. |
| Stay Smoke-Free | Vessel linings · BP | Quitting lowers cardiovascular risk | Smoking damages vessel linings, raises BP, and is the single largest preventable cause of cardiovascular death. Quitting is linked with lower cardiovascular risk within 5 years compared with continuing to smoke; excess risk versus never-smokers can persist much longer. | Within 5 years versus continuing smokers; excess risk versus never-smokers can persist longer. |
| Know Your Numbers | Cardiovascular risk | Catch silent risks early | BP, cholesterol (LDL, HDL, triglycerides), HbA1c, resting heart rate. Annual checkups catch silent risks early. | Annual checks: BP, LDL, HDL, triglycerides, HbA1c, resting heart rate. |
| Hydrate | Blood · heart | Avoid dehydration strain | Blood plasma is ~92% water; whole blood is ~80% water overall (red cells make up ~45% of its volume). Mild dehydration thickens blood and strains the heart. About 2–2.5 L/day is a rough baseline for healthy adults without a prescribed fluid limit, more in heat or exercise. | Baseline ~2–2.5 L/day for healthy adults without a prescribed fluid limit; more in heat or exercise. Water: plasma ~92%, whole blood ~80%; red cells ~45% by volume. Mild dehydration thickens blood. |
| Omega-3s | Vessels · triglycerides | Lower triglycerides + inflammation | Oily fish 2× a week (or plant sources like flax/chia/walnuts) lowers triglycerides, reduces inflammation, and supports vessel health. | Oily fish 2× a week, or plant sources: flax/chia/walnuts. |

## respiratory

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Cardio | Diaphragm · intercostals | Fitness + efficient O₂ use | Aerobic exercise improves fitness and O₂ use. In healthy adults, lung capacity usually changes little with short-term training; better endurance does not require larger lungs. | Aerobic exercise; healthy adult lung capacity usually changes little with short-term training. |
| Smoke-Free Life | Cilia · alveoli | Cessation begins repair | Smoking destroys cilia, scars alveoli (COPD), and is the leading preventable cause of lung cancer. Cessation begins repair within weeks. | Within weeks; smoking destroys cilia and scars alveoli (COPD). |
| Air Quality | Lung tissue | Protection from PM2.5 | PM2.5 from traffic, wildfires, indoor cooking damages lung tissue. HEPA filters, masks, and good ventilation matter. | PM2.5: HEPA filters, masks + ventilation. |
| Breathing Exercises | Breathing | Less stress; better O₂ efficiency | Box breathing, diaphragmatic breathing, pursed-lip breathing — all reduce stress and improve O₂ efficiency. Try 4-4-4-4 (in-hold-out-hold) for calm. | Box, diaphragmatic, pursed-lip; 4-4-4-4 (in-hold-out-hold) for calm. |
| Sit Tall | Diaphragm · tidal volume | Posture can affect breathing | Slouching can restrict chest movement. In one small study of healthy adults, mean tidal volume was ~14% lower when slumped than upright; posture effects vary. | Slouching: ~14% shallower breaths in one small study. |
| Vaccinate | Respiratory infections | Prevent some leading infections | Flu, pneumococcal, COVID-19 — vaccines prevent some of the leading respiratory infections, especially important if you have asthma or COPD. | Flu, pneumococcal, COVID-19; especially important if you have asthma or COPD. |

## skeletal

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Calcium + Vit D | Calcium absorption · bones | Vitamin D aids absorption | ~1,000–1,200 mg calcium / day (age- and sex-dependent: 1,000 mg for adults 19–50; 1,200 mg for women 51+ and everyone 71+) from dairy, leafy greens, fortified foods. Vitamin D (sun + diet) helps absorption. Both peak in young adulthood, then maintenance is critical. | Calcium: ~1,000–1,200 mg/day, age- and sex-dependent. 1,000 mg: adults 19–50; 1,200 mg: women 51+, everyone 71+. Young-adult peak; then maintenance. Vitamin D: sun + diet. |
| Weight-Bearing Exercise | Bone remodelling (also: joints) | Stronger under load | Bone strengthens under load. Walking, jogging, dancing, weights — all signal bone to remodel stronger. Swimming is great for joints but does less for bone. | Walk, jog, dance, weights; swimming helps joints but does less for bone. |
| Posture | Spinal discs (also: muscles) | Avoid uneven compression | Sustained poor posture compresses discs unevenly and stresses muscles attached to bone. Stand tall, ergonomic workstation, regular movement breaks. | Avoid sustained poor posture; stand tall, ergonomic workstation, regular breaks. |
| Fall Prevention | Hips | Reduce falls and fracture risk | In older adults, hip fractures are devastating. Remove tripping hazards, good lighting, balance training (tai chi, yoga), strong quads. | In older adults: remove trip hazards, good lighting, balance training, strong quads. |
| Sleep | Bone remodelling | General bone-health support | Bone remodelling follows a daily (circadian) rhythm. Severe sleep deprivation lowers bone density in animal studies, but human evidence is still mixed — so aim for consistent, sufficient sleep as general bone-health support. | Consistent, sufficient sleep; daily rhythm. Severe deprivation lowers density in animal studies; human evidence is still mixed. |
| No Smoking | Bone density | Avoid smoking-related bone loss | Smoking accelerates bone loss by impairing blood supply, calcium absorption, and oestrogen production. Heavy alcohol also reduces bone density. | Also: heavy alcohol reduces bone density. |

## muscular

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Adequate Protein | Muscle | Repair + growth | ~1.2–2 g/kg body weight daily for active adults. Distribute across meals. Critical for muscle repair and growth. | ~1.2–2 g/kg body weight daily for active adults; distribute across meals. |
| Strength Train | Muscle mass | Preserve into old age | Resistance 2–3×/week preserves muscle mass into old age. From mid-life, muscle mass falls ~3–8% per decade, accelerating after 60 (sarcopenia). | Resistance 2–3×/week; from mid-life, mass falls ~3–8% per decade, accelerating after 60 (sarcopenia). |
| Recover | Muscle repair | Most repair during sleep | Most muscle repair happens during sleep. 48 hours between training the same muscle group. Overtraining stalls progress. | 48 hours between training the same muscle group; overtraining stalls progress. |
| Hydrate | Muscle | Maintain endurance + strength | Muscle is ~75% water. A review estimated dehydration-related losses of ~10% in high-intensity endurance and ~2% in maximal strength; effects vary with fluid loss and protocol. Exercise cramps are mainly linked to neuromuscular fatigue, but are multifactorial; fluid and electrolyte losses can contribute. | ~75% water; review estimates: high-intensity endurance ~10% vs maximal strength ~2%, varying by fluid loss and protocol. Cramps: mainly neuromuscular fatigue; fluid/electrolyte losses can contribute. |
| Stretch & Mobilise | Range of motion (also: joints) | Preserve mobility | Daily mobility work preserves range of motion. Tight muscles → poor posture → joint stress. | Daily; tight muscles → poor posture → joint stress. |
| Vitamin D | Muscle strength | Low D linked to weakness + falls | Low vit D is linked to muscle weakness and falls in older adults. Around 15 min of sun daily is an example for some light-skinned adults in UK summer, not a universal target; skin, season and UV levels matter. Supplement if deficient. | Linked to weakness/falls in older adults. ~15 min sun daily: example for some light-skinned adults in UK summer, not universal; skin, season and UV matter. Supplement if deficient. |

## endocrine

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Protect Sleep | Most hormonal rhythms | Sleep-linked daily timing | Most hormones (cortisol, melatonin, GH, leptin) follow a daily rhythm tied to sleep. 7–9 hours nightly, consistent timing. | 7–9 hours nightly, consistent timing. |
| Morning Light | Circadian clock | Anchors hormonal rhythms | Bright light within 1 hour of waking sets your circadian clock and anchors hormonal rhythms. Outdoor is best. | Bright light within 1 hour of waking; outdoor is best. |
| Manage Stress | Cortisol · immunity · blood sugar | Manage chronic stress effects | Chronic stress can alter cortisol rhythms and is linked with abdominal fat, immune changes and blood sugar problems; cortisol is not always high. Meditation, breathwork, time outdoors. | Chronic stress can alter cortisol rhythms, not always raise them. Meditation, breathwork, time outdoors. |
| Stable Blood Sugar | Insulin (also: thyroid · adrenals · reproductive hormones) | Fewer spikes | Spikes drive insulin spikes. Prefer fibre, protein, healthy fats over refined carbs. Helps thyroid, adrenals, reproductive hormones. | Fibre, protein, healthy fats over refined carbs. |
| Limit Evening Screens | Melatonin | Limit blue-light suppression | Blue light after sunset suppresses melatonin. Dim screens, use night mode, avoid screens 1 hour before bed. | After sunset: dim screens, night mode; avoid screens 1 hour before bed. |
| Exercise | Insulin · cortisol | Sensitivity + normalised rhythm | Improves insulin sensitivity, raises growth hormone + testosterone, normalises cortisol rhythm. Mix cardio + resistance. | Cardio + resistance; raises growth hormone + testosterone. |

## lymphatic-immune

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Sleep | Immune cells | Supports immune-cell activity | Sleep supports immune-cell activity. In one adult virus-challenge study, <7h of sleep was linked with ~3× the odds of a cold versus ≥8h, not a universal risk multiplier. Consistent 7–9h supports immune health. | Consistent 7–9h; <7h linked with ~3× cold odds versus ≥8h in one adult virus-challenge study, not a universal risk multiplier. |
| Vaccinate | Memory cells | Train without the disease | Vaccines train memory cells without the disease. Annual flu, scheduled boosters, travel-specific, COVID — discuss with your doctor. | Annual flu, scheduled boosters, travel-specific, COVID; discuss with your doctor. |
| Hygiene | Infection defence · lungs · gut | Help prevent respiratory + GI infections | Handwashing helps prevent respiratory + GI infections, alongside other measures. 20 seconds with soap. | Handwashing: 20 seconds with soap. |
| Fibre + Diversity | Gut microbiome · gut | Trains + modulates immunity | A diverse gut microbiome trains and modulates immunity. 30+ plant foods per week was linked with greater gut diversity in an observational study, not proven to boost immunity. Fermented foods (kimchi, yoghurt, kefir) can help support diversity. | 30+ plant foods per week: observational diversity link, not proven immune benefit; fermented foods can help. |
| Moderate Exercise | Immune surveillance | Daily movement supports surveillance | Daily movement supports immune surveillance. Avoid overtraining; extreme endurance temporarily changes circulating immune-cell counts, but this alone does not prove suppressed immunity. | Avoid overtraining; extreme endurance temporarily changes circulating cell counts, not proof of suppressed immunity. |
| Vitamin D | Immunity | Low D linked to higher infection rates | Low vit D is linked to higher infection rates. Sun, oily fish, fortified foods, or supplement (if levels are low). | Sun, oily fish, fortified foods; supplement if levels are low. |

## urinary

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Hydrate | Kidneys · urine | Reduce concentration + stone risk | About 2–2.5 L of fluids per day is a rough baseline for healthy adults without a prescribed fluid limit. Pale-yellow urine = well hydrated. Concentrated dark urine stresses the kidneys and raises stone risk. | Baseline ~2–2.5 L fluids/day for healthy adults without a prescribed fluid limit; pale-yellow urine = well hydrated. |
| Low Salt | Kidneys | Less long-term BP strain | High sodium raises blood pressure → strains kidneys long-term. <2,300 mg/day. Watch for hidden sodium in processed foods. | <2,300 mg/day; check processed foods. |
| BP & Blood Sugar | Kidneys | Catch and treat risks early | High BP and diabetes are the two leading causes of kidney failure. Annual screening, treat early. | Annual screening; treat early. BP + diabetes: two leading kidney-failure causes. |
| NSAID Caution | Kidneys | Limit possible NSAID damage | Long-term NSAIDs (ibuprofen, naproxen) can damage kidneys, especially when dehydrated. Use sparingly; ask about alternatives. | Long-term ibuprofen/naproxen, especially when dehydrated; use sparingly, ask about alternatives. |
| UTI Prevention | Urinary tract | Infection prevention | For females: wipe front to back, urinate after sex, stay hydrated, don't hold urine. Cranberry can help prevent recurrent UTIs in some groups; extra water helped women with recurrent UTIs who drank little. Neither is a treatment for an existing infection. | For females: wipe front to back, urinate after sex, hydrate, don’t hold urine. Cranberry may help some recurrent UTIs; neither treats an infection. |
| Move | Kidneys (also: blood pressure · blood sugar · weight) | Kidney protection | Exercise improves blood pressure, blood sugar, weight — all kidney-protective. Avoid extreme dehydration during long endurance events. | Avoid extreme dehydration during long endurance events. |

## reproductive

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Safe Sex | STIs · contraception | Condoms reduce STI risk | Latex or synthetic condoms reduce STI risk with correct, consistent use, alongside preventing pregnancy; protection is incomplete. Combine methods for higher efficacy. Discuss long-acting reversible options (IUD, implant) for reliability. | Latex/synthetic condoms: correct, consistent use; incomplete protection. Combine methods for efficacy; discuss long-acting IUD/implant reliability. |
| Screenings | Cervix · prostate · STIs | Early detection | For average-risk US adults with a cervix (HRSA): ages 21–29: Pap every 3 years; ages 30–65: HPV testing every 5 years (preferred), or Pap every 3 years. STI testing if sexually active. Discuss PSA screening at 50–69 for average prostate-cancer risk (ACS); risk and health affect timing. | Average-risk US guidance: Pap every 3 years, ages 21–29; ages 30–65, HPV every 5 years (preferred) or Pap every 3 (HRSA). STI testing if sexually active. PSA discussion 50–69 at average risk (ACS); risk/health affect timing. |
| Diet & Weight | Sex hormones | Hormonal balance | Healthy weight supports balanced sex hormones. Both very low and very high body fat disrupt cycles + fertility. | Very low and very high body fat disrupt cycles/fertility. |
| Sleep | Reproductive hormone rhythms · endocrine | Hormone-specific sleep effects | Sleep influences growth hormone, testosterone and reproductive hormone rhythms in different ways. Chronic deprivation can disrupt these rhythms; it does not uniformly suppress every hormone. | Growth hormone, testosterone and other rhythms respond differently. Chronic deprivation can disrupt rhythms; not all hormones are suppressed. |
| No Smoking | Reproductive health | Avoid smoking-linked risks | Smoking is linked to lower fertility, earlier menopause, erectile dysfunction, and pregnancy complications. | Lower fertility, earlier menopause, erectile dysfunction, pregnancy complications. |
| Stress & Pelvic Health | Pelvic floor · urinary | Continence + sexual function | Chronic stress can alter cortisol rhythms and reproductive hormone signalling. Pelvic floor exercises (Kegels) support continence and sexual function for all genders. | Kegels for all genders; chronic stress can alter cortisol rhythms and reproductive hormone signalling. |

## integumentary

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| SPF Daily | Skin | Less cancer, photoaging + pigmentation | Daily broad-spectrum SPF 30+ even on cloudy days reduces skin cancer, photoaging, and pigmentation. Reapply every 2 hours in direct sun. | Daily broad-spectrum SPF 30+ even on cloudy days; reapply every 2 hours in direct sun. |
| Hydrate | Skin barrier | Support barrier function | Topical moisturisers + adequate water support skin barrier function. Look for ceramides, hyaluronic acid, glycerin. | Topical moisturisers + adequate water. |
| Sleep | Skin barrier | Night-time repair | Skin barrier repair peaks at night. Chronic sleep deprivation increases trans-epidermal water loss and visible aging. | Chronic deprivation increases water loss + visible aging. |
| Gentle Cleansing | Skin barrier | Avoid cleansing damage | Hot showers, harsh soaps, and aggressive scrubbing damage the skin barrier. Lukewarm water, pH-balanced cleanser, pat dry. | Lukewarm water, pH-balanced cleanser, pat dry. |
| Avoid Peak Sun | Skin · UV exposure | More reliable protection | UV is strongest 10am–4pm. Hats, shade, long sleeves are more reliable than sunscreen alone. Avoid tanning beds entirely. | 10am–4pm strongest UV; hats, shade, sleeves over sunscreen alone. Avoid tanning beds entirely. |
| Mole Checks | Skin · moles | Spot changes for review | Regular full-skin self-exams; frequency depends on personal risk. Watch for ABCDE: Asymmetry, Border irregularity, Color variation, Diameter often >6mm (but melanoma can be smaller), Evolution. See a derm if anything changes. | Regular full-skin self-exams; frequency depends on risk. ABCDE: Asymmetry, Border irregularity, Color variation, Diameter often >6mm (can be smaller), Evolution. See a derm if anything changes. |
