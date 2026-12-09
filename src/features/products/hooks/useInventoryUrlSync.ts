"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { hydrateFilters } from "@/store/slices/inventorySlice";
import type { SortField, SortOrder } from "@/store/slices/inventorySlice";

const VALID_SORT_FIELDS: SortField[] = ["title", "price", "rating", "stock"];

const VALID_SORT_ORDERS: SortOrder[] = ["asc", "desc"];

export function useInventoryUrlSync() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  const search = useAppSelector((state) => state.inventory.search);
  const category = useAppSelector((state) => state.inventory.category);
  const sortBy = useAppSelector((state) => state.inventory.sortBy);
  const order = useAppSelector((state) => state.inventory.order);
  const page = useAppSelector((state) => state.inventory.page);

  const initialized = useRef(false);
  const skipNextUrlSync = useRef(false);
  const currentUrl = searchParams.toString();

  useEffect(() => {
    const params = new URLSearchParams(currentUrl);

    const search = params.get("search") ?? "";
    const category = params.get("category") ?? "";

    const sortParam = params.get("sort") ?? "title";
    const orderParam = params.get("order") ?? "asc";
    const pageParam = Number(params.get("page") ?? "1");

    const sortBy = VALID_SORT_FIELDS.includes(sortParam as SortField)
      ? (sortParam as SortField)
      : "title";

    const order = VALID_SORT_ORDERS.includes(orderParam as SortOrder)
      ? (orderParam as SortOrder)
      : "asc";

    const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

    skipNextUrlSync.current = true;

    dispatch(
      hydrateFilters({
        search,
        category,
        sortBy,
        order,
        page,
      }),
    );

    initialized.current = true;
  }, [currentUrl, dispatch]);

  useEffect(() => {
    if (!initialized.current) return;

    if (skipNextUrlSync.current) {
      skipNextUrlSync.current = false;
      return;
    }

    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (category) params.set("category", category);

    params.set("sort", sortBy);
    params.set("order", order);
    params.set("page", String(page));

    const query = params.toString();

    if (query !== currentUrl) {
      router.replace(`${pathname}?${query}`, { scroll: false });
    }
  }, [search, category, sortBy, order, page, currentUrl, pathname, router]);
}
