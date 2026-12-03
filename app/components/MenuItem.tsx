"use client";

import Image from "next/image";
import { MenuItem as MenuItemType } from "../data/menu";

interface Props {
  item: MenuItemType;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
}

export default function MenuItem({ item, quantity, onQuantityChange }: Props) {
  return (
    <article className="flex flex-col h-full overflow-hidden rounded-2xl border border-orange-800  shadow-md hover:shadow-xl hover:border-yellow-700 transition-all duration-300">
      {/* Food Image */}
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

      {/* Food Details */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-xl font-bold text-gray-50 mb-2">{item.name}</h3>

        <p className="text-sm text-gray-300 leading-relaxed flex-1">
          {item.description}
        </p>

        {/* Price */}
        <div className="mt-4 pt-3 border-t border-orange-950">
          <p className="text-lg font-bold text-yellow-500">{item.price}</p>
        </div>

        {/* Quantity Controls */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-sm text-gray-300 font-medium">Quantity</span>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onQuantityChange(Math.max(0, quantity - 1))}
              disabled={quantity === 0}
              className="w-9 h-9 flex items-center justify-center bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
              type="button"
              aria-label={`Decrease quantity of ${item.name}`}
            >
              -
            </button>

            <span
              className="w-7 text-center text-gray-50 font-bold"
              aria-live="polite"
            >
              {quantity}
            </span>

            <button
              onClick={() => onQuantityChange(quantity + 1)}
              className="w-9 h-9 flex items-center justify-center bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition"
              type="button"
              aria-label={`Increase quantity of ${item.name}`}
            >
              +
            </button>
          </div>
        </div>

        {/* Add to Cart Feedback */}
        {quantity > 0 && (
          <p className="text-xs text-yellow-500 mt-3 text-center font-medium">
            {quantity} {quantity === 1 ? "item" : "items"} added to cart
          </p>
        )}
      </div>
    </article>
  );
}
