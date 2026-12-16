# Product Requirements Document (`PRD.md`)

## 1. Product Vision

Deliver a high-memorability, zero-friction engineering portfolio for **Felich Pehagasa Ginting** (`https://lichz-eng.vercel.app/`) that proves engineering craft directly in the browser: instead of static project cards or screenshots, visitors physically dive into a 3D laptop to interact with **9 live deployed web applications** and **5 non-web architecture spec decks**, backed by a structured **Studio Dossier** and instant recruiter/client conversion paths.

---

## 2. Target Audience

| Persona | Primary Goal | Key Entry Points |
|---|---|---|
| **Tech Recruiter / Hiring Manager** | Verify credentials (GPA 3.89, BPDPKS, 18+ awards, 14 projects), grab CV & summary fast | `ENGINEER CARD` badge, `my studio` (`Overview`), **Download CV (PDF)**, **Copy Recruiter Summary** |
| **Freelance / Studio Client (`4tune.labs`)** | Evaluate live UI/UX quality and send a scoped project brief immediately | `portfolio` / 3D Laptop Dive, **Mobile 390** preview toggle, `discuss a project` (**Email** / **WhatsApp**) |
| **Engineering Peer / Technical Lead** | Inspect system architecture, hardware/AI stack, and problem-solving depth | **Case Notes** popover, **5 Interactive Spec Decks**, `⌘K` Command Palette, GitHub links |

---

## 3. Core User Flows

1. **Hero → 3D Laptop Dive → Live Case Exploration:**
   - User lands on a full-viewport (`100vh`, `overflow: hidden`) monochrome studio hero.
   - Wheel scroll, swipe, keyboard (`ArrowDown`/`PageDown`), or clicking `portfolio` / the floating 3D laptop triggers a smooth camera dive into `.screen`.
   - User browses 9 live web apps via `prev`/`next` buttons, keyboard arrows, or the browser bar switcher dropdown, and can toggle `Desktop 1280` ↔ `Mobile 390` on desktop.
   - Clicking `← hero`, `FELICH` logo, or pressing `Escape` smoothly exits back to Hero Mode with all hero layers restored.
2. **Non-Web Flagship Spec Inspection:**
   - From `Studio Dossier → All 14 Projects`, `⌘K` Command Palette, or the laptop browser switcher, users open any of the 5 non-web projects (*Nusantara Skies*, *Edge AI PalmOil*, *God's Eye View*, *Harvest Planner*, *FlightTracker*) as an interactive **Spec Deck** inside `.screen`.
3. **Recruiter & Client Conversion:**
   - `Contacts` modal and `Studio Dossier → Overview` provide one-click **Download CV (PDF)** (`assets/cv-felich.pdf`) and **Copy Recruiter Summary**.
   - `Discuss a project` modal lets users pick a scope chip (`Web App`, `Edge AI / CV`, `Automation`, `Hardware / Other`) and dispatch the brief via **Open in email**, **Send via WhatsApp**, or **Copy brief**.

---

## 4. Functional Requirements

| ID | Requirement | Implementation Status |
|---|---|---|
| `FR-01` | One-screen locked viewport (`overflow: hidden`) capturing wheel, touch, keyboard, and click navigation | Implemented |
| `FR-02` | 9 live iframe previews inside the laptop browser with loading indicator, reload, external open, and switcher menu | Implemented |
| `FR-03` | Desktop (`1280px`) ↔ Mobile (`390px`) responsive viewport toggle in `.browser-bar` (`> 820px`) | Implemented |
| `FR-04` | Interactive Spec & Architecture Deck inside `.screen` for 5 non-web flagship projects | Implemented |
| `FR-05` | **Case Notes** breakdown popover (`Problem · Architecture · Outcome`) for all 14 cases | Implemented |
| `FR-06` | **Studio Dossier** modal with 6 filterable tabs (`Overview`, `Journey`, `Skills`, `Achievements`, `Lab & Uses`, `All 14 Projects`) | Implemented |
| `FR-07` | Official CV PDF download (`assets/cv-felich.pdf`) and one-click Recruiter Summary copy | Implemented |
| `FR-08` | Dual-channel project brief submission (Email `mailto:` + pre-filled `wa.me` WhatsApp) | Implemented |
| `FR-09` | Bilingual `EN / ID` UI switcher persisted in `localStorage` | Implemented |
| `FR-10` | First-visit interactive coachmark (once per browser, disabled under `prefers-reduced-motion: reduce`) | Implemented |
| `FR-11` | `Ctrl+K` / `⌘K` Command Palette & URL hash deep-linking (`#case/<slug>`, `#studio/<tab>`, `#contacts`, `#discuss`) | Implemented |
| `FR-12` | Automated weekly GitHub Actions check verifying HTTP 200 and `X-Frame-Options` compatibility for all 9 live URLs | Implemented |

---

## 5. Non-Functional Requirements

- **Zero-Build Architecture:** Entire application lives in a single [`index.html`](index.html) without React/Next.js/Vite/Three.js dependencies.
- **Responsive Fidelity:** Verified at `1440×900` (desktop) and `375×812` (mobile) with zero horizontal overflow.
- **Accessibility & Motion Safety:** Full `prefers-reduced-motion: reduce` support (`d(ms)` returns `0`, parallax & coachmark disabled), visible `:focus-visible` outlines, modal focus trapping, and `Escape` dismissal.
- **Resilient Storage:** All `localStorage` reads/writes (`lichz_lang`, `lichz_seen_coachmark`) are wrapped in `try/catch` so restricted/incognito browsers never throw.

---

## 6. Explicit Non-Goals

- **No Paid Third-Party Analytics:** External/paid analytics scripts are intentionally omitted.
- **No Backend / CMS / Auth:** All portfolio data is canonically versioned in `SITE_CONFIG` inside [`index.html`](index.html).
- **No Page-Level Vertical Scrolling:** Navigation is strictly state-driven (Hero ↔ Case ↔ Overlays).
