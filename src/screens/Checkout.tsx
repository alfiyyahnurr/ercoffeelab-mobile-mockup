import React from "react";
import { MapPin, CreditCard, QrCode, Wallet, Check } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { SummaryRow } from "../components/SummaryRow";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { NAVY, GOLD } from "../theme/tokens";
import { fmt } from "../utils/format";

export const Checkout: React.FC = () => {
  const { back, nav, selectedOutlet } = useAppState();
  const {
    orderType,
    setOrderType,
    deliveryAddress,
    paymentMethod,
    setPaymentMethod,
    subtotal,
    discount,
    serviceFee,
    total,
    placeOrder,
  } = useCart();

  const paymentOptions = [
    { id: "QRIS", name: "QRIS", icon: QrCode, desc: "BCA, Mandiri, GoPay, ShopeePay, dll" },
    { id: "GoPay", name: "GoPay / E-Wallet", icon: Wallet, desc: "0813-xxxx-3810" },
    { id: "Card", name: "Kartu Kredit/Debit", icon: CreditCard, desc: "**** **** **** 4521" },
  ];

  return (
    <div className="h-full w-full bg-white flex flex-col relative">
      <BackHeader title="Checkout" onBack={back} />

      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-32">
        {/* Pick Up / Delivery Toggle */}
        <div className="flex bg-[#F4F5F9] p-1 rounded-xl">
          <button
            onClick={() => setOrderType("Pick Up")}
            className={`flex-1 py-2.5 rounded-lg text-[13px] font-semibold transition-all ${
              orderType === "Pick Up" ? "bg-white shadow-xs" : "text-[#8B90A6]"
            }`}
            style={{ color: orderType === "Pick Up" ? NAVY : undefined }}
          >
            Pick Up
          </button>
          <button
            onClick={() => setOrderType("Delivery")}
            className={`flex-1 py-2.5 rounded-lg text-[13px] font-semibold transition-all ${
              orderType === "Delivery" ? "bg-white shadow-xs" : "text-[#8B90A6]"
            }`}
            style={{ color: orderType === "Delivery" ? NAVY : undefined }}
          >
            Delivery
          </button>
        </div>

        {/* Location / Address Section */}
        <div className="mt-5 p-4 rounded-2xl border border-[#EEEFF5] bg-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#8B90A6]">
              {orderType === "Pick Up" ? "Outlet Pick Up" : "Alamat Pengiriman"}
            </span>
            <button
              onClick={() => nav(orderType === "Pick Up" ? "store" : "savedAddresses")}
              className="text-[11.5px] font-semibold"
              style={{ color: NAVY }}
            >
              Ubah
            </button>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={18} color={GOLD} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[13.5px]" style={{ color: NAVY }}>
                {orderType === "Pick Up" ? selectedOutlet.name : "Rumah (Rangga)"}
              </p>
              <p className="text-[12px] text-[#6B7088] mt-0.5 leading-snug">
                {orderType === "Pick Up" ? selectedOutlet.address : deliveryAddress}
              </p>
            </div>
          </div>
        </div>

        {/* Payment Method Selector */}
        <div className="mt-5">
          <p className="text-[13px] font-bold mb-3" style={{ color: NAVY }}>
            Metode Pembayaran
          </p>
          <div className="space-y-2.5">
            {paymentOptions.map((pm) => {
              const active = paymentMethod === pm.id;
              const Icon = pm.icon;
              return (
                <div
                  key={pm.id}
                  onClick={() => setPaymentMethod(pm.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    active
                      ? "border-[#181F4B] bg-[#F8F9FD]"
                      : "border-[#EEEFF5] bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        active ? "bg-[#181F4B] text-white" : "bg-[#F4F5F9] text-[#181F4B]"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-[13px]" style={{ color: NAVY }}>
                        {pm.name}
                      </p>
                      <p className="text-[11px] text-[#8B90A6]">{pm.desc}</p>
                    </div>
                  </div>
                  {active && (
                    <div className="w-5 h-5 rounded-full bg-[#181F4B] flex items-center justify-center">
                      <Check size={12} color="#fff" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Rincian Ringkasan Pembayaran */}
        <div className="mt-6 p-4 rounded-2xl border border-[#EEEFF5] bg-white">
          <p className="text-[13px] font-bold mb-2" style={{ color: NAVY }}>
            Ringkasan Pembayaran
          </p>
          <SummaryRow label="Subtotal" value={fmt(subtotal)} />
          <SummaryRow label="Diskon Promo" value={fmt(discount)} discount />
          <SummaryRow label="Biaya Layanan" value={fmt(serviceFee)} />
          <SummaryRow label="Total Pembayaran" value={fmt(total)} bold />
        </div>
      </div>

      {/* Place Order Sticky Button */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#EEEFF5] p-5 z-20">
        <button
          onClick={placeOrder}
          className="w-full py-4 rounded-2xl text-white font-semibold text-[14.5px] flex items-center justify-between px-6 shadow-xl active:scale-[0.98] transition-transform"
          style={{ backgroundColor: NAVY }}
        >
          <span>Konfirmasi & Bayar</span>
          <span>{fmt(total)}</span>
        </button>
      </div>
    </div>
  );
};
