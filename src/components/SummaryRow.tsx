import React from "react";
import { NAVY } from "../theme/tokens";

type SummaryRowProps = {
  label: string;
  value: string;
  bold?: boolean;
  color?: string;
  discount?: boolean;
};

export const SummaryRow: React.FC<SummaryRowProps> = ({
  label,
  value,
  bold = false,
  color,
  discount = false,
}) => (
  <div className={`flex items-center justify-between py-1.5 ${bold ? "pt-3 border-t border-[#EEEFF5]" : ""}`}>
    <span
      className={`${bold ? "font-bold text-[14px]" : "text-[12.5px] text-[#6B7088]"}`}
      style={{ color: bold ? NAVY : undefined }}
    >
      {label}
    </span>
    <span
      className={`${bold ? "font-bold text-[15px]" : "text-[13px] font-semibold"}`}
      style={{
        color: color ? color : discount ? "#3E8A5A" : NAVY,
      }}
    >
      {discount && value !== "Rp0" ? `- ${value}` : value}
    </span>
  </div>
);
