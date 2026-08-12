import React from "react";
import { Home as HomeIcon, Coffee, Receipt, Gift, User } from "lucide-react";
import { useAppState } from "../context/AppStateContext";
import { NAVY } from "../theme/tokens";
import type { Screen } from "../types";

export const BottomNav: React.FC = () => {
  const { screen, setScreen } = useAppState();

  const items: { key: Screen; label: string; icon: React.ElementType }[] = [
    { key: "home", label: "Home", icon: HomeIcon },
    { key: "menu", label: "Menu", icon: Coffee },
    { key: "orders", label: "Orders", icon: Receipt },
    { key: "rewards", label: "Rewards", icon: Gift },
    { key: "profile", label: "Profile", icon: User },
  ];

  return (
    <div
      className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#E7E8F0] px-2 pt-2 flex items-center justify-between z-30"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom), 20px)" }}
    >
      {items.map(({ key, label, icon: Icon }) => {
        const active = screen === key;
        return (
          <button
            key={key}
            onClick={() => setScreen(key)}
            className="flex-1 flex flex-col items-center gap-1 py-1 active:scale-95 transition-transform"
          >
            <Icon size={21} strokeWidth={active ? 2.4 : 1.8} color={active ? NAVY : "#9CA3AF"} />
            <span
              className={`text-[10.5px] ${active ? "font-bold" : "font-medium"}`}
              style={{ color: active ? NAVY : "#9CA3AF" }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
};