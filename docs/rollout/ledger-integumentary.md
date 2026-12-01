# Integumentary rollout content ledger

Step 0 inventory · 2026-12-01 · source baseline: digestive pilot commit 2b9b6c4.

Scope: **journey + Skin Cross-Section; hot/cold cards + existing thermoregulation figure**, as agreed in Phase 2 · Round 3 and its accepted merge table. The epidermal enlargement stays separate; its thick/thin-skin qualification is inventoried as a linked-view obligation. Wound healing, UV/melanin, organs, facts and tips remain separate. Depth stations and glands must not become five successive layers.

Source JSON and page content are unchanged. Every row is a content obligation, not an endorsement of factual accuracy. Preserve all numbers, qualifiers, mechanisms and citations. **New destination is deliberately blank** for the owner-reviewed batch. HTML emphasis is removed below; wording is otherwise preserved.

## A. Journey inventory (src/content/systems/integumentary.json)

| Source field / identity | Original content, in full | New destination |
|---|---|---|
| journeys[0].steps[0] · identity | 01 · epidermis · Epidermis — The Outer Wall · 🛡️ |  |
| journeys[0].steps[0].body | The outermost layer, 0.05–1.5 mm thick. Five sub-layers in thick skin. Renews itself every ~28 days. Contains keratinocytes (95%), melanocytes (pigment), Langerhans cells (immune), and Merkel cells (touch). |  |
| journeys[0].steps[0].tags[0] | No blood vessels |  |
| journeys[0].steps[0].tags[1] | 28-day turnover |  |
| journeys[0].steps[0].tags[2] | Keratinocytes |  |
| journeys[0].steps[0].info[0] | Thickness: 0.05–1.5 mm |  |
| journeys[0].steps[0].info[1] | Sub-layers: 5 |  |
| journeys[0].steps[0].info[2] | Renewal: ~28 days |  |
| journeys[0].steps[1] · identity | 02 · dermis · Dermis — The Engineered Layer · 🏗️ |  |
| journeys[0].steps[1].body | The thick middle layer. Houses blood vessels, nerves, hair follicles, sweat glands, sebaceous glands, and collagen + elastin fibres that give skin strength and elasticity. |  |
| journeys[0].steps[1].tags[0] | Blood vessels |  |
| journeys[0].steps[1].tags[1] | Nerve endings |  |
| journeys[0].steps[1].tags[2] | Glands + follicles |  |
| journeys[0].steps[1].info[0] | Thickness: 1.5–4 mm |  |
| journeys[0].steps[1].info[1] | Contains: Vessels, nerves, glands |  |
| journeys[0].steps[2] · identity | 03 · hypodermis · Hypodermis — Insulation & Padding · 🌡️ |  |
| journeys[0].steps[2].body | The subcutaneous fat layer beneath dermis. Insulates against cold, cushions against impact, stores energy. Thickness varies widely across the body. |  |
| journeys[0].steps[2].tags[0] | Subcutaneous fat |  |
| journeys[0].steps[2].tags[1] | Insulation |  |
| journeys[0].steps[2].tags[2] | Energy store |  |
| journeys[0].steps[2].info[0] | Function: Insulation + cushion |  |
| journeys[0].steps[2].info[1] | Composition: Mostly adipose tissue |  |
| journeys[0].steps[3] · identity | 04 · sweat-glands · Sweat Glands — Cooling · 💧 |  |
| journeys[0].steps[3].body | ~3 million sweat glands. Eccrine glands (everywhere) release watery sweat for temperature regulation. Apocrine glands (armpits, groin) release thicker, odor-prone sweat. |  |
| journeys[0].steps[3].tags[0] | ~3 M glands |  |
| journeys[0].steps[3].tags[1] | Eccrine + apocrine |  |
| journeys[0].steps[3].info[0] | Glands: ~3 M |  |
| journeys[0].steps[3].info[1] | Output: up to 10 L/day (extreme heat) |  |
| journeys[0].steps[4] · identity | 05 · sebaceous-glands · Sebaceous Glands — Lubrication · 💆 |  |
| journeys[0].steps[4].body | Open into hair follicles. Secrete sebum — an oily mixture that waterproofs skin and hair. Most active during puberty (acne). |  |
| journeys[0].steps[4].tags[0] | Sebum |  |
| journeys[0].steps[4].tags[1] | Waterproofing |  |
| journeys[0].steps[4].tags[2] | Hair follicles |  |
| journeys[0].steps[4].info[0] | Most active: Puberty |  |
| journeys[0].steps[4].info[1] | Location: Skin + scalp |  |

