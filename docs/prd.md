# PRD — ER Coffee Lab Mobile App

**Project:** ercoffeelab-mobile-mockup
**Sumber referensi:** `_reference/ERCoffeeLab.tsx` (prototype interaktif, single-file React/TypeScript)
**Status:** Prototype UI/UX selesai → siap dipecah jadi codebase produksi

---

## 1. Latar Belakang

ER Coffee Lab butuh aplikasi mobile untuk order online (pick up & delivery), program loyalitas, dan manajemen akun pelanggan. Prototype `ERCoffeeLab.tsx` sudah memvalidasi seluruh flow dan visual desain lewat interactive mockup (390×844, tanpa backend). Dokumen ini menerjemahkan prototype tersebut jadi kebutuhan produk yang bisa dieksekusi jadi aplikasi nyata.

## 2. Tujuan Produk

- Memungkinkan pelanggan **browsing menu tanpa harus daftar akun** (guest mode), untuk menurunkan friction sebelum konversi.
- Mempercepat proses order lewat **quick-add** dari kartu produk, di samping kustomisasi penuh di Product Detail.
- Mendorong **retensi & repeat order** lewat sistem poin, redeem reward, dan Voucher Pack (bundle voucher harga diskon).
- Memberi kejelasan status pesanan lewat **order tracking real-time** (simulasi status bertahap).
- Menyediakan **manajemen profil lengkap**: data diri, alamat tersimpan, metode pembayaran, notifikasi, dan bantuan.

## 3. Target Pengguna

- Pelanggan baru yang ingin coba lihat menu & harga dulu sebelum daftar akun (guest).
- Pelanggan reguler yang order berulang dan ingin proses cepat (quick-add, order again).
- Pelanggan yang mengejar promo/poin (member Gold Level, Voucher Pack).

## 4. Lingkup (Scope) — Fitur

### 4.1 Onboarding & Autentikasi
- Splash screen dengan branding (logo, animasi loading).
- Onboarding 3 slide (skip kapan saja).
- **Guest mode otomatis**: setelah onboarding, user langsung masuk ke Home tanpa wajib login.
- Login & Register (belum terhubung ke backend di prototype — perlu diimplementasikan nyata: session/token, validasi, hashing password di sisi server).
- **Pending action**: aksi yang sempat diblokir karena belum login (checkout, favorite, redeem, beli voucher pack) otomatis dilanjutkan setelah login/register berhasil.

### 4.2 Guest vs Logged-in Access
| Area | Guest | Logged-in |
|---|---|---|
| Home, Menu, Search, Product Detail | ✅ bebas akses | ✅ |
| Isi Cart | ✅ bebas isi | ✅ |
| Checkout | ❌ redirect ke Login | ✅ |
| Toggle Favorite | ❌ redirect ke Login | ✅ |
| Tab Rewards (lihat & browse) | ✅ browsable, aksi redeem/beli digate | ✅ penuh |
| Tab Profile | ❌ tampil prompt "Kamu belum masuk" | ✅ penuh |
| Redeem reward / Beli Voucher Pack | ❌ redirect ke Login | ✅ |

### 4.3 Home
- Greeting dinamis (nama user login / "Hai, Sobat Lab" untuk guest).
- Banner ajakan login untuk guest.
- Outlet terpilih, search bar, promo banner.
- Kategori (Coffee, Milk Based, Fruit Based, Tea, Others, Food).
- Best Seller, Recommended, Nearby Store.

### 4.4 Menu & Pencarian
- Tab Beverage / Food, filter kategori per tab.
- Search produk (dari Home atau Menu).
- Grid produk dengan **quick-add** (tombol `+` di kartu langsung menambah ke cart dengan opsi default, tanpa membuka detail) dan toggle favorite.

### 4.5 Product Detail & Kustomisasi
- Untuk beverage: Size (Regular/Large), Temperature (Hot/Iced), Sugar (Normal/Less/No Sugar), Ice (Normal/Less/No Ice — hanya muncul saat Iced), Add-On (Extra Shot/Extra Milk).
- Quantity selector.
- **Social proof badge** "Banyak Disukai" pada opsi populer (Large, Extra Shot).
- **Estimasi poin** yang didapat, dihitung real-time berdasarkan harga & qty (rasio: 1 poin per Rp5.000).
- Tombol Add to Cart sticky di bawah.

