import React from "react";
import { Coffee } from "lucide-react";
import type { Product } from "../types";
import { NAVY, GOLD } from "../theme/tokens";

type ProductImageProps = {
  p: Product;
  className?: string;
  iconSize?: number;
};

export const ProductImage: React.FC<ProductImageProps> = ({
  p,
  className = "",
  iconSize = 36,
}) => (
  <div
    className={`relative flex items-center justify-center overflow-hidden ${className}`}
    style={{
      backgroundImage: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})`,
    }}
  >
    <Coffee size={iconSize} className="opacity-90" color="#fff" />
    {p.bestseller && (
      <span
        className="absolute top-2 left-2 bg-white/95 text-[9.5px] font-bold px-2 py-[3px] rounded-full tracking-wide shadow-sm"
        style={{ color: NAVY }}
      >
        BEST SELLER
      </span>
    )}
    {p.isNew && !p.bestseller && (
      <span
        className="absolute top-2 left-2 text-[9.5px] font-bold px-2 py-[3px] rounded-full tracking-wide text-white shadow-sm"
        style={{ backgroundColor: GOLD }}
      >
        NEW
      </span>
    )}
  </div>
);
