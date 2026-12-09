"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setSearch,
  setCategory,
  setSorting,
  setViewMode,
  setFilterDrawer,
} from "@/store/slices/inventorySlice";
import type { SortField, SortOrder } from "@/store/slices/inventorySlice";
import { useGetCategoriesQuery } from "../api/productsApi";

export default function InventoryToolbar() {
  const dispatch = useAppDispatch();

  const search = useAppSelector((state) => state.inventory.search);
  const category = useAppSelector((state) => state.inventory.category);
  const sortBy = useAppSelector((state) => state.inventory.sortBy);
  const order = useAppSelector((state) => state.inventory.order);
  const viewMode = useAppSelector((state) => state.inventory.viewMode);

  const { data: categories = [], isLoading } = useGetCategoriesQuery();

  const handleSortChange = (value: string) => {
    const [field, direction] = value.split(":");

    dispatch(
      setSorting({
        sortBy: field as SortField,
        order: direction as SortOrder,
      }),
    );
  };

  return (
    <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => dispatch(setSearch(event.target.value))}
          placeholder="Search products..."
          aria-label="Search products"
          className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <select
          value={category}
          onChange={(event) => dispatch(setCategory(event.target.value))}
          aria-label="Filter by category"
          disabled={isLoading}
          className="hidden rounded-lg border border-gray-300 px-3 py-2 text-sm md:block"
        >
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => dispatch(setFilterDrawer(true))}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium md:hidden"
        >
          Filters
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          value={`${sortBy}:${order}`}
          onChange={(event) => handleSortChange(event.target.value)}
          aria-label="Sort products"
          className="hidden rounded-lg border border-gray-300 px-3 py-2 text-sm md:block"
        >
          <option value="title:asc">Name (A–Z)</option>
          <option value="title:desc">Name (Z–A)</option>
          <option value="price:asc">Price (Low–High)</option>
          <option value="price:desc">Price (High–Low)</option>
          <option value="rating:desc">Highest rated</option>
          <option value="stock:asc">Lowest stock</option>
        </select>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => dispatch(setViewMode("table"))}
            aria-pressed={viewMode === "table"}
            className={`rounded-lg border px-3 py-2 text-sm ${
              viewMode === "table"
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-300"
            }`}
          >
            Table
          </button>

          <button
            type="button"
            onClick={() => dispatch(setViewMode("grid"))}
            aria-pressed={viewMode === "grid"}
            className={`rounded-lg border px-3 py-2 text-sm ${
              viewMode === "grid"
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-300"
            }`}
          >
            Cards
          </button>
        </div>
      </div>
    </div>
  );
}
