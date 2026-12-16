# Project context (isi per project; AI wajib baca)
Tujuan: One-screen interactive portfolio hero ("Laptop Dive") untuk Felich Pehagasa Ginting (4tune.labs) berbasis single-file `index.html` tanpa framework dan tanpa build step.
Stack dan versi: Vanilla HTML5, CSS3 (`@property`, dual-gradient `mask-image`, Web Animations API), Vanilla ES2022 JS, Google Fonts (`Inter Tight`, `Caveat Brush`, `Anton`).
Command: install=none | dev=python -m http.server 8000 | lint=node --check (extracted inline JS) | test=manual + headless browser check (375px & 1440px) | build=none (single-file)
Struktur folder penting:
- `index.html` — aplikasi portfolio lengkap (markup, CSS, `SITE_CONFIG`, live mini-browser engine, dan animasi/interaksi)
- `assets/previews/` — scrollable 1280px capture untuk project yang mengirim header `X-Frame-Options: DENY/SAMEORIGIN`
- `docs/spec.md` — spesifikasi produk, desain, dan alur teknis
- `scripts/check.py` — secret scan & project check bawaan template
Keputusan penting (dan alasannya):
- Single-file `index.html` tanpa build step agar mudah di-deploy ke static host mana pun dan mudah diedit.
- Seluruh teks, kontak, metadata badge, aset media, dan daftar project dipusatkan di `SITE_CONFIG` pada bagian atas `<script>` agar foto/video/data final bisa diganti tanpa menyentuh logic layout atau animasi.
- Google Fonts di-load lewat `<link>` (bukan base64) supaya ukuran file tetap ringan dan mudah dibaca saat editing.
- Tombol `contacts` & `discuss a project` membuka tactile paper modal yang memblokir wheel/key dive saat terbuka.
Jangan disentuh: `.agents/`, `.githooks/`, `scripts/check.py` (kecuali diminta).
