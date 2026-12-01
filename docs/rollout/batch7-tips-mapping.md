# Batch 7: reviewed habit mappings

Baseline: 6c741b519fcddfd1ed0d308207a178fe44db068a. Reviewed 2026-12-01. All 66 titles and full bodies come from unchanged src/content/systems/*.json. Editorial mappings live in src/data/habit-rows.ts, keyed by system and original title. Each title maps once; missing mappings fail the build.

Each row below was checked against its own source text. The complete supporting sentence is quoted to retain the context for review. This checks fidelity to existing content, not independent medical validity; doubtful source claims are listed in [batch7-issues.md](batch7-issues.md) without correcting the source. Full original wording remains verbatim in native Why? details. The last column is always visible.

Direct implications are limited to the stated mechanism: avoiding a named hazard, supporting the named process, or early detection. Vitamin D association rows retain linked language and do not promise supplementation will prevent infection or falls. The brain-fat row states DHA is a brain fat; it does not invent a disease-prevention benefit. Cross-system tags use only organs/processes actually mentioned or directly identified by the source (continence = urinary; GI = gut). No figure adds a new anatomical or numerical claim.

The independent test contracts enumerate conditions separately from production data; the UI suite additionally extracts every numeric token from each original body and checks it outside details. Every body is compared verbatim, with no whitespace-normalisation of the preserved sentence.

## digestive

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Stay Hydrated | Saliva · stomach · waste | Fluids and lubrication | Water is essential for saliva, gastric juices, and lubricating waste. Aim for 2–2.5 L of fluids daily — more if active or in heat. | 2–2.5 L of fluids daily; more if active or in heat. |
| Eat the Rainbow & Fibre | Gut microbiome | Diversity + regular transit | 30+ different plant foods per week feeds a diverse microbiome. Soluble + insoluble fibre regulates transit and feeds beneficial bacteria. | 30+ plant foods per week; soluble + insoluble fibre. |
| Chew Thoroughly | Digestion | Slower eating; aids absorption | Aim for 20–30 chews per bite. Chewing is the only digestive step under your conscious control — it slows eating and aids absorption. | 20–30 chews per bite; the only consciously controlled digestive step. |
| Move Your Body | Gut transit · microbiome | Less constipation; more diversity | Exercise speeds gut transit, reduces constipation risk, and increases microbiome diversity. Athletes have notably more diverse gut bacteria. | Exercise; athletes have more diverse gut bacteria. |
| Prioritise Sleep | Gut barrier · microbiome | Barrier function + diversity | Your gut has its own circadian rhythm. 7–9 hours supports microbiome diversity and gut barrier function. | 7–9 hours; the gut has a circadian rhythm. |
| Try Time-Restricted Eating | Gut cleaning wave | Overnight cleaning | A 10–12 hour eating window lets the gut's Migrating Motor Complex (the cleaning wave) do its work overnight. | 10–12 hour eating window; Migrating Motor Complex. |

## nervous

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Protect Sleep | Brain · glymphatic system | Clears metabolic waste | During deep sleep, the glymphatic system flushes metabolic waste (including amyloid-β) from your brain. Chronic sleep loss accelerates neurodegeneration. | Deep sleep; clears amyloid-β. Chronic sleep loss accelerates neurodegeneration. |
| Keep Learning | Synapses | New connections at any age | Novelty and challenge build new synapses at any age (neuroplasticity). Languages, instruments, dance — anything that stretches you mentally. | Novelty + mental challenge: languages, instruments, dance. |
| Move Often | Neurons · BDNF | Cognitive gains | Aerobic exercise boosts BDNF (brain-derived neurotrophic factor) — essentially fertilizer for neurons. Even 20 min/day shows measurable cognitive gains. | Aerobic exercise; even 20 min/day. |
| Stay Social | Cognition | Linked to healthy brain aging | Social connection is one of the strongest predictors of cognitive health in aging. Loneliness raises dementia risk as much as smoking. | In aging; loneliness raises dementia risk as much as smoking. |
| Mindfulness | Prefrontal cortex · amygdala | Thicker cortex; less reactivity | Regular meditation thickens prefrontal cortex and reduces amygdala reactivity — measurable in MRI within 8 weeks. | Regular meditation; measurable in MRI within 8 weeks. |
| Omega-3s & Antioxidants | Brain | DHA is a brain fat | Brain is 60% fat by weight, much of it DHA. Oily fish, walnuts, flax. Berries and dark leafy greens for antioxidants. | 60% fat by weight, much DHA; fish, walnuts, flax; berries + greens for antioxidants. |

## circulatory

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Move Daily | Heart | Lower resting rate; better stroke volume | 150 min/week of moderate cardio (brisk walk, swim, cycle) lowers resting heart rate, improves stroke volume, and drops cardiovascular mortality risk by 30%. | 150 min/week moderate cardio; cardiovascular mortality risk drops by 30%. |
| Mind the Salt | Blood pressure | Limit sodium-driven pressure rises | Excess sodium raises blood pressure. Aim for <2,300 mg/day. Reading food labels finds hidden sodium in bread, sauces, processed foods. | <2,300 mg/day; check bread, sauces and processed-food labels. |
| Stay Smoke-Free | Vessel linings · BP | Quitting reverses much cardiovascular risk | Smoking damages vessel linings, raises BP, and is the single largest preventable cause of cardiovascular death. Quitting reverses much of the risk within 5 years. | Within 5 years of quitting. |
| Know Your Numbers | Cardiovascular risk | Catch silent risks early | BP, cholesterol (LDL, HDL, triglycerides), HbA1c, resting heart rate. Annual checkups catch silent risks early. | Annual checks: BP, LDL, HDL, triglycerides, HbA1c, resting heart rate. |
| Hydrate | Blood (also: heart) | Avoid dehydration strain | Blood plasma is ~92% water; whole blood is ~80% water overall (red cells make up ~45% of its volume). Mild dehydration thickens blood and strains the heart. 2–2.5 L/day baseline, more in heat or exercise. | Baseline 2–2.5 L/day; more in heat or exercise. Water: plasma ~92%, whole blood ~80%; red cells ~45% by volume. Mild dehydration thickens blood. |
| Omega-3s | Vessels · triglycerides | Lower triglycerides + inflammation | Oily fish 2× a week (or plant sources like flax/chia/walnuts) lowers triglycerides, reduces inflammation, and supports vessel health. | Oily fish 2× a week, or plant sources: flax/chia/walnuts. |

## respiratory

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Cardio | Diaphragm · intercostals | Stronger breathing; efficient O₂ extraction | Aerobic exercise strengthens diaphragm and intercostals, increases lung capacity 5–15%, and improves O₂ extraction efficiency. | Aerobic exercise; lung capacity increases 5–15%. |
| Smoke-Free Life | Cilia · alveoli | Cessation begins repair | Smoking destroys cilia, scars alveoli (COPD), and is the leading preventable cause of lung cancer. Cessation begins repair within weeks. | Within weeks; smoking destroys cilia and scars alveoli (COPD). |
| Air Quality | Lung tissue | Protection from PM2.5 | PM2.5 from traffic, wildfires, indoor cooking damages lung tissue. HEPA filters, masks, and good ventilation matter. | PM2.5: HEPA filters, masks + ventilation. |
| Breathing Exercises | Breathing | Less stress; better O₂ efficiency | Box breathing, diaphragmatic breathing, pursed-lip breathing — all reduce stress and improve O₂ efficiency. Try 4-4-4-4 (in-hold-out-hold) for calm. | Box, diaphragmatic, pursed-lip; 4-4-4-4 (in-hold-out-hold) for calm. |
| Sit Tall | Diaphragm · tidal volume | Avoid slouching compression | Slouching compresses the diaphragm and reduces tidal volume by up to 30%. Posture matters for breath. | Slouching reduces tidal volume by up to 30%. |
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
| Hydrate | Muscle | Maintain endurance + strength | Muscle is ~75% water. Dehydration saps endurance more than maximal strength (~10% vs ~2%). The old "dehydration causes cramps" idea is now considered a myth — exercise cramps are mainly neuromuscular. | ~75% water; dehydration loss: endurance ~10% vs maximal strength ~2%. Cramps mainly neuromuscular; dehydration causation considered a myth. |
| Stretch & Mobilise | Range of motion (also: joints) | Preserve mobility | Daily mobility work preserves range of motion. Tight muscles → poor posture → joint stress. | Daily; tight muscles → poor posture → joint stress. |
| Vitamin D | Muscle strength | Low D linked to weakness + falls | Low vit D is strongly linked to muscle weakness and falls in older adults. 15 min of sun daily, or supplement if deficient. | In older adults; 15 min of sun daily, or supplement if deficient. |

## endocrine

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Protect Sleep | Most hormonal rhythms | Sleep-linked daily timing | Most hormones (cortisol, melatonin, GH, leptin) follow a daily rhythm tied to sleep. 7–9 hours nightly, consistent timing. | 7–9 hours nightly, consistent timing. |
| Morning Light | Circadian clock | Anchors hormonal rhythms | Bright light within 1 hour of waking sets your circadian clock and anchors hormonal rhythms. Outdoor is best. | Bright light within 1 hour of waking; outdoor is best. |
| Manage Stress | Cortisol (also: immunity · blood sugar) | Manage chronic stress effects | Chronic stress = chronically high cortisol = belly fat, immune suppression, blood sugar issues. Meditation, breathwork, time outdoors. | Meditation, breathwork, time outdoors. |
| Stable Blood Sugar | Insulin (also: thyroid · adrenals · reproductive hormones) | Fewer spikes | Spikes drive insulin spikes. Prefer fibre, protein, healthy fats over refined carbs. Helps thyroid, adrenals, reproductive hormones. | Fibre, protein, healthy fats over refined carbs. |
| Limit Evening Screens | Melatonin | Limit blue-light suppression | Blue light after sunset suppresses melatonin. Dim screens, use night mode, avoid screens 1 hour before bed. | After sunset: dim screens, night mode; avoid screens 1 hour before bed. |
| Exercise | Insulin · cortisol | Sensitivity + normalised rhythm | Improves insulin sensitivity, raises growth hormone + testosterone, normalises cortisol rhythm. Mix cardio + resistance. | Cardio + resistance; raises growth hormone + testosterone. |

## lymphatic-immune

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Sleep | Immune cells | Production + re-equipping | Immune cells are heavily produced and re-equipped during sleep. <7h doubles cold susceptibility. Consistent 7–9h is one of the strongest immune supports. | Consistent 7–9h; <7h doubles cold susceptibility. |
| Vaccinate | Memory cells | Train without the disease | Vaccines train memory cells without the disease. Annual flu, scheduled boosters, travel-specific, COVID — discuss with your doctor. | Annual flu, scheduled boosters, travel-specific, COVID; discuss with your doctor. |
| Hygiene | Infection defence (also: lungs · gut) | Prevent respiratory + GI infections | Handwashing remains the single most effective intervention against respiratory + GI infections. 20 seconds with soap. | Handwashing: 20 seconds with soap. |
| Fibre + Diversity | Gut microbiome (also: gut) | Trains + modulates immunity | A diverse gut microbiome trains and modulates immunity. 30+ plant foods per week. Fermented foods (kimchi, yoghurt, kefir) help. | 30+ plant foods per week; fermented foods help. |
| Moderate Exercise | Immune surveillance | Daily movement boosts surveillance | Daily movement boosts immune surveillance. But avoid overtraining — extreme endurance temporarily suppresses immunity. | Avoid overtraining; extreme endurance temporarily suppresses immunity. |
| Vitamin D | Immunity | Low D linked to higher infection rates | Low vit D is linked to higher infection rates. Sun, oily fish, fortified foods, or supplement (if levels are low). | Sun, oily fish, fortified foods; supplement if levels are low. |

## urinary

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Hydrate | Kidneys · urine | Reduce concentration + stone risk | 2–2.5 L of fluids per day baseline. Pale-yellow urine = well hydrated. Concentrated dark urine stresses the kidneys and raises stone risk. | Baseline 2–2.5 L fluids/day; pale-yellow urine = well hydrated. |
| Low Salt | Kidneys | Less long-term BP strain | High sodium raises blood pressure → strains kidneys long-term. <2,300 mg/day. Watch for hidden sodium in processed foods. | <2,300 mg/day; check processed foods. |
| BP & Blood Sugar | Kidneys | Catch and treat risks early | High BP and diabetes are the two leading causes of kidney failure. Annual screening, treat early. | Annual screening; treat early. BP + diabetes: two leading kidney-failure causes. |
| NSAID Caution | Kidneys | Limit possible NSAID damage | Long-term NSAIDs (ibuprofen, naproxen) can damage kidneys, especially when dehydrated. Use sparingly; ask about alternatives. | Long-term ibuprofen/naproxen, especially when dehydrated; use sparingly, ask about alternatives. |
| UTI Prevention | Urinary tract | Infection prevention | For females: wipe front to back, urinate after sex, stay hydrated, don't hold urine. Cranberry has weak evidence; hydration is strongest. | For females: wipe front to back, urinate after sex, hydrate, don’t hold urine. Cranberry evidence weak; hydration strongest. |
| Move | Kidneys (also: blood pressure · blood sugar · weight) | Kidney protection | Exercise improves blood pressure, blood sugar, weight — all kidney-protective. Avoid extreme dehydration during long endurance events. | Avoid extreme dehydration during long endurance events. |

## reproductive

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| Safe Sex | STIs · contraception | Condoms protect against STIs | Condoms remain the only contraception that also prevents STIs. Combine methods for higher efficacy. Discuss long-acting reversible options (IUD, implant) for reliability. | Only method covering both; combine for efficacy; discuss long-acting IUD/implant reliability. |
| Screenings | Cervix · prostate · STIs | Early detection | Pap test (cervical, every 3–5 years 21–65), STI testing if sexually active, prostate exam discussion 50+. Catch issues early. | Pap: every 3–5 years, ages 21–65; STI testing if sexually active; prostate exam discussion 50+. |
| Diet & Weight | Sex hormones | Hormonal balance | Healthy weight supports balanced sex hormones. Both very low and very high body fat disrupt cycles + fertility. | Very low and very high body fat disrupt cycles/fertility. |
| Sleep | Most reproductive hormones (also: endocrine) | Secretion during sleep | Sleep is when growth hormone, testosterone, and most reproductive hormones are secreted. Chronic deprivation suppresses them all. | Chronic deprivation suppresses all. |
| No Smoking | Reproductive health | Avoid smoking-linked risks | Smoking is linked to lower fertility, earlier menopause, erectile dysfunction, and pregnancy complications. | Lower fertility, earlier menopause, erectile dysfunction, pregnancy complications. |
| Stress & Pelvic Health | Pelvic floor (also: urinary) | Continence + sexual function | Chronic stress raises cortisol → suppresses sex hormones. Pelvic floor exercises (Kegels) support continence and sexual function for all genders. | Kegels for all genders; chronic stress suppresses sex hormones via cortisol. |

## integumentary

| Tip title | Body part / process | Benefit | Exact supporting words in the original tip | Visible numbers and context |
|---|---|---|---|---|
| SPF Daily | Skin | Less cancer, photoaging + pigmentation | Daily broad-spectrum SPF 30+ even on cloudy days reduces skin cancer, photoaging, and pigmentation. Reapply every 2 hours in direct sun. | Daily broad-spectrum SPF 30+ even on cloudy days; reapply every 2 hours in direct sun. |
| Hydrate | Skin barrier | Support barrier function | Topical moisturisers + adequate water support skin barrier function. Look for ceramides, hyaluronic acid, glycerin. | Topical moisturisers + adequate water. |
| Sleep | Skin barrier | Night-time repair | Skin barrier repair peaks at night. Chronic sleep deprivation increases trans-epidermal water loss and visible aging. | Chronic deprivation increases water loss + visible aging. |
| Gentle Cleansing | Skin barrier | Avoid cleansing damage | Hot showers, harsh soaps, and aggressive scrubbing damage the skin barrier. Lukewarm water, pH-balanced cleanser, pat dry. | Lukewarm water, pH-balanced cleanser, pat dry. |
| Avoid Peak Sun | Skin · UV exposure | More reliable protection | UV is strongest 10am–4pm. Hats, shade, long sleeves are more reliable than sunscreen alone. Avoid tanning beds entirely. | 10am–4pm strongest UV; hats, shade, sleeves over sunscreen alone. Avoid tanning beds entirely. |
| Mole Checks | Skin · moles | Spot changes for review | Annual full-skin self-exams. Watch for ABCDE: Asymmetry, Border irregularity, Color variation, Diameter >6mm, Evolution. See a derm if anything changes. | Annual full-skin self-exams. ABCDE: Asymmetry, Border irregularity, Color variation, Diameter >6mm, Evolution. See a derm if anything changes. |
