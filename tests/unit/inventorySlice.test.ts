import { describe, expect, it } from "vitest";
import inventoryReducer, {
  setSearch,
  setCategory,
  setPage,
  setSorting,
  resetFilters,
  setFilterDrawer,
  hydrateFilters,
  initialState,
} from "@/store/slices/inventorySlice";

describe("inventorySlice", () => {
  it("should return initial state", () => {
    const state = inventoryReducer(undefined, { type: "unknown" });

    expect(state.search).toBe("");
    expect(state.page).toBe(1);
    expect(state.limit).toBe(10);
  });

  it("should update search and reset page", () => {
    const previousState = {
      ...inventoryReducer(undefined, { type: "unknown" }),
      page: 3,
    };

    const state = inventoryReducer(previousState, setSearch("phone"));

    expect(state.search).toBe("phone");
    expect(state.page).toBe(1);
  });

  it("should update category and reset page", () => {
    const state = inventoryReducer(undefined, setCategory("smartphones"));

    expect(state.category).toBe("smartphones");
    expect(state.page).toBe(1);
  });

  it("should update sorting", () => {
    const state = inventoryReducer(
      undefined,
      setSorting({ sortBy: "price", order: "desc" }),
    );

    expect(state.sortBy).toBe("price");
    expect(state.order).toBe("desc");
  });

  it("should not allow page below 1", () => {
    const state = inventoryReducer(undefined, setPage(0));

    expect(state.page).toBe(1);
  });

  it("should reset filters", () => {
    const modifiedState = inventoryReducer(undefined, setSearch("laptop"));

    const state = inventoryReducer(modifiedState, resetFilters());

    expect(state.search).toBe("");
    expect(state.category).toBe("");
    expect(state.page).toBe(1);
  });
});

describe("inventorySlice additional reducers", () => {
  it("opens and closes filter drawer", () => {
    let state = inventoryReducer(initialState, setFilterDrawer(true));

    expect(state.isFilterDrawerOpen).toBe(true);

    state = inventoryReducer(state, setFilterDrawer(false));

    expect(state.isFilterDrawerOpen).toBe(false);
  });

  it("hydrates filters from URL state", () => {
    const state = inventoryReducer(
      initialState,
      hydrateFilters({
        search: "phone",
        category: "smartphones",
        sortBy: "price",
        order: "desc",
        page: 2,
      }),
    );

    expect(state.search).toBe("phone");
    expect(state.category).toBe("smartphones");
    expect(state.sortBy).toBe("price");
    expect(state.order).toBe("desc");
    expect(state.page).toBe(2);
  });
});
