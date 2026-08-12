import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { User, Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabaseClient";
import type { SavedAddress, PaymentMethodItem, NotifSettings, PendingAction } from "../types";
import { useAppState } from "./AppStateContext";

type AuthContextType = {
  user: User | null;
  session: Session | null;
  isGuest: boolean;
  setIsGuest: (g: boolean) => void;
  pendingAction: PendingAction;
  setPendingAction: (action: PendingAction) => void;
  requireAuth: (action: PendingAction, callback?: () => void) => boolean;
  completeAuth: () => void;
  logout: () => Promise<void>;

  profileName: string;
  setProfileName: (n: string) => void;
  profileEmail: string;
  setProfileEmail: (e: string) => void;
  profilePhone: string;
  setProfilePhone: (p: string) => void;
  profileGender: "Male" | "Female";
  setProfileGender: (g: "Male" | "Female") => void;
  updateProfile: (data: { full_name?: string; phone?: string; gender?: "Male" | "Female" }) => Promise<boolean>;

  savedAddresses: SavedAddress[];
  addAddress: (addr: Omit<SavedAddress, "id">) => void;
  deleteAddress: (id: string | number) => void;
  setDefaultAddress: (id: string | number) => void;

  paymentMethodsList: PaymentMethodItem[];
  addPaymentMethod: (pm: Omit<PaymentMethodItem, "id">) => void;
  deletePaymentMethod: (id: string | number) => void;
  setDefaultPaymentMethod: (id: string | number) => void;

  notifSettings: NotifSettings;
  toggleNotifSetting: (key: keyof NotifSettings) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { nav, setScreen } = useAppState();

  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isGuest, setIsGuest] = useState(true);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);

  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileGender, setProfileGender] = useState<"Male" | "Female">("Male");

  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);

  const [paymentMethodsList, setPaymentMethodsList] = useState<PaymentMethodItem[]>([]);

  const [notifSettings, setNotifSettings] = useState<NotifSettings>({
    orderUpdates: true,
    promotions: true,
    rewards: true,
    appUpdates: false,
  });

  const fetchProfile = useCallback(async (userId: string, email: string, metaName?: string) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .maybeSingle();

      if (error) {
        console.error("Error fetching profile:", error);
      }

      setProfileEmail(email);
      if (data) {
        setProfileName(data.full_name || metaName || "User");
        setProfilePhone(data.phone || "");
        setProfileGender((data.gender as "Male" | "Female") || "Male");
      } else {
        setProfileName(metaName || "User");
      }
    } catch (err) {
      console.error("Exception fetching profile:", err);
    }
  }, []);

  const fetchAddresses = useCallback(async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("addresses")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Error fetching addresses:", error);
        return;
      }

      if (data) {
        setSavedAddresses(
          data.map((a: any) => ({
            id: a.id,
            label: a.label,
            recipient: a.recipient || "",
            address: a.full_address,
            isDefault: a.is_default,
          }))
        );
      }
    } catch (err) {
      console.error("Exception fetching addresses:", err);
    }
  }, []);

  const fetchPaymentMethods = useCallback(async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("payment_methods")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Error fetching payment methods:", error);
        return;
      }

      if (data) {
        setPaymentMethodsList(
          data.map((p: any) => ({
            id: p.id,
            type: p.type,
            name: p.display_name,
            detail: p.masked_detail || "",
            isDefault: p.is_default,
          }))
        );
      }
    } catch (err) {
      console.error("Exception fetching payment methods:", err);
    }
  }, []);

  useEffect(() => {
    // Initial session check
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setSession(session);
      setUser(currentUser);
      setIsGuest(!session);

      if (currentUser) {
        fetchProfile(currentUser.id, currentUser.email || "", currentUser.user_metadata?.full_name);
        fetchAddresses(currentUser.id);
        fetchPaymentMethods(currentUser.id);
      } else {
        setProfileName("");
        setProfileEmail("");
        setProfilePhone("");
        setSavedAddresses([]);
        setPaymentMethodsList([]);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      setIsGuest(!session);

      if (currentUser) {
        fetchProfile(currentUser.id, currentUser.email || "", currentUser.user_metadata?.full_name);
        fetchAddresses(currentUser.id);
        fetchPaymentMethods(currentUser.id);
      } else {
        setProfileName("");
        setProfileEmail("");
        setProfilePhone("");
        setSavedAddresses([]);
        setPaymentMethodsList([]);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [fetchProfile, fetchAddresses, fetchPaymentMethods]);

  const updateProfile = async (data: { full_name?: string; phone?: string; gender?: "Male" | "Female" }) => {
    if (!user) return false;
    try {
      const updates: { full_name?: string; phone?: string; gender?: string } = {};
      if (data.full_name !== undefined) updates.full_name = data.full_name;
      if (data.phone !== undefined) updates.phone = data.phone;
      if (data.gender !== undefined) updates.gender = data.gender;

      const { error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", user.id);

      if (error) {
        console.error("Error updating profile:", error);
        return false;
      }

      if (data.full_name !== undefined) setProfileName(data.full_name);
      if (data.phone !== undefined) setProfilePhone(data.phone);
      if (data.gender !== undefined) setProfileGender(data.gender);
      return true;
    } catch (err) {
      console.error("Exception updating profile:", err);
      return false;
    }
  };

  const requireAuth = (action: PendingAction, callback?: () => void): boolean => {
    if (isGuest) {
      setPendingAction(action);
      nav("login");
      return false;
    }
    if (callback) callback();
    return true;
  };

  const completeAuth = () => {
    setIsGuest(false);
    const action = pendingAction;
    setPendingAction(null);

    if (action) {
      if (action.type === "checkout") {
        setScreen("checkout");
      } else if (action.type === "favorite") {
        setScreen("home");
      } else if (action.type === "redeem" || action.type === "buyVoucherPack") {
        setScreen("rewards");
      } else {
        setScreen("home");
      }
    } else {
      setScreen("home");
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error("Sign out error:", err);
    }
    setIsGuest(true);
    setSession(null);
    setUser(null);
    setProfileName("");
    setProfileEmail("");
    setProfilePhone("");
    setSavedAddresses([]);
    setPaymentMethodsList([]);
    setScreen("home");
  };

  const addAddress = async (addr: Omit<SavedAddress, "id">) => {
    if (!user) return;
    try {
      if (addr.isDefault) {
        await supabase
          .from("addresses")
          .update({ is_default: false })
          .eq("user_id", user.id);
      }

      const { error } = await supabase.from("addresses").insert({
        user_id: user.id,
        label: addr.label,
        recipient: addr.recipient,
        full_address: addr.address,
        is_default: addr.isDefault,
      });

      if (error) {
        console.error("Error adding address:", error);
        return;
      }

      fetchAddresses(user.id);
    } catch (err) {
      console.error("Exception adding address:", err);
    }
  };

  const deleteAddress = async (id: string | number) => {
    if (!user) return;
    try {
      const { error } = await supabase
        .from("addresses")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) {
        console.error("Error deleting address:", error);
        return;
      }

      fetchAddresses(user.id);
    } catch (err) {
      console.error("Exception deleting address:", err);
    }
  };

  const setDefaultAddress = async (id: string | number) => {
    if (!user) return;
    try {
      await supabase
        .from("addresses")
        .update({ is_default: false })
        .eq("user_id", user.id);

      const { error } = await supabase
        .from("addresses")
        .update({ is_default: true })
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) {
        console.error("Error setting default address:", error);
        return;
      }

      fetchAddresses(user.id);
    } catch (err) {
      console.error("Exception setting default address:", err);
    }
  };

  const addPaymentMethod = async (pm: Omit<PaymentMethodItem, "id">) => {
    if (!user) return;
    try {
      if (pm.isDefault) {
        await supabase
          .from("payment_methods")
          .update({ is_default: false })
          .eq("user_id", user.id);
      }

      const { error } = await supabase.from("payment_methods").insert({
        user_id: user.id,
        type: pm.type,
        display_name: pm.name,
        masked_detail: pm.detail,
        is_default: pm.isDefault,
      });

      if (error) {
        console.error("Error adding payment method:", error);
        return;
      }

      fetchPaymentMethods(user.id);
    } catch (err) {
      console.error("Exception adding payment method:", err);
    }
  };

  const deletePaymentMethod = async (id: string | number) => {
    if (!user) return;
    try {
      const { error } = await supabase
        .from("payment_methods")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) {
        console.error("Error deleting payment method:", error);
        return;
      }

      fetchPaymentMethods(user.id);
    } catch (err) {
      console.error("Exception deleting payment method:", err);
    }
  };

  const setDefaultPaymentMethod = async (id: string | number) => {
    if (!user) return;
    try {
      await supabase
        .from("payment_methods")
        .update({ is_default: false })
        .eq("user_id", user.id);

      const { error } = await supabase
        .from("payment_methods")
        .update({ is_default: true })
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) {
        console.error("Error setting default payment method:", error);
        return;
      }

      fetchPaymentMethods(user.id);
    } catch (err) {
      console.error("Exception setting default payment method:", err);
    }
  };

  const toggleNotifSetting = (key: keyof NotifSettings) => {
    setNotifSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isGuest,
        setIsGuest,
        pendingAction,
        setPendingAction,
        requireAuth,
        completeAuth,
        logout,
        profileName,
        setProfileName,
        profileEmail,
        setProfileEmail,
        profilePhone,
        setProfilePhone,
        profileGender,
        setProfileGender,
        updateProfile,
        savedAddresses,
        addAddress,
        deleteAddress,
        setDefaultAddress,
        paymentMethodsList,
        addPaymentMethod,
        deletePaymentMethod,
        setDefaultPaymentMethod,
        notifSettings,
        toggleNotifSetting,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};


