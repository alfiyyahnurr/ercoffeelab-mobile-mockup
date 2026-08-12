import React from "react";
import { NAVY } from "../theme/tokens";

type OptionGroupProps = {
  label: string;
  options: string[];
  selected: string | string[];
  onSelect: (option: string) => void;
  popularOptions?: string[];
};

export const OptionGroup: React.FC<OptionGroupProps> = ({
  label,
  options,
  selected,
  onSelect,
  popularOptions = [],
}) => {
  const isSelected = (opt: string) => {
    if (Array.isArray(selected)) return selected.includes(opt);
    return selected === opt;
  };

  return (
    <div className="mt-5">
      <p className="text-[12.5px] font-semibold mb-2.5" style={{ color: NAVY }}>
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = isSelected(opt);
          const popular = popularOptions.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onSelect(opt)}
              className={`relative px-4 py-2 rounded-xl text-[12.5px] font-medium transition-all active:scale-95 flex items-center gap-1.5 ${
                active
                  ? "text-white font-semibold shadow-sm"
                  : "bg-white border border-[#E7E8F0] text-[#181F4B]"
              }`}
              style={{ backgroundColor: active ? NAVY : undefined }}
            >
              <span>{opt}</span>
              {popular && (
                <span
                  className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${
                    active ? "bg-[#C9A876] text-[#181F4B]" : "bg-[#FDF8EC] text-[#9A733E] border border-[#F3E5C8]"
                  }`}
                >
                  Banyak Disukai
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
