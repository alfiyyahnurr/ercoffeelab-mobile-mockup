import React from "react";

export const StatusBar: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <div
    className={`h-3 select-none ${dark ? "text-white" : "text-[#181F4B]"}`}
  />
);