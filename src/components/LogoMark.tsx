import React from "react";
import { NAVY } from "../theme/tokens";

type LogoMarkProps = {
  size?: number;
  ring?: string;
  fill?: string;
};

export const LogoMark: React.FC<LogoMarkProps> = ({
  size = 56,
  ring = "#FFFFFF",
  fill = NAVY,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="31" stroke={ring} strokeWidth="1.5" fill={fill} />
    <path
      d="M22 30h20a1 1 0 0 1 1 1v3c0 5-4.5 9-10.5 9S22 39 22 34v-3a1 1 0 0 1 1-1z"
      stroke={ring}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M43 31.5h1.6c1.6 0 2.9 1.2 2.9 2.7s-1.3 2.7-2.9 2.7H43"
      stroke={ring}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path d="M20 45h24" stroke={ring} strokeWidth="1.6" strokeLinecap="round" />
    <path
      d="M27 27c-1-1.4-1-2.6 0-4M31 27c-1-1.4-1-2.6 0-4M35 27c-1-1.4-1-2.6 0-4"
      stroke={ring}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);
