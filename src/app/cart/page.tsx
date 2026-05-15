"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Votre panier est vide</h1>
        <p className="text-zinc-500 mb-8">Il semble que vous n'ayez pas encore ajouté de vêtements à votre panier.</p>
        <Link
          href="/"
          className="bg-black dark:bg-white dark:text-black text-white py-3 px-8 rounded-full font-bold inline-block"
        >
          Découvrir nos produits
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Votre Panier</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-4 py-4 border-b">
              <div className="relative h-24 w-24 rounded-md overflow-hidden border flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-sm text-zinc-500">{item.category}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center border rounded-md">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-red-500 hover:underline"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold">{item.price * item.quantity} €</p>
                <p className="text-xs text-zinc-500">{item.price} € / unité</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-xl h-fit">
          <h2 className="text-xl font-bold mb-4">Résumé de la commande</h2>
          <div className="flex justify-between mb-2">
            <span>Sous-total</span>
            <span>{cartTotal} €</span>
          </div>
          <div className="flex justify-between mb-4">
            <span>Livraison</span>
            <span className="text-green-600">Gratuite</span>
          </div>
          <div className="border-t pt-4 flex justify-between mb-6">
            <span className="text-lg font-bold">Total</span>
            <span className="text-lg font-bold">{cartTotal} €</span>
          </div>
          <Link
            href="/checkout"
            className="w-full bg-black dark:bg-white dark:text-black text-white py-3 rounded-full font-bold block text-center"
          >
            Passer à la caisse
          </Link>
        </div>
      </div>
    </div>
  );
}
