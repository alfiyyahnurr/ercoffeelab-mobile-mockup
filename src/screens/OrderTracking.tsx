import React, { useEffect, useState } from "react";
import { Check, Clock } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { supabase } from "../lib/supabaseClient";
import { NAVY, GOLD } from "../theme/tokens";

export const OrderTracking: React.FC = () => {
  const { back, setScreen, selectedOutlet } = useAppState();
  const { lastOrderNo, trackStep, setTrackStep } = useCart();

  const [dbOrder, setDbOrder] = useState<any>(null);

  const steps = [
    { title: "Order Received", desc: "Pesanan telah masuk ke sistem" },
    { title: "Payment Confirmed", desc: "Pembayaran telah berhasil dikonfirmasi" },
    { title: "Preparing", desc: "Barista sedang meracik pesananmu" },
    { title: "Ready for Pick Up", desc: "Pesanan siap diambil di outlet" },
  ];

  useEffect(() => {
    if (!lastOrderNo) return;
    const fetchTracking = async () => {
      try {
        const { data: orderData, error } = await supabase
          .from("orders")
          .select("*, outlets(name), order_status_logs(*)")
          .eq("order_number", lastOrderNo)
          .maybeSingle();

        if (error) {
          console.error("Error fetching order tracking:", error);
          return;
        }

        if (orderData) {
          setDbOrder(orderData);
          const logs = (orderData.order_status_logs || []).map((l: any) => l.status);

          if (logs.includes("Ready for Pick Up") || logs.includes("Completed")) {
            setTrackStep(4);
          } else if (logs.includes("Preparing")) {
            setTrackStep(3);
          } else if (logs.includes("Payment Confirmed")) {
            setTrackStep(2);
          } else {
            setTrackStep(1);
          }
        }
      } catch (err) {
        console.error("Exception fetching tracking:", err);
      }
    };

    fetchTracking();
  }, [lastOrderNo, setTrackStep]);

  const advanceStatus = async () => {
    const nextStepNum = trackStep + 1;
    if (nextStepNum > steps.length) return;

    const nextStatus = steps[nextStepNum - 1].title;

    if (dbOrder) {
      try {
        await supabase.from("order_status_logs").insert({
          order_id: dbOrder.id,
          status: nextStatus,
        });

        await supabase
          .from("orders")
          .update({ status: nextStatus })
          .eq("id", dbOrder.id);
      } catch (err) {
        console.error("Error advancing status log:", err);
      }
    }

    setTrackStep(nextStepNum);
  };

  const outletName = dbOrder?.outlets?.name || selectedOutlet.name;

  return (
    <div className="h-full w-full bg-white flex flex-col relative">
      <BackHeader title="Track Order" onBack={back} />

      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-24">
        {/* Order Info Card */}
        <div className="p-4 rounded-2xl bg-[#F8F9FD] border border-[#EEEFF5] flex items-center justify-between">
          <div>
            <p className="text-[11px] text-[#8B90A6] uppercase tracking-wider font-semibold">
              Order #{lastOrderNo || "ERCL-000000"}
            </p>
            <p className="font-bold text-[14px] mt-0.5" style={{ color: NAVY }}>
              {outletName}
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E8F0] shadow-xs">
            <Clock size={14} color={GOLD} />
            <span className="text-[11.5px] font-bold" style={{ color: NAVY }}>
              ~10 menit
            </span>
          </div>
        </div>

        {/* Status Stepper */}
        <div className="mt-8 px-2 space-y-6">
          {steps.map((step, idx) => {
            const stepNum = idx + 1;
            const isDone = trackStep > stepNum;
            const isCurrent = trackStep === stepNum;

            return (
              <div key={step.title} className="flex gap-4 relative">
                {idx < steps.length - 1 && (
                  <div
                    className={`absolute left-4 top-8 w-0.5 h-10 transition-colors ${
                      trackStep > stepNum ? "bg-[#181F4B]" : "bg-[#E7E8F0]"
                    }`}
                  />
                )}

                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all z-10 ${
                    isDone
                      ? "bg-[#181F4B] text-white"
                      : isCurrent
                      ? "bg-[#C9A876] text-[#181F4B] ring-4 ring-[#FDF8EC]"
                      : "bg-[#F4F5F9] text-[#9CA3AF]"
                  }`}
                >
                  {isDone ? <Check size={16} /> : <span className="text-[12px] font-bold">{stepNum}</span>}
                </div>

                <div>
                  <p
                    className={`text-[14px] ${
                      isCurrent || isDone ? "font-bold" : "font-medium text-[#9CA3AF]"
                    }`}
                    style={{ color: isCurrent || isDone ? NAVY : undefined }}
                  >
                    {step.title}
                  </p>
                  <p className="text-[12px] text-[#8B90A6] mt-0.5">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Simulation Control Button */}
        <div className="mt-10 p-4 rounded-2xl bg-[#FFFBF4] border border-[#F3E5C8] text-center">
          <p className="text-[11.5px] text-[#8A6B3A] font-semibold mb-2">
            SIMULASI STATUS ORDER
          </p>
          <button
            onClick={advanceStatus}
            disabled={trackStep >= steps.length}
            className="w-full py-2.5 rounded-xl bg-[#181F4B] text-white text-[12.5px] font-semibold disabled:opacity-50 active:scale-95 transition-transform"
          >
            {trackStep >= steps.length ? "Status Selesai" : "Simulate: Advance Status"}
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#EEEFF5] p-5">
        <button
          onClick={() => setScreen("home")}
          className="w-full py-3.5 rounded-2xl bg-[#F4F5F9] font-semibold text-[13.5px] active:scale-95 transition-transform"
          style={{ color: NAVY }}
        >
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
};

