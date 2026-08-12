-- ============================================================================
-- ER COFFEE LAB — SEED DATA
-- Jalankan SETELAH schema.sql sukses. Isi data awal biar app langsung ada
-- konten buat dites, sesuai contoh yang dipakai di prototype.
-- ============================================================================

-- OUTLETS
insert into public.outlets (name, address, open_hour, close_hour, is_open, latitude, longitude) values
  ('ER Coffee Lab Summarecon', 'Jl. Summarecon Raya No. 8, Bekasi', '07:00', '22:00', true, -6.2412, 106.9878),
  ('ER Coffee Lab Soekarno Hatta', 'Jl. Soekarno Hatta No. 45, Bandung', '07:00', '22:00', true, -6.9344, 107.6871),
  ('ER Coffee Lab Turangga', 'Jl. Turangga No. 12, Bandung', '08:00', '21:00', true, -6.9339, 107.6222),
  ('ER Coffee Lab Cianjur', 'Jl. Raya Cianjur No. 3, Cianjur', '08:00', '20:00', false, -6.8168, 107.1425);

-- CATEGORIES
insert into public.categories (name, group_name) values
  ('Coffee', 'beverage'),
  ('Milk Based', 'beverage'),
  ('Fruit Based', 'beverage'),
  ('Tea', 'beverage'),
  ('Others', 'beverage'),
  ('Lite Bite', 'food'),
  ('Soup', 'food'),
  ('Pasta', 'food'),
  ('Indonesian', 'food'),
  ('Rice Bowl', 'food'),
  ('Meat', 'food'),
  ('Pastry', 'food'),
  ('Salad', 'food'),
  ('Add On', 'food');

-- PRODUCTS (contoh secukupnya — tambah sisanya lewat Table Editor atau lanjutkan pola INSERT ini)
insert into public.products (category_id, name, type, base_price, description, rating, rating_count, is_bestseller, is_new)
select id, 'Americano', 'beverage', 22000, 'Bold double-shot espresso, slow-poured over water for a clean, smooth finish.', 4.8, 312, true, false
from public.categories where name = 'Coffee';

insert into public.products (category_id, name, type, base_price, description, rating, rating_count, is_bestseller, is_new)
select id, 'Cafe Latte', 'beverage', 28000, 'Espresso balanced with silky steamed milk and a whisper of microfoam.', 4.9, 480, true, false
from public.categories where name = 'Coffee';

insert into public.products (category_id, name, type, base_price, description, rating, rating_count, is_bestseller, is_new)
select id, 'Kopi Susu Gula Aren', 'beverage', 25000, 'House signature: robust coffee, fresh milk, and real palm sugar.', 4.9, 560, true, false
from public.categories where name = 'Coffee';

insert into public.products (category_id, name, type, base_price, description, rating, rating_count, is_bestseller, is_new)
select id, 'Matcha Latte', 'beverage', 30000, 'Ceremonial-grade matcha whisked with fresh milk for a smooth, earthy cup.', 4.8, 276, true, false
from public.categories where name = 'Milk Based';

insert into public.products (category_id, name, type, base_price, description, rating, rating_count, is_bestseller, is_new)
select id, 'Nasi Goreng ER Lab', 'food', 32000, 'House fried rice with shredded chicken, egg, and pickles on the side.', 4.8, 244, true, false
from public.categories where name = 'Indonesian';

insert into public.products (category_id, name, type, base_price, description, rating, rating_count, is_bestseller, is_new)
select id, 'Butter Croissant', 'food', 22000, 'Flaky, all-butter croissant baked fresh every morning.', 4.7, 140, false, false
from public.categories where name = 'Pastry';

-- PRODUCT ADD-ONS — dicontohkan untuk semua produk beverage sekaligus
insert into public.product_addons (product_id, name, extra_price, is_popular)
select id, 'Extra Shot', 8000, true from public.products where type = 'beverage';

insert into public.product_addons (product_id, name, extra_price, is_popular)
select id, 'Extra Milk', 6000, false from public.products where type = 'beverage';

-- REWARDS
insert into public.rewards (name, point_cost, description) values
  ('Free Coffee', 500, 'Tukar poin dengan satu minuman kopi gratis.'),
  ('20% Off Any Food', 300, 'Diskon 20% untuk semua menu makanan.'),
  ('Free Size Upgrade', 150, 'Upgrade gratis ke Size Large untuk minuman apa saja.');

-- VOUCHER PACKS
insert into public.voucher_packs (title, description, original_value, price, save_percent, voucher_count) values
  ('Paket Hemat Rp10.500', '3 voucher diskon Rp10.000 untuk pembelian minimum Rp30.000.', 30000, 10500, 65, 3),
  ('Paket Ngopi Seru', '5 voucher gratis ongkos kirim untuk order Delivery berikutnya.', 50000, 15000, 70, 5),
  ('Paket Sultan Sobat Lab', '2 voucher gratis upgrade Size Large untuk minuman favoritmu.', 20000, 5000, 75, 2);