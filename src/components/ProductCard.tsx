import React from "react";
import { Heart, Plus } from "lucide-react";
import type { Product } from "../types";
import { ProductImage } from "./ProductImage";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { NAVY } from "../theme/tokens";
import { fmt } from "../utils/format";

type ProductCardProps = {
  p: Product;
};

export const ProductCard: React.FC<ProductCardProps> = ({ p }) => {
  const { openProduct } = useAppState();
  const { favorites, toggleFavorite, quickAddToCart } = useCart();
  const { requireAuth } = useAuth();

  const isFav = favorites.has(p.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    requireAuth({ type: "favorite", productId: p.id }, () => {
      toggleFavorite(p.id);
    });
  };

  const handleQuickAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    quickAddToCart(p);
  };

  return (
    <div
      onClick={() => openProduct(p)}
      className="text-left bg-white rounded-2xl overflow-hidden border border-[#EEEFF5] shadow-[0_2px_10px_rgba(24,31,75,0.06)] active:scale-[0.98] transition-transform w-full cursor-pointer flex flex-col justify-between"
    >
      <ProductImage p={p} className="h-28 w-full shrink-0" />
      <div className="p-3 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-start justify-between gap-1">
            <p className="font-semibold text-[13.5px] leading-tight line-clamp-1" style={{ color: NAVY }}>
              {p.name}
            </p>
            <button
              onClick={handleFavoriteClick}
              className="shrink-0 -mt-0.5 -mr-0.5 p-1 active:scale-110 transition-transform"
            >
              <Heart
                size={16}
                fill={isFav ? "#C9576B" : "none"}
                color={isFav ? "#C9576B" : "#C7CAD9"}
              />
            </button>
          </div>
          <p className="text-[11px] text-[#8B90A6] mt-1 leading-snug line-clamp-2">
            {p.desc}
          </p>
        </div>

        <div className="flex items-center justify-between mt-2.5 pt-1">
          <span className="font-bold text-[13px]" style={{ color: NAVY }}>
            {fmt(p.price)}
          </span>
          <button
            onClick={handleQuickAddClick}
            className="w-6 h-6 rounded-full flex items-center justify-center active:scale-90 transition-transform"
            style={{ backgroundColor: NAVY }}
            title="Tambah cepat"
          >
            <Plus size={13} color="#fff" />
          </button>
        </div>
      </div>
    </div>
  );
};
