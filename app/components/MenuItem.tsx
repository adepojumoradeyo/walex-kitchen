"use client";

import { useState } from "react";
import Image from "next/image";
import { MenuItem as MenuItemType } from "../data/menu";
import { getCartKey } from "../context/CartContext";

interface Props {
  item: MenuItemType;
  selectedItems: Record<string, number>;
  onQuantityChange: (cartKey: string, quantity: number) => void;
}

export default function MenuItem({
  item,
  selectedItems,
  onQuantityChange,
}: Props) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    item.variants?.[0]?.id ?? "",
  );

  const selectedVariant = item.variants?.find(
    (variant) => variant.id === selectedVariantId,
  );

  const cartKey = getCartKey(item.id, selectedVariantId || undefined);
  const quantity = selectedItems[cartKey] || 0;

  const price = selectedVariant ? selectedVariant.price : item.price;

  return (
    <article className="group flex flex-col h-full overflow-hidden rounded-2xl border border-orange-950 bg-black shadow-md hover:shadow-xl hover:border-yellow-700 transition-all duration-300">
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <span className="absolute top-3 left-3 bg-yellow-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
          {item.category}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-xl font-bold text-gray-50 mb-2">{item.name}</h3>

        <p className="text-sm text-gray-300 leading-relaxed flex-1">
          {item.description}
        </p>

        {item.variants && (
          <div className="mt-4">
            <label className="block text-xs text-gray-300 mb-2">
              Choose size:
            </label>

            <select
              value={selectedVariantId}
              onChange={(e) => setSelectedVariantId(e.target.value)}
              className="w-full bg-black border-2 border-yellow-600 text-yellow-400 rounded-lg p-1 focus:outline-none focus:border-yellow-400 text-xs"
            >
              {item.variants.map((variant) => (
                <option key={variant.id} value={variant.id}>
                  {variant.label} - ₦{variant.price.toLocaleString("en-NG")}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-orange-950">
          <p className="text-lg font-bold text-yellow-500">
            {typeof price === "number"
              ? `₦${price.toLocaleString("en-NG")}`
              : price}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-sm text-gray-300 font-medium">Quantity</span>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onQuantityChange(cartKey, quantity - 1)}
              disabled={quantity === 0}
              className="w-9 h-9 flex items-center justify-center bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed"
              type="button"
            >
              -
            </button>

            <span className="w-7 text-center text-gray-50 font-bold">
              {quantity}
            </span>

            <button
              onClick={() => onQuantityChange(cartKey, quantity + 1)}
              className="w-9 h-9 flex items-center justify-center bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
              type="button"
            >
              +
            </button>
          </div>
        </div>

        {quantity > 0 && (
          <p className="text-xs text-yellow-500 mt-3 text-center font-medium">
            {quantity} {quantity === 1 ? "item" : "items"} added to cart
          </p>
        )}
      </div>
    </article>
  );
}
