# Felich Pehagasa Ginting — Interactive 3D Portfolio (`lichz-eng`)

Interactive one-screen portfolio (**"Laptop Dive" Semi-3D Monochrome Studio**) for **Felich Pehagasa Ginting** — D4 Software Engineering Technology (TRPL) student at Politeknik Kelapa Sawit Citra Widya Edukasi (GPA `3.89 / 4.00`), BPDPKS Full Scholarship awardee, and Founder of **4tune.labs**.

- **Production:** https://lichz-eng.vercel.app/
- **Repository:** https://github.com/felichpehagasaginting-code/lichz-eng
- **Architecture:** Single-file [`index.html`](index.html) (Vanilla HTML5, CSS3, ES2022 JS — zero frameworks, zero bundlers, zero build step)

---

## Key Features

- **5-Layer Semi-3D Monochrome Hero:** Editorial obsidian–silver (`NOCTARA`) aesthetic with on-demand `requestAnimationFrame` mouse parallax across giant `FELICH` wordmark, subject cutout, tilted `IPC 2026` card, swaying `ENGINEER CARD` lanyard badge, and floating 3D laptop.
- **3D Geometric "Laptop Dive":** Scrolling or clicking the laptop transitions the camera directly into a full-color interactive mini-browser inside the laptop screen.
- **9 Live Websites + Viewport Toggle:** Inspect 9 deployed Vercel projects live in-frame (`Second Home Coffee`, `BOTB 2026`, `NETTAS 2026`, `AI Photobooth`, `4tune.labs`, `Felys`, `SmartPemira`, `TRPL Code Lab`, `Felich.dev V2`) with a **Desktop 1280 ↔ Mobile 390** viewport switcher.
- **5 Interactive Architecture Spec Decks:** Dedicated in-laptop architecture decks for non-web flagship projects (*Nusantara Skies*, *Edge AI PalmOil*, *God's Eye View*, *Harvest Planner*, *FlightTracker*).
- **Case Notes Breakdown:** One-click **Problem · Architecture · Outcome** breakdown popover for every case.
- **Studio Dossier (6 Tabs):** Full engineering profile covering `Overview` (with **Download CV (PDF)** & **Copy Recruiter Summary**), `Journey`, `Skills`, `Achievements`, `Lab & Uses`, and `All 14 Projects`.
- **Dual-Channel Conversion Modal:** `Contacts` & `Discuss a project` modal with direct **Email**, **Send via WhatsApp**, and **Copy brief** actions.
- **Command Palette (`Ctrl+K` / `⌘K`) & Hash Deep-Linking:** Instant keyboard navigation across all 14 projects, dossier tabs, and modals (`#case/<slug>`, `#studio/<tab>`, `#contacts`, `#discuss`).
- **Bilingual `EN / ID` & First-Visit Coachmark:** Instant `EN / ID` language switcher and subtle dismissible first-visit tip persisted safely in `localStorage` (respects `prefers-reduced-motion: reduce`).

---

## Project Structure

```text
F:\Projects\Lichz.Eng\
├── index.html                        # Complete single-file application (CSS + HTML + JS + SITE_CONFIG)
├── assets/
│   ├── cv-felich.pdf                 # Downloadable official CV (PDF)
│   └── hero/
│       ├── felich-main.webp          # Hero portrait layer
│       ├── felich-ipc-scene.webp     # IPC 2026 tilted scene card
│       ├── felich-avatar.webp        # Lanyard badge & dossier avatar
│       └── og-cover.png              # 1200x630 OpenGraph social preview cover
├── .github/workflows/
│   ├── ci.yml                        # Push/PR verification (scripts/check.py --all)
│   └── link-health.yml               # Weekly HTTP 200 & X-Frame-Options health check
├── scripts/
│   └── check.py                      # Repo secret scan & project checks
├── README.md                         # Project overview (this file)
├── PRD.md                            # Product Requirements Document
├── UI.md                             # Design system, layout & motion specification
├── ARCHITECTURE.md                   # Technical architecture, SITE_CONFIG & state engine
├── DEPLOYMENT.md                     # Local dev, Playwright verification & CI/CD
├── PROJECT.md                        # Concise AI & contributor context
├── AGENTS.md                         # Engineering workflow & quality rules
└── HANDOFF.md                        # Session handoff notes
```

---

## Quick Start & Verification

```powershell
# 1. Start local static server
python -m http.server 8000

# 2. Run repo checks (secret scan & structure check)
python scripts/check.py --all
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for inline JS syntax checks (`node --check`) and Playwright E2E verification (`1440×900`, `375×812`, `prefers-reduced-motion: reduce`).

---

## Documentation Index

| Document | Scope |
|---|---|
| [PRD.md](PRD.md) | Target users, product goals, functional & non-functional requirements |
| [UI.md](UI.md) | Monochrome tokens, typography, responsive scaling, 3D motion & accessibility |
| [ARCHITECTURE.md](ARCHITECTURE.md) | `SITE_CONFIG` schema, pose engine, animation state machine, i18n & deep links |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Verification commands, Playwright matrix, GitHub Actions CI & Vercel deploy |
| [PROJECT.md](PROJECT.md) | Quick project context & protected paths |
| [AGENTS.md](AGENTS.md) | Engineering rules & task sizing |
