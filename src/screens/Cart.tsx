import React from "react";
import { ShoppingBag, Trash2, Plus, Minus, Ticket, Check } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { SummaryRow } from "../components/SummaryRow";
import { ProductImage } from "../components/ProductImage";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { NAVY } from "../theme/tokens";
import { fmt } from "../utils/format";

export const Cart: React.FC = () => {
  const { back, nav } = useAppState();
  const {
    cart,
    removeFromCart,
    changeQty,
    promoCode,
    setPromoCode,
    promoApplied,
    setPromoApplied,
    subtotal,
    discount,
    serviceFee,
    total,
  } = useCart();
  const { requireAuth } = useAuth();

  const handleApplyPromo = () => {
    if (promoCode.trim().length > 0) {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    requireAuth({ type: "checkout" }, () => {
      nav("checkout");
    });
  };

  if (cart.length === 0) {
    return (
      <div className="h-full w-full bg-white flex flex-col">
        <BackHeader title="Cart" onBack={back} />
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <div className="w-20 h-20 rounded-full bg-[#F4F5F9] flex items-center justify-center mb-4">
            <ShoppingBag size={36} color="#C7CAD9" />
          </div>
          <h2 className="font-serif text-[18px] font-bold" style={{ color: NAVY }}>
            Keranjangmu masih kosong
          </h2>
          <p className="text-[13px] text-[#8B90A6] mt-1.5 leading-relaxed">
            Jelajahi menu favoritmu dan tambahkan pesanan ke keranjang sekarang.
          </p>
          <button
            onClick={() => nav("menu")}
            className="mt-6 px-6 py-3 rounded-2xl text-white font-semibold text-[13.5px] active:scale-95 transition-transform shadow-md"
            style={{ backgroundColor: NAVY }}
          >
            Lihat Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-white flex flex-col relative">
      <BackHeader title="Cart" onBack={back} />

      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-32">
        {/* Cart Items List */}
        <div className="space-y-3.5">
          {cart.map((item) => {
            const optionsSummary = [
              item.size,
              item.temperature,
              item.sugar && `Sugar: ${item.sugar}`,
              item.ice && `Ice: ${item.ice}`,
              ...item.addOns,
            ]
              .filter(Boolean)
              .join(" • ");

            return (
              <div
                key={item.cartId}
                className="bg-white rounded-2xl p-3.5 border border-[#EEEFF5] shadow-[0_2px_10px_rgba(24,31,75,0.04)] flex gap-3.5"
              >
                {item.product && (
                  <ProductImage p={item.product} className="w-20 h-20 rounded-xl shrink-0" iconSize={24} />
                )}

                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-[14px]" style={{ color: NAVY }}>
                        {item.product?.name ?? "Item"}
                      </p>
                      {optionsSummary && (
                        <p className="text-[11px] text-[#8B90A6] mt-0.5 leading-tight">
                          {optionsSummary}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => removeFromCart(item.cartId)}
                      className="text-[#C9576B] p-1 active:scale-110"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <span className="font-bold text-[13.5px]" style={{ color: NAVY }}>
                      {fmt(item.unitPrice * item.qty)}
                    </span>

                    <div className="flex items-center gap-2 bg-[#F4F5F9] rounded-lg p-1">
                      <button
                        onClick={() => changeQty(item.cartId, -1)}
                        className="w-6 h-6 rounded bg-white flex items-center justify-center shadow-xs active:scale-95"
                      >
                        <Minus size={13} color={NAVY} />
                      </button>
                      <span className="font-bold text-[12.5px] w-5 text-center" style={{ color: NAVY }}>
                        {item.qty}
                      </span>
                      <button
                        onClick={() => changeQty(item.cartId, 1)}
                        className="w-6 h-6 rounded bg-white flex items-center justify-center shadow-xs active:scale-95"
                      >
                        <Plus size={13} color={NAVY} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Promo Code section */}
        <div className="mt-6 p-4 rounded-2xl bg-[#F4F5F9] border border-[#E7E8F0]">
          <div className="flex items-center gap-2 mb-2">
            <Ticket size={16} color={NAVY} />
            <span className="text-[12.5px] font-semibold" style={{ color: NAVY }}>
              Kode Promo
            </span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Masukkan promo (mis. SOFTLAUNCH)"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              disabled={promoApplied}
              className="flex-1 bg-white rounded-xl px-3.5 py-2 text-[12.5px] outline-none border border-[#E7E8F0] uppercase"
              style={{ color: NAVY }}
            />
            {promoApplied ? (
              <button
                onClick={() => setPromoApplied(false)}
                className="px-4 py-2 rounded-xl bg-[#3E8A5A] text-white text-[12px] font-semibold flex items-center gap-1"
              >
                <Check size={14} /> Terpasang
              </button>
            ) : (
              <button
                onClick={handleApplyPromo}
                className="px-4 py-2 rounded-xl text-white text-[12px] font-semibold active:scale-95"
                style={{ backgroundColor: NAVY }}
              >
                Gunakan
              </button>
            )}
          </div>
        </div>

        {/* Summary Breakdown */}
        <div className="mt-6 p-4 rounded-2xl border border-[#EEEFF5]">
          <SummaryRow label="Subtotal" value={fmt(subtotal)} />
          <SummaryRow label="Diskon Promo (15%)" value={fmt(discount)} discount />
          <SummaryRow label="Biaya Layanan" value={fmt(serviceFee)} />
          <SummaryRow label="Total" value={fmt(total)} bold />
        </div>
      </div>

      {/* Checkout Sticky Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#EEEFF5] p-5 z-20">
        <button
          onClick={handleCheckout}
          className="w-full py-4 rounded-2xl text-white font-semibold text-[14.5px] flex items-center justify-between px-6 shadow-xl active:scale-[0.98] transition-transform"
          style={{ backgroundColor: NAVY }}
        >
          <span>Lanjut ke Checkout</span>
          <span>{fmt(total)}</span>
        </button>
      </div>
    </div>
  );
};
