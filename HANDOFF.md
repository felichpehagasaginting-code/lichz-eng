# Handoff
Task: Eksekusi seluruh penambahan gelombang kedua (#1–#9) + pemolesan menyeluruh animasi & transisi (Motion Polish) pada portfolio Felich Ginting — NOCTARA.
Branch: `feat/wave2-motion-polish` (berasal dari `master` @ `107efa9`, belum di-commit/push menunggu instruksi user).
Selesai dan sudah diverifikasi:
- `#1`: `api/inquiry.ts` diperkuat dengan rate-limit per IP (maks 3 req / 10 menit → `429` + `Retry-After: 60`), header `Idempotency-Key` ke Resend, serta integrasi lazy widget Cloudflare Turnstile di `src/Panels.tsx` (saat `VITE_TURNSTILE_SITE_KEY` diset) + pemisahan respons UI `200`/`400`/`429`/`502-503`.
- `#2`: Deep full-content search di Command Palette (`Ctrl/⌘ K`) mencakup proyek, studi kasus EN/ID, keahlian (`Docker`, `PostgreSQL`, `YOLOv8`), perjalanan, pendidikan, dan prestasi (`BPDPKS`, `OSN`, `IBM`, `Red Hat`) beserta badge konteks di kanan.
- `#3`: Autosave draf form `#discuss` ke `sessionStorage` (`lichz_inquiry_draft`) dengan badge `Draft saved` / `Draf tersimpan` dan tombol `Clear` / `Reset`.
- `#4`: `tsconfig.json` kini mengecek `api/`; `.github/workflows/ci.yml` menjalankan secret scan (`check.py --all --fast`), `npm run lint`, dan `npm run typecheck`; unit test handler `tests/inquiry.spec.ts` (4 test) ditambahkan; `.github/dependabot.yml` mingguan ditambahkan.
- `#5`: `bioID` & `educationID` dipusatkan di `src/profileID.ts` (jabatan Ketua Umum DPM 2027 konsisten EN/ID), blok `Education` dirender di Studio Overview & `public/work.html`, serta guard paritas panjang array `bioID`/`educationID`/`recordsID`/`flowID` ditambahkan di `tests/portfolio.spec.ts`.
- `#6` + **Motion Polish**: Token motion terkalibrasi (`--ease`, `--ease-spring`, `--dur-*`), exit animation `<Modal>` + `::backdrop` (`150ms`), directional spatial slide `Prev`/`Next` (`--dir`) di `Viewer`, crossfade `.panel-swap` + card stagger, smooth `.notes` exit (`170ms`) & `<details>` chevron, loading `Preview` bebas kilatan putih (crossfade setelah `onLoad`) + dukungan `embedBlocked`, ikon `Check` pop pada `CopyAction`, tactile `:active` press, dan progressive `document.startViewTransition` (semua 100% nonaktif di `prefers-reduced-motion` dan `.still`).
- `#7`: URL-synced gallery filters (`#work/websites`, `#work/systems`, `#work/ai`) dan normalisasi alias hash (`#contact`, `#inquiry`, `#hire`, `#about`, `#profile`, `#cv`, `#studio/<invalid>`).
- `#8`: Header `Content-Security-Policy` ketat ditambahkan di `vercel.json` (0 pelanggaran CSP di Chrome).
- `#9`: Route `#resume` (`src/Resume.tsx`) sebagai Engineering Dossier siap-cetak A4 (`@media print`) yang otomatis sinkron dengan `src/content.json`.
- `python scripts/check.py --all` → exit `0` (`Cek lolos.`, build `2.71s`)
- `npx playwright test --grep-invert "visual comparison"` → **22/22 lolos** (`4/4` unit test `inquiry.spec.ts` + `18/18` E2E `portfolio.spec.ts`).
Langkah berikutnya:
- Commit & push branch `feat/wave2-motion-polish` ke GitHub lalu pastikan CI Linux (`Portfolio`, termasuk snapshot visual Linux) hijau dan buka PR ke `master`.
Konteks penting yang tak kelihatan dari diff:
- Perubahan unrelated pre-existing (`.agents/`, `.claude/`, `AGENTS.md`, `docs/templates/`, `scripts/check.py`, `JANGAN.md`, `scripts/__pycache__/`) tetap tidak disentuh.
