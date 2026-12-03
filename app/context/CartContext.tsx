"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { menuItems } from "../data/menu";

export function getPrice(price: string | number): number {
  if (typeof price === "number") return price;

  return Number(price.replace(/[^\d.]/g, ""));
}

type SelectedItems = {
  [key: number]: number;
};

type CartContextType = {
  selectedItems: SelectedItems;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  orderMessage: string;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [selectedItems, setSelectedItems] = useState<SelectedItems>({});
  const [hydrated, setHydrated] = useState(false);

  // Load saved cart when the page opens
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

  // Save cart whenever it changes
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("walex-cart", JSON.stringify(selectedItems));
    }
  }, [selectedItems, hydrated]);

  const updateQuantity = (id: number, quantity: number) => {
    setSelectedItems((prev) => {
      const updated = { ...prev };

      if (quantity <= 0) {
        delete updated[id];
      } else {
        updated[id] = quantity;
      }

      return updated;
    });
  };

  const totalItems = Object.values(selectedItems).reduce(
    (total, quantity) => total + quantity,
    0,
  );

  const totalPrice = Object.entries(selectedItems).reduce(
    (total, [id, quantity]) => {
      const item = menuItems.find((item) => item.id === Number(id));

      return total + (item ? getPrice(item.price) * quantity : 0);
    },
    0,
  );

  let orderMessage = "Hello! I want to order:\n";

  for (const [id, quantity] of Object.entries(selectedItems)) {
    const item = menuItems.find((item) => item.id === Number(id));

    if (item) {
      orderMessage += `- ${item.name} x${quantity}\n`;
    }
  }

  orderMessage += `\nTotal: ₦${totalPrice.toLocaleString("en-NG")}`;

  function getPrice(price: number | string): number {
    if (typeof price === "number") {
      return price;
    }

    return Number(price.replace(/[^\d.]/g, ""));
  }

  const clearCart = () => {
    setSelectedItems({});
    localStorage.removeItem("walex-cart");
  };

  return (
    <CartContext.Provider
      value={{
        selectedItems,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        orderMessage,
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
