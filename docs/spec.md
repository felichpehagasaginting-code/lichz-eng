# Spec: Felich — "Laptop Dive" Portfolio Hero

## Masalah, user, metrik sukses
- **Masalah**: Portfolio statis biasa kurang menunjukkan karakter teknis dan kualitas eksekusi visual sejak detik pertama.
- **User**: Recruiter, kolaborator riset/organisasi, dan klien potensial (studio `4tune.labs`) yang mengunjungi portfolio di desktop maupun mobile.
- **Metrik sukses**:
  - Halaman langsung tampil dengan hero layering yang rapi (wordmark di belakang subjek, handwriting, badge interaktif) tanpa scroll halaman (`overflow: hidden`).
  - Transisi "Laptop Dive" berjalan halus (~1.72 detik via Blob-buffered MP4 + kurva sinusoidal `playbackRate`) di desktop (`1440x900`) dan mobile (`375x812`).
  - Pengunjung bisa berpindah antar project case lewat wheel, touch swipe, keyboard, tombol prev/next, atau klik layar laptop, serta mengakses kontak / form diskusi project lewat modal.
  - Semua teks & aset mudah diganti lewat satu objek `SITE_CONFIG`.

## Scope (masuk / tidak masuk)
- **Masuk**:
  - Single-file `index.html` (inline CSS + JS, Google Fonts via `<link>`).
  - Hero layering (`plate`, `svg.wm`, `cut`, `.badge` dengan idle sway + additive hover swing, `.script`, scroll hint).
  - Transisi `toCase`, `arriveCase`, `swapTo`, `toHero` lengkap dengan `@property` edge-fade masks dan reduced-motion fallback.
  - Data sementara dari CV Felich Pehagasa Ginting (SmartPemira, NETTAS Portal, Edge-Vision AI) di atas media placeholder Haldoren sampai foto/video pribadi menyusul.
  - Contact & Discuss a Project modal (tactile card style, copy email, direct links, dan mailto brief generator).
- **Tidak masuk**:
  - Backend server, database, CMS, atau form submission API.
  - Pengunduhan / re-encoding aset media ke dalam repo.
  - Multi-page routing.

## Alur utama dan edge case
1. **Load & Entrance**: Tunggu `document.fonts.ready` + `plate` load (dibatasi race 2.5s + failsafe 4s, guard `data-in`), lalu mainkan animasi entrance Web Animations dan mulai idle sway badge. Secara paralel, `fetch` video `trans` menjadi Blob agar seek/playback stabil.
2. **Hero → Case (`toCase`)**: Dipicu wheel down (`|deltaY| >= 18`, lock 900ms), swipe up (`>= 40px`), `ArrowDown`/`PageDown`/`Space`, atau klik `"portfolio"`. Jika `prefers-reduced-motion` aktif, video belum siap, atau `play()` ditolak browser, fallback langsung ke fade `casePlate` tanpa mengunci state `busy`.
3. **Switch Case (`swapTo`)**: Hanya 1 video case yang pernah diputar sekaligus (`playOnly`). Next di case terakhir wrap ke case pertama; Prev di case pertama memanggil `toHero()`.
4. **Case → Hero (`toHero`)**: Dipicu `"my studio"`, logo tengah, atau Prev di case 1. Menjalankan blurred zoom-out reveal dan memunculkan kembali hero elements.
5. **Contact / Discuss Modal**: Dipicu `"contacts"` atau `"discuss a project"`. Saat modal terbuka, input wheel/touch/keyboard untuk dive & switch case dinonaktifkan; `Escape`, klik backdrop, atau tombol tutup mengembalikan fokus dengan aman.

## Data, arsitektur, stack
- **Stack**: Vanilla HTML/CSS/JS, Google Fonts (`Inter Tight`, `Caveat Brush`, `Anton`).
- **Config shape (`SITE_CONFIG`)**:
  - `title`, `brand`, `subtitle`, `scrollHint`
  - `nav`: `{ studio, portfolio, contacts, discuss }`
  - `badge`: `{ headingLines, year, role, rows: [label, value][] }`
  - `contact`: `{ email, altEmail, phone, github, web, studio, location }`
  - `assets`: `{ plate, casePlate, cut, badge, trans }`
  - `cases`: `Array<{ video, title, rows: [string, string, string], key, text }>`

## Arah desain (desktop dan mobile)
- **Palet**: `--green-900: #0b2f20`, `--green-800: #11402c`, `--green-700: #1a5a40`, `--mint: #cfeee0`, `--ink: #0d0f0e`.
- **Tipografi**: `Inter Tight` (UI, wordmark 900, badge, deskripsi), `Caveat Brush` (handwriting subtitle), `Anton` (judul ticket & judul modal).
- **Desktop (`> 820px`)**: `.frame` 1440×810 top-anchored cover di hero; saat case mode laptop fit antara nav atas dan padding bawah dengan edge fades halus.
- **Mobile (`<= 820px`)**: Solid `#0b3b2a` + gradient case cross-fade; nav 2 baris; `.m-only` wordmark/script/cloned badge; ticket & deskripsi di atas, laptop di bawah, tombol prev/next 1 baris di bawah dengan safe-area inset.

## Security dan biaya
- Tidak ada API key, token, atau backend.
- Semua input user pada modal "Discuss a project" hanya dipakai lokal untuk membentuk `mailto:` / clipboard text (tanpa `innerHTML` dari input user).
- Biaya: Rp0 (static file, aset media eksternal sesuai brief).

## Langkah kerja (slice kecil + cara verifikasi)
1. Isi `PROJECT.md` & `docs/spec.md`.
2. Bangun `index.html` lengkap (CSS tokens & `@property` masks, DOM `.stage`/`.ui`/modal, `SITE_CONFIG`, pose engine, choreography, input capture).
3. Verifikasi syntax inline JS (`node --check`), uji runtime via local HTTP server di viewport `1440x900` dan `375x812` + cek reduced motion & modal interaction.
4. Dokumentasikan hasil verifikasi di walkthrough artifact dan laporan akhir.
