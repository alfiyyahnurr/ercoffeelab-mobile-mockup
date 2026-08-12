import React, { useEffect } from "react";
import { ArrowLeft, Heart, Minus, Plus, Gift } from "lucide-react";
import { ProductImage } from "../components/ProductImage";
import { OptionGroup } from "../components/OptionGroup";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { POPULAR_SIZE_OPTIONS, POPULAR_ADDON_OPTIONS } from "../data/onboarding";
import { NAVY, GOLD } from "../theme/tokens";
import { fmt } from "../utils/format";

export const ProductDetail: React.FC = () => {
  const { back, activeProduct } = useAppState();
  const {
    favorites,
    toggleFavorite,
    custSize,
    setCustSize,
    custTemp,
    setCustTemp,
    custSugar,
    setCustSugar,
    custIce,
    setCustIce,
    custAddOns,
    toggleAddOn,
    custQty,
    setCustQty,
    unitPriceFor,
    addToCart,
    resetCustomization,
  } = useCart();
  const { requireAuth } = useAuth();

  useEffect(() => {
    resetCustomization();
  }, [activeProduct]);

  if (!activeProduct) {
    back();
    return null;
  }

  const isFav = favorites.has(activeProduct.id);
  const currentUnitPrice = unitPriceFor(activeProduct);
  const totalPrice = currentUnitPrice * custQty;
  const estimatedPoints = Math.round(totalPrice / 5000);

  const handleFavoriteClick = () => {
    requireAuth({ type: "favorite", productId: activeProduct.id }, () => {
      toggleFavorite(activeProduct.id);
    });
  };

  return (
    <div className="h-full w-full bg-white flex flex-col relative">
      {/* Product Image Header */}
      <div className="relative">
        <ProductImage p={activeProduct} className="h-64 w-full" iconSize={72} />
        <button
          onClick={back}
          className="absolute top-4 left-5 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform shadow-md z-10"
        >
          <ArrowLeft size={18} color={NAVY} />
        </button>
        <button
          onClick={handleFavoriteClick}
          className="absolute top-4 right-5 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform shadow-md z-10"
        >
          <Heart
            size={18}
            fill={isFav ? "#C9576B" : "none"}
            color={isFav ? "#C9576B" : NAVY}
          />
        </button>
      </div>

      {/* Content scrollable */}
      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-28">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-serif text-[22px] font-bold" style={{ color: NAVY }}>
              {activeProduct.name}
            </h1>
            <p className="text-[12px] font-medium text-[#8B90A6] mt-0.5">
              {activeProduct.category}
            </p>
          </div>
          <span className="font-bold text-[18px]" style={{ color: NAVY }}>
            {fmt(activeProduct.price)}
          </span>
        </div>

        <p className="text-[13px] text-[#6B7088] mt-3 leading-relaxed">
          {activeProduct.desc}
        </p>

        {/* Real-time Estimated Points Banner */}
        <div className="mt-4 p-3 rounded-xl bg-[#FDF8EC] border border-[#F3E5C8] flex items-center gap-2.5">
          <Gift size={18} color={GOLD} />
          <p className="text-[12px] text-[#8B6B38]">
            Dapatkan estimasi <strong className="font-bold text-[#181F4B]">{estimatedPoints} poin</strong> dari pesanan ini!
          </p>
        </div>

        {/* Customizations if beverage */}
        {activeProduct.type === "beverage" && (
          <>
            <OptionGroup
              label="Size"
              options={["Regular", "Large"]}
              selected={custSize}
              onSelect={setCustSize}
              popularOptions={POPULAR_SIZE_OPTIONS}
            />

            <OptionGroup
              label="Temperature"
              options={["Hot", "Iced"]}
              selected={custTemp}
              onSelect={setCustTemp}
            />

            <OptionGroup
              label="Sugar Level"
              options={["Normal", "Less", "No Sugar"]}
              selected={custSugar}
              onSelect={setCustSugar}
            />

            {custTemp === "Iced" && (
              <OptionGroup
                label="Ice Level"
                options={["Normal", "Less", "No Ice"]}
                selected={custIce}
                onSelect={setCustIce}
              />
            )}

            <OptionGroup
              label="Add-On"
              options={["Extra Shot", "Extra Milk"]}
              selected={custAddOns}
              onSelect={toggleAddOn}
              popularOptions={POPULAR_ADDON_OPTIONS}
            />
          </>
        )}

        {/* Quantity selector */}
        <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#EEEFF5]">
          <span className="text-[13px] font-semibold" style={{ color: NAVY }}>
            Jumlah
          </span>
          <div className="flex items-center gap-3 bg-[#F4F5F9] rounded-xl p-1">
            <button
              onClick={() => setCustQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm active:scale-95"
            >
              <Minus size={15} color={NAVY} />
            </button>
            <span className="font-bold text-[14px] w-6 text-center" style={{ color: NAVY }}>
              {custQty}
            </span>
            <button
              onClick={() => setCustQty((q) => q + 1)}
              className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm active:scale-95"
            >
              <Plus size={15} color={NAVY} />
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#EEEFF5] p-5 z-20">
        <button
          onClick={() => addToCart(activeProduct)}
          className="w-full py-4 rounded-2xl text-white font-semibold text-[14.5px] flex items-center justify-between px-6 shadow-xl active:scale-[0.98] transition-transform"
          style={{ backgroundColor: NAVY }}
        >
          <span>Add to Cart</span>
          <span>{fmt(totalPrice)}</span>
        </button>
      </div>
    </div>
  );
};
