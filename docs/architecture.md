# Architecture — ER Coffee Lab Mobile App

**Project:** ercoffeelab-mobile-mockup

## 1. Tech Stack

| Layer | Pilihan | Catatan |
|---|---|---|
| Build tool | **Vite** (`react-ts` template) | Sudah di-scaffold. |
| UI library | **React 19** + TypeScript | Sama seperti yang dipakai di prototype. |
| Styling | **Tailwind CSS** (plugin Vite, `@tailwindcss/vite`) | Tidak pakai `tailwind.config.js`/`postcss.config.js` terpisah (versi Tailwind terbaru). |
| Icon | **lucide-react** | Satu-satunya icon library, sama dengan prototype. |
| State management | **React `useState`/`useContext`** bawaan | Belum perlu Redux/Zustand di tahap ini — prototype membuktikan pola screen-state cukup untuk kompleksitas saat ini. Evaluasi ulang kalau state makin rumit. |
| Routing | **Screen-state pattern** (bukan React Router) | Konsisten dengan prototype (`screen`, `history`, `nav()`, `back()`). Lihat `navigation-flow.md`. |
| Linting | **oxlint** (bawaan scaffold Vite terbaru) | |
| Font | Google Fonts: **Fraunces** (serif, display) + **Manrope** (sans, body) | Di-load lewat `@import` di CSS global. |
| Backend/API | *(Belum ditentukan — di luar scope dokumen ini)* | Lihat `erd.md` untuk skema data yang perlu disiapkan backend. |

## 2. Struktur Folder

```
ercoffeelab-mobile-mockup/
├── _reference/
│   └── ERCoffeeLab.tsx          # Prototype asli, READ-ONLY — acuan visual & flow, jangan diedit
│
├── docs/
│   ├── prd.md
│   ├── erd.md
│   ├── architecture.md          # file ini
│   ├── design-system.md
│   ├── navigation-flow.md
│   └── todo.md
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── main.tsx                 # Entry point Vite
│   ├── App.tsx                  # App shell: routing screen-state, layout mobile frame, StatusBar, BottomNav
│   ├── index.css                 # @import "tailwindcss"; + @import font + keyframes global
│   │
│   ├── screens/                  # Satu file per "layar" — dipecah dari renderXxx() di prototype
│   │   ├── Splash.tsx
│   │   ├── Onboarding.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Home.tsx
│   │   ├── Menu.tsx
│   │   ├── Search.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── Cart.tsx
│   │   ├── Checkout.tsx
│   │   ├── OrderSuccess.tsx
│   │   ├── OrderTracking.tsx
│   │   ├── Orders.tsx
│   │   ├── Rewards.tsx
│   │   ├── StoreLocation.tsx
│   │   └── profile/
│   │       ├── Profile.tsx
│   │       ├── PersonalInformation.tsx
│   │       ├── SavedAddresses.tsx
│   │       ├── PaymentMethods.tsx
│   │       ├── Notifications.tsx
│   │       └── HelpSupport.tsx
│   │
│   ├── components/                # Elemen UI re-usable lintas screen
│   │   ├── BottomNav.tsx
│   │   ├── StatusBar.tsx
│   │   ├── BackHeader.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductImage.tsx
│   │   ├── OptionGroup.tsx
│   │   ├── FieldInput.tsx
│   │   ├── Toggle.tsx
│   │   ├── Toast.tsx
│   │   ├── LogoMark.tsx
│   │   └── SummaryRow.tsx         # "Row" di prototype (Subtotal/Discount/Total)
│   │
│   ├── context/                   # State lintas-screen yang dulunya di komponen utama prototype
│   │   ├── AppStateContext.tsx    # screen, history, nav(), back()
│   │   ├── AuthContext.tsx        # isGuest, pendingAction, requireAuth(), completeAuth()
│   │   ├── CartContext.tsx        # cart, addToCart, quickAddToCart, removeFromCart, changeQty
│   │   └── ToastContext.tsx       # toast, setToast, auto-hide
│   │
│   ├── data/                      # Mock data — nanti diganti fetch API satu per satu
│   │   ├── products.ts            # PRODUCTS, kategori
│   │   ├── outlets.ts             # OUTLETS
│   │   ├── voucherPacks.ts        # VOUCHER_PACKS
│   │   └── onboarding.ts          # ONBOARD_SLIDES
│   │
│   ├── types/
│   │   └── index.ts               # Product, CartItem, PastOrder, VoucherPack, Screen, dll
│   │
│   ├── theme/
│   │   └── tokens.ts              # NAVY, NAVY_DEEP, NAVY_SOFT, GOLD, CREAM, MIST, LINE, INK_2
│   │
│   └── utils/
│       └── format.ts              # fmt() — format Rupiah
│
├── index.html
├── package.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts                 # plugins: [react(), tailwindcss()]
└── .oxlintrc.json
```

## 3. Prinsip Pemecahan Komponen

- Satu `render...()` function di prototype → satu file di `src/screens/`.
- Komponen kecil yang dipakai berulang (`ProductCard`, `BackHeader`, `OptionGroup`, dst) → `src/components/`, terima props eksplisit (tidak bergantung ke closure state seperti di prototype single-file).
- State yang sebelumnya hidup di satu komponen `ERCoffeeLabApp` (screen, cart, isGuest, dst) → dipecah ke beberapa React Context di `src/context/`, dikelompokkan sesuai domain (auth, cart, navigasi, toast) supaya tidak semua komponen re-render saat satu state berubah.
- Data array hardcoded (`PRODUCTS`, `OUTLETS`, dst) → pindah ke `src/data/`, masing-masing diekspor sebagai konstanta, gampang diganti jadi hasil fetch API nanti tanpa mengubah komponen yang memakainya.
- Warna & style token (`NAVY`, `GOLD`, dst) → `src/theme/tokens.ts`, satu sumber kebenaran dipakai lewat import, bukan di-hardcode ulang di tiap komponen.

## 4. Alur Data (Ringkas)

```
data/*.ts  →  context/*.tsx (state + actions)  →  screens/*.tsx (render + event handler)  →  components/*.tsx (presentational)
```

Detail state per domain (auth, cart, dll) dan aksi apa saja yang tersedia mengikuti implementasi yang sudah divalidasi di `_reference/ERCoffeeLab.tsx` — jangan mengubah nama fungsi kunci (`nav`, `back`, `requireAuth`, `completeAuth`, `quickAddToCart`, `unitPriceFor`) supaya gampang ditelusuri balik ke prototype asal saat debugging.

## 5. Path Penyimpanan Dokumen

Semua file bantu (`prd.md`, `erd.md`, `architecture.md`, `design-system.md`, `navigation-flow.md`, `todo.md`) disimpan di **`docs/`** pada root project. File `claude.md` disimpan di **root project** (bukan di `docs/`), idealnya diberi nama `CLAUDE.md` (huruf besar) supaya otomatis terbaca oleh Claude Code.