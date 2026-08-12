import React from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { NAVY, GOLD } from "../theme/tokens";

export const OrderSuccess: React.FC = () => {
  const { setScreen, nav } = useAppState();
  const { lastOrderNo } = useCart();

  return (
    <div className="h-full w-full bg-white flex flex-col items-center justify-between p-6 text-center">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-xl animate-[fadeUp_0.5s_ease]"
          style={{ backgroundColor: NAVY }}
        >
          <CheckCircle2 size={54} color={GOLD} />
        </div>

        <h1 className="font-serif text-[24px] font-bold" style={{ color: NAVY }}>
          Order Placed Successfully!
        </h1>
        <p className="text-[13px] text-[#8B90A6] mt-2">
          Pesananmu telah diterima dan sedang diproses oleh tim baris laboratorium kami.
        </p>

        <div className="mt-6 p-4 rounded-2xl bg-[#F4F5F9] border border-[#E7E8F0] w-full max-w-xs">
          <p className="text-[11.5px] text-[#8B90A6] uppercase tracking-wider font-medium">
            Order Number
          </p>
          <p className="font-mono text-[18px] font-bold mt-0.5" style={{ color: NAVY }}>
            #{lastOrderNo}
          </p>
        </div>
      </div>

      <div className="w-full space-y-3 pb-6">
        <button
          onClick={() => nav("tracking")}
          className="w-full py-4 rounded-2xl text-white font-semibold text-[14.5px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-md"
          style={{ backgroundColor: NAVY }}
        >
          Track Order <ArrowRight size={16} />
        </button>

        <button
          onClick={() => setScreen("home")}
          className="w-full py-3.5 rounded-2xl bg-[#F4F5F9] font-semibold text-[13.5px] active:scale-95 transition-transform"
          style={{ color: NAVY }}
        >
          Kembali ke Home
        </button>
      </div>
    </div>
  );
};
