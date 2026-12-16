# Deployment & Verification Guide (`DEPLOYMENT.md`)

## 1. Local Development

No package installation or build step is required. Serve the repository root over HTTP so relative assets (`assets/hero/*`, `assets/cv-felich.pdf`) and URL hashes resolve cleanly:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/` in your browser.

---

## 2. Automated Verification Checklist

### A. Inline JavaScript Syntax Check
Extract `<script>` blocks from [`index.html`](index.html) and validate with Node.js:

```powershell
python -c "
import re, subprocess, tempfile, os
html = open('index.html', encoding='utf-8').read()
for i, s in enumerate(re.findall(r'<script>(.*?)</script>', html, re.S)):
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
        f.write(s); tmp = f.name
    res = subprocess.run(['node', '--check', tmp], capture_output=True, text=True)
    os.unlink(tmp)
    print(f'script[{i}] rc={res.returncode}', res.stderr.strip())
    if res.returncode != 0: raise SystemExit(1)
"
```

### B. Repository & Secret Scan
Run the project check script (also enforced by `.githooks/` and GitHub Actions):

```powershell
python scripts/check.py --all
```

### C. Playwright E2E Verification Matrix
Verify against a local HTTP server across:
- **Desktop (`1440×900`):**
  - `assets/cv-felich.pdf` and `assets/hero/og-cover.png` return `200 OK`.
  - First-visit `#coachmark` appears and persists dismissal in `localStorage`.
  - `EN / ID` language toggle updates UI and persists across reload.
  - Hero → Laptop Dive (`#btnPortfolio`) → Case Mode → Return to Hero (`#btnBackHero`) restores `#ipcCard`, `#heroLaptop`, `#wm`, `#heroSubject`, `#script`, `#badge` to `opacity: 1`.
  - `Desktop 1280` ↔ `Mobile 390` viewport toggle updates `.browser-body.is-mobile-view`.
  - `Case Notes` popover opens and populates Problem/Architecture/Outcome.
  - Spec Deck deep-link (`#case/nusantara-skies`) renders `.spec-deck` and hides `#browserViewportBtn`.
  - `Studio Dossier → Overview` exposes `assets/cv-felich.pdf`, and `Discuss a project` exposes `Send via WhatsApp`.
- **Mobile (`375×812` + `localStorage` `SecurityError` simulation):**
  - Zero horizontal overflow (`scrollWidth <= innerWidth`) and zero uncaught page errors.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Coachmark stays hidden and transitions complete without errors.

---

## 3. CI/CD Workflows

| Workflow | Trigger | Purpose |
|---|---|---|
| [`.github/workflows/ci.yml`](.github/workflows/ci.yml) | Every `push` and `pull_request` | Runs `python3 scripts/check.py --all` |
| [`.github/workflows/link-health.yml`](.github/workflows/link-health.yml) | Weekly (`0 2 * * 1` UTC) & `workflow_dispatch` | Verifies `lichz-eng.vercel.app` and all 9 embedded live project URLs return HTTP `200` without `X-Frame-Options: DENY` or `SAMEORIGIN` |

---

## 4. Production Deployment (Vercel)

- **Branch:** `master` (pushing to `origin/master` triggers automatic Vercel deployment to `https://lichz-eng.vercel.app/`).
- **Pre-commit Guard:** Never use `git commit --no-verify` or force-push (`AGENTS.md`).
- **Social Card Check:** After deploy, verify `https://lichz-eng.vercel.app/assets/hero/og-cover.png` (`1200×630`) loads cleanly in WhatsApp / LinkedIn / X link previews.
