# Handoff
Task: Eksekusi seluruh temuan audit A1–A8 dan B1–B7 pada portfolio Felich Ginting — NOCTARA.
Branch: `fix/audit-a1-b7` (commit `11caeef`, docs sinkronisasi di commit berikutnya).
Selesai dan sudah diverifikasi:
- A1–A8 & B1–B7 selesai diterapkan pada `src/App.tsx`, `src/Hero.tsx`, `src/Panels.tsx`, `src/Work.tsx`, `src/store.ts`, `src/index.css`, `src/panels.css`, `src/content.json`, `src/main.tsx`, `vite.config.ts`, `package.json`, `package-lock.json`, `tests/portfolio.spec.ts` (serta menghapus `src/utils/cn.ts`, `vite-plugin-singlefile`, `clsx`, `tailwind-merge`).
- `npm run lint` (`static:check` + `format:check`) → exit `0`
- `npm run typecheck` (`tsc --noEmit`) → exit `0`
- `npm run build` → exit `0` (`dist/index.html` 2.46 kB / gzip 1.01 kB, CSS 30.72 kB, JS 258.94 kB, build 2.64s)
- `python scripts/check.py --all` → exit `0` (`Cek lolos.`)
- `npx playwright test --grep-invert "visual comparison"` (via `CHROME_PATH` Chrome lokal) → 14/14 lolos
- Audit Chrome lokal 360/768/1440px → 0 console error, 0 overflow, 0 hero overlap, iframe resize 1→1 request, filter AI 4/4, `aria-current` `journey: "page"`, `.mobileMenu` tidak auto-focus `<input>`, `Motion: Reduced (system)` terkunci, `wall::after` transition `0s` di `.still`, validasi form `Discuss` ikut ganti bahasa EN↔ID.
- `PROJECT.md`, `README.md`, `docs/maintenance.md`, dan `HANDOFF.md` diperbarui sesuai kondisi repo terbaru.
Gagal / sudah dicoba:
- `visual comparison` snapshot Playwright belum dijalankan lokal karena baseline repo berformat Linux (`*-linux.png`).
Langkah berikutnya:
- Push branch `fix/audit-a1-b7` ke `origin` dan cek hasil CI GitHub Actions (termasuk snapshot visual Linux).
Konteks penting yang tak kelihatan dari diff:
- Ada perubahan unrelated yang sudah ada sejak awal sesi pada `.agents/`, `.claude/`, `AGENTS.md`, `docs/templates/`, `scripts/check.py`, dan `JANGAN.md` (untracked) — jangan ikut di-stage ke commit audit kecuali memang diinginkan.
- Entri `StackWay & Blade Ascension` yang dihapus dari `allProjects` masih ada di riwayat git commit `86976c9` jika nanti ingin dijadikan studi kasus penuh.
