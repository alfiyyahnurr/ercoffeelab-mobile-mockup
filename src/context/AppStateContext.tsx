import React, { createContext, useContext, useState, useEffect } from "react";
import type { Screen, Product, Outlet } from "../types";
import { fetchOutlets } from "../data/outlets";

// Placeholder tampilan saja (sebelum data outlet asli selesai di-fetch dari
// Supabase). id-nya sengaja kosong string, BUKAN "1", supaya kalau tidak
// sengaja terkirim ke query/insert Supabase, errornya jelas ketahuan alih-alih
// diam-diam gagal dengan "invalid input syntax for type uuid".
const placeholderOutlet: Outlet = {
  id: "",
  name: "Memuat outlet...",
  address: "",
  distance: "",
  open: true,
  hours: "07.00 – 22.00",
};

type AppStateContextType = {
  screen: Screen;
  history: Screen[];
  setScreen: (s: Screen) => void;
  nav: (s: Screen) => void;
  back: () => void;
  activeProduct: Product | null;
  setActiveProduct: (p: Product | null) => void;
  openProduct: (p: Product) => void;
  selectedOutlet: Outlet;
  setSelectedOutlet: (o: Outlet) => void;
  menuTab: "beverage" | "food";
  setMenuTab: (t: "beverage" | "food") => void;
  selectedCat: string;
  setSelectedCat: (c: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
};

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [screen, setScreen] = useState<Screen>("splash");
  const [history, setHistory] = useState<Screen[]>([]);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet>(placeholderOutlet);
  const [menuTab, setMenuTab] = useState<"beverage" | "food">("beverage");
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Splash screen auto-advance to onboarding after 2.2s
  useEffect(() => {
    if (screen === "splash") {
      const t = setTimeout(() => setScreen("onboarding"), 2200);
      return () => clearTimeout(t);
    }
  }, [screen]);

  // Ambil outlet asli dari Supabase begitu app dibuka, jadi selectedOutlet
  // default selalu punya id UUID valid (bukan placeholder) sebelum user
  // sempat checkout.
  useEffect(() => {
    fetchOutlets()
      .then((outlets) => {
        if (outlets.length > 0) {
          setSelectedOutlet((current) => (current.id ? current : outlets[0]));
        }
      })
      .catch((err) => console.error("Error loading default outlet:", err));
  }, []);

  const nav = (s: Screen) => {
    setHistory((h) => [...h, screen]);
    setScreen(s);
  };

  const back = () => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const copy = [...h];
      const prev = copy.pop() as Screen;
      setScreen(prev);
      return copy;
    });
  };

  const openProduct = (p: Product) => {
    setActiveProduct(p);
    nav("product");
  };

  return (
    <AppStateContext.Provider
      value={{
        screen,
        history,
        setScreen,
        nav,
        back,
        activeProduct,
        setActiveProduct,
        openProduct,
        selectedOutlet,
        setSelectedOutlet,
        menuTab,
        setMenuTab,
        selectedCat,
        setSelectedCat,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) throw new Error("useAppState must be used within AppStateProvider");
  return context;
};