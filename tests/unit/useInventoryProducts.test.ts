import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useInventoryProducts } from "@/features/products/hooks/useInventoryProducts";

const mocks = vi.hoisted(() => ({
  getProducts: vi.fn(),
  state: {
    inventory: {
      search: "",
      category: "",
      sortBy: "title",
      order: "asc",
      page: 1,
      limit: 10,
    },
  },
}));

vi.mock("@/store/hooks", () => ({
  useAppSelector: (selector: (state: typeof mocks.state) => unknown) =>
    selector(mocks.state),
}));

vi.mock("@/features/products/api/productsApi", () => ({
  useGetProductsQuery: mocks.getProducts,
}));

describe("useInventoryProducts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns products and query status", () => {
    const products = [{ id: 1, title: "Test Product" }];

    const queryResult = {
      data: { products, total: 1 },
      isLoading: false,
      isFetching: false,
      isError: false,
      error: undefined,
      refetch: vi.fn(),
    };

    mocks.getProducts.mockReturnValue(queryResult);

    const { result } = renderHook(() => useInventoryProducts());

    expect(result.current.products).toEqual(products);
    expect(result.current.total).toBe(1);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isFetching).toBe(false);
    expect(result.current.isError).toBe(false);
    expect(result.current.refetch).toBe(queryResult.refetch);
    expect(mocks.getProducts).toHaveBeenCalledTimes(1);
  });

  it("returns default values when data is unavailable", () => {
    mocks.getProducts.mockReturnValue({
      data: undefined,
      isLoading: true,
      isFetching: true,
      isError: false,
      error: undefined,
      refetch: vi.fn(),
    });

    const { result } = renderHook(() => useInventoryProducts());

    expect(result.current.products).toEqual([]);
    expect(result.current.total).toBe(0);
    expect(result.current.isLoading).toBe(true);
    expect(result.current.isFetching).toBe(true);
  });
});
