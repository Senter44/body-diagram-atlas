# Muscular rollout content ledger

Created 2026-12-01 for Step 0. Source JSON is unchanged. Batch 3 fills every New destination cell. The obligation column remains the historical Step 0 snapshot; destinations preserve the corrections made in f5723f2. Every source number, qualifier, tag and mechanism remains an obligation even when repeated elsewhere.

Scope: Journey + Action Potential × Contraction. The related Inside a Sarcomere comparison is inventoried as a retained linked figure, not an instruction to merge it. Muscle map, tissue comparison, disruptions, facts, tips and quiz remain separate.

## A. Journey inventory

Source: `src/content/systems/muscular.json`. Body paragraphs retain the complete wording; only HTML emphasis tags are removed for this table. Step identities, track labels and original ordering are preserved.

### Identity and titles

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (motor-neuron-signal).id / num / title | motor-neuron-signal / 01 / Motor Neuron Signal | Station 1 (signal): original title and number; source ID mapped explicitly through stepIds. |
| journeys[0].steps[0] (motor-neuron-signal).emoji (presentation marker) | 🧠 | Decorative emoji replaced by Station 1 (signal)'s numbered marker and named anatomy. |
| journeys[0].steps[1] (acetylcholine-released).id / num / title | acetylcholine-released / 02 / Acetylcholine Released | Station 2 (junction): original title and number; source ID mapped explicitly through stepIds. |
| journeys[0].steps[1] (acetylcholine-released).emoji (presentation marker) | ⚡ | Decorative emoji replaced by Station 2 (junction)'s numbered marker and named anatomy. |
| journeys[0].steps[2] (calcium-released).id / num / title | calcium-released / 03 / Calcium Released | Station 3 (calcium): original title and number; source ID mapped explicitly through stepIds. |
| journeys[0].steps[2] (calcium-released).emoji (presentation marker) | 💧 | Decorative emoji replaced by Station 3 (calcium)'s numbered marker and named anatomy. |
| journeys[0].steps[3] (cross-bridges-form).id / num / title | cross-bridges-form / 04 / Cross-Bridges Form | Station 4 (bridges): original title and number; source ID mapped explicitly through stepIds. |
| journeys[0].steps[3] (cross-bridges-form).emoji (presentation marker) | 🔗 | Decorative emoji replaced by Station 4 (bridges)'s numbered marker and named anatomy. |
| journeys[0].steps[4] (contraction).id / num / title | contraction / 05 / Contraction | Station 5 (pull): original title and number; source ID mapped explicitly through stepIds. M1/M3 series/parallel and concentric qualifications retained; M2 timing remains Varies by muscle. |
| journeys[0].steps[4] (contraction).emoji (presentation marker) | 💪 | Decorative emoji replaced by Station 5 (pull)'s numbered marker and named anatomy. M1/M3 series/parallel and concentric qualifications retained; M2 timing remains Varies by muscle. |

### Every body fact, number, qualification and mechanism

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (motor-neuron-signal).body | A motor neuron fires from the brain or spinal cord. The action potential races down its axon to the neuromuscular junction — the meeting point between nerve and muscle. | Station 1 (signal): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. |
| journeys[0].steps[1] (acetylcholine-released).body | At the NMJ, the neuron releases acetylcholine into the synaptic cleft. ACh binds to receptors on the muscle fibre, triggering its own action potential. | Station 2 (junction): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. |
| journeys[0].steps[2] (calcium-released).body | The muscle's action potential races along the sarcolemma into T-tubules, triggering the sarcoplasmic reticulum to dump calcium ions (Ca²⁺) into the cytoplasm. | Station 3 (calcium): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. |
| journeys[0].steps[3] (cross-bridges-form).body | Ca²⁺ binds troponin, moving tropomyosin off actin binding sites. Myosin heads (powered by ATP) attach to actin and pull — the sliding filament mechanism. | Station 4 (bridges): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. |
| journeys[0].steps[4] (contraction).body | Millions of sarcomeres shorten in parallel. The muscle pulls on its tendon, which pulls on bone. Motion happens. To relax, calcium is pumped back into storage — also ATP-powered. | Station 5 (pull): full current JSON paragraph verbatim in native Read more; mechanism and short labels above. M1/M3 series/parallel and concentric qualifications retained; M2 timing remains Varies by muscle. |

