"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="border-b bg-white dark:bg-black sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter">
          MODE SHOP
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/" className="hover:underline">Boutique</Link>
          <Link href="/cart" className="hover:underline flex items-center gap-1">
            Panier
            {cartCount > 0 && (
              <span className="bg-black text-white dark:bg-white dark:text-black text-xs font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