## B. Page-local inventory

All locations below refer to src/pages/integumentary.astro. Textual labels and captions are listed separately from artwork relationships; pixel coordinates and colour values are layout, not scientific measurements.

### Journey header

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/integumentary.astro:48 · tagline | Layer by Layer |  |
| src/pages/integumentary.astro:48 · title | The Skin's Five Functional Stations |  |
| src/pages/integumentary.astro:49 · body | Skin is not one thing — it's a layered city, each level doing different jobs. |  |

### Thermoregulation station content

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/integumentary.astro:23 · record | id: t-hot-dilate; label: Too hot — vasodilation; description: Skin blood vessels widen, bringing warm blood close to the surface so heat radiates away. Skin flushes red.; duration: Hot |  |
| src/pages/integumentary.astro:24 · record | id: t-hot-sweat; label: Too hot — sweating; description: Sweat glands pump water onto the skin. As it evaporates it carries heat away — 1 mL of sweat removes ~580 calories.; duration: Hot |  |
| src/pages/integumentary.astro:25 · record | id: t-neutral; label: Just right — 37°C; description: Vessels and glands sit at baseline. Core temperature held within 0.5°C of 37°C.; duration: Neutral |  |
| src/pages/integumentary.astro:26 · record | id: t-cold-constrict; label: Too cold — vasoconstriction; description: Skin vessels narrow, keeping warm blood deep in the core. Skin pales and cools to reduce heat loss.; duration: Cold |  |
| src/pages/integumentary.astro:27 · record | id: t-cold-shiver; label: Too cold — shiver + goosebumps; description: Muscles shiver to generate heat (up to 5× resting metabolism). Tiny muscles raise hairs (goosebumps) — a leftover from furrier ancestors.; duration: Cold |  |

### Thermoregulation teaching figure

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/integumentary.astro:79 · tagline | ★ How It Works |  |
| src/pages/integumentary.astro:80 · title | How Skin Keeps You at 37°C |  |
| src/pages/integumentary.astro:82 · body | Your skin is a living thermostat. Hover a state — or press Play — to see how blood vessels, sweat glands, and hair respond to keep your core temperature steady. |  |
| src/pages/integumentary.astro:85 · title | Thermoregulation in action |  |
| src/pages/integumentary.astro:86 · caption | Two opposing strategies: shed heat when hot (widen vessels, sweat) and conserve it when cold (narrow vessels, shiver). |  |
| src/pages/integumentary.astro:89 · traceLabel | BODY STATE |  |
| src/pages/integumentary.astro:90 · anatomyLabel | WHAT THE SKIN DOES |  |
| src/pages/integumentary.astro:91 · playLabel | Play hot → cold |  |
| src/pages/integumentary.astro:92 · hint | Hover a state (hot → neutral → cold) or press Play. The skin cross-section shows vessels widening/narrowing, sweat appearing, and hairs standing up. |  |
| src/pages/integumentary.astro:99 · text text | HOT |  |
| src/pages/integumentary.astro:100 · text text | HOT |  |
| src/pages/integumentary.astro:101 · text text | 37°C |  |
| src/pages/integumentary.astro:102 · text text | COLD |  |
| src/pages/integumentary.astro:103 · text text | COLD |  |
| src/pages/integumentary.astro:111 · text text | epidermis |  |
| src/pages/integumentary.astro:113 · text text | dermis |  |
| src/pages/integumentary.astro:119 · text text | hair up |  |
| src/pages/integumentary.astro:131 · text text | vessels wide |  |
| src/pages/integumentary.astro:140 · text text | sweat! |  |
| src/pages/integumentary.astro:144 · text text | baseline |  |
| src/pages/integumentary.astro:148 · text text | vessels narrow |  |
| src/pages/integumentary.astro:154 · text text | shiver |  |

