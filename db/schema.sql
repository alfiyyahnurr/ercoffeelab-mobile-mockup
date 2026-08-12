-- ============================================================================
-- ER COFFEE LAB — SUPABASE SCHEMA
-- Translate dari docs/erd.md. Jalankan di Supabase SQL Editor (New query > Run).
-- Urutan tabel sudah memperhatikan foreign key dependency.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- PROFILES (extends auth.users bawaan Supabase — jangan bikin tabel users sendiri)
-- ----------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  gender text,
  created_at timestamptz not null default now()
);

-- Auto-buat baris profiles setiap ada user baru daftar lewat Supabase Auth
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', 'User'),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'phone', new.phone)
  )
  on conflict (id) do update set
    full_name = excluded.full_name,
    email = excluded.email,
    phone = excluded.phone;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------------------
-- ADDRESS
-- ----------------------------------------------------------------------------
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text not null,
  recipient text,
  full_address text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- PAYMENT_METHOD
-- ----------------------------------------------------------------------------
create table public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,             -- 'E-Wallet' | 'Card' | 'Cash' | 'QRIS'
  display_name text not null,     -- 'GoPay', 'BCA Debit', dst
  masked_detail text,             -- '**** **** **** 4521' — JANGAN simpan nomor kartu penuh
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- OUTLET
-- ----------------------------------------------------------------------------
create table public.outlets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  open_hour time,
  close_hour time,
  is_open boolean not null default true,
  latitude double precision,
  longitude double precision
);

-- ----------------------------------------------------------------------------
-- CATEGORY
-- ----------------------------------------------------------------------------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,             -- 'Coffee', 'Milk Based', 'Pasta', dst
  group_name text not null        -- 'beverage' | 'food'
);

-- ----------------------------------------------------------------------------
-- PRODUCT
-- ----------------------------------------------------------------------------
create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id),
  name text not null,
  type text not null,             -- 'beverage' | 'food'
  base_price integer not null,
  description text,
  rating numeric(2,1) default 0,
  rating_count integer default 0,
  is_bestseller boolean default false,
  is_new boolean default false,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- PRODUCT_ADDON
-- ----------------------------------------------------------------------------
create table public.product_addons (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  name text not null,             -- 'Extra Shot', 'Extra Milk'
  extra_price integer not null default 0,
  is_popular boolean not null default false
);

-- ----------------------------------------------------------------------------
-- ORDER
-- ----------------------------------------------------------------------------
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  outlet_id uuid references public.outlets(id),
  order_number text not null unique,
  order_type text not null,       -- 'Pick Up' | 'Delivery'
  delivery_address text,
  payment_method text,
  subtotal integer not null,
  discount integer not null default 0,
  service_fee integer not null default 0,
  total integer not null,
  status text not null default 'Order Received',
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- ORDER_ITEM
-- ----------------------------------------------------------------------------
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  qty integer not null default 1,
  size text,
  temperature text,
  sugar text,
  ice text,
  unit_price integer not null     -- snapshot harga saat order, BUKAN referensi live ke products.base_price
);

-- ----------------------------------------------------------------------------
-- ORDER_ITEM_ADDON
-- ----------------------------------------------------------------------------
create table public.order_item_addons (
  id uuid primary key default gen_random_uuid(),
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  addon_name text not null,
  addon_price integer not null default 0
);

-- ----------------------------------------------------------------------------
-- ORDER_STATUS_LOG
-- ----------------------------------------------------------------------------
create table public.order_status_logs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  status text not null,           -- 'Order Received' | 'Payment Confirmed' | 'Preparing' | 'Ready' | 'Completed'
  changed_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- FAVORITE
-- ----------------------------------------------------------------------------
create table public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

-- ----------------------------------------------------------------------------
-- LOYALTY_ACCOUNT
-- ----------------------------------------------------------------------------
create table public.loyalty_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  points integer not null default 0,
  member_level text not null default 'Bronze'
);

-- ----------------------------------------------------------------------------
-- POINT_TRANSACTION
-- ----------------------------------------------------------------------------
create table public.point_transactions (
  id uuid primary key default gen_random_uuid(),
  loyalty_account_id uuid not null references public.loyalty_accounts(id) on delete cascade,
  order_id uuid references public.orders(id),
  points_change integer not null, -- positif (dapat poin) atau negatif (redeem)
  reason text,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- REWARD
-- ----------------------------------------------------------------------------
create table public.rewards (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  point_cost integer not null,
  description text
);

-- ----------------------------------------------------------------------------
-- REWARD_REDEMPTION
-- ----------------------------------------------------------------------------
create table public.reward_redemptions (
  id uuid primary key default gen_random_uuid(),
  loyalty_account_id uuid not null references public.loyalty_accounts(id) on delete cascade,
  reward_id uuid not null references public.rewards(id),
  redeemed_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- VOUCHER_PACK
-- ----------------------------------------------------------------------------
create table public.voucher_packs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  original_value integer not null,
  price integer not null,
  save_percent integer not null,
  voucher_count integer not null
);

-- ----------------------------------------------------------------------------
-- USER_VOUCHER_PACK
-- ----------------------------------------------------------------------------
create table public.user_voucher_packs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  voucher_pack_id uuid not null references public.voucher_packs(id),
  purchased_at timestamptz not null default now(),
  is_used boolean not null default false
);

