import React, { useEffect, useState } from "react";
import { Loader2, MapPin, CreditCard, RotateCcw, ArrowRight } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { useAppState } from "../context/AppStateContext";
import { useCart } from "../context/CartContext";
import { supabase } from "../lib/supabaseClient";
import { NAVY } from "../theme/tokens";
import { fmt } from "../utils/format";

type OrderItemAddon = {
    addon_name: string;
    addon_price: number;
};

type OrderItem = {
    id: string;
    qty: number;
    size: string | null;
    temperature: string | null;
    sugar: string | null;
    ice: string | null;
    unit_price: number;
    products: { name: string } | null;
    order_item_addons: OrderItemAddon[];
};

type OrderDetailData = {
    id: string;
    order_number: string;
    order_type: string;
    delivery_address: string | null;
    payment_method: string | null;
    subtotal: number;
    discount: number;
    service_fee: number;
    total: number;
    status: string;
    created_at: string;
    outlets: { name: string } | null;
    order_items: OrderItem[];
};

const STATUS_DONE = ["Completed", "Cancelled"];

const statusStyle = (status: string) => {
    if (status === "Completed") return { bg: "#EFFBF3", text: "#1F8A4C", border: "#CFEFDA" };
    if (status === "Cancelled") return { bg: "#FDF2F2", text: "#C0392B", border: "#F6D8D6" };
    return { bg: "#FFFBF4", text: "#8A6B3A", border: "#F3E5C8" };
};

