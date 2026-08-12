# ERD — ER Coffee Lab Mobile App

**Project:** ercoffeelab-mobile-mockup
**Sumber:** diturunkan dari struktur data & state di `_reference/ERCoffeeLab.tsx` (Product, CartItem, PastOrder, VoucherPack, savedAddresses, paymentMethodsList, notifSettings, dll), diproyeksikan jadi skema database untuk backend produksi.

> Prototype tidak punya database — semua data (`PRODUCTS`, `OUTLETS`, `VOUCHER_PACKS`, dst) adalah array hardcoded di file. ERD ini adalah rancangan skema **baru** yang perlu dibangun di backend, bukan ekstraksi dari database yang sudah ada.

---

## 1. Diagram (Mermaid)

```mermaid
erDiagram
  USER ||--o{ ADDRESS : "punya"
  USER ||--o{ PAYMENT_METHOD : "punya"
  USER ||--o{ ORDER : "membuat"
  USER ||--o{ FAVORITE : "menandai"
  USER ||--|| LOYALTY_ACCOUNT : "memiliki"
  USER ||--o{ USER_VOUCHER_PACK : "membeli"
  USER ||--o{ NOTIFICATION : "menerima"

  LOYALTY_ACCOUNT ||--o{ POINT_TRANSACTION : "mencatat"
  LOYALTY_ACCOUNT ||--o{ REWARD_REDEMPTION : "menukar"

  PRODUCT ||--o{ FAVORITE : "ditandai di"
  PRODUCT ||--o{ ORDER_ITEM : "dipesan sebagai"
  PRODUCT }o--|| CATEGORY : "termasuk"
  PRODUCT ||--o{ PRODUCT_ADDON : "punya opsi"

  ORDER ||--o{ ORDER_ITEM : "berisi"
  ORDER }o--|| OUTLET : "dari/ke"
  ORDER ||--o{ ORDER_STATUS_LOG : "punya riwayat status"
  ORDER_ITEM ||--o{ ORDER_ITEM_ADDON : "dengan tambahan"

  REWARD ||--o{ REWARD_REDEMPTION : "ditukar sebagai"
  VOUCHER_PACK ||--o{ USER_VOUCHER_PACK : "dibeli sebagai"

  USER {
    string id PK
    string full_name
    string email
    string phone
    string gender
    string password_hash
    datetime created_at
  }

  ADDRESS {
    string id PK
    string user_id FK
    string label
    string recipient
    string full_address
    boolean is_default
  }

  PAYMENT_METHOD {
    string id PK
    string user_id FK
    string type
    string display_name
    string masked_detail
    boolean is_default
  }

  OUTLET {
    string id PK
    string name
    string address
    string open_hour
    string close_hour
    boolean is_open
    float latitude
    float longitude
  }

  CATEGORY {
    string id PK
    string name
    string group
  }

  PRODUCT {
    string id PK
    string category_id FK
    string name
    string type
    int base_price
    string description
    float rating
    int rating_count
    boolean is_bestseller
    boolean is_new
  }

  PRODUCT_ADDON {
    string id PK
    string product_id FK
    string name
    int extra_price
    boolean is_popular
  }

  ORDER {
    string id PK
    string user_id FK
    string outlet_id FK
    string order_number
    string order_type
    string delivery_address
    string payment_method
    int subtotal
    int discount
    int service_fee
    int total
    string status
    datetime created_at
  }

  ORDER_ITEM {
    string id PK
    string order_id FK
    string product_id FK
    int qty
    string size
    string temperature
    string sugar
    string ice
    int unit_price
  }

  ORDER_ITEM_ADDON {
    string id PK
    string order_item_id FK
    string addon_name
    int addon_price
  }

  ORDER_STATUS_LOG {
    string id PK
    string order_id FK
    string status
    datetime changed_at
  }

  FAVORITE {
    string id PK
    string user_id FK
    string product_id FK
    datetime created_at
  }

  LOYALTY_ACCOUNT {
    string id PK
    string user_id FK
    int points
    string member_level
  }

  POINT_TRANSACTION {
    string id PK
    string loyalty_account_id FK
    string order_id FK
    int points_change
    string reason
    datetime created_at
  }

  REWARD {
    string id PK
    string name
    int point_cost
    string description
  }

  REWARD_REDEMPTION {
    string id PK
    string loyalty_account_id FK
    string reward_id FK
    datetime redeemed_at
  }

  VOUCHER_PACK {
    string id PK
    string title
    string description
    int original_value
    int price
    int save_percent
    int voucher_count
  }

  USER_VOUCHER_PACK {
    string id PK
    string user_id FK
    string voucher_pack_id FK
    datetime purchased_at
    boolean is_used
  }

  NOTIFICATION {
    string id PK
    string user_id FK
    string title
    string body
    boolean is_read
    datetime created_at
  }
```

