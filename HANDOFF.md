# Handoff
Task: Implementasi penambahan produk & engineering #1–#9 plus flagship **Portal Parlemen Chronicles** (`F:\Projects\PortalDPM`) dan peran **Ketua Umum DPM Periode 2027**.
Branch: `feat/chronicles-prod-polish` (berasal dari `fix/audit-a1-b7` / `f2524d5`).
Selesai dan sudah diverifikasi:
- `#1`: `vercel.json` (security headers + immutable cache `/assets/*`), `public/robots.txt`, `public/sitemap.xml`, `<link rel="canonical">`, JSON-LD `Person`, serta meta/OG description terbaru (10 live web apps, 15 projects, 19 achievements).
- `#2`: `scripts/check-links.mjs` + `.github/workflows/link-health.yml` (mingguan Senin 09:00 WIB & manual). 2 link rusak yang tertangkap (`contact.web` `https://felich.dev` dan `Photobooth-AI` 404) sudah diperbaiki.
- `#3`: `api/inquiry.ts` (Vercel Serverless Function, Resend free tier 3.000/bulan via `fetch`, honeypot, optional Turnstile, `503` fallback) + CTA **WhatsApp-first** di `src/Panels.tsx`.
- `#4`: `@vercel/analytics` terpasang di `src/App.tsx` (Hobby free tier 50.000 events/bulan, hard cap tanpa overage).
- `#5`: `document.title` dinamis per route/bahasa + halaman fallback `404 Project not found` untuk hash route tidak valid.
- `#6`: `src/ErrorBoundary.tsx` membungkus `<App />` di `src/main.tsx`.
- `#7`: `src/CopyAction.tsx` diekstrak + tombol `Copy link` ditambahkan di action bar `Viewer`.
- `#8`: `scripts/static.mjs` diperkaya (deep-link `./#case/<slug>`, `role`/`metrics`, `Skills`, `Achievements & Certifications` + link sertifikat IBM, `canonical`, `@media print`) dan `public/work.html` di-regenerate.
- `#9`: Flagship **`PARLEMEN CHRONICLES`** ditambahkan sebagai `cases[0]` (`slug: "portal-dpm"`, `alias: "chronicles"`, fakta riil `21 D1 Tables`, `100% Free Tier`, `SLA <= 48h`, `5 Legal Tiers`), plus peran **Ketua Umum DPM Politeknik CWE — Periode 2027** di `profile.bio`, `journey`, `achievements`, `casesID.ts`, dan `profileID.ts`. `chronicles-typing.gif` (2.156,5 KB) dikonversi ke `portal-dpm-motion.webp` (922,6 KB, hemat 57%) + poster statis `portal-dpm.webp` (48,8 KB) yang otomatis dipakai pada mode `prefers-reduced-motion`. (`StackWay & Blade Ascension` sengaja tidak diangkat karena masih prototipe awal.)
- `PROJECT.md`, `README.md`, `docs/maintenance.md`, dan `HANDOFF.md` sudah sinkron.
Verifikasi terakhir:
- `node scripts/static.mjs && npm run lint && npm run typecheck && npm run build`
- `npx tsc --noEmit --strict --target ES2020 --module ESNext --moduleResolution bundler --skipLibCheck api/inquiry.ts`
- `node scripts/check-links.mjs`
- `npx playwright test --grep-invert "visual comparison"` → 17/17 lolos (Chrome lokal via `CHROME_PATH`)
Langkah berikutnya:
- Pastikan CI GitHub Actions (`Portfolio`) hijau pada branch `feat/chronicles-prod-polish`.
- Aktifkan Vercel Web Analytics di dashboard Vercel setelah merge.
- Opsional: isi env `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` (dan `TURNSTILE_SECRET_KEY`) di dashboard Vercel untuk mengaktifkan pengiriman email langsung.
Konteks penting yang tak kelihatan dari diff:
- Perubahan unrelated yang sudah ada sejak awal sesi (`.agents/`, `.claude/`, `AGENTS.md`, `docs/templates/`, `scripts/check.py`, `JANGAN.md`) tetap tidak ikut di-commit.