export const OrderDetail: React.FC = () => {
    const { back, nav } = useAppState();
    const { viewOrderNo, setLastOrderNo } = useCart();

    const [order, setOrder] = useState<OrderDetailData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!viewOrderNo) {
            setLoading(false);
            return;
        }

        const fetchOrderDetail = async () => {
            setLoading(true);
            try {
                const { data, error } = await supabase
                    .from("orders")
                    .select(`
            id,
            order_number,
            order_type,
            delivery_address,
            payment_method,
            subtotal,
            discount,
            service_fee,
            total,
            status,
            created_at,
            outlets ( name ),
            order_items (
              id,
              qty,
              size,
              temperature,
              sugar,
              ice,
              unit_price,
              products ( name ),
              order_item_addons ( addon_name, addon_price )
            )
          `)
                    .eq("order_number", viewOrderNo)
                    .maybeSingle();

                if (error) {
                    console.error("Error fetching order detail:", error);
                    return;
                }

                setOrder(data as unknown as OrderDetailData);
            } catch (err) {
                console.error("Exception fetching order detail:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrderDetail();
    }, [viewOrderNo]);

    const handleTrack = () => {
        if (!order) return;
        setLastOrderNo(order.order_number);
        nav("tracking");
    };

    const dateStr = order
        ? new Date(order.created_at).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
        : "";

    const storeName =
        order?.order_type === "Pick Up"
            ? order?.outlets?.name || "ER Coffee Lab Outlet"
            : "Delivery";

    return (
        <div className="h-full w-full bg-white flex flex-col relative">
            <BackHeader title="Detail Pesanan" onBack={back} />

            <div className="flex-1 overflow-y-auto px-5 pt-1 pb-8">
                {loading ? (
                    <div className="h-64 flex flex-col items-center justify-center text-[#8B90A6]">
                        <Loader2 className="w-8 h-8 animate-spin mb-2" color={NAVY} />
                        <p className="text-[13px]">Memuat detail pesanan...</p>
                    </div>
                ) : !order ? (
                    <div className="h-64 flex flex-col items-center justify-center text-center">
                        <p className="text-[14px] font-semibold text-[#8B90A6]">Pesanan tidak ditemukan</p>
                    </div>
                ) : (
                    <>
                        {/* Header Card */}
                        <div className="p-4 rounded-2xl bg-[#F8F9FD] border border-[#EEEFF5]">
                            <div className="flex items-center justify-between">
                                <span className="font-mono font-bold text-[13.5px]" style={{ color: NAVY }}>
                                    #{order.order_number}
                                </span>
                                {(() => {
                                    const s = statusStyle(order.status);
                                    return (
                                        <span
                                            className="text-[11px] font-semibold px-2.5 py-1 rounded-full border"
                                            style={{ backgroundColor: s.bg, color: s.text, borderColor: s.border }}
                                        >
                                            {order.status}
                                        </span>
                                    );
                                })()}
                            </div>
                            <p className="text-[12px] text-[#8B90A6] mt-1.5">{dateStr}</p>
                        </div>

                        {/* Delivery/Pickup Info */}
                        <div className="mt-4 p-4 rounded-2xl border border-[#EEEFF5]">
                            <div className="flex items-start gap-2.5">
                                <MapPin size={16} color={NAVY} className="mt-0.5 shrink-0" />
                                <div>
                                    <p className="text-[11px] text-[#8B90A6] font-semibold uppercase tracking-wide">
                                        {order.order_type}
                                    </p>
                                    <p className="text-[13.5px] font-semibold mt-0.5" style={{ color: NAVY }}>
                                        {order.order_type === "Pick Up" ? storeName : order.delivery_address || "Alamat"}
                                    </p>
                                </div>
                            </div>
                            {order.payment_method && (
                                <div className="flex items-start gap-2.5 mt-3.5 pt-3.5 border-t border-[#F4F5F9]">
                                    <CreditCard size={16} color={NAVY} className="mt-0.5 shrink-0" />
                                    <div>
                                        <p className="text-[11px] text-[#8B90A6] font-semibold uppercase tracking-wide">
                                            Metode Pembayaran
                                        </p>
                                        <p className="text-[13.5px] font-semibold mt-0.5" style={{ color: NAVY }}>
                                            {order.payment_method}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Items */}
                        <p className="text-[13px] font-semibold mt-5 mb-2.5" style={{ color: NAVY }}>
                            Item Pesanan
                        </p>
                        <div className="space-y-3">
                            {(order.order_items || []).map((item) => {
                                const details = [item.size, item.temperature, item.sugar && `Gula ${item.sugar}`, item.ice && `Es ${item.ice}`]
                                    .filter(Boolean)
                                    .join(" • ");
                                const addonsTotal = (item.order_item_addons || []).reduce((s, a) => s + a.addon_price, 0);

                                return (
                                    <div key={item.id} className="p-3.5 rounded-2xl border border-[#EEEFF5]">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="text-[13.5px] font-semibold truncate" style={{ color: NAVY }}>
                                                    {item.qty}x {item.products?.name || "Item"}
                                                </p>
                                                {details && <p className="text-[12px] text-[#8B90A6] mt-0.5">{details}</p>}
                                                {(item.order_item_addons || []).length > 0 && (
                                                    <p className="text-[12px] text-[#8B90A6] mt-0.5">
                                                        + {item.order_item_addons.map((a) => a.addon_name).join(", ")}
                                                    </p>
                                                )}
                                            </div>
                                            <span className="text-[13px] font-bold shrink-0" style={{ color: NAVY }}>
                                                {fmt((item.unit_price + addonsTotal) * item.qty)}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Summary */}
                        <p className="text-[13px] font-semibold mt-6 mb-2.5" style={{ color: NAVY }}>
                            Ringkasan Pembayaran
                        </p>
                        <div className="p-4 rounded-2xl bg-[#F8F9FD] border border-[#EEEFF5] space-y-2">
                            <div className="flex items-center justify-between text-[12.5px]">
                                <span className="text-[#8B90A6]">Subtotal</span>
                                <span style={{ color: NAVY }}>{fmt(order.subtotal)}</span>
                            </div>
                            {order.discount > 0 && (
                                <div className="flex items-center justify-between text-[12.5px]">
                                    <span className="text-[#8B90A6]">Diskon</span>
                                    <span className="text-[#1F8A4C]">-{fmt(order.discount)}</span>
                                </div>
                            )}
                            <div className="flex items-center justify-between text-[12.5px]">
                                <span className="text-[#8B90A6]">Biaya Layanan</span>
                                <span style={{ color: NAVY }}>{fmt(order.service_fee)}</span>
                            </div>
                            <div className="flex items-center justify-between pt-2 mt-1 border-t border-[#E7E8F0]">
                                <span className="text-[13.5px] font-bold" style={{ color: NAVY }}>
                                    Total
                                </span>
                                <span className="text-[15px] font-bold" style={{ color: NAVY }}>
                                    {fmt(order.total)}
                                </span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-6">
                            {!STATUS_DONE.includes(order.status) ? (
                                <button
                                    onClick={handleTrack}
                                    className="w-full py-3 rounded-2xl text-white text-[13.5px] font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                                    style={{ backgroundColor: NAVY }}
                                >
                                    Track Order <ArrowRight size={15} />
                                </button>
                            ) : order.status === "Completed" ? (
                                <button
                                    onClick={() => nav("menu")}
                                    className="w-full py-3 rounded-2xl bg-[#F4F5F9] text-[13.5px] font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                                    style={{ color: NAVY }}
                                >
                                    <RotateCcw size={15} /> Order Again
                                </button>
                            ) : null}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};