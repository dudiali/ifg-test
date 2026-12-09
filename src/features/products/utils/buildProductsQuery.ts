import type { ProductQueryParams } from "@/types/product";
import type { SortField, SortOrder } from "@/store/slices/inventorySlice";

interface BuildProductsQueryOptions {
  search: string;
  category: string;
  sortBy: SortField;
  order: SortOrder;
  page: number;
  limit: number;
}

export function buildProductsQuery({
  search,
  category,
  sortBy,
  order,
  page,
  limit,
}: BuildProductsQueryOptions): ProductQueryParams {
  return {
    search: search.trim() || undefined,
    category: category || undefined,
    sortBy,
    order,
    limit,
    skip: (page - 1) * limit,
  };
}
