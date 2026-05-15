import Image from "next/image";
import Link from "next/link";
import { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative border rounded-lg overflow-hidden bg-white dark:bg-zinc-900 transition-all hover:shadow-md">
      <div className="aspect-square relative overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-medium">{product.name}</h3>
        <p className="text-sm text-zinc-500">{product.category}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xl font-bold">{product.price} €</span>
          <Link
            href={`/products/${product.id}`}
            className="text-sm font-medium text-black dark:text-white underline-offset-4 hover:underline"
          >
            Voir détails
          </Link>
        </div>
      </div>
    </div>
  );
}