### Tags (one row per tag)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (motor-neuron-signal).tags[0] | Action potential | Station 1 (signal): original current JSON tag chip. |
| journeys[0].steps[0] (motor-neuron-signal).tags[1] | NMJ | Station 1 (signal): original current JSON tag chip. |
| journeys[0].steps[1] (acetylcholine-released).tags[0] | Acetylcholine | Station 2 (junction): original current JSON tag chip. |
| journeys[0].steps[1] (acetylcholine-released).tags[1] | Receptor binding | Station 2 (junction): original current JSON tag chip. |
| journeys[0].steps[2] (calcium-released).tags[0] | T-tubules | Station 3 (calcium): original current JSON tag chip. |
| journeys[0].steps[2] (calcium-released).tags[1] | Sarcoplasmic reticulum | Station 3 (calcium): original current JSON tag chip. |
| journeys[0].steps[3] (cross-bridges-form).tags[0] | Sliding filaments | Station 4 (bridges): original current JSON tag chip. |
| journeys[0].steps[3] (cross-bridges-form).tags[1] | ATP-powered | Station 4 (bridges): original current JSON tag chip. |
| journeys[0].steps[4] (contraction).tags[0] | Sarcomere shortens | Station 5 (pull): original current JSON tag chip. M1/M3 series/parallel and concentric qualifications retained; M2 timing remains Varies by muscle. |
| journeys[0].steps[4] (contraction).tags[1] | Motion | Station 5 (pull): original current JSON tag chip. M1/M3 series/parallel and concentric qualifications retained; M2 timing remains Varies by muscle. |

### Info stats (one row per label/value pair)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (motor-neuron-signal).info[0].label / value | Signal speed: ~100 m/s | Station 1 (signal): original current JSON stat label and large value. |
| journeys[0].steps[1] (acetylcholine-released).info[0].label / value | Delay: ~0.5 ms | Station 2 (junction): original current JSON stat label and large value. |
| journeys[0].steps[1] (acetylcholine-released).info[1].label / value | Vesicles released: ~200 | Station 2 (junction): original current JSON stat label and large value. |
| journeys[0].steps[2] (calcium-released).info[0].label / value | Ca²⁺ rise: 100× | Station 3 (calcium): original current JSON stat label and large value. |
| journeys[0].steps[3] (cross-bridges-form).info[0].label / value | Force/fibre: ~30 µN | Station 4 (bridges): original current JSON stat label and large value. |
| journeys[0].steps[4] (contraction).info[0].label / value | Contraction time: ~50 ms | Station 5 (pull): original current JSON stat label and large value. M1/M3 series/parallel and concentric qualifications retained; M2 timing remains Varies by muscle. |

### Existing citations

No citation/source/sourceUrl field occurs in these journey records. No source URL or bibliography appears in the page-local sections inventoried below. References in Known problems are new review evidence, not citations already present in the source content.

## B. Page-local sections and artwork

Rows include headings, introductions, figure captions, selected-stage explanations and durations, trace notes, short labels, SVG text and shared artwork text. Repeated text is recorded at each source occurrence so consolidation is reviewable. Numeric animation settings and SVG coordinates are implementation data, not physiological measurements.

### From Thought to Movement

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/muscular.astro:55 / tagline | How a Muscle Fires | #journey SectionHeader retains From Thought to Movement; the introduction is consolidated into the coupling figure. |
| src/pages/muscular.astro:55 / title | From Thought to Movement | #journey SectionHeader retains From Thought to Movement; the introduction is consolidated into the coupling figure. |
| src/pages/muscular.astro:56 / body | It takes ~50 ms from the brain's command to a visible twitch. Here's the molecular cascade in between. | M2-corrected sequence/timing meaning in JourneyMap caption, view note and Twitch duration FactTile; old ~50 ms was removed before Batch 3. |

