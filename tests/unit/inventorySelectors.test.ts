import { describe, expect, it } from "vitest";
import { makeStore } from "@/store";
import {
  selectFilterDrawerOpen,
  selectInventoryFilters,
  selectInventoryViewMode,
} from "@/store/selectors/inventorySelectors";
import {
  setCategory,
  setFilterDrawer,
  setPage,
  setSearch,
  setSorting,
  setViewMode,
} from "@/store/slices/inventorySlice";

describe("inventorySelectors", () => {
  it("selects inventory filters", () => {
    const store = makeStore();

    store.dispatch(setSearch("phone"));
    store.dispatch(setCategory("smartphones"));
    store.dispatch(setSorting({ sortBy: "price", order: "desc" }));
    store.dispatch(setPage(2));

    expect(selectInventoryFilters(store.getState())).toEqual({
      search: "phone",
      category: "smartphones",
      sortBy: "price",
      order: "desc",
      page: 2,
      limit: 10,
    });
  });

  it("selects inventory view mode", () => {
    const store = makeStore();

    store.dispatch(setViewMode("grid"));

    expect(selectInventoryViewMode(store.getState())).toBe("grid");
  });

  it("selects filter drawer state", () => {
    const store = makeStore();

    store.dispatch(setFilterDrawer(true));

    expect(selectFilterDrawerOpen(store.getState())).toBe(true);
  });
});
