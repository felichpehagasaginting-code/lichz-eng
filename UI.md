# UI & Design System Specification (`UI.md`)

## 1. Visual Direction (`NOCTARA` Monochrome + Full-Color Screen)

The studio stage uses a high-contrast **obsidian–silver monochrome** palette so the hero photography and typography feel like an editorial print poster, while the laptop's mini-browser screen renders **full-color** live websites to create an unmistakable focal contrast.

### Color Tokens (`:root`)

| Token | Value | Usage |
|---|---|---|
| `--bg-900` | `#111214` | Primary canvas & `html, body` background |
| `--bg-800` | `#1c1e22` | Secondary dark surfaces, modal headers |
| `--bg-700` | `#2b2e34` | Hover states, subtle borders |
| `--silver` | `#e2e5ea` | Ticket/badge metallic accents & hover fills |
| `--ink` | `#0d0e10` | Primary dark text on white pills, tickets, and cards |
| `--muted-ink` | `#4a4f57` | Secondary text on light surfaces |

---

## 2. Typography

Loaded via Google Fonts (`display=swap`) with `-webkit-font-smoothing: antialiased`:

| Family | Weights | Usage |
|---|---|---|
| **Inter Tight** | `100..900` | Giant `FELICH` wordmark (`900`), nav pills (`650`), badge card (`600–800`), descriptions, modals |
| **Caveat Brush** | `400` | Handwritten `"software & ai"` overlay (`transform: rotate(-8deg)`) |
| **Anton** | `400` | High-impact Case Ticket titles and Spec Deck headers |

---

## 3. Responsive Layout & Scaling

- **Viewport Unit (`--n`):**
  - Desktop (`> 820px`): `min(100vw / 1440, 100vh / 900)` computed dynamically in `updateUnit()`.
  - Mobile (`<= 820px`): `100vw / 430` via CSS media query, with mobile-specific hero elements (`.m-only`: `mWm`, `mScript`, `mIpcBtn`, `mLaptopBtn`, `mBadgeWrap`).
- **Scene Frame (`.frame`):** Fixed `1440×810` logical coordinate space (`transform-origin: 0 0`) positioned via `translate(x, y) scale(s)` in `place(mode)`.
- **Edge Fades:** Registered CSS `@property` lengths (`--mt`, `--m0`, `--mb`, `--ms`) transition over `var(--glide)` to mask frame edges cleanly during camera moves.

---

## 4. Hero & Case Mode Components

### Navigation Bar (`.ui nav`)
- **Left:** `my studio` (`.t1`), `portfolio` (`.t2`), `← hero` (`.t-back`, visible in Case Mode)
- **Right:** `contacts` (`.t3`), `discuss a project` (`.t4`), `EN / ID` (`.t-lang`), `⌘K` (`.t-cmd`)
- **Center (Case Mode only):** `FELICH` logo button (`.logo`)

### Laptop Mini-Browser (`.screen`, `894.4×604.7` frame units)
- **`.browser-bar` (`34px` desktop / `54px` mobile):** macOS traffic dots, Prev/Next/Reload buttons, Project Switcher dropdown (`01 / 09` + `SPEC DECKS`), **Desktop 1280 ↔ Mobile 390** viewport toggle (`#browserViewportBtn`), URL pill with `LIVE` / `SPEC DECK` badge, and `Open ↗` / `GitHub ↗`.
- **`.browser-body.is-mobile-view`:** Centers the live `iframe` at `390×844` (`scale(0.62)`) inside a dark bezel phone frame.
- **`.spec-deck`:** 3-column architecture flow (`spec-flow`), key metric box, engineering bullet highlights, and tech stack pills for the 5 non-web flagship projects.

### Case Ticket, Description & Case Notes
- **`.ticket` (top-right):** Punched white paper card with 4 corner holes, Anton title, and 3 dotted metadata rows.
- **`.desc` (left on desktop, centered below ticket on mobile):** `// key`, summary text, `01 / 09` or `SPEC 01 / 05` counter, stack pills, `Live Site ↗`, `GitHub ↗`, and **Case Notes** button (`#btnCaseNotes`) opening `#caseNotesPopover` (`Problem · Architecture · Outcome`).

---

## 5. Motion & Accessibility Rules

- **On-Demand Parallax:** `wakeParallax()` runs `requestAnimationFrame` only when `mode === 'hero'`, `!activeOverlay`, `!document.hidden`, and `!RM`; stops automatically once `|dx| < 0.0005` and `|dy| < 0.0005`.
- **Clean Animation Lifecycle:** All forward-filling exit animations (`heroOut()` and `toCase()`) are tracked in `outAnims[]` and explicitly cancelled at the start of `heroIn()` so returning from Laptop Mode to Hero Mode never leaves elements stuck at `opacity: 0`.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Sets all Web Animation durations/delays to `0`, disables `--glide` transitions, disables badge sway & 3D parallax, and suppresses the first-visit coachmark.
- **Keyboard & Focus:** `Tab` focus-trapped inside open modals/palettes, `Escape` closes `caseNotesPopover` or exits Case Mode back to Hero, `ArrowLeft`/`ArrowRight` step through cases.
