import React, { useState } from "react";
import { Bell } from "lucide-react";
import { BackHeader } from "../../components/BackHeader";
import { Toggle } from "../../components/Toggle";
import { useAppState } from "../../context/AppStateContext";
import { NAVY, MIST, GOLD, INK_2 } from "../../theme/tokens";

export const Notifications: React.FC = () => {
  const { back } = useAppState();

  const [notifSettings, setNotifSettings] = useState({
    orderUpdates: true,
    promotions: true,
    rewards: true,
    appUpdates: false,
  });

  const notifHistory = [
    {
      id: 1,
      title: "Your order is ready for pickup",
      body: "Order #ERCL-098213 is ready at ER Coffee Lab Summarecon.",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      title: "25% Off Soft Launching Promo",
      body: "Enjoy 25% off all menu at ER Coffee Lab Edelweiss Turangga.",
      time: "1 day ago",
      read: true,
    },
    {
      id: 3,
      title: "You've earned 120 points",
      body: "Thanks for your recent order! Points have been added to your account.",
      time: "3 days ago",
      read: true,
    },
  ];

  return (
    <div className="h-full w-full bg-white flex flex-col">
      <BackHeader title="Notifications" onBack={back} />
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <p className="text-[12.5px] font-semibold mb-2.5" style={{ color: INK_2 }}>
          Notification Preferences
        </p>
        <div className="border border-[#EEEFF5] rounded-2xl divide-y divide-[#EEEFF5] mb-6">
          {[
            { key: "orderUpdates" as const, label: "Order Updates", desc: "Status changes on your current orders" },
            { key: "promotions" as const, label: "Promotions", desc: "Discounts and special offers" },
            { key: "rewards" as const, label: "Rewards", desc: "Points earned and reward reminders" },
            { key: "appUpdates" as const, label: "App Updates", desc: "New features and announcements" },
          ].map((s) => (
            <div key={s.key} className="flex items-center gap-3 px-4 py-3.5">
              <div className="flex-1">
                <p className="text-[13px] font-semibold" style={{ color: NAVY }}>
                  {s.label}
                </p>
                <p className="text-[11px] text-[#8B90A6] mt-0.5">{s.desc}</p>
              </div>
              <Toggle
                enabled={notifSettings[s.key]}
                onChange={() =>
                  setNotifSettings((prev) => ({ ...prev, [s.key]: !prev[s.key] }))
                }
              />
            </div>
          ))}
        </div>

        <p className="text-[12.5px] font-semibold mb-2.5" style={{ color: INK_2 }}>
          Recent
        </p>
        <div className="space-y-2.5">
          {notifHistory.map((n) => (
            <div
              key={n.id}
              className="flex gap-3 border border-[#EEEFF5] rounded-xl p-3.5"
              style={{ backgroundColor: n.read ? "#fff" : MIST }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: "#fff" }}
              >
                <Bell size={15} color={NAVY} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12.5px] font-semibold" style={{ color: NAVY }}>
                  {n.title}
                </p>
                <p className="text-[11.5px] text-[#8B90A6] mt-0.5 leading-snug">{n.body}</p>
                <p className="text-[10.5px] text-[#B4B8C9] mt-1">{n.time}</p>
              </div>
              {!n.read && (
                <div
                  className="w-2 h-2 rounded-full shrink-0 mt-1.5"
                  style={{ backgroundColor: GOLD }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