### Retained epidermal enlargement

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/integumentary.astro:166 · tagline | The Five Epidermis Layers |  |
| src/pages/integumentary.astro:166 · title | From Surface to Base |  |
| src/pages/integumentary.astro:167 · body | The epidermis itself is five micro-layers. Skin cells are born at the bottom and migrate up, dying and flattening as they reach the surface. |  |
| src/pages/integumentary.astro:169 · title | Epidermal layers (thick skin) |  |
| src/pages/integumentary.astro:170 · caption | In thin skin (most of body) the stratum lucidum is absent. Total epidermal thickness varies from 0.05 mm (eyelids) to 1.5 mm (soles). |  |
| src/pages/integumentary.astro:171 · topLabel | Surface |  |
| src/pages/integumentary.astro:172 · bottomLabel | Deep |  |
| src/pages/integumentary.astro:174 · record | name: Stratum Corneum; sublabel: corneocytes — dead, flattened; thickness: ~15–30 layers; description: Dead, flattened cells full of keratin. Sheds constantly — ~1 g per day. Forms the actual waterproof barrier. |  |
| src/pages/integumentary.astro:175 · record | name: Stratum Lucidum; sublabel: clear cells (thick skin only); thickness: ~3 layers; description: Thin transparent layer found only in palms and soles. Cells contain eleidin (a precursor to keratin). |  |
| src/pages/integumentary.astro:176 · record | name: Stratum Granulosum; sublabel: granular cells; thickness: ~3–5 layers; description: Cells start dying and filling with keratin granules. Also releases lipids that seal the layers above. |  |
| src/pages/integumentary.astro:177 · record | name: Stratum Spinosum; sublabel: prickle cells; thickness: ~8–10 layers; description: Spiny-looking cells linked by desmosomes. Langerhans (immune) cells live here. |  |
| src/pages/integumentary.astro:178 · record | name: Stratum Basale; sublabel: germinal layer; thickness: 1 cell layer; description: Where new skin cells are born by mitosis. Melanocytes and Merkel cells also live here. |  |

### Skin Cross-Section

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/integumentary.astro:187 · tagline | The Whole Picture |  |
| src/pages/integumentary.astro:187 · title | Skin Cross-Section |  |
| src/pages/integumentary.astro:188 · body | Zoom out from the epidermis and you see the full skin organ — dermis with all its inhabitants, plus the fatty hypodermis below. |  |
| src/pages/integumentary.astro:190 · title | A patch of skin, top to bottom |  |
| src/pages/integumentary.astro:191 · caption | Multiple organs in one — epidermis (barrier), dermis (vessels + nerves + glands + follicles), hypodermis (insulation). |  |
| src/pages/integumentary.astro:193 · record | label: Epidermis; description: 5-layer barrier, no blood vessels |  |
| src/pages/integumentary.astro:194 · record | label: Sebaceous gland; description: Oils the hair shaft and surface |  |
| src/pages/integumentary.astro:195 · record | label: Sweat gland (eccrine); description: Coiled tube — secretes watery sweat for cooling |  |
| src/pages/integumentary.astro:196 · record | label: Hypodermis (fat); description: Insulation, padding, energy storage |  |
| src/pages/integumentary.astro:197 · record | label: Hair shaft; description: Dead keratin; growth from follicle below |  |
| src/pages/integumentary.astro:198 · record | label: Touch receptor; description: Meissner, Pacinian, Merkel, Ruffini — different touch types |  |
| src/pages/integumentary.astro:199 · record | label: Blood capillaries; description: Bring nutrients, take waste, regulate skin temperature |  |
| src/pages/integumentary.astro:200 · record | label: Nerve fibres; description: Free nerve endings sense temperature, pain, light touch |  |

### Hot/cold cards

