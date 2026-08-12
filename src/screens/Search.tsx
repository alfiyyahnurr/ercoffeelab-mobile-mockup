import React, { useEffect, useState } from "react";
import { Search as SearchIcon, X, ArrowLeft } from "lucide-react";
import type { Product } from "../types";
import { fetchProducts } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { useAppState } from "../context/AppStateContext";
import { NAVY } from "../theme/tokens";

export const Search: React.FC = () => {
  const { back, searchQuery, setSearchQuery } = useAppState();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => console.error("Error loading products:", err))
      .finally(() => setLoading(false));
  }, []);

  const searchResults = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full w-full bg-white flex flex-col">
      <div className="px-5 pt-4 pb-3 border-b border-[#EEEFF5] flex items-center gap-3">
        <button
          onClick={back}
          className="w-9 h-9 rounded-full bg-[#F4F5F9] flex items-center justify-center shrink-0 active:scale-95"
        >
          <ArrowLeft size={18} color={NAVY} />
        </button>

        <div className="flex-1 flex items-center gap-2.5 bg-[#F4F5F9] rounded-xl px-3.5 py-2.5 border focus-within:border-[#181F4B]/30 transition-colors">
          <SearchIcon size={16} color="#9CA3AF" />
          <input
            autoFocus
            type="text"
            placeholder="Search coffee, food, menu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-[13.5px]"
            style={{ color: NAVY }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")}>
              <X size={15} color="#9CA3AF" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-8">
        {!searchQuery.trim() ? (
          <div>
            <p className="text-[12px] font-semibold text-[#8B90A6] mb-3">Popular Searches</p>
            <div className="flex flex-wrap gap-2">
              {["Americano", "Cafe Latte", "Kopi Susu Gula Aren", "Matcha Latte", "Nasi Goreng"].map(
                (term) => (
                  <button
                    key={term}
                    onClick={() => setSearchQuery(term)}
                    className="px-3 py-1.5 rounded-full bg-[#F4F5F9] text-[12px] font-medium"
                    style={{ color: NAVY }}
                  >
                    {term}
                  </button>
                )
              )}
            </div>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-2 gap-3.5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-48 rounded-2xl bg-[#F4F5F9] animate-pulse" />
            ))}
          </div>
        ) : searchResults.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-center">
            <p className="text-[14px] font-semibold text-[#8B90A6]">
              No menu found for "{searchQuery}"
            </p>
          </div>
        ) : (
          <div>
            <p className="text-[12px] font-semibold text-[#8B90A6] mb-3">
              Found {searchResults.length} items
            </p>
            <div className="grid grid-cols-2 gap-3.5">
              {searchResults.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
