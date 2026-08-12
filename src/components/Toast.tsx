import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useToast } from "../context/ToastContext";
import { NAVY, GOLD } from "../theme/tokens";

export const Toast: React.FC = () => {
  const { toast } = useToast();

  if (!toast) return null;

  return (
    <div className="absolute top-12 left-1/2 -translate-x-1/2 z-50 animate-[fadeUp_0.3s_ease]">
      <div
        className="px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 text-white text-[12.5px] font-medium"
        style={{ backgroundColor: NAVY }}
      >
        <CheckCircle2 size={16} color={GOLD} />
        <span>{toast}</span>
      </div>
    </div>
  );
};