### Action Potential × Contraction

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/muscular.astro:246 / tagline | ★ How It Works | #muscular-journey single caption and numbered event sequence; repetitive introduction consolidated. |
| src/pages/muscular.astro:246 / title | Action Potential × Contraction | #journey SectionHeader tagline. |
| src/pages/muscular.astro:247 / body | The electrical signal arrives first; the mechanical contraction follows ~5 ms later. Press Play to walk through the cascade. | Current M2 timing qualification in JourneyMap view note and illustrative playback note; numbered stations show sequence without a measured clock. |
| src/pages/muscular.astro:249 / title | Excitation–contraction coupling | #muscular-journey figure title. |
| src/pages/muscular.astro:250 / caption | Each event triggers the next — a precisely choreographed cascade from synapse to sarcomere. | #muscular-journey single caption and numbered event sequence; repetitive introduction consolidated. |
| src/pages/muscular.astro:253 / traceLabel | EVENT TIMELINE | Current M2 timing qualification in JourneyMap view note and illustrative playback note; numbered stations show sequence without a measured clock. |
| src/pages/muscular.astro:254 / anatomyLabel | MUSCLE FIBRE | Station 03 calcium; Fibre frame with separate T-tubule, SR and calcium release. |
| src/pages/muscular.astro:256 / note | time → (total ~55 ms) | Current M2 timing qualification in JourneyMap view note and illustrative playback note; numbered stations show sequence without a measured clock. |
| src/pages/muscular.astro:258 / label | Nerve | Station 01 signal; permanent Body-frame motor-neuron label. |
| src/pages/muscular.astro:259 / label | ACh | Station 02 junction; permanent nerve-ending, ACh and receptor drawing. |
| src/pages/muscular.astro:260 / label | Ca²⁺ | Station 03 calcium; Fibre frame with separate T-tubule, SR and calcium release. |
| src/pages/muscular.astro:261 / label | Cross-bridge | Station 04 bridges: troponin/tropomyosin, ATP → ADP + Pi, myosin power stroke and ATP detachment. |
| src/pages/muscular.astro:262 / label | Contract | Station 05 pull; body-scale muscle → tendon → bone endpoint, labelled concentric example. |
| src/pages/muscular.astro:271 / SVG label | motor neuron | Station 01 signal; permanent Body-frame motor-neuron label. |
| src/pages/muscular.astro:283 / SVG label | NMJ | Station 02 junction; permanent nerve-ending, ACh and receptor drawing. |
| src/pages/muscular.astro:300 / SVG label | Ca²⁺ release | Station 03 calcium; Fibre frame with separate T-tubule, SR and calcium release. |
| src/pages/muscular.astro:311 / SVG label | cross-bridges form | Station 04 bridges: troponin/tropomyosin, ATP → ADP + Pi, myosin power stroke and ATP detachment. |
| src/pages/muscular.astro:317 / SVG label | muscle shortens | Station 05 pull; body-scale muscle → tendon → bone endpoint, labelled concentric example. |

### Inside a Sarcomere

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/muscular.astro:160 / tagline | The Engine | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:160 / title | Inside a Sarcomere | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:161 / body | The sarcomere is the smallest contractile unit — actin and myosin filaments that slide past each other to shorten the muscle. | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:163 / title | Relaxed vs contracted sarcomere | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:164 / caption | Top: relaxed (~2.5 µm). Bottom: contracted (~1.5 µm). Z-discs pull closer; thin filaments slide over thick. | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:166 / label | Z-disc | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:166 / description | End of the sarcomere; thin filaments anchor here | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:167 / label | Thin filament (actin) | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:167 / description | Two intertwined strands of actin protein | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:168 / label | Thick filament (myosin) | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:168 / description | Bundles with heads that "row" along actin | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:169 / label | M-line | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:169 / description | Center of sarcomere; thick filaments anchor here | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:170 / label | Myosin heads | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:170 / description | ATP-powered "oars" that grab actin and pull | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:171 / label | H-zone | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:171 / description | Region with only thick filaments (in relaxed state) | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:176 / SVG label | RELAXED — ~2.5 µm | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:206 / SVG label | CONTRACTED — ~1.5 µm | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |
| src/pages/muscular.astro:231 / SVG label | Z-discs pull together | #sarcomere: separate MuscularSarcomere heading/caption, permanent SVG labels and all six full part descriptions. ~2.5 µm / ~1.5 µm retained; equal actin/myosin lengths in both states. |

