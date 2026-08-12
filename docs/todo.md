# TODO — ER Coffee Lab Mobile App

Cara pakai: comot **satu task** (atau satu grup kecil task yang related), tempel ke Claude bareng konteks "baca `docs/claude.md` dan dokumen terkait dulu". Centang `[x]` kalau task sudah selesai & sudah dicek manual. Urutan di bawah ini sudah disusun supaya task belakangan tidak nabrak task yang belum ada di depannya.

---

## Fase 0 — Setup Project (prasyarat)

- [x] Scaffold Vite + React + TypeScript (`npm create vite@latest ercoffeelab-mobile-mockup -- --template react-ts`)
- [x] Install & konfigurasi Tailwind CSS (`tailwindcss` + `@tailwindcss/vite`, update `vite.config.ts`, `src/index.css`)
- [x] Install `lucide-react`
- [x] Buat folder `docs/` dan `_reference/`, taruh `ERCoffeeLab.tsx` di `_reference/` (read-only)
- [x] Taruh 7 file dokumen (`prd.md`, `erd.md`, `claude.md`/`CLAUDE.md`, `architecture.md`, `design-system.md`, `navigation-flow.md`, `todo.md`) sesuai path di `architecture.md` §5

## Fase 1 — Fondasi (types, theme, data, utils)

- [x] Buat `src/types/index.ts` — pindahkan semua type dari prototype (`Product`, `CartItem`, `PastOrder`, `VoucherPack`, `Screen`, dan bentuk-bentuk state lain yang belum ada type eksplisit-nya seperti `savedAddresses`, `paymentMethodsList`, `notifSettings`)
- [x] Buat `src/theme/tokens.ts` — pindahkan `NAVY`, `NAVY_DEEP`, `NAVY_SOFT`, `GOLD`, `CREAM`, `MIST`, `LINE`, `INK_2` dari prototype
- [x] Buat `src/utils/format.ts` — pindahkan fungsi `fmt()` (format Rupiah)
- [x] Buat `src/data/products.ts` — pindahkan `PRODUCTS`, `beverageCategories`, `foodCategories`, `homeCategories` (fetch Supabase)
- [x] Buat `src/data/outlets.ts` — pindahkan `OUTLETS` (fetch Supabase)
- [x] Buat `src/data/voucherPacks.ts` — pindahkan `VOUCHER_PACKS` (fetch Supabase)
- [x] Buat `src/data/onboarding.ts` — pindahkan `ONBOARD_SLIDES`, `POPULAR_SIZE_OPTIONS`, `POPULAR_ADDON_OPTIONS`

## Fase 2 — Context (state global, dipecah dari satu komponen besar)

- [x] Buat `src/context/AppStateContext.tsx` — `screen`, `history`, `nav()`, `back()`
- [x] Buat `src/context/AuthContext.tsx` — `isGuest`, `pendingAction`, `requireAuth()`, `completeAuth()`, plus state profil (`profileName`, `profileEmail`, `profilePhone`, `profileGender`)
- [x] Buat `src/context/CartContext.tsx` — `cart`, `addToCart`, `quickAddToCart`, `removeFromCart`, `changeQty`, `unitPriceFor`, kalkulasi `subtotal`/`discount`/`serviceFee`/`total`
- [x] Buat `src/context/ToastContext.tsx` — `toast`, `setToast`, auto-hide timer
- [x] Susun `AppProviders.tsx` yang menggabungkan semua context, dipasang di `main.tsx`

## Fase 3 — Komponen Bersama

- [x] `src/components/StatusBar.tsx`
- [x] `src/components/BottomNav.tsx`
- [x] `src/components/BackHeader.tsx`
- [x] `src/components/LogoMark.tsx`
- [x] `src/components/ProductImage.tsx`
- [x] `src/components/ProductCard.tsx` (termasuk quick-add + favorite gating)
- [x] `src/components/OptionGroup.tsx` (termasuk badge "Banyak Disukai")
- [x] `src/components/FieldInput.tsx`
- [x] `src/components/Toggle.tsx`
- [x] `src/components/Toast.tsx`
- [x] `src/components/SummaryRow.tsx`

## Fase 4 — Screens: Auth & Onboarding

- [x] `src/screens/Splash.tsx`
- [x] `src/screens/Onboarding.tsx` (termasuk entry guest mode)
- [x] `src/screens/Login.tsx` (termasuk `completeAuth()`)
- [x] `src/screens/Register.tsx`

## Fase 5 — Screens: Belanja Inti

- [x] `src/screens/Home.tsx` (termasuk greeting dinamis + banner guest)
- [x] `src/screens/Menu.tsx`
- [x] `src/screens/Search.tsx`
- [x] `src/screens/ProductDetail.tsx` (termasuk points preview & social proof badge)
- [x] `src/screens/Cart.tsx` (termasuk checkout gating)
- [x] `src/screens/Checkout.tsx`
- [x] `src/screens/OrderSuccess.tsx`
- [x] `src/screens/OrderTracking.tsx`

## Fase 6 — Screens: Akun & Loyalitas

- [x] `src/screens/Orders.tsx`
- [x] `src/screens/Rewards.tsx` (termasuk gating redeem + section Voucher Pack)
- [x] `src/screens/StoreLocation.tsx`
- [x] `src/screens/profile/Profile.tsx` (termasuk guest prompt)
- [x] `src/screens/profile/PersonalInformation.tsx`
- [x] `src/screens/profile/SavedAddresses.tsx`
- [x] `src/screens/profile/PaymentMethods.tsx`
- [x] `src/screens/profile/Notifications.tsx`
- [x] `src/screens/profile/HelpSupport.tsx`

## Fase 7 — Perakitan & Parity Check

- [x] Susun `src/App.tsx` — mobile frame, render screen aktif berdasarkan `screen` dari `AppStateContext`, pasang `StatusBar`, `BottomNav`, `Toast` global
- [x] Uji manual seluruh flow inti end-to-end (lihat checklist di `navigation-flow.md` §2) — bandingkan hasil klik dengan `_reference/ERCoffeeLab.tsx` untuk memastikan tidak ada regresi visual/interaksi
- [x] Putuskan & terapkan keputusan bahasa UI (lihat `design-system.md` §7) — sisir semua teks supaya konsisten satu bahasa

## Fase 8 — Backlog (di luar prototype, butuh keputusan produk/teknis lebih dulu)

- [x] Rancang & sambungkan backend/API sungguhan (lihat `erd.md` untuk skema data)
- [x] Autentikasi nyata (hashing password, session/JWT, verifikasi OTP)
- [ ] Integrasi payment gateway (Midtrans/Xendit/dll)
- [ ] Real-time order tracking dari sisi outlet/kasir (websocket/polling)
- [ ] Push notification sungguhan
- [ ] Integrasi peta sungguhan (Google Maps API) di Store Location
- [ ] Validasi form (email, nomor HP, kekuatan password)
- [ ] Upload foto profil
- [ ] Keputusan: apakah tab Orders perlu digate login juga (lihat catatan di `navigation-flow.md` §4)