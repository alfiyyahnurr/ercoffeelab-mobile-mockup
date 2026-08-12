import React, { useState, useEffect, useCallback } from "react";
import { Receipt, ArrowRight, RotateCcw, Loader2, LogIn } from "lucide-react";
import type { PastOrder, ActiveOrder } from "../types";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";
import { NAVY } from "../theme/tokens";
import { fmt } from "../utils/format";

export const Orders: React.FC = () => {
    const { nav } = useAppState();
    const { setLastOrderNo, setViewOrderNo } = useCart();
    const { user, isGuest } = useAuth();
    const [tab, setTab] = useState<"active" | "history">("active");

    const [activeOrders, setActiveOrders] = useState<ActiveOrder[]>([]);
    const [pastOrders, setPastOrders] = useState<PastOrder[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchOrders = useCallback(async (userId: string) => {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from("orders")
                .select(`
          id,
          order_number,
          order_type,
          delivery_address,
          total,
          status,
          created_at,
          outlets ( name ),
          order_items (
            qty,
            products ( name )
          )
        `)
                .eq("user_id", userId)
                .order("created_at", { ascending: false });

            if (error) {
                console.error("Error fetching orders:", error);
                return;
            }

            if (data) {
                const active: ActiveOrder[] = [];
                const past: PastOrder[] = [];

                data.forEach((o: any) => {
                    const storeName = o.order_type === "Pick Up"
                        ? (o.outlets?.name || "ER Coffee Lab Outlet")
                        : `Delivery — ${o.delivery_address || "Alamat"}`;

                    const itemNames = (o.order_items || [])
                        .map((item: any) => `${item.products?.name || "Item"} x${item.qty}`)
                        .join(", ");

                    if (o.status === "Completed" || o.status === "Cancelled") {
                        const dateStr = new Date(o.created_at).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                        });

                        past.push({
                            id: o.order_number,
                            date: dateStr,
                            store: storeName,
                            items: itemNames || "Detail pesanan",
                            total: o.total,
                            status: o.status,
                        });
                    } else {
                        active.push({
                            id: o.order_number,
                            store: storeName,
                            items: itemNames || "Detail pesanan",
                            total: o.total,
                            eta: "10-15 menit",
                        });
                    }
                });

                setActiveOrders(active);
                setPastOrders(past);
            }
        } catch (err) {
            console.error("Exception fetching orders:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (user) {
            fetchOrders(user.id);
        } else {
            setActiveOrders([]);
            setPastOrders([]);
        }
    }, [user, fetchOrders]);

    const handleTrackActive = (orderNo: string) => {
        setLastOrderNo(orderNo.replace("#", ""));
        nav("tracking");
    };

    const handleOpenDetail = (orderNo: string) => {
        setViewOrderNo(orderNo.replace("#", ""));
        nav("orderDetail");
    };

    return (
        <div className="h-full w-full bg-white flex flex-col pb-20">
            <div className="px-5 pt-5 pb-3 border-b border-[#EEEFF5]">
                <h1 className="font-serif text-[22px] font-bold" style={{ color: NAVY }}>
                    My Orders
                </h1>

                {!isGuest && (
                    <div className="flex bg-[#F4F5F9] p-1 rounded-xl mt-4">
                        <button
                            onClick={() => setTab("active")}
                            className={`flex-1 py-2 rounded-lg text-[13px] font-semibold transition-all ${tab === "active" ? "bg-white shadow-xs" : "text-[#8B90A6]"
                                }`}
                            style={{ color: tab === "active" ? NAVY : undefined }}
                        >
                            Active Orders ({activeOrders.length})
                        </button>
                        <button
                            onClick={() => setTab("history")}
                            className={`flex-1 py-2 rounded-lg text-[13px] font-semibold transition-all ${tab === "history" ? "bg-white shadow-xs" : "text-[#8B90A6]"
                                }`}
                            style={{ color: tab === "history" ? NAVY : undefined }}
                        >
                            Order History ({pastOrders.length})
                        </button>
                    </div>
                )}
            </div>

            <div className="flex-1 overflow-y-auto px-5 pt-4 pb-8">
                {isGuest ? (
                    <div className="h-full flex flex-col items-center justify-center text-center px-4">
                        <div
                            className="w-16 h-16 rounded-full flex items-center justify-center mb-3"
                            style={{ backgroundColor: "#F4F5F9" }}
                        >
                            <LogIn size={26} color={NAVY} />
                        </div>
                        <p className="text-[14.5px] font-semibold" style={{ color: NAVY }}>
                            Masuk untuk melihat pesanan kamu
                        </p>
                        <p className="text-[12.5px] text-[#8B90A6] mt-1.5 max-w-[260px]">
                            Login atau daftar dulu supaya riwayat dan status pesananmu bisa ditampilkan di sini.
                        </p>
                        <button
                            onClick={() => nav("login")}
                            className="mt-5 px-6 py-2.5 rounded-xl text-white text-[13px] font-semibold active:scale-95 transition-transform"
                            style={{ backgroundColor: NAVY }}
                        >
                            Login / Register
                        </button>
                    </div>
                ) : loading ? (
                    <div className="h-64 flex flex-col items-center justify-center text-[#8B90A6]">
                        <Loader2 className="w-8 h-8 animate-spin mb-2" color={NAVY} />
                        <p className="text-[13px]">Memuat riwayat pesanan...</p>
                    </div>
                ) : tab === "active" ? (
                    activeOrders.length === 0 ? (
                        <div className="h-64 flex flex-col items-center justify-center text-center">
                            <Receipt size={40} color="#C7CAD9" className="mb-2" />
                            <p className="text-[14px] font-semibold text-[#8B90A6]">Tidak ada pesanan aktif</p>
                        </div>
                    ) : (
                        <div className="space-y-3.5">
                            {activeOrders.map((ord) => (
                                <div
                                    key={ord.id}
                                    onClick={() => handleOpenDetail(ord.id)}
                                    className="p-4 rounded-2xl border border-[#EEEFF5] bg-white shadow-xs cursor-pointer active:scale-[0.98] transition-transform"
                                >
                                    <div className="flex items-center justify-between pb-2 border-b border-[#F4F5F9]">
                                        <span className="font-mono font-bold text-[13px]" style={{ color: NAVY }}>
                                            #{ord.id}
                                        </span>
                                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FFFBF4] text-[#8A6B3A] border border-[#F3E5C8]">
                                            Diproses (~{ord.eta})
                                        </span>
                                    </div>

                                    <p className="font-semibold text-[13.5px] mt-2.5" style={{ color: NAVY }}>
                                        {ord.store}
                                    </p>
                                    <p className="text-[12px] text-[#8B90A6] mt-0.5">{ord.items}</p>

                                    <div className="flex items-center justify-between mt-4 pt-2">
                                        <span className="font-bold text-[14px]" style={{ color: NAVY }}>
                                            {fmt(ord.total)}
                                        </span>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleTrackActive(ord.id);
                                            }}
                                            className="px-4 py-2 rounded-xl text-white text-[12px] font-semibold flex items-center gap-1 active:scale-95 transition-transform"
                                            style={{ backgroundColor: NAVY }}
                                        >
                                            Track Order <ArrowRight size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                ) : pastOrders.length === 0 ? (
                    <div className="h-64 flex flex-col items-center justify-center text-center">
                        <Receipt size={40} color="#C7CAD9" className="mb-2" />
                        <p className="text-[14px] font-semibold text-[#8B90A6]">Belum ada riwayat pesanan</p>
                    </div>
                ) : (
                    <div className="space-y-3.5">
                        {pastOrders.map((ord) => (
                            <div
                                key={ord.id}
                                onClick={() => handleOpenDetail(ord.id)}
                                className="p-4 rounded-2xl border border-[#EEEFF5] bg-white cursor-pointer active:scale-[0.98] transition-transform"
                            >
                                <div className="flex items-center justify-between pb-2 border-b border-[#F4F5F9]">
                                    <span className="font-mono text-[12.5px] text-[#8B90A6]">#{ord.id}</span>
                                    <span className="text-[11px] font-medium text-[#8B90A6]">{ord.date}</span>
                                </div>

                                <p className="font-semibold text-[13.5px] mt-2.5" style={{ color: NAVY }}>
                                    {ord.store}
                                </p>
                                <p className="text-[12px] text-[#8B90A6] mt-0.5">{ord.items}</p>

                                <div className="flex items-center justify-between mt-4 pt-2">
                                    <span className="font-bold text-[14px]" style={{ color: NAVY }}>
                                        {fmt(ord.total)}
                                    </span>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            nav("menu");
                                        }}
                                        className="px-3.5 py-1.5 rounded-xl bg-[#F4F5F9] text-[12px] font-semibold flex items-center gap-1.5 active:scale-95"
                                        style={{ color: NAVY }}
                                    >
                                        <RotateCcw size={13} /> Order Again
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};