# Muscular rollout content ledger

Created 2026-12-01 for Step 0. Source JSON is unchanged. All New destination cells are deliberately empty for the later batch. Every source number, qualifier, tag and mechanism remains an obligation even when repeated elsewhere.

Scope: Journey + Action Potential × Contraction. The related Inside a Sarcomere comparison is inventoried as a retained linked figure, not an instruction to merge it. Muscle map, tissue comparison, disruptions, facts, tips and quiz remain separate.

## A. Journey inventory

Source: `src/content/systems/muscular.json`. Body paragraphs retain the complete wording; only HTML emphasis tags are removed for this table. Step identities, track labels and original ordering are preserved.

### Identity and titles

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (motor-neuron-signal).id / num / title | motor-neuron-signal / 01 / Motor Neuron Signal |  |
| journeys[0].steps[0] (motor-neuron-signal).emoji (presentation marker) | 🧠 |  |
| journeys[0].steps[1] (acetylcholine-released).id / num / title | acetylcholine-released / 02 / Acetylcholine Released |  |
| journeys[0].steps[1] (acetylcholine-released).emoji (presentation marker) | ⚡ |  |
| journeys[0].steps[2] (calcium-released).id / num / title | calcium-released / 03 / Calcium Released |  |
| journeys[0].steps[2] (calcium-released).emoji (presentation marker) | 💧 |  |
| journeys[0].steps[3] (cross-bridges-form).id / num / title | cross-bridges-form / 04 / Cross-Bridges Form |  |
| journeys[0].steps[3] (cross-bridges-form).emoji (presentation marker) | 🔗 |  |
| journeys[0].steps[4] (contraction).id / num / title | contraction / 05 / Contraction |  |
| journeys[0].steps[4] (contraction).emoji (presentation marker) | 💪 |  |

### Every body fact, number, qualification and mechanism

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (motor-neuron-signal).body | A motor neuron fires from the brain or spinal cord. The action potential races down its axon to the neuromuscular junction — the meeting point between nerve and muscle. |  |
| journeys[0].steps[1] (acetylcholine-released).body | At the NMJ, the neuron releases acetylcholine into the synaptic cleft. ACh binds to receptors on the muscle fibre, triggering its own action potential. |  |
| journeys[0].steps[2] (calcium-released).body | The muscle's action potential races along the sarcolemma into T-tubules, triggering the sarcoplasmic reticulum to dump calcium ions (Ca²⁺) into the cytoplasm. |  |
| journeys[0].steps[3] (cross-bridges-form).body | Ca²⁺ binds troponin, moving tropomyosin off actin binding sites. Myosin heads (powered by ATP) attach to actin and pull — the sliding filament mechanism. |  |
| journeys[0].steps[4] (contraction).body | Millions of sarcomeres shorten in parallel. The muscle pulls on its tendon, which pulls on bone. Motion happens. To relax, calcium is pumped back into storage — also ATP-powered. |  |

### Tags (one row per tag)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (motor-neuron-signal).tags[0] | Action potential |  |
| journeys[0].steps[0] (motor-neuron-signal).tags[1] | NMJ |  |
| journeys[0].steps[1] (acetylcholine-released).tags[0] | Acetylcholine |  |
| journeys[0].steps[1] (acetylcholine-released).tags[1] | Receptor binding |  |
| journeys[0].steps[2] (calcium-released).tags[0] | T-tubules |  |
| journeys[0].steps[2] (calcium-released).tags[1] | Sarcoplasmic reticulum |  |
| journeys[0].steps[3] (cross-bridges-form).tags[0] | Sliding filaments |  |
| journeys[0].steps[3] (cross-bridges-form).tags[1] | ATP-powered |  |
| journeys[0].steps[4] (contraction).tags[0] | Sarcomere shortens |  |
| journeys[0].steps[4] (contraction).tags[1] | Motion |  |

### Info stats (one row per label/value pair)

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| journeys[0].steps[0] (motor-neuron-signal).info[0].label / value | Signal speed: ~100 m/s |  |
| journeys[0].steps[1] (acetylcholine-released).info[0].label / value | Delay: ~0.5 ms |  |
| journeys[0].steps[1] (acetylcholine-released).info[1].label / value | Vesicles released: ~200 |  |
| journeys[0].steps[2] (calcium-released).info[0].label / value | Ca²⁺ rise: 100× |  |
| journeys[0].steps[3] (cross-bridges-form).info[0].label / value | Force/fibre: ~30 µN |  |
| journeys[0].steps[4] (contraction).info[0].label / value | Contraction time: ~50 ms |  |

### Existing citations

No citation/source/sourceUrl field occurs in these journey records. No source URL or bibliography appears in the page-local sections inventoried below. References in Known problems are new review evidence, not citations already present in the source content.

## B. Page-local sections and artwork

Rows include headings, introductions, figure captions, selected-stage explanations and durations, trace notes, short labels, SVG text and shared artwork text. Repeated text is recorded at each source occurrence so consolidation is reviewable. Numeric animation settings and SVG coordinates are implementation data, not physiological measurements.

### From Thought to Movement

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/muscular.astro:55 / tagline | How a Muscle Fires |  |
| src/pages/muscular.astro:55 / title | From Thought to Movement |  |
| src/pages/muscular.astro:56 / body | It takes ~50 ms from the brain's command to a visible twitch. Here's the molecular cascade in between. |  |

