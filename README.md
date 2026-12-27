# Felich Ginting — NOCTARA

Interactive monochrome portfolio of **Felich Pehagasa Ginting** — Software & Edge AI Engineer, Ketua Umum DPM Politeknik CWE (2027), and Founder of 4tune.labs. Built with React 19, TypeScript, Vite, and Tailwind CSS v4.

- **Live:** [lichz-eng.vercel.app](https://lichz-eng.vercel.app)
- **No-JS fallback:** [lichz-eng.vercel.app/work.html](https://lichz-eng.vercel.app/work.html)

## What's Inside

- **15 Case Studies** (`10` live web apps + `5` architecture specs), led by [**Parlemen Chronicles**](https://chronicles.dpmcwe.workers.dev) with its botanical typing animation (`portal-dpm-motion.webp`, automatically falling back to a static poster when reduced motion is enabled).
- **Bilingual EN / ID** with `localStorage` persistence and synchronized form validation.
- **Interactive 3D Hero & Persistent Preview** — laptop dive entry, `requestAnimationFrame`-throttled parallax, and an inline-to-fullscreen preview dialog that preserves iframe state when resized.
- **Command Palette (`Ctrl/⌘ K`)** — instant project/action search, empty state with `Clear search`, and OS-aware reduced-motion controls. On mobile, the menu button opens the same panel without popping up the virtual keyboard automatically.
- **Resilience & Static Fallback** — React `ErrorBoundary`, dynamic `document.title` per route, `404` recovery for invalid `#case/*` links, `Copy link` per project, and a generated `public/work.html` containing deep links, skills, achievements, certificate verification URLs, and print styles.

## Stack

React `19.2.6` · TypeScript `5.9.3` (strict) · Vite `7.3.7` (split, cacheable assets; `index.html` ~`3.54 kB`) · Tailwind CSS `4.1.17` · Local `@fontsource` fonts · Playwright `1.66.1` · Prettier `3.10.3` · Vercel Web Analytics (Hobby free tier)

## Local Development

Requires Node 22.

```bash
npm ci
npm run dev
```

Before pushing:

```bash
npm run lint         # static work.html freshness + Prettier check
npm run typecheck    # tsc --noEmit
npm run build        # production build to dist/
npm run preview      # serve dist/ at http://127.0.0.1:4173
```

## Testing & CI

```bash
npx playwright install --with-deps chromium   # Windows: npx playwright install chromium
npx playwright test
node scripts/check-links.mjs                  # check live status of external URLs
python scripts/check.py --all                 # secret scan + lint + typecheck + build
```

- Set `CHROME_PATH` to reuse a local Chromium/Chrome executable instead of downloading Playwright's binary.
- [`.github/workflows/ci.yml`](.github/workflows/ci.yml) verifies `work.html` freshness, TypeScript, production build, E2E interactions, and Linux visual snapshots on every push and PR.
- [`.github/workflows/link-health.yml`](.github/workflows/link-health.yml) runs `scripts/check-links.mjs` every Monday at 09:00 WIB (and manually via `workflow_dispatch`).
- For intentional visual changes, inspect the CI artifacts first, then update Linux snapshots with `npx playwright test -g 'visual comparison' --update-snapshots`.

## Deployment & Optional Env (Vercel)

Deploy the entire `dist/` directory at the domain root. [`vercel.json`](vercel.json) configures security headers (`X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`) and `immutable` caching for hashed `/assets/*`. Canonical URL, `robots.txt`, `sitemap.xml`, and JSON-LD `Person` metadata point to `https://lichz-eng.vercel.app`.

The `#discuss` inquiry form prioritizes **WhatsApp** and posts email inquiries to [`api/inquiry.ts`](api/inquiry.ts) (Resend free tier, honeypot, optional Turnstile). When these environment variables are not configured, the endpoint returns `503` and the UI falls back to `mailto:`, WhatsApp, and copy brief:

| Variable | Notes |
| --- | --- |
| `RESEND_API_KEY` | Resend API key (*Sending access*). Keep out of git and chat. |
| `INQUIRY_TO_EMAIL` | Recipient inbox. With the default `onboarding@resend.dev` sender, this must match the email registered on your Resend account until a custom domain is verified. |
| `INQUIRY_FROM_EMAIL` | Optional. Defaults to `Portfolio <onboarding@resend.dev>`. |
| `TURNSTILE_SECRET_KEY` | Optional Cloudflare Turnstile verification secret. |

Redeploy on Vercel after adding or changing environment variables.

## Routes

`#work` · `#case/<slug>` · `#studio/overview` · `#studio/journey` · `#studio/skills` · `#studio/achievements` · `#studio/uses` · `#studio/projects` · `#contacts` · `#discuss` · `#simple`

`Escape` closes the active dialog. `public/work.html` works with JavaScript disabled. See [`docs/maintenance.md`](docs/maintenance.md) for editing rules.

## Credits

Content, CV, case studies, and original photography live in `src/content.json` and `public/assets`. Wallpaper: [Unsplash](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b).
