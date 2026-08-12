import React from "react";
import { NAVY } from "../theme/tokens";

type ToggleProps = {
  enabled: boolean;
  onChange: (val: boolean) => void;
};

export const Toggle: React.FC<ToggleProps> = ({ enabled, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!enabled)}
    className={`w-11 h-6 rounded-full transition-colors relative flex items-center px-0.5 ${
      enabled ? "bg-[#181F4B]" : "bg-[#D1D5DB]"
    }`}
    style={{ backgroundColor: enabled ? NAVY : undefined }}
  >
    <div
      className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
        enabled ? "translate-x-5" : "translate-x-0"
      }`}
    />
  </button>
);
