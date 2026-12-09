"use client";

import { useState } from "react";
import { useInventoryUrlSync } from "../hooks/useInventoryUrlSync";
import { useInventoryProducts } from "../hooks/useInventoryProducts";
import { useProductMutations } from "../hooks/useProductMutations";
import type { MutationError } from "../hooks/useProductMutations";
import InventoryToolbar from "./InventoryToolbar";
import ProductTable from "./ProductTable";
import ProductGrid from "./ProductGrid";
import InventoryPagination from "./InventoryPagination";
import { useAppSelector } from "@/store/hooks";
import Toast from "./ui/Toast";
import MobileFilterDrawer from "./MobileFilterDrawer";
import ProductFormModal from "./ProductFormModal";

export default function InventoryPage() {
  useInventoryUrlSync();

  const [toast, setToast] = useState<MutationError | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);

  const viewMode = useAppSelector((state) => state.inventory.viewMode);

  const { products, total, isLoading, isFetching, isError, refetch } =
    useInventoryProducts();

  const { handleUpdate, handleDelete, isMutating } =
    useProductMutations(setToast);

  const updateStock = async (id: number, stock: number) => {
    const success = await handleUpdate(id, { stock });

    if (success) setToast(null);
  };

  const deleteProduct = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    const success = await handleDelete(id);

    if (success) setToast(null);
  };

  const handleRetry = async () => {
    if (!toast) return;

    const success = await toast.retry();

    if (success) setToast(null);
  };

  return (
    <main className="mx-auto min-h-screen max-w-7xl space-y-6 bg-gray-50 p-4 sm:p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>

        <button
          type="button"
          onClick={() => setShowAddProduct(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Add Product
        </button>
      </header>

      <InventoryToolbar />
      <MobileFilterDrawer />

      {isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm text-red-700">Failed to load products.</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-3 text-sm font-semibold text-red-700 underline"
          >
            Try again
          </button>
        </div>
      ) : isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              key={index}
              className="h-48 animate-pulse rounded-xl bg-gray-200"
            />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
          <h2 className="font-semibold text-gray-800">No products found</h2>
          <p className="mt-1 text-sm text-gray-500">
            Try changing your search or category filter.
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{total} products found</span>
            {isFetching && !isMutating && <span>Updating...</span>}
          </div>

          {viewMode === "table" ? (
            <ProductTable
              products={products}
              onUpdate={updateStock}
              onDelete={deleteProduct}
              isMutating={isMutating}
            />
          ) : (
            <ProductGrid
              products={products}
              onUpdate={updateStock}
              onDelete={deleteProduct}
              isMutating={isMutating}
            />
          )}

          <InventoryPagination total={total} />
        </>
      )}

      {toast && (
        <Toast
          message={toast.message}
          onRetry={handleRetry}
          onClose={() => setToast(null)}
        />
      )}

      {showAddProduct && (
        <ProductFormModal onClose={() => setShowAddProduct(false)} />
      )}
    </main>
  );
}