## 2. Catatan Pemetaan dari Prototype ke Skema

| Data/State di Prototype | Entity di ERD | Catatan |
|---|---|---|
| `PRODUCTS` (array hardcoded) | `PRODUCT`, `CATEGORY` | `category` (string) di prototype → jadi FK `category_id`. `bestseller`/`isNew` → kolom boolean. |
| `custSize/custTemp/custSugar/custIce/custAddOns` (state kustomisasi) | `ORDER_ITEM` + `ORDER_ITEM_ADDON` | Snapshot pilihan kustomisasi disimpan per item order, bukan referensi ke produk (harga saat itu bisa beda dari harga produk sekarang). |
| `CartItem` (state React, sementara) | Tidak perlu tabel tersendiri | Cart cukup disimpan di client (local state) atau tabel sementara `CART_ITEM` kalau butuh cart persist lintas device — opsional, tidak wajib. |
| `PastOrder` / `activeOrders` | `ORDER`, `ORDER_STATUS_LOG` | `status` di prototype (`"Completed"`/`"Cancelled"`) diperluas jadi status bertahap sesuai `trackSteps` (Order Received → Payment Confirmed → Preparing → Ready → Completed). |
| `OUTLETS` (array hardcoded) | `OUTLET` | Tambahkan `latitude`/`longitude` untuk peta sungguhan (tidak ada di prototype). |
| `favorites` (Set<number>) | `FAVORITE` | Relasi many-to-many antara `USER` dan `PRODUCT`. |
| `points`, member level | `LOYALTY_ACCOUNT`, `POINT_TRANSACTION` | `POINT_TRANSACTION` mencatat histori penambahan/pengurangan poin (dari order & redeem), bukan cuma angka akhir seperti di prototype. |
| Reward list hardcoded (`Free Coffee`, dst) | `REWARD`, `REWARD_REDEMPTION` | |
| `VOUCHER_PACKS`, `myVoucherPacks` | `VOUCHER_PACK`, `USER_VOUCHER_PACK` | |
| `savedAddresses` | `ADDRESS` | |
| `paymentMethodsList` | `PAYMENT_METHOD` | Field `detail`/masked number → `masked_detail`, jangan simpan nomor kartu penuh. |
| `notifHistory` | `NOTIFICATION` | `notifSettings` (toggle preferensi) sebaiknya jadi kolom terpisah di `USER` atau tabel `NOTIFICATION_PREFERENCE`, tidak digambar di ERD ini karena bersifat preferensi, bukan record transaksional. |

## 3. Hal yang Perlu Diputuskan Tim Backend

- Apakah Cart perlu persist di server (multi-device) atau cukup local-only seperti di prototype saat ini.
- Strategi penyimpanan harga historis di `ORDER_ITEM.unit_price` (harus snapshot, bukan referensi live ke `PRODUCT.base_price`, supaya riwayat order tidak berubah kalau harga produk naik/turun).
- Apakah `NOTIFICATION_PREFERENCE` perlu tabel sendiri atau cukup kolom JSON di `USER`.