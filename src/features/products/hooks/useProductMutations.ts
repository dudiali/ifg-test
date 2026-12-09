"use client";

import {
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "../api/productsApi";

import type { UpdateProductRequest } from "@/types/product";

export interface MutationError {
  message: string;
  retry: () => Promise<boolean>;
}

export function useProductMutations(onError?: (error: MutationError) => void) {
  const [updateProduct, updateState] = useUpdateProductMutation();
  const [deleteProduct, deleteState] = useDeleteProductMutation();

  const handleUpdate = async (id: number, body: UpdateProductRequest) => {
    try {
      await updateProduct({ id, body }).unwrap();
      return true;
    } catch {
      onError?.({
        message: "Gagal memperbarui produk.",
        retry: () => handleUpdate(id, body),
      });

      return false;
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteProduct(id).unwrap();
      return true;
    } catch {
      onError?.({
        message: "Gagal menghapus produk.",
        retry: () => handleDelete(id),
      });

      return false;
    }
  };

  return {
    handleUpdate,
    handleDelete,
    isUpdating: updateState.isLoading,
    isDeleting: deleteState.isLoading,
    isMutating: updateState.isLoading || deleteState.isLoading,
  };
}
