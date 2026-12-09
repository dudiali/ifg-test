"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setLimit, setPage } from "@/store/slices/inventorySlice";

interface InventoryPaginationProps {
  total: number;
}

export default function InventoryPagination({
  total,
}: InventoryPaginationProps) {
  const dispatch = useAppDispatch();

  const page = useAppSelector((state) => state.inventory.page);
  const limit = useAppSelector((state) => state.inventory.limit);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm text-gray-500">
        Showing {total === 0 ? 0 : (page - 1) * limit + 1}
        {"–"}
        {Math.min(page * limit, total)} of {total} products
      </div>

      <div className="flex items-center gap-3">
        <select
          value={limit}
          onChange={(event) => dispatch(setLimit(Number(event.target.value)))}
          aria-label="Products per page"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
          <option value={50}>50 / page</option>
        </select>

        <button
          type="button"
          disabled={page <= 1}
          onClick={() => dispatch(setPage(page - 1))}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <span className="whitespace-nowrap text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => dispatch(setPage(page + 1))}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
