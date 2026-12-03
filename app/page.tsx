"use client";

import MenuItem from "./components/MenuItem";
import { menuItems } from "./data/menu";
import Image from "next/image";
import { useCart } from "./context/CartContext";
import Link from "next/link";

export default function Home() {
  const { selectedItems, updateQuantity, totalItems } = useCart();

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-5 sm:px-8 lg:px-12 py-5">
        <Link href="/" className="text-2xl font-bold text-red-100">
          Walex Kitchen<span className="text-yellow-600">.</span>
        </Link>

        <Link
          href="/cart"
          className="fixed bottom-6 right-5 z-50 flex items-center gap-3
  bg-yellow-600 hover:bg-yellow-700 text-gray-950
  font-bold px-6 py-4 rounded-full shadow-2xl
  transition-all duration-300 hover:scale-105"
        >
          <span className="text-xl">🛒</span>
          <span>View Cart</span>
          <span
            className="bg-red-700 text-white text-sm
  w-7 h-7 flex items-center justify-center rounded-full"
          >
            {totalItems}
          </span>
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          <div className="text-center md:text-left">
            <span className="text-sm font-semibold uppercase tracking-widest text-yellow-700">
              Welcome To
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-100 leading-tight mt-3 mb-5">
              Walex Kitchen
            </h1>

            <p className="text-white text-base sm:text-lg max-w-lg mx-auto md:mx-0 mt-3">
              Delicious Nigerian meals, freshly prepared with love. Enjoy the
              taste of home with every bite!
            </p>

            <Link
              href="#menu"
              className="inline-block bg-yellow-600 hover:bg-yellow-700 text-white font-semibold px-7 py-3 rounded-lg transition duration-300 mt-4"
            >
              Explore Our Menu
            </Link>
          </div>

          <div className="relative w-full max-w-md mx-auto md:max-w-none">
            <div className="relative aspect-square sm:aspect-[5/4] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/jollofrice.jpg"
                alt="Delicious Nigerian jollof rice"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-4 left-4 sm:left-8 bg-yellow-600 text-white px-5 py-3 rounded-xl shadow-lg">
              <p className="font-semibold text-sm">Freshly Prepared</p>
              <p className="text-xs">Made with love!</p>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Section */}
      <section id="menu" className="px-5 sm:px-8 lg:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-yellow-700 text-sm font-semibold uppercase tracking-widest">
              Good Food, Great Taste
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-red-100 mt-2">
              Our Menu
            </h2>

            <div className="w-16 h-1 bg-yellow-600 mx-auto mt-4 rounded-full" />

            <p className="text-white mt-4 max-w-xl mx-auto">
              Explore our delicious selection of freshly prepared meals and find
              something you will love.
            </p>
          </div>

          {/* Menu Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {menuItems.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                quantity={selectedItems[item.id] || 0}
                onQuantityChange={(qty) => updateQuantity(item.id, qty)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="mt-20 bg-yellow-800 text-gray-200
  rounded-t-[3rem] px-6 py-12"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-yellow-500 mb-3">
            Walex Kitchen
          </h2>

          <p className="text-sm text-gray-300 mb-6">
            Delicious Nigerian meals, freshly prepared with love.
          </p>

          <div className="border-t border-orange-900 pt-6">
            <p className="text-sm text-gray-300">Designed & Developed by</p>

            <p className="text-lg font-bold text-yellow-500 mt-1">
              Adepoju A. M.
            </p>

            <p className="text-xs text-gray-400 mt-4">
              © {new Date().getFullYear()} Walex Kitchen. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
