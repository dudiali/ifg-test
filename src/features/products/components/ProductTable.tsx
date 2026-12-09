"use client";

import type { Product } from "@/types/product";
import Image from "next/image";

interface ProductTableProps {
  products: Product[];
  onUpdate: (id: number, stock: number) => void;
  onDelete: (id: number) => void;
  isMutating: boolean;
}

export default function ProductTable({
  products,
  onUpdate,
  onDelete,
  isMutating,
}: ProductTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full min-w-212.5 text-left text-sm">
        <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Product</th>
            <th className="px-5 py-4">Category</th>
            <th className="px-5 py-4">Price</th>
            <th className="px-5 py-4">Stock</th>
            <th className="px-5 py-4">Rating</th>
            <th className="px-5 py-4 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <Image
                    width={12}
                    height={12}
                    src={product.thumbnail || "https://placehold.co/600x400"}
                    alt={product.title}
                    className="h-12 w-12 rounded-lg border border-gray-100 object-cover"
                    unoptimized
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900">{product.title}</p>
                    <p className="text-xs text-gray-500">
                      {product.brand || "No brand"}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4 capitalize text-gray-600">
                {product.category}
              </td>

              <td className="px-5 py-4 font-medium text-gray-900">
                ${(product.price ?? 0).toFixed(2)}
              </td>

              <td className="px-5 py-4">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    product.stock > 10
                      ? "bg-green-50 text-green-700"
                      : product.stock > 0
                        ? "bg-yellow-50 text-yellow-700"
                        : "bg-red-50 text-red-700"
                  }`}
                >
                  {product.stock} units
                </span>
              </td>

              <td className="px-5 py-4 text-gray-600">
                ★ {(product.rating ?? 0).toFixed(1)}
              </td>

              <td className="px-5 py-4">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    disabled={isMutating || product.stock <= 0}
                    onClick={() => onUpdate(product.id, product.stock - 1)}
                    aria-label={`Decrease stock for ${product.title}`}
                    className="rounded-md border border-gray-300 px-2 py-1 hover:bg-gray-100 disabled:opacity-40"
                  >
                    −
                  </button>

                  <button
                    type="button"
                    disabled={isMutating}
                    onClick={() => onUpdate(product.id, product.stock + 1)}
                    aria-label={`Increase stock for ${product.title}`}
                    className="rounded-md border border-gray-300 px-2 py-1 hover:bg-gray-100 disabled:opacity-40"
                  >
                    +
                  </button>

                  <button
                    type="button"
                    disabled={isMutating}
                    onClick={() => onDelete(product.id)}
                    aria-label={`Delete ${product.title}`}
                    className="rounded-md px-2 py-1 text-red-600 hover:bg-red-50 disabled:opacity-40"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
