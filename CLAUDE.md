# CLAUDE.md — Aturan Kerja untuk Claude di Proyek ER Coffee Lab

Project: **ercoffeelab-mobile-mockup**
Baca dulu `docs/prd.md`, `docs/architecture.md`, `docs/design-system.md`, `docs/navigation-flow.md`, dan `docs/erd.md` sebelum mengerjakan task apa pun dari `docs/todo.md`. Dokumen-dokumen itu adalah sumber kebenaran (source of truth) untuk fitur, struktur folder, visual, alur navigasi, dan skema data.

---

## 1. Konteks Proyek

Ini adalah pengembangan lanjutan dari prototype UI/UX single-file (`_reference/ERCoffeeLab.tsx`) menjadi aplikasi React + Vite + TypeScript yang terstruktur, siap disambungkan ke backend sungguhan. Prototype tersebut adalah **acuan visual dan flow**, bukan kode final — tugas Claude adalah memecahnya jadi komponen/screen/data terpisah sesuai `architecture.md`, sambil mempertahankan tampilan dan interaksi yang sudah divalidasi.

## 2. Aturan Umum (wajib dipatuhi di setiap task)

1. **Jangan ubah pola arsitektur yang sudah disepakati** di `architecture.md` (struktur folder `screens/`, `components/`, `data/`, `types/`, `theme/`) tanpa didiskusikan dulu.
2. **Jangan tambah library eksternal baru** selain yang sudah ada di `package.json` (React, lucide-react, dan yang didaftarkan di `architecture.md`) kecuali diminta eksplisit. Tidak perlu routing library — proyek ini pakai pola screen-state (lihat `navigation-flow.md`), bukan React Router, kecuali task todo menyatakan migrasi ke router.
3. **Jangan menghapus atau merusak fitur yang sudah berfungsi.** Penambahan/refactor kecil per task, bukan rombak besar sekaligus. Kalau sebuah task ternyata butuh perubahan besar di luar cakupannya, berhenti dan laporkan dulu sebelum lanjut.
4. **Konsistensi teks UI:** cek istilah yang sudah dipakai di codebase sebelum menambah istilah baru (lihat catatan bahasa di `design-system.md` — proyek ini sedang transisi dari teks Inggris di prototype awal ke Bahasa Indonesia untuk fitur baru; jangan campur aduk tanpa alasan, tanyakan kalau ragu).
5. **TypeScript harus tetap valid** — tidak ada `any` implisit baru, semua type/interface yang relevan (`Product`, `CartItem`, `Order`, dll — lihat `erd.md` untuk bentuk data yang dituju) diupdate kalau berubah.
6. **Ikuti token visual di `design-system.md` secara ketat** — warna, radius, spacing, tipografi tidak boleh menyimpang dari yang didefinisikan di sana, supaya tampilan tetap konsisten dengan prototype asal.
7. **Kerjakan satu item dari `todo.md` per sesi**, kecuali diminta menggabungkan beberapa item terkait. Setelah selesai, tandai status di `todo.md` (checklist) dan jelaskan singkat: apa yang diubah, di file/baris mana, dan cara test manual-nya.
8. **Mock data dulu, backend belakangan.** Kalau sebuah task todo butuh data yang belum ada API-nya, gunakan data dummy di `src/data/` (bukan hardcode di komponen), supaya gampang diganti fetch API nanti.
9. **Jangan bikin file baru di luar struktur folder yang sudah ditentukan** tanpa alasan jelas — taruh screen baru di `src/screens/`, komponen re-usable di `src/components/`, tipe di `src/types/`, dst.
10. **Untuk aksi yang butuh login (checkout, favorite, redeem, beli voucher pack, dst),** pertahankan pola `requireAuth` yang sudah ada di prototype (guest browsing, pending action) — jangan diganti jadi blocking modal atau force-redirect yang menghapus context sebelumnya.

## 3. Definition of Done per Task

Sebuah task dari `todo.md` dianggap selesai kalau:
- Kode ter-compile tanpa error TypeScript.
- Tampilan & interaksi cocok dengan `design-system.md` dan `navigation-flow.md`.
- Tidak ada fitur lama yang jadi rusak (regresi) — cek manual sesuai daftar di bagian "Cara Test" pada laporan Claude.
- Ada penjelasan singkat perubahan (lihat aturan #7).

## 4. Larangan

- Jangan menyimpan kredensial, API key, atau secret apa pun langsung di kode. Gunakan `.env` dan `.env.example`, referensikan lewat `import.meta.env`.
- Jangan menulis ulang `_reference/ERCoffeeLab.tsx`. File itu read-only, hanya untuk dibaca sebagai acuan.
- Jangan menghapus komentar penjelasan yang menandai asal-usul suatu logic dari prototype (mis. komentar "Fitur 1: guest browsing...") kecuali logic itu memang sudah sepenuhnya di-refactor dan komentarnya sudah tidak relevan.

## 5. Kalau Ragu

Kalau instruksi di `todo.md` ambigu atau bertentangan dengan salah satu dokumen lain, prioritaskan urutan berikut: `prd.md` (kebutuhan produk) → `erd.md` (struktur data) → `architecture.md` (struktur teknis) → `design-system.md` (visual) → `navigation-flow.md` (alur). Kalau masih ambigu setelah itu, berhenti dan tanyakan ke user sebelum mengerjakan, jangan menebak.