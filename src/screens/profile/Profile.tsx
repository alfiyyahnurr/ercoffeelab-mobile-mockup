import React from "react";
import {
  User,
  MapPin,
  CreditCard,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
  LogIn,
} from "lucide-react";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";
import { NAVY } from "../../theme/tokens";

export const Profile: React.FC = () => {
  const { nav } = useAppState();
  const { isGuest, profileName, profileEmail, profilePhone, logout } = useAuth();

  const menuItems = [
    { label: "Personal Information", screen: "personalInfo" as const, icon: User },
    { label: "Saved Addresses", screen: "savedAddresses" as const, icon: MapPin },
    { label: "Payment Methods", screen: "paymentMethods" as const, icon: CreditCard },
    { label: "Notifications", screen: "notifications" as const, icon: Bell },
    { label: "Help & Support", screen: "helpSupport" as const, icon: HelpCircle },
  ];

  if (isGuest) {
    return (
      <div className="h-full w-full bg-white flex flex-col pb-20">
        <div className="px-5 pt-5 pb-3 border-b border-[#EEEFF5]">
          <h1 className="font-serif text-[22px] font-bold" style={{ color: NAVY }}>
            Profile
          </h1>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <div className="w-20 h-20 rounded-full bg-[#F4F5F9] flex items-center justify-center mb-4">
            <User size={36} color="#C7CAD9" />
          </div>

          <h2 className="font-serif text-[20px] font-bold" style={{ color: NAVY }}>
            Kamu belum masuk
          </h2>
          <p className="text-[13px] text-[#8B90A6] mt-2 leading-relaxed">
            Masuk atau daftar akun untuk mengakses profil, melihat riwayat pesanan, dan mengumpulkan poin reward.
          </p>

          <div className="w-full space-y-3 mt-6">
            <button
              onClick={() => nav("login")}
              className="w-full py-3.5 rounded-2xl text-white font-semibold text-[14px] flex items-center justify-center gap-2 active:scale-98 transition-transform shadow-md"
              style={{ backgroundColor: NAVY }}
            >
              <LogIn size={16} /> Masuk Akun
            </button>
            <button
              onClick={() => nav("register")}
              className="w-full py-3.5 rounded-2xl bg-[#F4F5F9] font-semibold text-[13.5px] active:scale-95 transition-transform"
              style={{ color: NAVY }}
            >
              Daftar Baru
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-white flex flex-col pb-20 overflow-y-auto">
      <div className="px-5 pt-5 pb-3 border-b border-[#EEEFF5]">
        <h1 className="font-serif text-[22px] font-bold" style={{ color: NAVY }}>
          Profile
        </h1>
      </div>

      {/* User Header */}
      <div className="p-5 flex items-center gap-4 border-b border-[#F4F5F9]">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-white text-[20px] font-bold shadow-md"
          style={{ backgroundColor: NAVY }}
        >
          {profileName.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <h2 className="font-bold text-[16px]" style={{ color: NAVY }}>
            {profileName}
          </h2>
          <p className="text-[12px] text-[#8B90A6]">{profileEmail}</p>
          <p className="text-[12px] text-[#8B90A6]">{profilePhone}</p>
        </div>
      </div>

      {/* Profile Menu List */}
      <div className="px-5 pt-4 space-y-2">
        {menuItems.map(({ label, screen, icon: Icon }) => (
          <button
            key={screen}
            onClick={() => nav(screen)}
            className="w-full p-4 rounded-2xl bg-[#F4F5F9] flex items-center justify-between active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center gap-3">
              <Icon size={18} color={NAVY} />
              <span className="font-semibold text-[13.5px]" style={{ color: NAVY }}>
                {label}
              </span>
            </div>
            <ChevronRight size={16} color="#9CA3AF" />
          </button>
        ))}

        <button
          onClick={logout}
          className="w-full p-4 rounded-2xl bg-[#FDF2F4] flex items-center justify-between mt-4 active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-3 text-[#C9576B]">
            <LogOut size={18} />
            <span className="font-semibold text-[13.5px]">Log Out</span>
          </div>
        </button>
      </div>
    </div>
  );
};
