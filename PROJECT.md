# Project context (isi per project; AI wajib baca)
Tujuan: One-screen interactive portfolio ("Laptop Dive" Semi-3D Monochrome Studio) untuk Felich Pehagasa Ginting (`4tune.labs`) di `https://lichz-eng.vercel.app/` berbasis single-file `index.html` tanpa framework atau build step.
Stack dan versi: Vanilla HTML5, CSS3 (`perspective: 1300px`, `preserve-3d`, `@property`, Web Animations API), Vanilla ES2022 JS, Google Fonts (`Inter Tight`, `Caveat Brush`, `Anton`).
Command: install=none | dev=python -m http.server 8000 | lint=node --check (extracted inline JS) | test=Playwright 1440px, 375px, reduced-motion | build=none (single-file)
Struktur folder penting:
- `index.html` — aplikasi portfolio lengkap (semi-3D monochrome hero, 3D Laptop Dive, full-color live mini-browser dengan toggle Desktop/Mobile, 5 Interactive Spec Decks, Case Notes breakdown, bilingual `EN / ID`, first-visit coachmark, Studio Dossier 6 tabs, `Ctrl+K` Command Palette, Contacts/Discuss Modal + WhatsApp & CV pack)
- `assets/hero/` — cutout & scene WebP lokal + `og-cover.png` (`1200×630` OpenGraph cover)
- `assets/cv-felich.pdf` — CV resmi siap unduh dari modal Contacts & Studio Dossier
- `.github/workflows/link-health.yml` — pengecekan mingguan status HTTP 200 & header `X-Frame-Options` ke-9 live URLs
- `docs/spec.md` — spesifikasi produk, desain monochrome NOCTARA, dan arsitektur v2
- `scripts/check.py` — secret scan & project check bawaan template
Keputusan penting (dan alasannya):
- Tema warna mengikuti referensi monochrome obsidian–silver (`NOCTARA`) dengan filter grayscale editorial pada layer studio, sementara layar mini-browser laptop tetap full color agar 9 live websites menonjol kontras.
- Memadukan dua foto asli Felich (center cutout jaket F1 + 3D tilted frame IPC 2026) dengan 5-layer CSS 3D parallax & 3D floating laptop dive (menghapus stock video orang asing).
- Seluruh data canonical diambil dari `F:\Projects\felich.dev` dengan revisi workstation terbaru: **Lenovo LOQ 15 — Intel Core i5-13450HX, NVIDIA GeForce RTX 5050, Windows (Latest Release)**.
Jangan disentuh: `.agents/`, `.githooks/`, `scripts/check.py` (kecuali diminta).
