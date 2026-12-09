"use client";

import { useAppSelector } from "@/store/hooks";
import { useDebounce } from "./useDebounce";
import { useGetProductsQuery } from "../api/productsApi";
import { buildProductsQuery } from "../utils/buildProductsQuery";

export function useInventoryProducts() {
  const search = useAppSelector((state) => state.inventory.search);
  const category = useAppSelector((state) => state.inventory.category);
  const sortBy = useAppSelector((state) => state.inventory.sortBy);
  const order = useAppSelector((state) => state.inventory.order);
  const page = useAppSelector((state) => state.inventory.page);
  const limit = useAppSelector((state) => state.inventory.limit);

  const debouncedSearch = useDebounce(search, 300);

  const query = buildProductsQuery({
    search: debouncedSearch,
    category,
    sortBy,
    order,
    page,
    limit,
  });

  const result = useGetProductsQuery(query);

  return {
    products: result.data?.products ?? [],
    total: result.data?.total ?? 0,
    isLoading: result.isLoading,
    isFetching: result.isFetching,
    isError: result.isError,
    error: result.error,
    refetch: result.refetch,
  };
}
