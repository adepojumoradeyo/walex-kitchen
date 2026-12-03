"use client";

import Link from "next/link";
import { menuItems } from "../data/menu";
import { useCart, getPrice } from "../context/CartContext";
import WhatsAppOrderButton from "../components/WhatsAppOrderButton";

export default function CartPage() {
  const {
    selectedItems,
    updateQuantity,
    totalItems,
    totalPrice,
    orderMessage,
    clearCart,
  } = useCart();

  const cartItems = Object.entries(selectedItems)
    .map(([id, quantity]) => {
      const item = menuItems.find((item) => String(item.id) === String(id));

      return item ? { ...item, quantity } : null;
    })
    .filter((item) => item !== null);

  return (
    <main className="max-w-4xl mx-auto px-5 py-10">
      <Link href="/" className="text-yellow-600 hover:underline">
        ← Back to Menu
      </Link>

      <h1 className="text-3xl font-bold my-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl mb-4">Your cart is empty.</p>

          <Link
            href="/"
            className="bg-yellow-600 text-white px-5 py-3 rounded-lg"
          >
            Browse Menu
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-5">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 border-b pb-5"
              >
                <div>
                  <h2 className="font-semibold text-lg">{item.name}</h2>

                  <p className="text-gray">
                    ₦{getPrice(item.price).toLocaleString("en-NG")}
                  </p>

                  <p className="font-medium mt-2">
                    Subtotal: ₦
                    {(getPrice(item.price) * item.quantity).toLocaleString(
                      "en-NG",
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="border rounded px-3 py-1"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="border rounded px-3 py-1"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <p className="text-gray-500">Total items: {totalItems}</p>

            <h2 className="text-2xl font-bold my-4">
              Total: ₦{totalPrice.toLocaleString("en-NG")}
            </h2>

            <WhatsAppOrderButton
              phoneNumber="2348101831693"
              message={orderMessage}
              onOrder={clearCart}
            />
          </div>
        </>
      )}
    </main>
  );
}
