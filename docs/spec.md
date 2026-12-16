# Spec: `lichz-eng` v2 — Semi-3D Monochrome Studio & Laptop Dive Portfolio

## Masalah, user, metrik sukses
- **Masalah**: Portfolio v1 masih memakai foto/video studio placeholder pihak ketiga dan baru memuat ringkasan data awal.
- **User**: Recruiter, kolaborator riset/organisasi, dan klien `4tune.labs` di desktop dan mobile.
- **Metrik sukses**:
  - Identitas visual 100% autentik memakai kedua foto asli Felich dalam komposisi 5-layer Semi-3D Monochrome (`NOCTARA` obsidian–silver).
  - Transisi 3D Laptop Dive masuk ke full-color Live Mini-Browser (9 live `<iframe>` projects + Quick Switcher + tech pills).
  - Seluruh data canonical `felich.dev` (GPA 3.89, BPDPKS Scholar, 8 Journey Milestones, 4 kategori Skills, 18 Achievements, 14 Projects, serta spek terbaru Lenovo LOQ 15 i5-13450HX + RTX 5050 + Windows Latest) dapat diakses lewat **Studio Dossier** dan **Command Palette (`Ctrl+K` / `⌘K`)**.

## Scope (masuk / tidak masuk)
- **Masuk**:
  - Aset hero WebP lokal di `assets/hero/` (`felich-main.webp`, `felich-ipc-scene.webp`, `felich-avatar.webp`).
  - Palet monochrome charcoal–silver (`--bg-900: #111214`, `--bg-800: #1c1e22`, `--silver: #e2e5ea`), perspective floor grid, film grain.
  - Lerped pointer 3D parallax (`--px`, `--py`) & 3D Camera Dive ke live mini-browser.
  - Studio Dossier (6 tabs + filter), Command Palette (`Ctrl+K`/`⌘K`), Quick Switcher popover, Enhanced Contacts & Discuss Modal.
- **Tidak masuk**:
  - Backend/CMS dinamis atau build framework eksternal.

## Alur utama dan edge case
1. **Hero Semi-3D**: Pointer parallax menggerakkan 5 bidang Z (`studio-glow`, `wm`, `ipc-card`, `hero-subject`, `hero-laptop` + `script` + `badge`) dengan on-demand `rAF` idle sleep. Klik `ipc-card` membuka Dossier tab Achievements; klik `badge` / `my studio` membuka Dossier; klik `hero-laptop` / `.m-laptop` / `portfolio` / scroll down menjalankan 3D Laptop Dive dinamis ke pusat `.screen`.
2. **Case Mode (01–09)**: `frame.m-case` menonaktifkan `preserve-3d` agar hit-testing di `.screen` selalu akurat. User dapat berpindah project lewat Quick Switcher (`01 / 09 ▾`), tombol prev/next, wheel di luar browser body, URL hash (`#case/<slug>`), atau `Ctrl+K`.
3. **Overlay Isolation & Accessibility**: Saat Studio Dossier, Contacts Modal, atau Command Palette terbuka (`activeOverlay !== null`), fokus keyboard dikunci via focus trap (`Tab`/`Shift+Tab`), `aria-selected` tersinkronisasi, `Escape` mengembalikan fokus & hash, serta tombol `⌘K` tersedia di desktop maupun mobile.

## Data & Revisi Hardware
- Data disinkronkan dari `F:\Projects\felich.dev` (`profile.json`, `contacts.json`, `CareerTimeline.tsx`, `achievements/page.tsx`, `uses/page.tsx`, `content/projects/*.mdx`).
- **Revisi Workstation**: Lenovo LOQ 15 — Intel Core i5-13450HX, NVIDIA GeForce RTX 5050 Laptop GPU, OS Windows (Latest Release) + WSL2.
