import { Provider } from "react-redux";
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { makeStore } from "@/store";
import { hydrateFilters } from "@/store/slices/inventorySlice";
import { useInventoryUrlSync } from "@/features/products/hooks/useInventoryUrlSync";

const mocks = vi.hoisted(() => ({
  pathname: "/inventory",
  currentUrl: "",
  replace: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mocks.replace }),
  usePathname: () => mocks.pathname,
  useSearchParams: () => ({
    toString: () => mocks.currentUrl,
  }),
}));

describe("useInventoryUrlSync", () => {
  beforeEach(() => {
    mocks.currentUrl = "";
    mocks.pathname = "/inventory";
    mocks.replace.mockClear();
  });

  it("hydrates Redux filters from URL", () => {
    mocks.currentUrl =
      "search=iphone&category=smartphones&sort=price&order=desc&page=2";

    const store = makeStore();

    renderHook(() => useInventoryUrlSync(), {
      wrapper: ({ children }) => <Provider store={store}>{children}</Provider>,
    });

    const state = store.getState().inventory;

    expect(state.search).toBe("iphone");
    expect(state.category).toBe("smartphones");
    expect(state.sortBy).toBe("price");
    expect(state.order).toBe("desc");
    expect(state.page).toBe(2);
    expect(mocks.replace).not.toHaveBeenCalled();
  });

  it("uses default values for invalid URL parameters", () => {
    mocks.currentUrl = "sort=invalid&order=invalid&page=-1";

    const store = makeStore();

    renderHook(() => useInventoryUrlSync(), {
      wrapper: ({ children }) => <Provider store={store}>{children}</Provider>,
    });

    const state = store.getState().inventory;

    expect(state.sortBy).toBe("title");
    expect(state.order).toBe("asc");
    expect(state.page).toBe(1);
  });

  it("updates URL when Redux filters change", () => {
    const store = makeStore();

    renderHook(() => useInventoryUrlSync(), {
      wrapper: ({ children }) => <Provider store={store}>{children}</Provider>,
    });

    act(() => {
      store.dispatch(
        hydrateFilters({
          search: "laptop",
          category: "laptops",
          sortBy: "price",
          order: "desc",
          page: 3,
        }),
      );
    });

    expect(mocks.replace).toHaveBeenCalledWith(
      "/inventory?search=laptop&category=laptops&sort=price&order=desc&page=3",
      { scroll: false },
    );
  });

  it("omits empty search and category from URL", () => {
    const store = makeStore();

    renderHook(() => useInventoryUrlSync(), {
      wrapper: ({ children }) => <Provider store={store}>{children}</Provider>,
    });

    act(() => {
      store.dispatch(
        hydrateFilters({
          search: "iphone",
          category: "smartphones",
          sortBy: "price",
          order: "desc",
          page: 2,
        }),
      );
    });

    mocks.replace.mockClear();

    act(() => {
      store.dispatch(
        hydrateFilters({
          search: "",
          category: "",
          sortBy: "title",
          order: "asc",
          page: 1,
        }),
      );
    });

    expect(mocks.replace).toHaveBeenCalledWith(
      "/inventory?sort=title&order=asc&page=1",
      { scroll: false },
    );
  });
});
