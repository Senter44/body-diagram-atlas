# Task brief — See-Through Body Map

**For:** a coding agent (e.g. OpenAI Codex) working in this repository.
**Goal:** let a reader *see through the body*: where each organ sits, how deep it is,
and which system it belongs to, using one shared illustrated body reused across the site.

Read `README.md` and `PLAN.md` §4 (design system) first. Work in small, buildable phases;
run `npm run build` after each phase. It must pass.

---

## Context: what exists today

- **Astro 4 static site**, plain CSS, no UI framework. Content lives in
  `src/content/systems/<id>.json` (schema: `src/content/config.ts`).
- **Hub** (`src/pages/index.astro`, ~lines 40–280) has an inline SVG body
  (`viewBox="0 0 360 600"`) with one `<g class="body-layer" data-layer="<system>">` per
  system and pill buttons (`.hub-layer-btn`) that toggle layers. The script at ~line 435
  drives it. Organ shapes are hand-drawn paths inside each layer group.
- `src/components/BodySilhouette.astro` draws the same 360×600 outline with an
  `overlay` slot. It's barely used.
- **System pages** show a real public-domain anatomy image in the hero via
  `src/components/AnatomyImage.astro` (data from `hero.anatomy` in each JSON). These
  images are mixed styles (SVG/PNG/JPG). Keep them; they carry licence credits.
- `src/layouts/BaseLayout.astro` has a global tooltip: any element with `data-organ`
  (and optional `data-desc`) shows a big-text name on hover/tap. Reuse it.
- Accent colours: `src/styles/tokens.css`. Each page has a `system-<id>` body class
  that sets `--accent`. System IDs: `digestive, nervous, circulatory, respiratory,
  skeletal, muscular, endocrine, lymphatic-immune, urinary, reproductive, integumentary`
  (note: the hub uses `lymphatic`, not `lymphatic-immune`; map between them).

---

## Phase 1: extract a shared `BodyMap` component (foundation)

1. Create `src/data/body-map.ts` with a typed organ list, e.g.
   ```ts
   export type Depth = 'skin' | 'muscle' | 'organs' | 'networks' | 'skeleton';
   export interface BodyOrgan {
     id: string;            // 'liver'
     system: SystemId;      // 'digestive'
     depth: Depth;
     label: string;         // 'Liver'
     desc: string;          // one short sentence, plain language
   }
   ```
   Depth order, outside → in: `skin` (integumentary) → `muscle` (muscular) →
   `organs` (digestive, respiratory, urinary, reproductive, endocrine, heart) →
   `networks` (vessels, nerves, lymph) → `skeleton` (skeletal).
2. Create `src/components/BodyMap.astro` by moving the hub's inline SVG into it.
   Split each layer into **per-organ** elements:
   `<g data-organ-id="liver" data-system="digestive" data-depth="organs" data-organ="Liver" data-desc="…">`.
   Keep the existing paths and colours; don't redraw art in this phase.
3. Props:
   - `mode: 'explore' | 'highlight' | 'locator'`
   - `system?: SystemId`: in `highlight`/`locator`, this system renders at full
     opacity and everything else is faded to ~15% (an X-ray look)
   - `width?: number`
4. Replace the hub's inline SVG with `<BodyMap mode="explore" />`. The existing layer
   pills must keep working exactly as before.

**Done when:** hub looks and behaves identically, and the SVG lives only in `BodyMap.astro`.

## Phase 2: hub "peel back" explorer

- Add a **depth slider** (`<input type="range">`, 5 stops: Skin → Muscle → Organs →
  Networks → Skeleton). Moving inward fades out the layers *above* the chosen depth.
  It sits alongside the system pills; the two filters combine.
- **Click/tap an organ** → it gets an accent outline, and a side card (or bottom sheet
  under ~720px wide) shows label, system name in its accent colour, the `desc`, and a
  link "Explore the <system> system →" to `/<system-id>/`.
- Keyboard: organs are focusable (`tabindex="0"`, `role="button"`, `aria-label`),
  Enter/Space selects, Esc closes the card. Slider has a visible label.
- Respect `prefers-reduced-motion` (no fade transitions).

## Phase 3: system pages, "where it lives" hero

- In `src/components/Hero.astro`, show `<BodyMap mode="highlight" system={id} />`
  as the hero visual on every system page, so all 11 pages use the same body and pose.
- Move the existing `AnatomyImage` into a new small section directly under the hero,
  titled e.g. "The real anatomy", keeping its hotspots and credit line.
- Reproductive has no `hero.anatomy`; it should still get the BodyMap hero.

## Phase 4: "you are here" locator

- In `src/components/Nav.astro`, add a tiny (~36px tall) `<BodyMap mode="locator">`
  next to the system switcher, highlighting the current system. Hide it on the hub.
  Decorative: `aria-hidden="true"`, no interaction.

## Phase 5: touch support for synced diagrams

- `src/components/SyncedDiagram.astro` only listens to `mouseenter` (~line 152).
  Add `pointerdown`/`click` and `focus` handlers so tapping a segment on a phone
  activates it the same way hover does. Make segments keyboard-focusable.

---

## Constraints

- **No new dependencies.** No React/Tailwind/D3/GSAP. Vanilla JS in `<script>` tags only.
- Use CSS custom properties from `tokens.css`; no hard-coded new colours unless added
  there. Animate only `opacity`/`transform`.
- **Do not change** any figures, facts or citations in `src/content/systems/*.json`.
  They were fact-checked (see `AUDIT-CHECKLIST.md`).
- JSON files: UTF-8 without BOM.
- Keep each component under ~400 lines; put organ data in `src/data/body-map.ts`, not
  inline in the SVG markup where avoidable.
- Commit style: conventional commits (`feat: …`), one commit per phase.

## Git

- Branch `feat/body-map` from `feat/accuracy-audit` (it holds the content-collection
  refactor this work depends on). Don't commit to `master`.
- Don't commit `dist/`, `.astro/` or `grep.exe.stackdump`.

## Acceptance checklist

- [ ] `npm run build` passes; 12 pages generated
- [ ] Hub: pills still work, depth slider peels layers, organ click opens card with working link
- [ ] Every system page hero shows the same body with only that system highlighted
- [ ] Real anatomy image + credit still shown on each page (except reproductive, which has none)
- [ ] Nav locator highlights the current system; hidden on hub
- [ ] Synced diagrams respond to tap and keyboard focus
- [ ] Keyboard-only: can reach and select organs, close card with Esc
- [ ] Reduced-motion: no fades/animations
- [ ] Checked at 375px and 1440px widths with no horizontal overflow
