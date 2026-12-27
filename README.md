# Felich Ginting — NOCTARA

React + TypeScript + Vite adaptation of `felichpehagasaginting-code/lichz-eng` at `c372feb`. Profile, contact links, case studies, CV, and original photography are in `src/content.json` and `public/assets`. The original zero-build document is not required. Wallpaper: [Unsplash](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b). Typography is served locally.

## Local use (Node 22, Windows, Linux or macOS)

1. `npm ci`
2. `npm run dev`
3. `npm run lint`, `npm run typecheck`, and `npm run build`
4. `npm run preview` serves `dist`. Deploy the entire directory at the domain root, including hashed `assets`, `previews`, `work.html`, and the WebP textures. Vite splits CSS, JS, and local fonts into cacheable files (`index.html` is ~2.46 kB).

## Verification

Run `npx playwright install --with-deps chromium` (Windows: `npx playwright install chromium`) followed by `npx playwright test`. `python scripts/check.py --all` runs the secret scan plus `lint` (`static:check` + `format:check`), `typecheck`, and `build`. A weekly workflow (`.github/workflows/link-health.yml`) runs `node scripts/check-links.mjs` against external URLs in `src/content.json`. CI checks HTML freshness, TypeScript, production build, browser interactions and visual comparisons. For intentional visual changes, inspect the artifacts first; then use `npx playwright test -g 'visual comparison' --update-snapshots` on Linux. `CHROME_PATH` optionally selects a local Chromium executable. The embedded site test uses a controlled fixture and does not establish external uptime. Check real devices, Safari, browser zoom, screen readers, frame permissions, and delivery via installed mail clients manually.

## Deployment & Optional Env (Vercel)

Configured for `https://lichz-eng.vercel.app` via `vercel.json` (security headers + immutable caching for `/assets/*`), `public/robots.txt`, `public/sitemap.xml`, canonical URL, and JSON-LD `Person` metadata. Pageviews use Vercel Web Analytics Hobby (free up to 50k events/month).

The `#discuss` form prioritizes WhatsApp and posts email inquiries to `api/inquiry.ts` (Resend free tier). Without these env vars configured in Vercel, the endpoint returns `503` and the UI falls back to `mailto:` / WhatsApp / copy brief:
- `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` (optional)
- `TURNSTILE_SECRET_KEY` (optional bot verification)

## Navigation

`#work`, `#case/<slug>`, `#studio/overview`, `#studio/achievements`, `#contacts`, `#discuss`, `#simple`. Ctrl/⌘ K opens search with autofocus and motion settings (the mobile menu button opens the same panel without autofocusing the keyboard). Escape closes the current dialog. The standalone `work.html` does not need JavaScript. See [maintenance](docs/maintenance.md).
