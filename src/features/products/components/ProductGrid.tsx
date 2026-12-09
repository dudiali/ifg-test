"use client";

import type { Product } from "@/types/product";
import Image from "next/image";

interface ProductGridProps {
  products: Product[];
  onUpdate: (id: number, stock: number) => void;
  onDelete: (id: number) => void;
  isMutating: boolean;
}

export default function ProductGrid({
  products,
  onUpdate,
  onDelete,
  isMutating,
}: ProductGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <article
          key={product.id}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
        >
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={100}
            height={44}
            className="h-44 w-full bg-gray-50 object-contain p-4"
          />

          <div className="space-y-3 p-4">
            <div>
              <p className="text-xs capitalize text-gray-500">
                {product.category}
              </p>
              <h3 className="mt-1 line-clamp-2 font-semibold text-gray-900">
                {product.title}
              </h3>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-sm text-gray-500">
                ★ {product.rating.toFixed(1)}
              </span>
            </div>

            <p className="text-sm text-gray-600">
              Stock: {product.stock} units
            </p>

            <div className="flex gap-2 border-t border-gray-100 pt-3">
              <button
                type="button"
                disabled={isMutating || product.stock <= 0}
                onClick={() => onUpdate(product.id, product.stock - 1)}
                className="flex-1 rounded-lg border border-gray-300 py-2 text-sm hover:bg-gray-50 disabled:opacity-40"
              >
                − Stock
              </button>

              <button
                type="button"
                disabled={isMutating}
                onClick={() => onUpdate(product.id, product.stock + 1)}
                className="flex-1 rounded-lg border border-gray-300 py-2 text-sm hover:bg-gray-50 disabled:opacity-40"
              >
                + Stock
              </button>

              <button
                type="button"
                disabled={isMutating}
                onClick={() => onDelete(product.id)}
                aria-label={`Delete ${product.title}`}
                className="rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-40"
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
