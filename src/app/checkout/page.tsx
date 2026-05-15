"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    clearCart();
  };

  if (isOrdered) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Merci pour votre commande !</h1>
        <p className="text-zinc-500 mb-8">Votre commande a été reçue et est en cours de traitement.</p>
        <Link
          href="/"
          className="bg-black dark:bg-white dark:text-black text-white py-3 px-8 rounded-full font-bold inline-block"
        >
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Votre panier est vide</h1>
        <Link href="/" className="text-blue-600 underline">
          Retour à la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Paiement</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-bold mb-6">Informations de livraison</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Prénom</label>
                <input
                  required
                  type="text"
                  className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="Jean"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Nom</label>
                <input
                  required
                  type="text"
                  className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="Dupont"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Adresse</label>
              <input
                required
                type="text"
                className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                placeholder="123 Rue de la Mode"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Ville</label>
                <input
                  required
                  type="text"
                  className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="Paris"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Code Postal</label>
                <input
                  required
                  type="text"
                  className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="75001"
                />
              </div>
            </div>
            <div className="pt-6">
              <h2 className="text-xl font-bold mb-6">Paiement</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Numéro de carte</label>
                  <input
                    required
                    type="text"
                    className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                    placeholder="0000 0000 0000 0000"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date d'expiration</label>
                    <input
                      required
                      type="text"
                      className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">CVC</label>
                    <input
                      required
                      type="text"
                      className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-black dark:bg-white dark:text-black text-white py-4 rounded-full font-bold mt-8"
            >
              Payer {cartTotal} €
            </button>
          </form>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-6">Votre commande</h2>
          <div className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-xl space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-zinc-500">Qté: {item.quantity}</p>
                </div>
                <p className="font-medium">{item.price * item.quantity} €</p>
              </div>
            ))}
            <div className="border-t pt-4 flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">{cartTotal} €</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
