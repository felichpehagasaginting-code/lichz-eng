# Technical Architecture (`ARCHITECTURE.md`)

## 1. Single-File Anatomy ([`index.html`](index.html))

[`index.html`](index.html) is organized into four self-contained layers with zero external JS/CSS dependencies:

1. **Document `<head>`:** SEO/OpenGraph metadata (`og:image` → `https://lichz-eng.vercel.app/assets/hero/og-cover.png`, `1200×630`), Google Fonts (`Inter Tight`, `Caveat Brush`, `Anton`), and pre-paint `.js` class bootstrap.
2. **Inline `<style>`:** Registered `@property` custom properties (`--mt`, `--m0`, `--mb`, `--ms`), CSS custom tokens, 3D stage/frame rules, mini-browser & phone-frame rules, Spec Deck layout, modals, command palette, and `@media (max-width: 820px)` mobile overrides.
3. **Inline HTML:** `.stage` → `.frame` (hero layers + `.caseplate` + `.screen`), `.ui` (nav, mobile hero elements, `.coachmark`, `.hint`, `.ticket`, `.desc`, `.nav-case`, `#caseNotesPopover`), and 3 overlay backdrops (`#dossierBackdrop`, `#modalBackdrop`, `#cmdBackdrop`).
4. **Inline `<script>`:** Canonical `SITE_CONFIG` object followed by an IIFE controller.

---

## 2. `SITE_CONFIG` Data Schema

```text
SITE_CONFIG
├── brand, title, subtitle, scrollHint
├── assets: { heroMain, heroIpc, heroAvatar, casePlate, badge }
├── nav: { studio, portfolio, contacts, discuss }
├── badge: { headingLines, year, role, rows[] }
├── contact: { email, phone, whatsapp, linkedin, instagram, github, web }
├── profile: { stats[], bio[], availability[], education[] }
├── journey[8]          # Leadership, ventures & education milestones
├── skills[5]           # Categorized engineering & AI stack
├── achievements[18]    # Awards, scholarships & certifications
├── uses[4]             # Workstation (Lenovo LOQ 15 i5-13450HX, RTX 5050, Windows) & tools
├── cases[9]            # Live web apps (url, github, title, rows, key, text, stack, caseStudy)
├── specCases[5]        # Non-web flagship decks (kind: 'spec', slug, metricLabel/Value, flow[3], highlights[], caseStudy)
└── allProjects[14]     # Master project directory linking via liveIndex (0..8) or specIndex (9..13)
```

At runtime, the controller combines live and spec cases into `allCases = [...SITE_CONFIG.cases, ...(SITE_CONFIG.specCases || [])]` (`14` total panes in `casePanes[]`).

---

## 3. Core Engines & State Machines

### Responsive Pose Engine
- `pose(mode)` computes `{ s, x, y }` for `hero` and `case` modes independently for desktop (`> 820px`) and mobile (`<= 820px`).
- `fitHero(p)` clamps the desktop wordmark, `ipcCard`, `scriptEl`, and `badge` inside the visible portion of the `1440×810` frame on ultrawide or short screens.
- `place(mode)` applies `transform: translate(x, y) scale(s)`, toggles `.m-case` on `.frame` and `.stage`, and updates mobile CSS variables (`--mbs`, `--th`).

### Animation State Machine
- `outAnims[]`: Tracks all `fill: 'forwards'` animations created by `heroOut()` and `toCase()`.
- `returnAnims[]`: Tracks all `fill: 'forwards'` animations created by `heroIn()`.
- `heroIn()` **cancels `outAnims[]` first** and clears inline `opacity`/`transform`/`filter` before animating hero layers back in, preventing stale exit animations from overriding resting hero visibility.
- `swayAnims[]`: Infinite alternating subtle rotation on desktop/mobile lanyard badges, paused during `heroOut()` and resumed after `heroIn()`.

### Mini-Browser & Spec Deck Controller
- `activatePane(i)` updates `.browser-bar` (`syncBrowserBar(i)`), lazy-loads `iframe.dataset.src` on first visit for live sites (`0..8`), or displays the pre-built `.spec-deck` DOM for non-web cases (`9..13`).
- `browserViewport` toggles `.is-mobile-view` on `#browserBody` for live web panes (`1280px` scale `0.69875` ↔ `390×844` centered phone bezel scale `0.62`), and auto-hides the toggle when a Spec Deck is active.

### Internationalization (`I18N`) & Safe Storage
- `safeGetStorage(key)` / `safeSetStorage(key, val)` wrap `window.localStorage` in `try/catch`.
- `applyLang('en' | 'id')` updates `document.documentElement.lang`, nav tags, scroll hint, coachmark copy, modal/dossier/case-notes labels, and overview bio paragraphs in place without page reload.

### Hash Deep-Linking (`syncHash` / `applyHash`)
- `#case/<slug>` → opens `allCases` index `0..13` directly in Case Mode.
- `#studio/<tab>` → opens Studio Dossier on `overview | journey | skills | achievements | uses | projects`.
- `#contacts` / `#discuss` → opens the respective modal tab.
