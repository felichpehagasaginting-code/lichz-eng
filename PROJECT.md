# Project context (isi per project; AI wajib baca)
Tujuan: Portfolio interaktif **Felich Ginting — NOCTARA** (adaptasi React + TypeScript + Vite dari `felichpehagasaginting-code/lichz-eng` commit `c372feb`). Mendukung mode dwibahasa (EN/ID), studi kasus proyek web & sistem (10 `cases` + 5 `specCases`, total 15), command palette deep-search (`Ctrl/⌘ K`), tampilan profil/studio bertab, dossier siap-cetak (`#resume`), dan fallback HTML statis tanpa JavaScript (`public/work.html`).

Stack dan versi:
- Runtime & UI: React `19.2.6`, React DOM `19.2.6`, `lucide-react` `1.94.0`, `@vercel/analytics`
- Font lokal: `@fontsource-variable/inter-tight` `5.3.1`, `@fontsource/anton` `5.3.1`, `@fontsource/caveat` `5.3.1`
- Build & styling: Vite `7.3.7`, `@vitejs/plugin-react` `5.1.1`, Tailwind CSS `4.1.17` (`@tailwindcss/vite` `4.1.17`)
- Bahasa & tipe: TypeScript `5.9.3` (strict mode, `noUnusedLocals`, `noUnusedParameters`, `noEmit: true`)
- Test & format: Playwright `@playwright/test` `1.66.1`, Prettier `3.10.3`
- Node target: Node 22 (`@types/node` `22.19.17`)

Command:
- install: `npm ci`
- dev: `npm run dev` (Vite dev server)
- lint: `npm run lint` (`static:check` + `format:check`)
- typecheck: `npm run typecheck` (`tsc --noEmit`)
- static check: `npm run static:check` (regenerate: `node scripts/static.mjs`)
- format check: `npm run format:check` (Prettier)
- test: `npx playwright test` (setelah `npx playwright install chromium`; atau set `CHROME_PATH` ke Chrome lokal)
- build: `npm run build`
- preview: `npm run preview` (serve `dist/` di `http://127.0.0.1:4173` saat Playwright jalan)

Struktur folder penting:
- `src/App.tsx` — sinkronisasi hash/history routing (`#work`, `#work/<filter>`, `#case/<slug>`, `#studio/<tab>`, `#contacts`, `#discuss`, `#resume`, `#simple` + alias), header, modal `<dialog>` dengan smooth exit, View Transitions, command palette
- `src/Hero.tsx` — hero scene, animasi laptop dive & mark
- `src/Work.tsx` — index karya (filter tersinkron URL), viewer studi kasus dengan directional slide (`--dir`) & no-flash preview crossfade
- `src/Panels.tsx` — panel profil/studio bertab (+ `Education`), kontak, form inquiry dengan autosave `sessionStorage` + lazy Turnstile, deep-search command palette
- `src/Resume.tsx` — dossier / CV siap-cetak A4 (`#resume`) dari `src/content.json`
- `src/store.ts` — context bahasa (`id`), navigasi, motion toggle, helper `localStorage`, path `CV` (`/assets/cv-felich.pdf`)
- `src/content.json` — sumber data utama (profile, contact, 9 `journey`, 4 `skills`, 19 `achievements`, 4 `uses`, 10 `cases` termasuk `portal-dpm` / Parlemen Chronicles, 5 `specCases`)
- `src/ErrorBoundary.tsx`, `src/CopyAction.tsx` — fallback error React & komponen salin bersama
- `api/inquiry.ts` — Vercel Serverless Function (`POST /api/inquiry`, IP rate-limit, Idempotency-Key, Resend free tier + optional Turnstile + fallback `503`)
- `vercel.json`, `public/robots.txt`, `public/sitemap.xml` — header keamanan + CSP terkalibrasi, immutable cache `/assets/*`, & SEO kanonik `https://lichz-eng.vercel.app`
- `scripts/check-links.mjs`, `.github/workflows/link-health.yml`, `.github/dependabot.yml` — monitoring HTTP mingguan URL eksternal & pembaruan keamanan dependency
- `tests/portfolio.spec.ts`, `tests/inquiry.spec.ts` — E2E Playwright (termasuk paritas terjemahan EN/ID, deep search, autosave draf, `#resume`) & unit test handler `api/inquiry.ts`
- `src/casesID.ts`, `src/profileID.ts` — terjemahan Bahasa Indonesia & data diagram berdasarkan slug
- `src/index.css`, `src/panels.css` — styling hero, timing, focus, reduced-motion, dan panel detail
- `public/` — `work.html` (generated), `assets/cv-felich.pdf`, `assets/hero/*`, `previews/*.webp` (960×600), `mountain.webp`, `grain.webp`
- `scripts/static.mjs` — generator & checker (`--check`) untuk `public/work.html`
- `scripts/check.py` — secret scan & project runner berbasis Git (membutuhkan repo Git aktif)
- `tests/portfolio.spec.ts-snapshots/` — baseline snapshot Linux (`hero-390-linux.png`, `hero-1440-linux.png`)
- `docs/maintenance.md` — panduan menambah/mengedit studi kasus & aturan maintenance

Keputusan penting (dan alasannya):
- Asset splitting standar Vite (`vite-plugin-singlefile` dihapus agar CSS/JS/font `.woff2` ter-cache terpisah dan HTML tetap kecil ~3.63 kB). Deploy tetap harus menyertakan seluruh `dist/`.
- Hash-based routing menjaga overlay base route dan kompatibilitas navigasi back/forward serta deep link lama via `alias`.
- Konten proyek selalu tersedia lokal (tidak bergantung pada remote iframe embed); `Work.tsx` hanya me-mount preview setelah interaksi eksplisit.
- Preferensi `reduced-motion` sistem selalu menang di atas preferensi yang disimpan di `localStorage`.
- `public/work.html` digenerate dari `src/content.json` supaya portfolio tetap bisa dibaca tanpa JavaScript.

Jangan disentuh:
- Baseline visual snapshot di `tests/portfolio.spec.ts-snapshots/` tanpa memeriksa artifact & alasan perubahan visual yang disengaja.
- `public/work.html` secara manual — selalu edit `src/content.json` lalu jalankan `node scripts/static.mjs`.
- Slug permanen pada `cases`/`specCases` tanpa mempertahankan `alias` untuk link lama.
- File aset di `public/assets/` dan `public/previews/` tanpa memastikan referensi di `src/content.json`, `src/store.ts`, dan `tests/portfolio.spec.ts` tetap cocok.
