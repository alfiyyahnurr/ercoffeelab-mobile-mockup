import React, { useEffect, useState } from "react";
import { Award, Ticket, CheckCircle2, Sparkles, ChevronRight } from "lucide-react";
import type { VoucherPack, Reward } from "../types";
import { fetchVoucherPacks } from "../data/voucherPacks";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { NAVY, NAVY_DEEP, GOLD } from "../theme/tokens";
import { fmt } from "../utils/format";

export const Rewards: React.FC = () => {
  const { nav } = useAppState();
  const { points, setPoints } = useCart();
  const { requireAuth, isGuest } = useAuth();
  const { showToast } = useToast();

  const [voucherPacks, setVoucherPacks] = useState<VoucherPack[]>([]);
  const [ownedPacks, setOwnedPacks] = useState<Set<string | number>>(new Set());

  const rewardsList: Reward[] = [
    { id: "1", name: "Free Coffee", pointCost: 500, description: "Tukar 500 poin dengan 1 minuman kopi pilihan gratis." },
    { id: "2", name: "20% Off Food", pointCost: 300, description: "Diskon 20% untuk semua pilihan makanan." },
    { id: "3", name: "Free Size Upgrade", pointCost: 150, description: "Upgrade gratis ke Size Large." },
  ];

  useEffect(() => {
    fetchVoucherPacks()
      .then(setVoucherPacks)
      .catch((err) => console.error("Error loading voucher packs:", err));
  }, []);

  const handleRedeem = (r: Reward) => {
    requireAuth({ type: "redeem", rewardId: r.id }, () => {
      if (points >= r.pointCost) {
        setPoints((p) => p - r.pointCost);
        showToast(`Berhasil ditukar: ${r.name}`);
      } else {
        showToast("Poin kamu belum mencukupi");
      }
    });
  };

  const handleBuyPack = (v: VoucherPack) => {
    requireAuth({ type: "buyVoucherPack", packId: v.id }, () => {
      setOwnedPacks((prev) => new Set(prev).add(v.id));
      showToast(`Voucher Pack "${v.title}" dibeli!`);
    });
  };

  const nextTierPoints = 1000;
  const progressPercent = Math.min(100, Math.round((points / nextTierPoints) * 100));

  return (
    <div className="h-full w-full bg-white flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto min-h-0 pb-32">
      {/* Rewards Header */}
      <div
        className="px-5 pt-6 pb-7 rounded-b-[28px] text-white relative overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${NAVY}, ${NAVY_DEEP})` }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award size={22} color={GOLD} />
            <span className="font-bold text-[14px] tracking-wide" style={{ color: GOLD }}>
              GOLD MEMBER
            </span>
          </div>
          <span className="text-[11.5px] text-white/60">ER Lab Loyalty</span>
        </div>

        <div className="mt-5">
          <p className="text-white/70 text-[12px]">Poin Saya</p>
          <p className="font-serif text-[32px] font-bold mt-0.5 leading-none" style={{ color: GOLD }}>
            {points} <span className="text-[16px] font-sans font-normal text-white/80">pts</span>
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="flex justify-between text-[11px] text-white/70 mb-1.5 font-medium">
            <span>Progress ke Platinum</span>
            <span>{points} / {nextTierPoints} pts</span>
          </div>
          <div className="h-2 w-full bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%`, backgroundColor: GOLD }}
            />
          </div>
        </div>
      </div>

      {/* Guest Notice */}
      {isGuest && (
        <div className="px-5 mt-4">
          <div
            onClick={() => nav("login")}
            className="p-3.5 rounded-2xl bg-[#FFFBF4] border border-[#F3E5C8] flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles size={18} color={GOLD} />
              <div>
                <p className="font-bold text-[12.5px]" style={{ color: NAVY }}>
                  Masuk Akun
                </p>
                <p className="text-[11px] text-[#8B6B38]">
                  Login untuk klaim poin dan tukar voucher diskon
                </p>
              </div>
            </div>
            <ChevronRight size={16} color={NAVY} />
          </div>
        </div>
      )}

      {/* Available Rewards */}
      <div className="px-5 mt-6">
        <p className="font-serif text-[16px] font-semibold mb-3.5" style={{ color: NAVY }}>
          Tukar Poin Reward
        </p>
        <div className="space-y-3">
          {rewardsList.map((r) => (
            <div
              key={r.id}
              className="p-4 rounded-2xl border border-[#EEEFF5] bg-white flex items-center justify-between shadow-xs"
            >
              <div>
                <p className="font-bold text-[14px]" style={{ color: NAVY }}>
                  {r.name}
                </p>
                <p className="text-[11.5px] text-[#8B90A6] mt-0.5">{r.description}</p>
                <span className="inline-block font-bold text-[12px] mt-2" style={{ color: GOLD }}>
                  {r.pointCost} pts
                </span>
              </div>
              <button
                onClick={() => handleRedeem(r)}
                className="px-4 py-2 rounded-xl text-white text-[12px] font-semibold active:scale-95 transition-transform shrink-0"
                style={{ backgroundColor: NAVY }}
              >
                Redeem
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Voucher Packs */}
      <div className="px-5 mt-8 mb-8">
        <div className="flex items-center gap-2 mb-3.5">
          <Ticket size={18} color={NAVY} />
          <p className="font-serif text-[16px] font-semibold" style={{ color: NAVY }}>
            Voucher Pack Hemat
          </p>
        </div>

        <div className="space-y-3.5">
          {voucherPacks.map((v) => {
            const isOwned = ownedPacks.has(v.id);
            return (
              <div
                key={v.id}
                className="p-4 rounded-2xl border border-[#EBE3D3] bg-[#FDF8EC] relative overflow-hidden shadow-xs"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#181F4B] text-white">
                      HEMAT {v.savePercent}%
                    </span>
                    <h3 className="font-bold text-[15px] mt-2" style={{ color: NAVY }}>
                      {v.title}
                    </h3>
                    <p className="text-[12px] text-[#6B7088] mt-0.5">{v.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-2 border-t border-[#F3E5C8]">
                  <div>
                    <span className="text-[11px] text-[#8B90A6] line-through mr-2">
                      {fmt(v.originalValue)}
                    </span>
                    <span className="font-bold text-[15px]" style={{ color: NAVY }}>
                      {fmt(v.price)}
                    </span>
                  </div>

                  {isOwned ? (
                    <span className="px-3 py-1.5 rounded-xl bg-[#3E8A5A] text-white text-[12px] font-semibold flex items-center gap-1">
                      <CheckCircle2 size={14} /> Dimiliki
                    </span>
                  ) : (
                    <button
                      onClick={() => handleBuyPack(v)}
                      className="px-4 py-2 rounded-xl text-white text-[12px] font-semibold active:scale-95 transition-transform"
                      style={{ backgroundColor: NAVY }}
                    >
                      Beli Pack
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </div>
  );
};