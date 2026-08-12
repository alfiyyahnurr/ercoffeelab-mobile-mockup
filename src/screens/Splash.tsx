import React from "react";
import { LogoMark } from "../components/LogoMark";
import { NAVY, GOLD } from "../theme/tokens";

export const Splash: React.FC = () => {
  return (
    <div
      className="h-full w-full flex flex-col items-center justify-center relative overflow-hidden select-none"
      style={{ backgroundColor: NAVY }}
    >
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(circle at 30% 20%, #fff 0%, transparent 45%)" }}
      />
      <div className="animate-[fadeUp_0.8s_ease]">
        <LogoMark size={92} />
      </div>
      <p className="mt-5 text-white font-serif text-[24px] tracking-wide animate-[fadeUp_0.8s_ease_0.1s_both]">
        ER COFFEE LAB
      </p>
      <p className="text-[11px] tracking-[0.35em] text-white/50 mt-1 font-medium animate-[fadeUp_0.8s_ease_0.2s_both]">
        CRAFTED. BREWED. SHARED.
      </p>
      <div className="absolute bottom-16 flex flex-col items-center gap-3">
        <div className="w-32 h-[3px] bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{ backgroundColor: GOLD, animation: "loadbar 2s ease forwards" }}
          />
        </div>
      </div>
    </div>
  );
};