-- ----------------------------------------------------------------------------
-- NOTIFICATION
-- ----------------------------------------------------------------------------
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY
-- Tabel "katalog" (dibaca semua orang, ditulis hanya admin lewat service_role
-- atau Table Editor) → policy SELECT terbuka, tanpa policy INSERT/UPDATE/DELETE
-- untuk role anon/authenticated (jadi otomatis hanya bisa ditulis lewat
-- service_role key admin panel, bukan dari app mobile).
-- Tabel "milik user" → hanya boleh diakses baris milik diri sendiri (auth.uid()).
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.payment_methods enable row level security;
alter table public.outlets enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_addons enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_item_addons enable row level security;
alter table public.order_status_logs enable row level security;
alter table public.favorites enable row level security;
alter table public.loyalty_accounts enable row level security;
alter table public.point_transactions enable row level security;
alter table public.rewards enable row level security;
alter table public.reward_redemptions enable row level security;
alter table public.voucher_packs enable row level security;
alter table public.user_voucher_packs enable row level security;
alter table public.notifications enable row level security;

-- Katalog: baca publik (termasuk guest yang belum login)
create policy "Public read outlets" on public.outlets for select using (true);
create policy "Public read categories" on public.categories for select using (true);
create policy "Public read products" on public.products for select using (true);
create policy "Public read product_addons" on public.product_addons for select using (true);
create policy "Public read rewards" on public.rewards for select using (true);
create policy "Public read voucher_packs" on public.voucher_packs for select using (true);

-- Data milik user: hanya pemilik yang boleh baca/tulis baris miliknya sendiri
create policy "Own profile" on public.profiles for select using (auth.uid() = id);
create policy "Update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Manage own addresses" on public.addresses for all using (auth.uid() = user_id);
create policy "Manage own payment_methods" on public.payment_methods for all using (auth.uid() = user_id);
create policy "Manage own favorites" on public.favorites for all using (auth.uid() = user_id);
create policy "Manage own notifications" on public.notifications for all using (auth.uid() = user_id);

create policy "View own orders" on public.orders for select using (auth.uid() = user_id);
create policy "Create own orders" on public.orders for insert with check (auth.uid() = user_id);

create policy "View own order_items" on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
create policy "Create own order_items" on public.order_items for insert
  with check (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));

create policy "View own order_item_addons" on public.order_item_addons for select
  using (exists (
    select 1 from public.order_items oi
    join public.orders o on o.id = oi.order_id
    where oi.id = order_item_id and o.user_id = auth.uid()
  ));
create policy "Create own order_item_addons" on public.order_item_addons for insert
  with check (exists (
    select 1 from public.order_items oi
    join public.orders o on o.id = oi.order_id
    where oi.id = order_item_id and o.user_id = auth.uid()
  ));

create policy "View own order_status_logs" on public.order_status_logs for select
  using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
create policy "Create own order_status_logs" on public.order_status_logs for insert
  with check (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));

create policy "View own loyalty_account" on public.loyalty_accounts for select using (auth.uid() = user_id);
create policy "Create own loyalty_account" on public.loyalty_accounts for insert
  with check (auth.uid() = user_id);
create policy "Update own loyalty_account" on public.loyalty_accounts for update
  using (auth.uid() = user_id);

create policy "View own point_transactions" on public.point_transactions for select
  using (exists (select 1 from public.loyalty_accounts la where la.id = loyalty_account_id and la.user_id = auth.uid()));
create policy "Create own point_transactions" on public.point_transactions for insert
  with check (exists (select 1 from public.loyalty_accounts la where la.id = loyalty_account_id and la.user_id = auth.uid()));
create policy "View own reward_redemptions" on public.reward_redemptions for select
  using (exists (select 1 from public.loyalty_accounts la where la.id = loyalty_account_id and la.user_id = auth.uid()));

create policy "Manage own user_voucher_packs" on public.user_voucher_packs for all using (auth.uid() = user_id);