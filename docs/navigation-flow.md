# Navigation Flow — ER Coffee Lab Mobile App

**Sumber:** pola navigasi `screen` (state), `history` (stack array), `nav(screen)` (push), `back()` (pop) di `_reference/ERCoffeeLab.tsx`. Tidak memakai router berbasis URL — navigasi murni berbasis state, dipertahankan di `AppStateContext` (lihat `architecture.md`).

---

## 1. Daftar Semua Screen

| Screen (key) | File tujuan (`src/screens/`) | Bottom Nav? | Akses Guest? |
|---|---|---|---|
| `splash` | `Splash.tsx` | ❌ | ✅ |
| `onboarding` | `Onboarding.tsx` | ❌ | ✅ |
| `login` | `Login.tsx` | ❌ | ✅ |
| `register` | `Register.tsx` | ❌ | ✅ |
| `home` | `Home.tsx` | ✅ | ✅ |
| `menu` | `Menu.tsx` | ✅ | ✅ |
| `search` | `Search.tsx` | ❌ | ✅ |
| `product` | `ProductDetail.tsx` | ❌ | ✅ (favorite digate) |
| `cart` | `Cart.tsx` | ❌ | ✅ (checkout digate) |
| `checkout` | `Checkout.tsx` | ❌ | ❌ butuh login |
| `success` | `OrderSuccess.tsx` | ❌ | ❌ (hanya tercapai lewat checkout) |
| `tracking` | `OrderTracking.tsx` | ❌ | ❌ |
| `orders` | `Orders.tsx` | ✅ | ✅ *(belum digate eksplisit — lihat catatan §4)* |
| `rewards` | `Rewards.tsx` | ✅ | ✅ browsable, aksi redeem/beli digate |
| `profile` | `Profile.tsx` | ✅ | ✅ tampil prompt "Kamu belum masuk" |
| `store` | `StoreLocation.tsx` | ❌ | ✅ |
| `personalInfo` | `profile/PersonalInformation.tsx` | ❌ | ❌ (hanya reachable dari Profile yang sudah login) |
| `savedAddresses` | `profile/SavedAddresses.tsx` | ❌ | ❌ |
| `paymentMethods` | `profile/PaymentMethods.tsx` | ❌ | ❌ |
| `notifications` | `profile/Notifications.tsx` | ❌ | ❌ |
| `helpSupport` | `profile/HelpSupport.tsx` | ❌ | ❌ |

## 2. Diagram Alur Utama (Mermaid)

```mermaid
flowchart TD
    Splash -->|auto 2.2s| Onboarding
    Onboarding -->|Skip / Get Started| Home_Guest[Home — Guest Mode]
    Onboarding -.->|opsional, lewat Profile/Rewards nanti| Login

    Home_Guest --> Menu
    Home_Guest --> Search
    Home_Guest --> ProductDetail
    Home_Guest --> Store
    Menu --> ProductDetail
    Search --> ProductDetail
    ProductDetail -->|Add to Cart| Cart
    Menu -->|Quick-Add +| Cart
    Home_Guest -->|Quick-Add +| Cart

    Cart -->|Checkout, guest| RequireAuth{isGuest?}
    RequireAuth -->|ya, simpan pendingAction| Login
    RequireAuth -->|tidak| Checkout
    Login -->|sukses| ResumeAction[Jalankan pendingAction]
    Register -->|sukses| ResumeAction
    ResumeAction --> Checkout
    ResumeAction -.->|tanpa pendingAction| Home_Loggedin[Home — Logged in]

    Checkout -->|Place Order| Success
    Success --> Tracking
    Success -.-> Home_Loggedin

    Home_Loggedin --> Rewards
    Home_Loggedin --> Profile
    Home_Loggedin --> Orders

    Rewards -->|Redeem / Beli Pack, guest| RequireAuth
    Profile -->|guest| ProfilePrompt[Prompt: Kamu belum masuk]
    ProfilePrompt -->|Masuk/Daftar| RequireAuth

    Profile -->|logged in| ProfileMenu[Personal Info / Saved Address / Payment / Notification / Help]
```

## 3. Bottom Navigation

5 tab tetap tampil di: `Home`, `Menu`, `Orders`, `Rewards`, `Profile`. Berpindah tab **tidak** memakai `nav()` (tidak push ke history) — langsung `setScreen(key)`, supaya user tidak menumpuk history saat bolak-balik antar tab utama.

Semua screen lain (`product`, `cart`, `checkout`, `search`, `store`, seluruh sub-halaman Profile) diakses lewat `nav()` dan kembali lewat tombol back (`BackHeader` → `back()`), yang pop dari `history` stack.

## 4. Aturan Guest Browsing (lihat juga `prd.md` §4.2)

- **Bebas akses tanpa login:** Home, Menu, Search, Product Detail, isi Cart, Store Location.
- **Digate (redirect ke Login + `pendingAction`) kalau guest menekan aksi ini:**
  - Checkout dari Cart
  - Toggle Favorite (di `ProductCard` maupun Product Detail)
  - Redeem reward di Rewards
  - Beli Voucher Pack di Rewards
  - Tombol "Masuk/Daftar" di prompt Profile/Rewards
- **Setelah Login/Register sukses:** `pendingAction` (jika ada) langsung dijalankan — user lanjut ke tujuan semula, bukan balik ke Home. Kalau tidak ada `pendingAction`, default ke Home.
- **Cart yang sudah diisi sebagai guest TIDAK di-reset** saat login berhasil.

⚠️ **Catatan untuk tim:** tab **Orders** saat ini belum digate secara eksplisit di prototype (bisa diakses guest walau isinya riwayat pesanan yang secara logis milik akun). Putuskan saat masuk todo apakah ini perlu digate juga seperti Profile/Rewards, atau memang sengaja dibiarkan terbuka (misalnya untuk cek status order tanpa akun via nomor order).

## 5. State Navigasi yang Perlu Dipertahankan

| State | Fungsi | Dipindah ke |
|---|---|---|
| `screen` | Screen yang sedang aktif | `AppStateContext` |
| `history` | Stack screen sebelumnya, untuk tombol back | `AppStateContext` |
| `nav(screen)` | Push screen baru + push screen lama ke history | `AppStateContext` |
| `back()` | Pop history, kembali ke screen sebelumnya | `AppStateContext` |
| `isGuest` | Status login | `AuthContext` |
| `pendingAction` | Aksi tertunda sebelum redirect Login | `AuthContext` |
| `requireAuth(action)` | Helper gating aksi butuh login | `AuthContext` |
| `completeAuth()` | Dipanggil setelah Login/Register sukses | `AuthContext` |

## 6. Transisi Non-Standar (perlu diperhatikan saat migrasi)

- Beberapa tombol memakai `setScreen()` langsung (bukan `nav()`) untuk **menghindari** menambah history — dipakai saat: pindah tab bottom nav, kembali ke Home dari Order Success, dan saat `requireAuth`/`completeAuth` mengarahkan balik ke Rewards/Profile setelah login (supaya tidak numpuk history ganda). Pertahankan pola ini saat migrasi ke context — jangan menyeragamkan semua transisi jadi `nav()` begitu saja.