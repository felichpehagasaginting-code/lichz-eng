# Felich Ginting — NOCTARA

React + TypeScript + Vite adaptation of `felichpehagasaginting-code/lichz-eng` at `c372feb`. Profile, contact links, case studies, CV, and original photography are in `src/content.json` and `public/assets`. The original zero-build document is not required. Wallpaper: [Unsplash](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b). Typography is served locally.

## Local use (Node 22, Windows, Linux or macOS)

1. `npm ci`
2. `npm run dev`
3. `node scripts/static.mjs --check`, `npx tsc --noEmit`, and `npm run build`
4. `npm run preview` serves `dist`. Deploy the entire directory at the domain root, including `assets`, `previews`, `work.html` and the WebP textures. The HTML alone is insufficient.

## Verification

Run `npx playwright install --with-deps chromium` (Windows: `npx playwright install chromium`) followed by `npx playwright test`. CI checks HTML freshness, TypeScript, production build, browser interactions and visual comparisons. For intentional visual changes, inspect the artifacts first; then use `npx playwright test -g 'visual comparison' --update-snapshots` on Linux. `CHROME_PATH` optionally selects a local Chromium executable. The embedded site test uses a controlled fixture and does not establish external uptime. Check real devices, Safari, browser zoom, screen readers, frame permissions, and delivery via installed mail clients manually. No message is sent by this app. Check LCP ≤2.5s, CLS ≤0.1, INP ≤200ms in published field data; these are targets, not measured results.

## Navigation

`#work`, `#case/<slug>`, `#studio/overview`, `#studio/achievements`, `#contacts`, `#discuss`, `#simple`. Ctrl/⌘ K opens search and motion settings. Escape closes the current dialog. The standalone `work.html` does not need JavaScript. See [maintenance](docs/maintenance.md).
