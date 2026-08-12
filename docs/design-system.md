# Design System — ER Coffee Lab Mobile App

**Sumber:** diekstrak langsung dari token & pola visual di `_reference/ERCoffeeLab.tsx`. Semua nilai di bawah ini **wajib** dipakai apa adanya saat membangun ulang komponen di `src/`, supaya hasil akhir identik dengan prototype yang sudah divalidasi.

---

## 1. Warna

| Token | Hex | Pemakaian |
|---|---|---|
| `NAVY` | `#181F4B` | Warna utama brand — teks judul, tombol primer, header gradient, ikon aktif |
| `NAVY_DEEP` | `#0E1230` | Sisi gelap gradient (splash, header Home/Rewards) |
| `NAVY_SOFT` | `#3B4B8C` | Aksen sekunder, teks link ("See All"), gradient produk |
| `GOLD` | `#C9A876` | Aksen premium — badge, ikon bintang/poin, progress bar, harga voucher |
| `CREAM` | `#F6F3EC` | Warna cadangan untuk latar hangat (jarang dipakai langsung) |
| `MIST` | `#F4F5F9` | Latar section/card netral, latar input |
| `LINE` | `#E7E8F0` | Border tipis kartu/input |
| `INK_2` | `#6B7088` | Teks sekunder/abu-abu |
| Hijau sukses | `#3E8A5A` | Status "Open now", promo applied, toast sukses |
| Merah | `#C9576B` | Favorite aktif, delete, logout |

**Aturan dominasi warna:** White dan Navy (`#181F4B`) harus jadi warna paling dominan di setiap layar. Gold hanya untuk aksen kecil (badge, ikon, progress) — jangan jadi warna latar besar.

## 2. Tipografi

| Font | Pemakaian | Cara load |
|---|---|---|
| **Fraunces** (serif, weight 500/600/700) | Judul/heading (`font-serif` class) — nama brand, judul screen, nama produk, harga besar | Google Fonts `@import` |
| **Manrope** (sans, weight 400–800) | Semua teks body/UI lainnya (default) | Google Fonts `@import`, di-set sebagai `font-family` default lewat `* { font-family: 'Manrope', sans-serif; }` |

Ukuran teks memakai skala kecil khas mobile app (11px–32px), contoh yang sudah dipakai:
- Judul screen: `17px` semibold (di `BackHeader`)
- Judul besar (Splash/greeting): `21–32px`
- Body/deskripsi: `11–13.5px`
- Label kecil/caption: `9–11px`

## 3. Spacing & Radius

- Radius kartu/section besar: `rounded-2xl` (16px) atau `rounded-[28px]` untuk header gradient.
- Radius tombol utama: `rounded-2xl` (16px) atau `rounded-xl` (12px) untuk tombol sekunder.
- Radius pill/badge: `rounded-full`.
- Padding horizontal standar layar: `px-5` (20px).
- Jarak antar section vertikal: `mt-6` sampai `mt-7` (24–28px).
- Shadow kartu: halus, `shadow-[0_2px_10px_rgba(24,31,75,0.05-0.06)]` — jangan pakai shadow tebal/gelap.

## 4. Mobile Frame

- Ukuran frame: **390 × 844 px** (setara iPhone 12/13 mini-ish), `border-radius: 44px`, border tebal 10px warna `#0B0D22` (meniru bezel HP), notch di tengah atas.
- Status bar custom (jam "9:41" + indikator baterai sederhana), warna teks/ikon menyesuaikan latar layar (putih di layar navy: Splash, Home, Rewards; navy di layar putih).
- Bottom navigation fixed, tinggi menyesuaikan padding `pb-6`, 5 item: Home, Menu, Orders, Rewards, Profile. Item aktif: ikon+label warna Navy & bold; nonaktif: abu-abu `#9CA3AF`.

## 5. Komponen Kunci & Style-nya

| Komponen | Ciri visual |
|---|---|
| `ProductCard` | Kartu putih, radius `2xl`, border tipis, gambar placeholder gradient (bukan foto asli) dengan ikon `Coffee` di tengah, badge "BEST SELLER"/"NEW" di pojok kiri atas, tombol favorite (hati) & quick-add (`+` → `✓` sesaat) di pojok kanan |
| `BackHeader` | Tombol back bulat abu (`MIST`), judul serif di tengah, elemen kanan opsional |
| `OptionGroup` (Size/Temp/Sugar/Ice) | Pill button, aktif = latar Navy teks putih, nonaktif = border abu teks Navy. Badge "Banyak Disukai" (gold transparan, teks Navy, ~9-10px) untuk opsi populer |
| Tombol primer | Latar Navy, teks putih, radius besar, full-width, `active:scale-[0.98]` untuk feedback tap |
| Tombol sekunder/ghost | Latar `MIST` atau border tipis, teks Navy |
| Toast | Pill kecil melayang di atas layar, latar Navy, teks putih, ikon centang gold, auto-hide ±1.8 detik |
| Progress/Reward bar | Track abu transparan di atas navy, isi gold |
| Empty state (Cart kosong, dst) | Ikon besar abu (`#C7CAD9`), teks abu, tombol CTA Navy |

## 6. Ikon

Satu-satunya sumber ikon: **lucide-react**. Ukuran umum: 13–21px tergantung konteks (badge kecil vs ikon nav). Warna ikon selalu ikut token warna di atas (Navy untuk default, putih di atas latar gelap, gold untuk aksen).

## 7. Bahasa Teks UI

**Catatan penting:** prototype awal (`_reference/ERCoffeeLab.tsx`) ditulis dengan teks UI Bahasa Inggris (Home, Menu, Add to Cart, dst). Empat fitur tambahan (Guest Browsing, Quick-Add, Points Preview, Voucher Pack) ditulis dalam **Bahasa Indonesia** ("Masuk untuk kumpulkan poin & diskon member", "Kamu belum masuk", "Ditambahkan ke keranjang", "Banyak Disukai", dst) sesuai instruksi terbaru.

➜ **Keputusan bahasa final untuk versi produksi belum diambil.** Sebelum lanjut membangun banyak screen baru, tentukan salah satu:
- **Opsi A:** Full Bahasa Indonesia — semua teks lama (Home→Beranda, Menu→Menu, Cart→Keranjang, dst) diterjemahkan ulang.
- **Opsi B:** Full Bahasa Inggris — teks baru yang sudah Indonesia (guest banner, toast, dst) diterjemahkan balik ke Inggris.
- **Opsi C:** Dwibahasa terstruktur (i18n) — pakai library i18n, tidak direkomendasikan di tahap awal kecuali ada rencana ekspansi pasar.

Sampai keputusan ini diambil, kontributor baru **wajib cek istilah yang sudah dipakai di file yang sedang diedit** sebelum menambah teks, supaya tidak menambah inkonsistensi.

## 8. Yang Belum Ada di Prototype (perlu didesain saat produksi)

- State loading (skeleton/spinner) saat fetch data dari API — prototype tidak pernah loading karena semua data instan (hardcoded).
- State error (gagal fetch, gagal bayar, koneksi putus).
- Dark mode (belum ada, out of scope kecuali diminta).
- Aset foto produk & outlet asli (saat ini semua placeholder gradient dengan ikon `Coffee`).