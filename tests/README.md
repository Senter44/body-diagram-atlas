# Browser checks

## UI audit (Node and Microsoft Edge only)

Build the site and run the preview below, then use:

```powershell
node tests/ui-audit/run.mjs
node tests/ui-audit/interactions.mjs
```

Use `--base http://127.0.0.1:4323` on either command when the preview uses a different port. The audit writes `tests/ui-audit/out/report.json`, full-page PNGs, diagram PNGs and real-anatomy PNGs at 1440px and 390px. The interaction suite also captures every state of the four state diagrams and writes its results under `out/interactions/`. No npm packages are required.

The SVG checks use rendered font size and both clipping axes. Horizontal overflow is accepted only inside a bounded, keyboard-reachable scroller with a visible hint. Page overflow still fails the check. Inspect the PNGs for correct anatomical targets; geometry checks cannot establish that a point names the right structure.

In restricted local environments where Edge crashes before rendering, set `$env:ATLAS_EDGE_RESTRICTED='1'`. This opts into in-process GPU and no-sandbox flags for an isolated test browser; use it only with a loopback preview. Normal runs retain Edge sandboxing.

## Existing Playwright checks

These scripts test the built site using an **existing external Playwright installation** and Chromium. They do not install packages or add project dependencies.

Build and start the local preview in one terminal:

```powershell
npm run build
npm run preview -- --host 127.0.0.1 --port 4322
```

In another terminal at the repository root, point to your existing Playwright package when it is not already resolvable by Node:

```powershell
$env:PLAYWRIGHT_MODULE = 'C:\path\to\existing\node_modules\playwright'
# Optional: use an existing Chromium executable instead of Playwright's default.
$env:CHROMIUM_EXECUTABLE = 'C:\path\to\chrome.exe'

node tests/browser-check.cjs
node tests/layout-check.cjs
node tests/interaction-check.cjs
```

Omit `PLAYWRIGHT_MODULE` when `require('playwright')` already resolves. Omit `CHROMIUM_EXECUTABLE` to use the browser associated with that Playwright installation. The preview must already be running; the checks do not start or stop it.

- `browser-check.cjs`: combined system/depth filters, organ selection and focus return, mobile sheet, shared artwork, all 11 heroes and navigation locators, original anatomy images, credits and hotspots.
- `layout-check.cjs`: all 12 routes at 375px and 1440px, with horizontal clipping disabled to expose overflow.
- `interaction-check.cjs`: every synced diagram's keyboard/focus/click controls, reset and reduced motion, live playback preference changes, actual phone taps, and organ details on a short screen.

Set `BASE_URL` to use a different preview address (default `http://127.0.0.1:4322`). Screenshots go to `BODY_MAP_ARTIFACT_DIR` when set, or the operating system's temporary directory under `body-map-checks`. Scripts resolve the content files relative to this `tests/` directory and exit unsuccessfully on failed assertions or browser script errors. Anatomy-image checks require the original image URLs to be reachable.
