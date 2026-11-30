# Body map browser checks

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
