import React, { useEffect, useState } from "react";
import { User, Bell, MapPin, ChevronDown, Search, Sparkles, Coffee, LogIn } from "lucide-react";
import type { Product } from "../types";
import { fetchProducts } from "../data/products";
import { homeCategories } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { useAppState } from "../context/AppStateContext";
import { useAuth } from "../context/AuthContext";
import { NAVY, NAVY_DEEP, NAVY_SOFT, GOLD, MIST } from "../theme/tokens";

export const Home: React.FC = () => {
  const { nav, selectedOutlet, setMenuTab, setSelectedCat } = useAppState();
  const { isGuest, profileName } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => console.error("Error loading products:", err))
      .finally(() => setLoading(false));
  }, []);

  const bestSellers = products.filter((p) => p.bestseller);

  return (
    <div className="h-full w-full bg-white overflow-y-auto pb-24">
      {/* Header section */}
      <div
        className="px-5 pt-5 pb-5 rounded-b-[28px]"
        style={{ background: `linear-gradient(160deg, ${NAVY}, ${NAVY_DEEP})` }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => nav("profile")}
              className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center border border-white/10"
            >
              <User size={19} color="#fff" />
            </button>
            <div>
              <p className="text-white/60 text-[11px]">Good Morning</p>
              <p className="text-white font-serif text-[15.5px] font-semibold">
                {isGuest ? "Coffee Lover ☕" : profileName}
              </p>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center relative border border-white/10">
            <Bell size={17} color="#fff" />
            <span
              className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: GOLD }}
            />
          </button>
        </div>

        <button onClick={() => nav("store")} className="flex items-center gap-1.5 mt-4 text-left">
          <MapPin size={13} color={GOLD} />
          <span className="text-white text-[12.5px] font-medium truncate">{selectedOutlet.name}</span>
          <ChevronDown size={13} color="#fff" className="opacity-70 shrink-0" />
        </button>

        <button
          onClick={() => nav("search")}
          className="w-full flex items-center gap-2.5 bg-white rounded-xl px-4 py-3 mt-4 text-left shadow-sm"
        >
          <Search size={16} color="#9CA3AF" />
          <span className="text-[13px] text-[#A6AABC]">Search coffee, food, menu...</span>
        </button>
      </div>

      {/* Guest Banner if guest mode */}
      {isGuest && (
        <div className="px-5 mt-4">
          <div
            onClick={() => nav("login")}
            className="rounded-2xl p-4 bg-[#F8F5EE] border border-[#EBE3D3] flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform"
          >
            <div>
              <p className="font-bold text-[13px]" style={{ color: NAVY }}>
                Masuk untuk kumpulkan poin & diskon
              </p>
              <p className="text-[11.5px] text-[#6B7088] mt-0.5">
                Dapatkan voucher hemat dan reward eksklusif
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#181F4B] flex items-center justify-center shrink-0">
              <LogIn size={16} color="#fff" />
            </div>
          </div>
        </div>
      )}

      {/* Promo Banner */}
      <div className="px-5 mt-4">
        <div
          className="rounded-2xl p-5 relative overflow-hidden shadow-sm"
          style={{ background: `linear-gradient(120deg, ${GOLD}, #E8D5B0)` }}
        >
          <p className="text-[10.5px] font-bold tracking-widest" style={{ color: NAVY }}>
            SPECIAL PROMO
          </p>
          <p className="font-serif text-[19px] font-bold mt-1" style={{ color: NAVY }}>
            Soft Launching Disc 25%
          </p>
          <p className="text-[11.5px] mt-1" style={{ color: NAVY }}>
            ER Coffee Lab Edelweiss Turangga · All Menu
          </p>
          <Sparkles size={70} className="absolute -right-3 -bottom-3 opacity-20" color={NAVY} />
        </div>
      </div>

      {/* Categories */}
      <div className="mt-6 px-5">
        <p className="font-serif text-[15px] font-semibold mb-3" style={{ color: NAVY }}>
          Category
        </p>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1">
          {homeCategories.map((c) => (
            <button
              key={c}
              onClick={() => {
                setMenuTab(c === "Food" ? "food" : "beverage");
                setSelectedCat(c === "Food" ? "All" : c);
                nav("menu");
              }}
              className="flex flex-col items-center gap-2 shrink-0"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm"
                style={{ backgroundColor: MIST }}
              >
                <Coffee size={20} color={NAVY} strokeWidth={1.6} />
              </div>
              <span className="text-[10.5px] font-medium" style={{ color: NAVY }}>
                {c}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Best Seller */}
      <div className="mt-7 px-5">
        <div className="flex items-center justify-between mb-3">
          <p className="font-serif text-[15px] font-semibold" style={{ color: NAVY }}>
            Best Seller
          </p>
          <button
            onClick={() => {
              setMenuTab("beverage");
              setSelectedCat("All");
              nav("menu");
            }}
            className="text-[11.5px] font-semibold"
            style={{ color: NAVY_SOFT }}
          >
            See All
          </button>
        </div>

        {loading ? (
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-[150px] h-[190px] rounded-2xl bg-[#F4F5F9] animate-pulse shrink-0"
              />
            ))}
          </div>
        ) : (
          <div className="flex gap-3.5 overflow-x-auto no-scrollbar pb-1">
            {bestSellers.map((p) => (
              <div key={p.id} className="w-[150px] shrink-0">
                <ProductCard p={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
