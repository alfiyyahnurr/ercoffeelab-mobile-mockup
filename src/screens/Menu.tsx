import React, { useEffect, useState, useMemo } from "react";
import { Search } from "lucide-react";
import type { Product } from "../types";
import { fetchProducts, beverageCategories, foodCategories } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { NAVY } from "../theme/tokens";

export const Menu: React.FC = () => {
  const { nav, menuTab, setMenuTab, selectedCat, setSelectedCat, searchQuery } = useAppState();
  const { cartCount, total } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => console.error("Error loading products:", err))
      .finally(() => setLoading(false));
  }, []);

  const categories = menuTab === "beverage" ? ["All", ...beverageCategories] : ["All", ...foodCategories];

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => p.type === menuTab);
    if (selectedCat !== "All") list = list.filter((p) => p.category === selectedCat);
    if (searchQuery.trim()) {
      list = list.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return list;
  }, [products, menuTab, selectedCat, searchQuery]);

  return (
    <div className="h-full w-full bg-white flex flex-col relative pb-20">
      {/* Menu Header */}
      <div className="px-5 pt-5 pb-3 bg-white border-b border-[#EEEFF5]">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-[22px] font-bold" style={{ color: NAVY }}>
            Menu
          </h1>
          <button
            onClick={() => nav("search")}
            className="w-9 h-9 rounded-full bg-[#F4F5F9] flex items-center justify-center active:scale-95 transition-transform"
          >
            <Search size={18} color={NAVY} />
          </button>
        </div>

        {/* Beverage / Food Tab selector */}
        <div className="flex bg-[#F4F5F9] p-1 rounded-xl mt-4">
          <button
            onClick={() => {
              setMenuTab("beverage");
              setSelectedCat("All");
            }}
            className={`flex-1 py-2 rounded-lg text-[13px] font-semibold transition-all ${
              menuTab === "beverage" ? "bg-white shadow-sm" : "text-[#8B90A6]"
            }`}
            style={{ color: menuTab === "beverage" ? NAVY : undefined }}
          >
            Beverage
          </button>
          <button
            onClick={() => {
              setMenuTab("food");
              setSelectedCat("All");
            }}
            className={`flex-1 py-2 rounded-lg text-[13px] font-semibold transition-all ${
              menuTab === "food" ? "bg-white shadow-sm" : "text-[#8B90A6]"
            }`}
            style={{ color: menuTab === "food" ? NAVY : undefined }}
          >
            Food
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          {categories.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium shrink-0 transition-all ${
                  active ? "text-white font-semibold" : "bg-[#F4F5F9] text-[#6B7088]"
                }`}
                style={{ backgroundColor: active ? NAVY : undefined }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product List */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-12">
        {loading ? (
          <div className="grid grid-cols-2 gap-3.5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-48 rounded-2xl bg-[#F4F5F9] animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-center">
            <p className="text-[14px] font-semibold text-[#8B90A6]">Tidak ada produk ditemukan</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </div>

      {/* Sticky Cart bar if cart has items */}
      {cartCount > 0 && (
        <div className="absolute bottom-20 left-5 right-5 z-20">
          <button
            onClick={() => nav("cart")}
            className="w-full py-3.5 px-5 rounded-2xl text-white font-semibold text-[13.5px] flex items-center justify-between shadow-xl active:scale-[0.98] transition-transform"
            style={{ backgroundColor: NAVY }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[12px]">
                {cartCount}
              </div>
              <span>View Cart</span>
            </div>
            <span>Rp{total.toLocaleString("id-ID")}</span>
          </button>
        </div>
      )}
    </div>
  );
};
