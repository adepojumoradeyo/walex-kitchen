"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { menuItems } from "../data/menu";

type SelectedItems = Record<string, number>;

type CartContextType = {
  selectedItems: SelectedItems;
  updateQuantity: (cartKey: string, quantity: number) => void;
  totalItems: number;
  totalPrice: number;
  orderMessage: string;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function getPrice(price: string | number): number {
  if (typeof price === "number") return price;
  return Number(price.replace(/[^\d.]/g, ""));
}

export function getCartKey(itemId: number, variantId?: string) {
  return variantId ? `${itemId}:${variantId}` : String(itemId);
}

const getItemPrice = (itemId: number, variantId: string) => {
  const item = menuItems.find((item) => item.id === itemId);
  if (!item) return 0;

  const variant = item.variants?.find((v) => v.id === variantId);

  return variant ? variant.price : getPrice(item.price);
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [selectedItems, setSelectedItems] = useState<SelectedItems>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("walex-cart");

    if (savedCart) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedItems(JSON.parse(savedCart));
      } catch {
        localStorage.removeItem("walex-cart");
      }
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("walex-cart", JSON.stringify(selectedItems));
    }
  }, [selectedItems, hydrated]);

  const updateQuantity = (cartKey: string, quantity: number) => {
    setSelectedItems((prev) => {
      const updated = { ...prev };

      if (quantity <= 0) {
        delete updated[cartKey];
      } else {
        updated[cartKey] = quantity;
      }

      return updated;
    });
  };

  const totalItems = Object.values(selectedItems).reduce(
    (total, quantity) => total + quantity,
    0,
  );

  const totalPrice = Object.entries(selectedItems).reduce(
    (total, [cartKey, quantity]) => {
      const [id, variantId = "default"] = cartKey.split(":");

      return total + getItemPrice(Number(id), variantId) * quantity;
    },
    0,
  );

  let orderMessage = "Hello! I want to order:\n";

  for (const [cartKey, quantity] of Object.entries(selectedItems)) {
    const [id, variantId = "default"] = cartKey.split(":");

    const item = menuItems.find((item) => item.id === Number(id));

    if (item) {
      const variant = item.variants?.find((v) => v.id === variantId);

      const price = getItemPrice(item.id, variantId);

      orderMessage += `- ${item.name}${variant ? ` (${variant.label})` : ""} x${quantity} - ₦${(price * quantity).toLocaleString("en-NG")}\n`;
    }
  }

  orderMessage += `\nTotal: ₦${totalPrice.toLocaleString("en-NG")}`;

  const clearCart = () => {
    setSelectedItems({});
    localStorage.removeItem("walex-cart");
  };

  return (
    <CartContext.Provider
      value={{
        selectedItems,
        updateQuantity,
        totalItems,
        totalPrice,
        orderMessage,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
