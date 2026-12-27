# Handoff
Task: Polish dokumentasi & rilis ke production (`master`) setelah PR #1 dan PR #2 ter-merge.
Branch: `master` (fast-forward dari `origin/master` di `a2b9750`, commit docs polish menyusul di atasnya).
Selesai dan sudah diverifikasi:
- PR #1 (`fix/audit-a1-b7` → `master`) dan PR #2 (`feat/chronicles-prod-polish` → `master`) keduanya sudah **merged** dan hijau di CI Linux (`Portfolio`).
- `README.md` dipoles penuh (ringkas, akurat, tabel env Vercel + catatan `onboarding@resend.dev`, seluruh route & script terbaru).
- `PROJECT.md` diperbarui (`~3.54 kB` untuk `dist/index.html` setelah canonical + JSON-LD `Person`).
- `node scripts/check-links.mjs` → `All 25 checked link(s) healthy.` (0 FAIL).
- `npx playwright test --grep-invert "visual comparison"` → 17/17 lolos (Chrome lokal via `CHROME_PATH`).
Gagal / sudah dicoba:
- API key Resend sempat ter-paste di chat — pengguna sudah diingatkan untuk **revoke** dan buat key baru *Sending access* langsung di Vercel Dashboard (tidak pernah ditulis ke repo/git).
Langkah berikutnya:
- Di Vercel Dashboard → `lichz-eng` → Settings → Environment Variables, set `RESEND_API_KEY` (key baru), `INQUIRY_TO_EMAIL` (`felichpehagasaginting@gmail.com` selama pakai `onboarding@resend.dev`), dan `INQUIRY_FROM_EMAIL` (`Portfolio <onboarding@resend.dev>`), lalu **Redeploy**.
- Aktifkan **Vercel Web Analytics** (Hobby free tier) di dashboard Vercel.
- Uji kirim 1 pesan lewat `#discuss` → **Send email** dan tombol **WhatsApp** di `https://lichz-eng.vercel.app`.
Konteks penting yang tak kelihatan dari diff:
- File template/skill unrelated yang memang sudah modified sejak awal sesi (`.agents/`, `.claude/`, `AGENTS.md`, `docs/templates/`, `scripts/check.py`, `JANGAN.md`, `scripts/__pycache__/`) tidak ikut di-commit.
