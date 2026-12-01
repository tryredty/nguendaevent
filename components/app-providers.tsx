"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/components/cart-context";
import { CartDrawer } from "@/components/cart-drawer";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
    </CartProvider>
  );
}
