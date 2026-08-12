# AGENTS.md — ER Coffee Lab (ercoffeelab-mobile-mockup)

> File ini dibaca otomatis oleh Antigravity (dan agent tool lain yang kompatibel) di
> setiap sesi — tidak perlu di-paste ulang ke chat. Isinya setara `CLAUDE.md` yang
> sudah ada di project ini; `CLAUDE.md` tetap dipertahankan sebagai dokumentasi
> tambahan yang lebih naratif, tapi **file ini yang jadi sumber aturan aktif**.

## Konteks Proyek

Lanjutan dari prototype UI/UX single-file (`_reference/ERCoffeeLab.tsx`) menjadi aplikasi
React + Vite + TypeScript terstruktur, tersambung ke Supabase. Prototype adalah **acuan
visual & flow** (read-only), bukan kode final.

**WAJIB dibaca sebelum mengerjakan task apa pun** (urutan prioritas kalau ada konflik):
`docs/prd.md` → `docs/erd.md` → `docs/architecture.md` → `docs/design-system.md` →
`docs/navigation-flow.md` → `docs/todo.md`.

## Tech Stack

- Build tool: Vite (`react-ts` template, sudah di-scaffold)
- UI: React 19 + TypeScript
- Styling: Tailwind CSS v4 (`@tailwindcss/vite`, tanpa `tailwind.config.js` terpisah)
- Icon: `lucide-react` — satu-satunya icon library
- State: React `useState`/`useContext` bawaan (belum perlu Redux/Zustand)
- Routing: pola screen-state (`screen`, `history`, `nav()`, `back()`) — **bukan** React Router
- Backend: Supabase (Postgres + Auth + RLS). Schema di `db/schema.sql`, seed di `db/seed.sql`,
  client di `src/lib/supabaseClient.ts`
- Linting: `oxlint`

## Code Quality & Konvensi

- Jangan tambah library eksternal baru di luar yang sudah ada di `package.json`, kecuali
  diminta eksplisit di task.
- Jangan ubah struktur folder yang sudah disepakati di `docs/architecture.md`
  (`screens/`, `components/`, `context/`, `data/`, `types/`, `theme/`, `utils/`, `lib/`)
  tanpa didiskusikan dulu.
- Ikuti token visual di `docs/design-system.md` secara ketat (warna, radius, spacing,
  tipografi) — jangan menyimpang dari prototype yang sudah divalidasi.
- TypeScript harus tetap valid: tidak ada `any` implisit baru. Semua type ada di
  `src/types/index.ts`, jangan definisikan ulang type yang sama di file lain.
- Konsistensi bahasa UI: cek istilah yang sudah dipakai di codebase sebelum menambah
  istilah baru (lihat catatan bahasa di `docs/design-system.md` §7).
- File baru ditaruh sesuai lokasi yang sudah ditentukan — screen baru di `src/screens/`,
  komponen re-usable di `src/components/`, dst.

## Data Layer (Supabase)

- Database & RLS sudah jadi (`db/schema.sql` sudah dijalankan di project Supabase yang
  aktif). Tabel katalog (`products`, `categories`, `outlets`, `voucher_packs`, `rewards`)
  **hanya bisa dibaca (`SELECT`)** oleh `anon`/`authenticated` — tidak ada policy tulis
  untuk role tsb. Jangan coba tulis ke tabel-tabel ini dari kode frontend/mobile app;
  itu memang sengaja dikunci RLS.
- Fungsi fetch data (`src/data/*.ts`) memanggil Supabase langsung lewat
  `src/lib/supabaseClient.ts` (pola: lihat `src/data/products.ts` yang sudah ada) —
  **bukan** array hardcoded. Data awal untuk development sudah tersedia lewat
  `db/seed.sql` + Supabase Table Editor, jadi tidak perlu bikin mock data terpisah lagi.
- Semua type hasil fetch (`Product`, `Outlet`, `VoucherPack`, dll) harus didefinisikan di
  `src/types/index.ts` — cek dulu apakah file itu sudah berisi type yang dibutuhkan
  sebelum menambah type baru.

## Testing & Verifikasi

- Setiap task selesai, jalankan `npm run build` (`tsc -b && vite build`) — harus sukses
  tanpa error TypeScript sebelum dianggap selesai.
- Untuk perubahan visual/screen, buka preview (`npm run dev`) lewat browser agent, ambil
  screenshot, dan bandingkan dengan `_reference/ERCoffeeLab.tsx` untuk screen yang sama —
  pastikan tidak ada regresi visual/interaksi.
- Update checklist di `docs/todo.md` (`[x]`) untuk task yang sudah selesai & sudah dicek
  manual. Jangan centang task yang belum benar-benar diverifikasi.

## Security

- **Jangan pernah membaca isi file `.env` lalu menampilkan/mencetak isinya** di chat,
  log, commit, atau lewat perintah terminal apa pun (mis. `cat .env`, `echo $VITE_...`).
- Jangan commit `.env` ke git (sudah ada di `.gitignore` — jangan diubah).
- Jangan hardcode credential/API key langsung di kode — selalu lewat `import.meta.env`.
- Kalau sebuah task butuh Supabase `service_role` key (akses admin, bypass RLS), **stop
  dan tanya user dulu** — jangan pernah taruh `service_role` key di kode yang jalan di
  browser/client (`src/**`). Itu hanya boleh dipakai di backend/serverless function
  terpisah yang belum dibuat di project ini.
- Sebelum menjalankan perintah terminal yang punya efek samping (install package baru,
  hapus file, force-push git, dsb), minta konfirmasi eksplisit — jangan auto-execute.

## Git Conventions

- Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`
- Jangan commit langsung ke `main` — pakai branch `feat/<nama-fitur>` atau
  `fix/<nama-bug>`, satu commit = satu perubahan logis.

## Definition of Done (per task)

1. Kode ter-compile tanpa error TypeScript (`npm run build` sukses).
2. Tampilan & interaksi cocok dengan `docs/design-system.md` dan `docs/navigation-flow.md`.
3. Tidak ada fitur lama yang regresi (cek manual via browser agent).
4. `docs/todo.md` diupdate untuk task yang selesai.
5. Ada ringkasan singkat: apa yang diubah, di file mana, cara test manual-nya.

## Kalau Ragu

Berhenti dan tanya ke user sebelum menebak, terutama kalau instruksi bertentangan antar
dokumen atau menyentuh area Security di atas.