### 4.6 Cart & Checkout
- Edit qty, hapus item, lihat rincian kustomisasi per item.
- Promo code (simulasi diskon 15%).
- Ringkasan: Subtotal, Discount, Service Fee, Total.
- Checkout: pilih Pick Up (pilih outlet) atau Delivery (isi alamat), pilih metode pembayaran (Cash/QRIS/E-Wallet/Card — belum terhubung payment gateway sungguhan).
- Order Success → nomor order, ringkasan, tombol Track Order.

### 4.7 Order Tracking & Riwayat
- Tracking status bertahap: Order Received → Payment Confirmed → Preparing → Ready → Completed (simulasi manual, perlu real-time update dari sisi kasir/dapur di versi produksi).
- Tab Orders: Active Orders & Order History, tombol Order Again.

### 4.8 Rewards & Voucher Pack
- Poin, progress bar ke 1000 poin, level member (Gold).
- Available Rewards (Free Coffee, 20% Off Food, Free Size Upgrade) — redeem mengurangi poin.
- **Voucher Pack**: bundle voucher harga diskon jauh dari nilai asli (contoh: 3 voucher senilai Rp30.000 seharga Rp10.500). Beli sekali, status berubah jadi "Dimiliki".

### 4.9 Profile
- Personal Information (edit nama, email, telepon, gender).
- Saved Addresses (tambah, hapus, set default).
- Payment Methods (tambah, hapus, set default).
- Notifications (toggle preferensi + riwayat notifikasi).
- Help & Support (kontak WhatsApp/Email/Instagram, FAQ, form feedback).
- Logout.

### 4.10 Store Location
- Daftar 4 outlet dengan alamat, jam buka, status buka/tutup, jarak, pilih outlet aktif.

## 5. Di Luar Lingkup (Out of Scope) — Prototype Belum Mencakup

Poin-poin ini **wajib dibangun terpisah** saat masuk ke pengembangan produksi (tidak ada di prototype):

- Backend & database sungguhan (semua data di prototype adalah mock/hardcoded).
- Autentikasi nyata (hashing password, session/JWT, OTP verifikasi nomor HP).
- Payment gateway (Midtrans/Xendit/dll) — tombol pembayaran saat ini hanya simulasi.
- Real-time order tracking dari sisi outlet/kasir (saat ini disimulasikan manual lewat tombol "Simulate: Advance Status").
- Push notification sungguhan (saat ini hanya list statis di halaman Notifications).
- Peta sungguhan untuk Store Location (saat ini mock visual, tanpa Google Maps API).
- Upload foto profil sungguhan.
- Validasi form (email/nomor HP valid, password strength, dsb).

## 6. Kriteria Sukses (per fitur, ringkas)

- Guest bisa browsing penuh (Home → Menu → Product Detail → Cart) tanpa login, dan begitu checkout/redeem/beli voucher/favorite → diarahkan login → otomatis lanjut ke aksi semula setelah berhasil.
- Quick-add dari kartu produk menambah item ke cart dengan opsi default tanpa berpindah layar, disertai feedback visual (toast + ikon centang sesaat) dan badge cart bertambah.
- Estimasi poin di Product Detail selalu konsisten dengan poin yang benar-benar didapat saat order selesai (rasio 1:5000 di kedua tempat).
- Minimal ada 2 Voucher Pack yang bisa dibeli, dengan badge hemat %, harga dicoret, dan status "Dimiliki" setelah dibeli.
- Seluruh flow inti (splash → onboarding → home → menu → detail → cart → checkout → success → tracking) bisa diklik end-to-end tanpa dead-end.

## 7. Referensi Teknis

Lihat `architecture.md` untuk struktur folder & tech stack, `navigation-flow.md` untuk peta layar & transisi, `design-system.md` untuk token visual, dan `erd.md` untuk model data yang perlu disiapkan di backend.