| Source location / field | Original content, in full | New destination |
|---|---|---|
| src/pages/integumentary.astro:265 · tagline | Living Thermostat |  |
| src/pages/integumentary.astro:265 · title | Hot · Cold · Just Right |  |
| src/pages/integumentary.astro:266 · body | Skin keeps your core within 0.5°C of 37°C. Two main strategies: vasoreactions for heat, sweating for cooling, shivering for warming. |  |
| src/pages/integumentary.astro:270 · h4 text | Too Hot |  |
| src/pages/integumentary.astro:272 · li text | Vasodilation — blood vessels widen, more heat radiates from skin (red flush) |  |
| src/pages/integumentary.astro:273 · li text | Sweat — evaporative cooling: 1 mL of sweat = ~580 cal of heat removed |  |
| src/pages/integumentary.astro:274 · li text | Behavioural — seek shade, remove clothing, drink cool water |  |
| src/pages/integumentary.astro:279 · h4 text | Too Cold |  |
| src/pages/integumentary.astro:281 · li text | Vasoconstriction — vessels narrow, keep blood (and heat) deep (pale, blue tinge) |  |
| src/pages/integumentary.astro:282 · li text | Shivering — involuntary muscle contractions generate heat (up to 5× resting metabolism) |  |
| src/pages/integumentary.astro:283 · li text | Piloerection — hairs stand up (less effective in humans — goosebumps) |  |
| src/pages/integumentary.astro:284 · li text | Brown fat — specialised fat burns to make heat (esp. in infants) |  |

### Artwork relationships and source citations

| Source | Meaning / obligation | New destination |
|---|---|---|
| Skin Cross-Section SVG | Epidermis above dermis; hypodermal fat below. Hair emerges from a follicle with attached sebaceous gland; eccrine coil has a duct to the surface. Vessels and receptors lie in deeper tissue. The thick/thin qualification must agree with the anatomy drawn. | |
| Thermoregulation SVG | Hot states show wider vessels/sweat; neutral is baseline; cold states narrow vessels; the shiver state raises hair and shows goosebumps/muscle activity. HOT / 37°C / COLD are state labels, not a real-duration route. | |
| Citations in inventoried journeys / page-local merge sections | No citation or sourceUrl fields/links occur in these source sections. Research links below are new review evidence, not existing page citations. |  |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / inherited statement | Why it is doubtful | Evidence and correction to consider | Resolution |
|---|---|---|---|---|
| I1 | `integumentary.json`, epidermis body says “Five sub-layers in thick skin” but info says simply “Sub-layers: 5”; `#crosssection` epidermis callout says “5-layer barrier” beside hair and sebaceous glands; epidermal-section header also says five without qualification | Five strata is specific to thick glabrous skin. Hair-bearing thin skin has four; thick palmar/plantar skin lacks hair follicles and sebaceous glands. The separate layer-stack caption has the needed qualification, but the mixed schematic and headline do not. | Keep the thick/thin condition beside the layer count and select one coherent skin example, or mark a composite explicitly. [OpenStax, Layers of the Skin](https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin) describes four versus five layers; [Southern Illinois University histology, skin](https://histology.siu.edu/intro/skin.htm) identifies the absent appendages in thick skin. | fixed — [Imprecise; exact changes and evidence](content-fixes.md#i1). |
| I2 | `thermoSegments[t-hot-sweat]`: “1 mL of sweat removes ~580 calories”; `#thermo` card: “1 mL of sweat = ~580 cal of heat removed” | The magnitude uses small calories (about 0.58 kcal), easily confused with food Calories. Heat removal depends on evaporation; sweat that drips away does not provide that latent cooling. The station prose mentions evaporation, but the standalone card equality loses the condition. | Label both the unit and evaporated quantity: approximately 0.58 kcal per gram of evaporated sweat, under the stated conditions. [Havenith et al., Evaporative cooling (2013)](https://journals.physiology.org/doi/full/10.1152/japplphysiol.01271.2012) gives approximately 2,430 J/g at 30°C and discusses effective cooling; [NIOSH, Working in Hot Environments](https://stacks.cdc.gov/view/cdc/210078/cdc_210078_DS1.pdf) explains that sweating cools through evaporation and humidity limits it. | fixed — [Imprecise; exact changes and evidence](content-fixes.md#i2). |

## Completeness check

Inventoried 1 journey group(s), 5 stations (35 journey rows), every body paragraph, every tag and every info label/value; 67 page-local text rows. Page coverage: Journey header; Thermoregulation station content; Thermoregulation teaching figure; Retained epidermal enlargement; Skin Cross-Section; Hot/cold cards. All new-destination cells remain empty.
