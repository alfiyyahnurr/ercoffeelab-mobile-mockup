import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ONBOARD_SLIDES } from "../data/onboarding";
import { useAppState } from "../context/AppStateContext";
import { useAuth } from "../context/AuthContext";
import { NAVY, NAVY_SOFT, INK_2 } from "../theme/tokens";

export const Onboarding: React.FC = () => {
  const [onboardIdx, setOnboardIdx] = useState(0);
  const { nav } = useAppState();
  const { setIsGuest } = useAuth();

  const handleSkipOrStart = () => {
    setIsGuest(true);
    nav("home");
  };

  const slide = ONBOARD_SLIDES[onboardIdx];
  const Icon = slide.icon;

  return (
    <div className="h-full w-full flex flex-col bg-white">
      <div className="flex justify-end px-6 pt-6">
        <button
          onClick={handleSkipOrStart}
          className="text-[13px] font-semibold"
          style={{ color: INK_2 }}
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-10 text-center">
        <div
          className="w-36 h-36 rounded-full flex items-center justify-center mb-9 shadow-md"
          style={{ background: `linear-gradient(135deg, ${NAVY}, ${NAVY_SOFT})` }}
        >
          <Icon size={54} color="#fff" strokeWidth={1.4} />
        </div>
        <h2 className="font-serif text-[23px] leading-tight font-semibold" style={{ color: NAVY }}>
          {slide.title}
        </h2>
        <p className="text-[13.5px] text-[#8B90A6] mt-3 leading-relaxed">{slide.body}</p>
      </div>

      <div className="px-6 pb-10">
        <div className="flex items-center justify-center gap-1.5 mb-7">
          {ONBOARD_SLIDES.map((_, i) => (
            <div
              key={i}
              className="h-[6px] rounded-full transition-all"
              style={{
                width: i === onboardIdx ? 22 : 6,
                backgroundColor: i === onboardIdx ? NAVY : "#E1E3EE",
              }}
            />
          ))}
        </div>

        {onboardIdx < ONBOARD_SLIDES.length - 1 ? (
          <button
            onClick={() => setOnboardIdx((i) => i + 1)}
            className="w-full py-4 rounded-2xl text-white font-semibold text-[14.5px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
            style={{ backgroundColor: NAVY }}
          >
            Next <ArrowRight size={16} />
          </button>
        ) : (
          <button
            onClick={handleSkipOrStart}
            className="w-full py-4 rounded-2xl text-white font-semibold text-[14.5px] active:scale-[0.98] transition-transform shadow-md"
            style={{ backgroundColor: NAVY }}
          >
            Get Started
          </button>
        )}
      </div>
    </div>
  );
};
