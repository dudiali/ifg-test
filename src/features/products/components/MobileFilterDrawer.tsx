"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCategory,
  setSorting,
  setFilterDrawer,
} from "@/store/slices/inventorySlice";
import type { SortField, SortOrder } from "@/store/slices/inventorySlice";
import { useGetCategoriesQuery } from "../api/productsApi";

export default function MobileFilterDrawer() {
  const dispatch = useAppDispatch();

  const isOpen = useAppSelector((state) => state.inventory.isFilterDrawerOpen);
  const category = useAppSelector((state) => state.inventory.category);
  const sortBy = useAppSelector((state) => state.inventory.sortBy);
  const order = useAppSelector((state) => state.inventory.order);

  const { data: categories = [] } = useGetCategoriesQuery();

  const handleSortChange = (value: string) => {
    const [field, direction] = value.split(":");

    dispatch(
      setSorting({
        sortBy: field as SortField,
        order: direction as SortOrder,
      }),
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <button
        type="button"
        aria-label="Close filters"
        onClick={() => dispatch(setFilterDrawer(false))}
        className="absolute inset-0 bg-black/40"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-title"
        className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-xl"
      >
        <header className="flex items-center justify-between border-b p-5">
          <h2 id="filter-title" className="text-lg font-semibold">
            Filters
          </h2>

          <button
            type="button"
            onClick={() => dispatch(setFilterDrawer(false))}
            aria-label="Close filter drawer"
            className="text-2xl text-gray-500"
          >
            ×
          </button>
        </header>

        <div className="flex-1 space-y-5 p-5">
          <div>
            <label className="mb-2 block text-sm font-medium">Category</label>

            <select
              value={category}
              onChange={(event) => dispatch(setCategory(event.target.value))}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Sort by</label>

            <select
              value={`${sortBy}:${order}`}
              onChange={(event) => handleSortChange(event.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            >
              <option value="title:asc">Name (A–Z)</option>
              <option value="title:desc">Name (Z–A)</option>
              <option value="price:asc">Price (Low–High)</option>
              <option value="price:desc">Price (High–Low)</option>
              <option value="rating:desc">Highest rated</option>
              <option value="stock:asc">Lowest stock</option>
            </select>
          </div>
        </div>

        <footer className="border-t p-5">
          <button
            type="button"
            onClick={() => dispatch(setFilterDrawer(false))}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Apply filters
          </button>
        </footer>
      </section>
    </div>
  );
}
