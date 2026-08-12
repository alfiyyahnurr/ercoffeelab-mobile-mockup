import React from "react";
import { AppStateProvider } from "./AppStateContext";
import { AuthProvider } from "./AuthContext";
import { ToastProvider } from "./ToastContext";
import { CartProvider } from "./CartContext";

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AppStateProvider>
      <AuthProvider>
        <ToastProvider>
          <CartProvider>{children}</CartProvider>
        </ToastProvider>
      </AuthProvider>
    </AppStateProvider>
  );
};
