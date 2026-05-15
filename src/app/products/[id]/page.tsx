"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductPage() {
  const params = useParams();
  const { addToCart } = useCart();

  const id = params.id as string;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
        <Link href="/" className="text-blue-600 underline">
          Retour à la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/" className="text-sm text-zinc-500 hover:underline mb-8 inline-block">
        ← Retour aux produits
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square relative rounded-xl overflow-hidden border">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium text-zinc-500 mb-2">{product.category}</p>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl font-semibold mb-6">{product.price} €</p>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
            {product.description}
          </p>

          <button
            onClick={() => {
              addToCart(product);
              alert("Produit ajouté au panier !");
            }}
            className="bg-black dark:bg-white dark:text-black text-white py-4 px-8 rounded-full font-bold text-lg hover:opacity-90 transition-opacity"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  );
}
