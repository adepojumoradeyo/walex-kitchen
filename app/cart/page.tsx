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
    .map(([cartKey, quantity]) => {
      const [id, variantId = "default"] = cartKey.split(":");

      const item = menuItems.find((item) => item.id === Number(id));

      if (!item) return null;

      const variant = item.variants?.find((v) => v.id === variantId);

      const unitPrice = variant ? variant.price : getPrice(item.price);

      return {
        ...item,
        quantity,
        variantLabel: variant?.label,
        unitPrice,
        cartKey,
      };
    })
    .filter((item) => item !== null);

  return (
    <main className="min-h-screen bg-black text-white max-w-4xl mx-auto px-5 py-10">
      <Link href="/" className="text-yellow-500 hover:underline">
        ← Back to Menu
      </Link>

      <h1 className="text-3xl font-bold my-6 text-yellow-500">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl mb-4 text-gray-300">Your cart is empty.</p>

          <Link
            href="/"
            className="inline-block bg-yellow-600 hover:bg-yellow-700 text-white px-5 py-3 rounded-lg"
          >
            Browse Menu
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-5">
            {cartItems.map((item) => (
              <div
                key={item.cartKey}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-orange-950 pb-5"
              >
                <div>
                  <h2 className="font-semibold text-lg text-gray-50">
                    {item.name}
                  </h2>

                  {item.variantLabel && (
                    <p className="text-sm text-yellow-500 mt-1">
                      Size: {item.variantLabel}
                    </p>
                  )}

                  <p className="text-gray-300 mt-1">
                    ₦{item.unitPrice.toLocaleString("en-NG")} each
                  </p>

                  <p className="font-medium text-white mt-2">
                    Subtotal: ₦
                    {(item.unitPrice * item.quantity).toLocaleString("en-NG")}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(item.cartKey, item.quantity - 1)
                    }
                    className="w-9 h-9 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-40"
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    -
                  </button>

                  <span className="font-bold text-lg w-6 text-center">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(item.cartKey, item.quantity + 1)
                    }
                    className="w-9 h-9 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-gray-950 border border-orange-950 rounded-xl p-5">
            <p className="text-gray-300">Total items: {totalItems}</p>

            <h2 className="text-2xl font-bold text-yellow-500 my-4">
              Total: ₦{totalPrice.toLocaleString("en-NG")}
            </h2>

            <WhatsAppOrderButton
              phoneNumber="2348060072118"
              message={orderMessage}
              onOrder={clearCart}
            />
          </div>
        </>
      )}
    </main>
  );
}