### contractionSegments

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/muscular.astro:24 / label | 1. Nerve signal arrives | Station 1 (signal): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:24 / description | A motor neuron fires; the action potential reaches the axon terminal at the neuromuscular junction (NMJ). | Station 1 (signal): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:24 / duration | ~0 ms | Segment clock already removed under M2 in f5723f2; not reinstated. Playback explicitly has illustrative timing; the separate JSON NMJ delay stays ~0.5 ms. |
| src/pages/muscular.astro:25 / label | 2. ACh crosses the cleft | Station 2 (junction): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:25 / description | Acetylcholine (ACh) floods the synaptic cleft and binds nicotinic receptors on the muscle fibre, triggering its own action potential. | Station 2 (junction): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:25 / duration | ~0.5 ms | Segment clock already removed under M2 in f5723f2; not reinstated. Playback explicitly has illustrative timing; the separate JSON NMJ delay stays ~0.5 ms. |
| src/pages/muscular.astro:26 / label | 3. Ca²⁺ released | Station 3 (calcium): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:26 / description | The muscle AP travels down the T-tubules and triggers RyR receptors on the sarcoplasmic reticulum to release a flood of Ca²⁺ into the cytoplasm. | Station 3 (calcium): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:26 / duration | ~2 ms | Segment clock already removed under M2 in f5723f2; not reinstated. Playback explicitly has illustrative timing; the separate JSON NMJ delay stays ~0.5 ms. |
| src/pages/muscular.astro:27 / label | 4. Cross-bridges form | Station 4 (bridges): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:27 / description | Ca²⁺ binds Troponin C, shifting Tropomyosin off actin's binding sites. Myosin heads (powered by ATP → ADP + Pi) attach to actin. | Station 4 (bridges): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:27 / duration | ~5 ms | Segment clock already removed under M2 in f5723f2; not reinstated. Playback explicitly has illustrative timing; the separate JSON NMJ delay stays ~0.5 ms. |
| src/pages/muscular.astro:28 / label | 5. Power stroke → shorten | Station 5 (pull): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:28 / description | Myosin heads pivot — the power stroke — dragging thin filaments inward and pulling the Z-discs together. The sarcomere (and whole muscle) shortens. | Station 5 (pull): number, panel mechanism, unique-fact labels and permanent artwork. |
| src/pages/muscular.astro:28 / duration | ~50 ms | Segment clock already removed under M2 in f5723f2; not reinstated. Playback explicitly has illustrative timing; the separate JSON NMJ delay stays ~0.5 ms. |

### Relationships and retained anchors

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| Artwork / connected scales | Motor-neuron terminal / NMJ → muscle fibre with T-tubules and calcium release → enlarged sarcomere/cross-bridges → whole-muscle shortening. Zoom order is distinct from process order. | Checked muscularSarcomereLocator: body → muscle → fibre → sarcomere. Every station has a checked scale, panel link, marker description, locator station numbers and matching artwork frame; process returns to body. |
| Sarcomere artwork | Relaxed and contracted views retain the same thick-filament length; the Z-discs move closer and overlap changes. Do not redraw actin or myosin molecules as shortening. | MuscularSarcomere: individual actin lines stay 150 drawing units; myosin stays 170. Z-disc gap 340 → 204 (40% shortening). Both approximate numeric labels retained. |
| Existing anchors | Keep #journey and #sarcomere reachable; the coupling section currently has no id. | #journey, #sarcomere, #map, #types, #disruptions, #tips and #test retained. Coupling had no public anchor. |

## Known problems

Resolution update, 2026-12-01: the owner-authorized content review is complete for these recorded findings. The original statements below document Step 0; the Resolution column and [content-fixes log](content-fixes.md) give the current outcome. Earlier inventory tables remain historical snapshots.

