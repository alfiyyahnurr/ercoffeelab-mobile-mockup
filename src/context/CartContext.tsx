import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { CartItem, Product, ActiveOrder } from "../types";
import { useAppState } from "./AppStateContext";
import { useAuth } from "./AuthContext";
import { useToast } from "./ToastContext";
import { supabase } from "../lib/supabaseClient";

type CartContextType = {
    cart: CartItem[];
    favorites: Set<string | number>;
    promoCode: string;
    setPromoCode: (code: string) => void;
    promoApplied: boolean;
    setPromoApplied: (applied: boolean) => void;
    activeOrders: ActiveOrder[];
    points: number;
    setPoints: React.Dispatch<React.SetStateAction<number>>;

    custSize: string;
    setCustSize: (s: string) => void;
    custTemp: string;
    setCustTemp: (t: string) => void;
    custSugar: string;
    setCustSugar: (s: string) => void;
    custIce: string;
    setCustIce: (i: string) => void;
    custAddOns: string[];
    setCustAddOns: React.Dispatch<React.SetStateAction<string[]>>;
    toggleAddOn: (name: string) => void;
    custQty: number;
    setCustQty: React.Dispatch<React.SetStateAction<number>>;

    orderType: "Pick Up" | "Delivery";
    setOrderType: (t: "Pick Up" | "Delivery") => void;
    deliveryAddress: string;
    setDeliveryAddress: (addr: string) => void;
    paymentMethod: string;
    setPaymentMethod: (pm: string) => void;
    lastOrderNo: string;
    setLastOrderNo: (no: string) => void;
    viewOrderNo: string;
    setViewOrderNo: (no: string) => void;
    trackStep: number;
    setTrackStep: React.Dispatch<React.SetStateAction<number>>;

    cartCount: number;
    subtotal: number;
    discount: number;
    serviceFee: number;
    total: number;

    unitPriceFor: (p: Product) => number;
    addToCart: (p: Product) => void;
    quickAddToCart: (p: Product) => void;
    removeFromCart: (cartId: string) => void;
    changeQty: (cartId: string, delta: number) => void;
    toggleFavorite: (id: string | number) => void;
    placeOrder: () => Promise<void>;
    resetCustomization: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { nav, selectedOutlet } = useAppState();
    const { user, requireAuth } = useAuth();
    const { showToast } = useToast();

    const [cart, setCart] = useState<CartItem[]>([]);
    const [favorites, setFavorites] = useState<Set<string | number>>(new Set());
    const [promoCode, setPromoCode] = useState("");
    const [promoApplied, setPromoApplied] = useState(false);
    const [points, setPoints] = useState(0);
    const [activeOrders, setActiveOrders] = useState<ActiveOrder[]>([]);

    const [custSize, setCustSize] = useState("Regular");
    const [custTemp, setCustTemp] = useState("Iced");
    const [custSugar, setCustSugar] = useState("Normal");
    const [custIce, setCustIce] = useState("Normal");
    const [custAddOns, setCustAddOns] = useState<string[]>([]);
    const [custQty, setCustQty] = useState(1);

    const [orderType, setOrderType] = useState<"Pick Up" | "Delivery">("Pick Up");
    const [deliveryAddress, setDeliveryAddress] = useState("Jl. Melati No. 21, Bandung");
    const [paymentMethod, setPaymentMethod] = useState("QRIS");
    const [lastOrderNo, setLastOrderNo] = useState("");
    const [viewOrderNo, setViewOrderNo] = useState("");
    const [trackStep, setTrackStep] = useState(1);

    // Fetch favorites from Supabase
    const fetchFavorites = useCallback(async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from("favorites")
                .select("product_id")
                .eq("user_id", userId);

            if (error) {
                console.error("Error fetching favorites:", error);
                return;
            }

            if (data) {
                setFavorites(new Set(data.map((f: any) => f.product_id)));
            }
        } catch (err) {
            console.error("Exception fetching favorites:", err);
        }
    }, []);

    // Fetch points from loyalty_accounts
    const fetchLoyaltyPoints = useCallback(async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from("loyalty_accounts")
                .select("points")
                .eq("user_id", userId)
                .maybeSingle();

            if (error) {
                console.error("Error fetching loyalty points:", error);
                return;
            }

            if (data) {
                setPoints(data.points || 0);
            } else {
                setPoints(0);
            }
        } catch (err) {
            console.error("Exception fetching loyalty points:", err);
        }
    }, []);

    useEffect(() => {
        if (user) {
            fetchFavorites(user.id);
            fetchLoyaltyPoints(user.id);
        } else {
            setFavorites(new Set());
            setPoints(0);
        }
    }, [user, fetchFavorites, fetchLoyaltyPoints]);

    const toggleAddOn = (name: string) => {
        setCustAddOns((prev) => (prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name]));
    };

    const resetCustomization = () => {
        setCustSize("Regular");
        setCustTemp("Iced");
        setCustSugar("Normal");
        setCustIce("Normal");
        setCustAddOns([]);
        setCustQty(1);
    };

    const unitPriceFor = (p: Product) => {
        let price = p.price;
        if (p.type === "beverage" && custSize === "Large") price += 5000;
        if (custAddOns.includes("Extra Shot")) price += 8000;
        if (custAddOns.includes("Extra Milk")) price += 6000;
        return price;
    };

    const addToCart = (p: Product) => {
        const item: CartItem = {
            cartId: `${p.id}-${Date.now()}`,
            productId: p.id,
            product: p,
            qty: custQty,
            size: p.type === "beverage" ? custSize : undefined,
            temperature: p.type === "beverage" ? custTemp : undefined,
            sugar: p.type === "beverage" ? custSugar : undefined,
            ice: p.type === "beverage" && custTemp === "Iced" ? custIce : undefined,
            addOns: custAddOns,
            unitPrice: unitPriceFor(p),
        };
        setCart((c) => [...c, item]);
        showToast("Ditambahkan ke keranjang");
        nav("cart");
    };

    const quickAddToCart = (p: Product) => {
        const item: CartItem = {
            cartId: `${p.id}-${Date.now()}`,
            productId: p.id,
            product: p,
            qty: 1,
            size: p.type === "beverage" ? "Regular" : undefined,
            temperature: p.type === "beverage" ? "Iced" : undefined,
            sugar: p.type === "beverage" ? "Normal" : undefined,
            ice: p.type === "beverage" ? "Normal" : undefined,
            addOns: [],
            unitPrice: p.price,
        };
        setCart((c) => [...c, item]);
        showToast("Ditambahkan ke keranjang");
    };

    const removeFromCart = (cartId: string) => setCart((c) => c.filter((i) => i.cartId !== cartId));

    const changeQty = (cartId: string, delta: number) =>
        setCart((c) => c.map((i) => (i.cartId === cartId ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));

    const toggleFavorite = async (id: string | number) => {
        if (!user) {
            requireAuth({ type: "favorite", productId: id });
            return;
        }

        const productId = String(id);
        const isFav = favorites.has(id) || favorites.has(productId);

        setFavorites((prev) => {
            const next = new Set(prev);
            if (isFav) {
                next.delete(id);
                next.delete(productId);
            } else {
                next.add(productId);
            }
            return next;
        });

        try {
            if (isFav) {
                const { error } = await supabase
                    .from("favorites")
                    .delete()
                    .eq("user_id", user.id)
                    .eq("product_id", productId);

                if (error) {
                    console.error("Error deleting favorite:", error);
                    showToast("Gagal menghapus favorit");
                } else {
                    showToast("Dihapus dari favorit");
                }
            } else {
                const { error } = await supabase
                    .from("favorites")
                    .insert({
                        user_id: user.id,
                        product_id: productId,
                    });

                if (error) {
                    console.error("Error adding favorite:", error);
                    showToast("Gagal menambah favorit");
                } else {
                    showToast("Ditambahkan ke favorit");
                }
            }
        } catch (err) {
            console.error("Exception toggling favorite:", err);
        }
    };

    const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
    const serviceFee = cart.length > 0 ? 2000 : 0;
    const total = subtotal - discount + serviceFee;

    const placeOrder = async () => {
        if (!user) {
            requireAuth({ type: "checkout" });
            return;
        }

        if (cart.length === 0) {
            showToast("Keranjang belanja kosong");
            return;
        }

        if (orderType === "Pick Up" && !selectedOutlet.id) {
            showToast("Pilih outlet terlebih dahulu");
            return;
        }

        const orderNo = `ERCL-${Math.floor(100000 + Math.random() * 899999)}`;

        try {
            // a. Insert order to public.orders
            const { data: orderData, error: orderError } = await supabase
                .from("orders")
                .insert({
                    user_id: user.id,
                    outlet_id: orderType === "Pick Up" ? selectedOutlet.id : null,
                    order_number: orderNo,
                    order_type: orderType,
                    delivery_address: orderType === "Delivery" ? deliveryAddress : null,
                    payment_method: paymentMethod,
                    subtotal,
                    discount,
                    service_fee: serviceFee,
                    total,
                    status: "Order Received",
                })
                .select()
                .single();

            if (orderError || !orderData) {
                throw new Error(orderError?.message || "Gagal membuat pesanan di database");
            }

            const newOrderId = orderData.id;

            // b. Insert items to public.order_items
            for (const item of cart) {
                const { data: itemData, error: itemError } = await supabase
                    .from("order_items")
                    .insert({
                        order_id: newOrderId,
                        product_id: item.productId,
                        qty: item.qty,
                        size: item.size || null,
                        temperature: item.temperature || null,
                        sugar: item.sugar || null,
                        ice: item.ice || null,
                        unit_price: item.unitPrice,
                    })
                    .select()
                    .single();

                if (itemError || !itemData) {
                    throw new Error(itemError?.message || "Gagal membuat item pesanan");
                }

                // c. Insert add-ons to public.order_item_addons
                if (item.addOns && item.addOns.length > 0) {
                    for (const addonName of item.addOns) {
                        const addonPrice = addonName === "Extra Shot" ? 8000 : 6000;
                        const { error: addonError } = await supabase
                            .from("order_item_addons")
                            .insert({
                                order_item_id: itemData.id,
                                addon_name: addonName,
                                addon_price: addonPrice,
                            });

                        if (addonError) {
                            console.error("Error inserting order item addon:", addonError);
                        }
                    }
                }
            }

            // d. Insert status log to public.order_status_logs
            const { error: logError } = await supabase
                .from("order_status_logs")
                .insert({
                    order_id: newOrderId,
                    status: "Order Received",
                });

            if (logError) {
                console.error("Error inserting order status log:", logError);
            }

            // e. Update loyalty points
            const earnedPoints = Math.round(total / 5000);
            let accountId: string | null = null;
            let currentPoints = 0;

            const { data: existingAccount } = await supabase
                .from("loyalty_accounts")
                .select("*")
                .eq("user_id", user.id)
                .maybeSingle();

            if (existingAccount) {
                accountId = existingAccount.id;
                currentPoints = existingAccount.points || 0;
            } else {
                const { data: newAccount, error: accErr } = await supabase
                    .from("loyalty_accounts")
                    .insert({
                        user_id: user.id,
                        points: 0,
                        member_level: "Bronze",
                    })
                    .select()
                    .single();

                if (!accErr && newAccount) {
                    accountId = newAccount.id;
                    currentPoints = 0;
                }
            }

            if (accountId) {
                const newTotalPoints = currentPoints + earnedPoints;

                await supabase.from("point_transactions").insert({
                    loyalty_account_id: accountId,
                    order_id: newOrderId,
                    points_change: earnedPoints,
                    reason: "order",
                });

                await supabase
                    .from("loyalty_accounts")
                    .update({ points: newTotalPoints })
                    .eq("id", accountId);

                setPoints(newTotalPoints);
            }

            // f. Success: clear cart & navigate
            setLastOrderNo(orderNo);
            const storeName = orderType === "Pick Up" ? selectedOutlet.name : `Delivery — ${deliveryAddress}`;
            const itemsCount = `${cart.length} item${cart.length > 1 ? "s" : ""}`;

            setActiveOrders((prev) => [
                { id: orderNo, store: storeName, items: itemsCount, total, eta: "10 minutes" },
                ...prev,
            ]);

            setCart([]);
            setPromoApplied(false);
            setPromoCode("");
            setTrackStep(1);
            showToast("Pesanan berhasil dibuat!");
            nav("success");
        } catch (err: any) {
            console.error("Error placing order:", err);
            showToast(err.message || "Gagal membuat pesanan. Silakan coba lagi.");
        }
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                favorites,
                promoCode,
                setPromoCode,
                promoApplied,
                setPromoApplied,
                activeOrders,
                points,
                setPoints,
                custSize,
                setCustSize,
                custTemp,
                setCustTemp,
                custSugar,
                setCustSugar,
                custIce,
                setCustIce,
                custAddOns,
                setCustAddOns,
                toggleAddOn,
                custQty,
                setCustQty,
                orderType,
                setOrderType,
                deliveryAddress,
                setDeliveryAddress,
                paymentMethod,
                setPaymentMethod,
                lastOrderNo,
                setLastOrderNo,
                viewOrderNo,
                setViewOrderNo,
                trackStep,
                setTrackStep,
                cartCount,
                subtotal,
                discount,
                serviceFee,
                total,
                unitPriceFor,
                addToCart,
                quickAddToCart,
                removeFromCart,
                changeQty,
                toggleFavorite,
                placeOrder,
                resetCustomization,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within CartProvider");
    return context;
};