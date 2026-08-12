import React from "react";
import { ArrowLeft } from "lucide-react";
import { NAVY } from "../theme/tokens";

type BackHeaderProps = {
  title: string;
  onBack: () => void;
  right?: React.ReactNode;
};

export const BackHeader: React.FC<BackHeaderProps> = ({ title, onBack, right }) => (
  <div className="flex items-center justify-between px-5 pt-4 pb-3">
    <button
      onClick={onBack}
      className="w-9 h-9 rounded-full bg-[#F4F5F9] flex items-center justify-center active:scale-90 transition-transform shrink-0"
    >
      <ArrowLeft size={18} color={NAVY} />
    </button>
    <h1 className="font-serif text-[17px] font-semibold text-center flex-1 mx-2 truncate" style={{ color: NAVY }}>
      {title}
    </h1>
    {right ? right : <div className="w-9" />}
  </div>
);