| ID | Where / current statement | Why doubtful or unclear | Source-supported correction to consider | Resolution |
|---|---|---|---|---|
| M1 | `muscular.json`, `contraction.body`: millions of sarcomeres shorten in parallel | Can imply an exclusively parallel arrangement. Sarcomeres repeat in series along myofibrils, while multiple myofibrils/fibres also lie in parallel. | Distinguish simultaneous activation from anatomical series/parallel arrangement; preserve the tendon and bone endpoint. [The unified myofibrillar matrix for force generation in muscle](https://www.nature.com/articles/s41467-020-17579-6). | fixed — [Imprecise; exact changes and evidence](content-fixes.md#m1). |
| M2 | `muscular.astro`, journey header (~50 ms brain command to visible twitch), coupling header (~5 ms later), StepTrace (~55 ms), segment durations; JSON `contraction.info` | Mixes cortical-command latency, local electrical-to-mechanical delay, duration to peak force and total twitch. No muscle or experimental condition is named. | Choose and name one example before retaining precise durations; distinguish latency, contraction and relaxation. Twitch duration depends on muscle type. [OpenStax Anatomy and Physiology 2e, 10.4](https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension). | fixed — [Unresolvable; exact changes and evidence](content-fixes.md#m2). |
| M3 | `muscular.json`, `contraction.body`; `contractionSegments.contract`; muscle shortens SVG label | Equates contraction with whole-muscle shortening and motion. Muscle can generate tension without movement or while lengthening. | Identify this as a shortening/concentric example. Keep ATP-dependent relaxation and avoid teaching contraction = motion universally. [OpenStax Anatomy and Physiology 2e, 10.4](https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension). | fixed — [Incorrect; exact changes and evidence](content-fixes.md#m3). |

## Completeness check

- 1 journey group(s), 5 complete body paragraphs, 10 individual tags and 6 info label/value pairs inventoried.
- 56 page-local text occurrences and 3 artwork/anchor obligations recorded. 90 content rows in total.
- Separate sections named in Scope remain preservation obligations for their own later work. This is a preservation ledger and targeted discrepancy review, not a claim that every uncited quantity has been independently validated.

## Batch 3 destinations and retained content

All **90/90 historical inventory rows** have destinations. The source at `11a090f` is rendered verbatim in five station disclosures; tags and info pairs stay in their panels. No JSON facts, numbers or citations were edited. Known M1–M3 / E1–E3 resolutions remain in force.

| Source fact | New destination | Preservation |
|---|---|---|
| Total muscles — 600+ | FactTiles beside Sampler of Muscles | Full description. |
| % body mass — 30–40% | FactTiles beside Sampler of Muscles | Full description, source label and linked citation. |
| Strongest muscle — Masseter | FactTiles beside #map | Full description, source label and linked citation. |
| Largest muscle — Gluteus maximus | FactTiles beside #map | Full description, source label and linked citation. |
| Cardiac beats — ~3 B | FactTiles beside #types | Full description. |
| Twitch duration — Varies | FactTiles beside #journey | Full description. |
| Sarcomere length — 2.5 µm | FactTiles beside #sarcomere | Full description. |
| Energy at rest — ~20 % | FactTiles beside #journey | Full description. |

Muscle types, muscle map, organ cards, disruptions, tips and quiz retain their content. The separate sarcomere figure retains all six part descriptions and approximate lengths. Each thin filament is now drawn individually with invariant length. The endpoint is a schematic elbow, not an attachment-site atlas: tendon crosses the joint and meets forearm bone. The scale chain identifies the intervening myofibrils inside the fibre.

## New issues found

Recorded for review only; no values or claims below were changed.

| ID | Current claim and location | Concern and evidence | Status |
|---|---|---|---|
| M4 | `muscular.json`, cross-bridges-form info: Force/fibre **~30 µN** | No fibre size, muscle, contraction state or experimental preparation accompanies this quantity. A study of 2,725 human single fibres finds force depends on fibre size and measurement normalization; it does not establish a universal 30 µN. [Krivickas et al., 2011](https://physoc.onlinelibrary.wiley.com/doi/10.1113/expphysiol.2010.055269). | Unverified scope; numeric tile preserved.<br>**Resolution (2026-12-01):** Imprecise; [Round 3 M4](content-fixes.md#round3-m4). |
| M5 | `muscular.json`, acetylcholine-released info: Delay **~0.5 ms** | Approximation retained, but the endpoint and conditions are unspecified. Presynaptic release latency and end-plate response delay are not interchangeable; temperature affects latency. [Bukharaeva et al., 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9332499/) reviews this measurement context. This is the muscular counterpart of the previously reviewed nervous NMJ timing issue, not a new correction to M2. | Needs source/conditions alongside the approximation; value preserved.<br>**Resolution (2026-12-01):** Imprecise; [Round 3 M5](content-fixes.md#round3-m5). |

Anatomy review: body → muscle → fibre → myofibril/sarcomere mapping and ATP-dependent detachment/relaxation were checked against [OpenStax 10.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/10-2-skeletal-muscle) and [10.3](https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation). The arm and intracellular membranes are explicitly schematic, not calibrated anatomy. No additional unresolved structural mapping was found.