### Action Potential × Contraction

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/muscular.astro:246 / tagline | ★ How It Works |  |
| src/pages/muscular.astro:246 / title | Action Potential × Contraction |  |
| src/pages/muscular.astro:247 / body | The electrical signal arrives first; the mechanical contraction follows ~5 ms later. Press Play to walk through the cascade. |  |
| src/pages/muscular.astro:249 / title | Excitation–contraction coupling |  |
| src/pages/muscular.astro:250 / caption | Each event triggers the next — a precisely choreographed cascade from synapse to sarcomere. |  |
| src/pages/muscular.astro:253 / traceLabel | EVENT TIMELINE |  |
| src/pages/muscular.astro:254 / anatomyLabel | MUSCLE FIBRE |  |
| src/pages/muscular.astro:256 / note | time → (total ~55 ms) |  |
| src/pages/muscular.astro:258 / label | Nerve |  |
| src/pages/muscular.astro:259 / label | ACh |  |
| src/pages/muscular.astro:260 / label | Ca²⁺ |  |
| src/pages/muscular.astro:261 / label | Cross-bridge |  |
| src/pages/muscular.astro:262 / label | Contract |  |
| src/pages/muscular.astro:271 / SVG label | motor neuron |  |
| src/pages/muscular.astro:283 / SVG label | NMJ |  |
| src/pages/muscular.astro:300 / SVG label | Ca²⁺ release |  |
| src/pages/muscular.astro:311 / SVG label | cross-bridges form |  |
| src/pages/muscular.astro:317 / SVG label | muscle shortens |  |

### Inside a Sarcomere

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/muscular.astro:160 / tagline | The Engine |  |
| src/pages/muscular.astro:160 / title | Inside a Sarcomere |  |
| src/pages/muscular.astro:161 / body | The sarcomere is the smallest contractile unit — actin and myosin filaments that slide past each other to shorten the muscle. |  |
| src/pages/muscular.astro:163 / title | Relaxed vs contracted sarcomere |  |
| src/pages/muscular.astro:164 / caption | Top: relaxed (~2.5 µm). Bottom: contracted (~1.5 µm). Z-discs pull closer; thin filaments slide over thick. |  |
| src/pages/muscular.astro:166 / label | Z-disc |  |
| src/pages/muscular.astro:166 / description | End of the sarcomere; thin filaments anchor here |  |
| src/pages/muscular.astro:167 / label | Thin filament (actin) |  |
| src/pages/muscular.astro:167 / description | Two intertwined strands of actin protein |  |
| src/pages/muscular.astro:168 / label | Thick filament (myosin) |  |
| src/pages/muscular.astro:168 / description | Bundles with heads that "row" along actin |  |
| src/pages/muscular.astro:169 / label | M-line |  |
| src/pages/muscular.astro:169 / description | Center of sarcomere; thick filaments anchor here |  |
| src/pages/muscular.astro:170 / label | Myosin heads |  |
| src/pages/muscular.astro:170 / description | ATP-powered "oars" that grab actin and pull |  |
| src/pages/muscular.astro:171 / label | H-zone |  |
| src/pages/muscular.astro:171 / description | Region with only thick filaments (in relaxed state) |  |
| src/pages/muscular.astro:176 / SVG label | RELAXED — ~2.5 µm |  |
| src/pages/muscular.astro:206 / SVG label | CONTRACTED — ~1.5 µm |  |
| src/pages/muscular.astro:231 / SVG label | Z-discs pull together |  |

### contractionSegments

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| src/pages/muscular.astro:24 / label | 1. Nerve signal arrives |  |
| src/pages/muscular.astro:24 / description | A motor neuron fires; the action potential reaches the axon terminal at the neuromuscular junction (NMJ). |  |
| src/pages/muscular.astro:24 / duration | ~0 ms |  |
| src/pages/muscular.astro:25 / label | 2. ACh crosses the cleft |  |
| src/pages/muscular.astro:25 / description | Acetylcholine (ACh) floods the synaptic cleft and binds nicotinic receptors on the muscle fibre, triggering its own action potential. |  |
| src/pages/muscular.astro:25 / duration | ~0.5 ms |  |
| src/pages/muscular.astro:26 / label | 3. Ca²⁺ released |  |
| src/pages/muscular.astro:26 / description | The muscle AP travels down the T-tubules and triggers RyR receptors on the sarcoplasmic reticulum to release a flood of Ca²⁺ into the cytoplasm. |  |
| src/pages/muscular.astro:26 / duration | ~2 ms |  |
| src/pages/muscular.astro:27 / label | 4. Cross-bridges form |  |
| src/pages/muscular.astro:27 / description | Ca²⁺ binds Troponin C, shifting Tropomyosin off actin's binding sites. Myosin heads (powered by ATP → ADP + Pi) attach to actin. |  |
| src/pages/muscular.astro:27 / duration | ~5 ms |  |
| src/pages/muscular.astro:28 / label | 5. Power stroke → shorten |  |
| src/pages/muscular.astro:28 / description | Myosin heads pivot — the power stroke — dragging thin filaments inward and pulling the Z-discs together. The sarcomere (and whole muscle) shortens. |  |
| src/pages/muscular.astro:28 / duration | ~50 ms |  |

### Relationships and retained anchors

| Source / field | Complete wording or content obligation | New destination |
|---|---|---|
| Artwork / connected scales | Motor-neuron terminal / NMJ → muscle fibre with T-tubules and calcium release → enlarged sarcomere/cross-bridges → whole-muscle shortening. Zoom order is distinct from process order. |  |
| Sarcomere artwork | Relaxed and contracted views retain the same thick-filament length; the Z-discs move closer and overlap changes. Do not redraw actin or myosin molecules as shortening. |  |
| Existing anchors | Keep #journey and #sarcomere reachable; the coupling section currently has no id. |  |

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
