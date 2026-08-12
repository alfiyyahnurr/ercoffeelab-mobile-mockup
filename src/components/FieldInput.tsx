import React from "react";
import { NAVY } from "../theme/tokens";

type FieldInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  icon: React.ElementType;
  rightIcon?: React.ElementType;
  onRightIconClick?: () => void;
  error?: string;
};

export const FieldInput: React.FC<FieldInputProps> = ({
  icon: Icon,
  rightIcon: RightIcon,
  onRightIconClick,
  error,
  className = "",
  ...props
}) => (
  <div className="w-full">
    <div
      className={`flex items-center gap-3 bg-[#F4F5F9] rounded-xl px-4 py-3.5 border transition-colors ${
        error
          ? "border-[#C9576B] focus-within:border-[#C9576B]"
          : "border-transparent focus-within:border-[#181F4B]/30"
      }`}
    >
      <Icon size={17} color={error ? "#C9576B" : "#9CA3AF"} className="shrink-0" />
      <input
        {...props}
        className={`flex-1 bg-transparent outline-none text-[13.5px] placeholder:text-[#A6AABC] ${className}`}
        style={{ color: NAVY }}
      />
      {RightIcon && (
        <button type="button" onClick={onRightIconClick} className="shrink-0">
          <RightIcon size={17} color={error ? "#C9576B" : "#9CA3AF"} />
        </button>
      )}
    </div>
    {error && (
      <p className="text-[11.5px] font-medium text-[#C9576B] mt-1.5 px-1 animate-[fadeUp_0.15s_ease]">
        {error}
      </p>
    )}
  </div>
);
