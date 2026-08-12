import React, { useEffect, useState } from "react";
import { MapPin, Check, Navigation } from "lucide-react";
import type { Outlet } from "../types";
import { fetchOutlets } from "../data/outlets";
import { BackHeader } from "../components/BackHeader";
import { useAppState } from "../context/AppStateContext";
import { NAVY, GOLD } from "../theme/tokens";

export const StoreLocation: React.FC = () => {
  const { back, selectedOutlet, setSelectedOutlet } = useAppState();
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOutlets()
      .then(setOutlets)
      .catch((err) => console.error("Error loading outlets:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectOutlet = (o: Outlet) => {
    setSelectedOutlet(o);
    back();
  };

  return (
    <div className="h-full w-full bg-white flex flex-col">
      <BackHeader title="Store Locations" onBack={back} />

      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-8">
        <p className="text-[12.5px] text-[#8B90A6] mb-4">
          Pilih outlet terdekat untuk pick up pesananmu.
        </p>

        {loading ? (
          <div className="space-y-3.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-28 rounded-2xl bg-[#F4F5F9] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-3.5">
            {outlets.map((o) => {
              const isSelected = selectedOutlet.id === o.id;
              return (
                <div
                  key={o.id}
                  onClick={() => handleSelectOutlet(o)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? "border-[#181F4B] bg-[#F8F9FD] shadow-sm"
                      : "border-[#EEEFF5] bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-2.5">
                      <MapPin size={18} color={GOLD} className="shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-bold text-[14px]" style={{ color: NAVY }}>
                          {o.name}
                        </h3>
                        <p className="text-[12px] text-[#6B7088] mt-0.5 leading-tight">
                          {o.address}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#181F4B] flex items-center justify-center shrink-0">
                        <Check size={12} color="#fff" />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-3.5 pt-2.5 border-t border-[#F4F5F9] text-[11.5px]">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-semibold ${
                          o.open ? "text-[#3E8A5A]" : "text-[#C9576B]"
                        }`}
                      >
                        {o.open ? "Open now" : "Closed"}
                      </span>
                      <span className="text-[#8B90A6]">({o.hours})</span>
                    </div>

                    <div className="flex items-center gap-1 text-[#6B7088] font-medium">
                      <Navigation size={12} />
                      <span>{o.distance}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
