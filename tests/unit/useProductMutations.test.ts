import { renderHook, act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useProductMutations } from "@/features/products/hooks/useProductMutations";

const mocks = vi.hoisted(() => ({
  updateProduct: vi.fn(),
  deleteProduct: vi.fn(),
}));

vi.mock("@/features/products/api/productsApi", () => ({
  useUpdateProductMutation: () => [mocks.updateProduct, { isLoading: false }],
  useDeleteProductMutation: () => [mocks.deleteProduct, { isLoading: false }],
}));

describe("useProductMutations", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("updates product successfully", async () => {
    mocks.updateProduct.mockReturnValue({
      unwrap: () => Promise.resolve({}),
    });

    const { result } = renderHook(() => useProductMutations());

    let success = false;

    await act(async () => {
      success = await result.current.handleUpdate(1, { stock: 10 });
    });

    expect(success).toBe(true);
    expect(mocks.updateProduct).toHaveBeenCalledWith({
      id: 1,
      body: { stock: 10 },
    });
  });

  it("calls error callback when update fails", async () => {
    mocks.updateProduct.mockReturnValue({
      unwrap: () => Promise.reject(new Error("Failed")),
    });

    const onError = vi.fn();
    const { result } = renderHook(() => useProductMutations(onError));

    let success = true;

    await act(async () => {
      success = await result.current.handleUpdate(1, { stock: 10 });
    });

    expect(success).toBe(false);
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Gagal memperbarui produk.",
        retry: expect.any(Function),
      }),
    );
  });

  it("retries failed update", async () => {
    mocks.updateProduct
      .mockReturnValueOnce({
        unwrap: () => Promise.reject(new Error("Failed")),
      })
      .mockReturnValueOnce({
        unwrap: () => Promise.resolve({}),
      });

    const onError = vi.fn();
    const { result } = renderHook(() => useProductMutations(onError));

    await act(async () => {
      await result.current.handleUpdate(1, { stock: 10 });
    });

    let retryResult = false;

    await act(async () => {
      retryResult = await onError.mock.calls[0][0].retry();
    });

    expect(retryResult).toBe(true);
    expect(mocks.updateProduct).toHaveBeenCalledTimes(2);
  });

  it("deletes product successfully", async () => {
    mocks.deleteProduct.mockReturnValue({
      unwrap: () => Promise.resolve({}),
    });

    const { result } = renderHook(() => useProductMutations());

    let success = false;

    await act(async () => {
      success = await result.current.handleDelete(1);
    });

    expect(success).toBe(true);
    expect(mocks.deleteProduct).toHaveBeenCalledWith(1);
  });

  it("calls error callback when delete fails", async () => {
    mocks.deleteProduct.mockReturnValue({
      unwrap: () => Promise.reject(new Error("Failed")),
    });

    const onError = vi.fn();
    const { result } = renderHook(() => useProductMutations(onError));

    let success = true;

    await act(async () => {
      success = await result.current.handleDelete(1);
    });

    expect(success).toBe(false);
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Gagal menghapus produk.",
        retry: expect.any(Function),
      }),
    );
  });

  it("retries failed delete", async () => {
    mocks.deleteProduct
      .mockReturnValueOnce({
        unwrap: () => Promise.reject(new Error("Failed")),
      })
      .mockReturnValueOnce({
        unwrap: () => Promise.resolve({}),
      });

    const onError = vi.fn();
    const { result } = renderHook(() => useProductMutations(onError));

    await act(async () => {
      await result.current.handleDelete(1);
    });

    let retryResult = false;

    await act(async () => {
      retryResult = await onError.mock.calls[0][0].retry();
    });

    expect(retryResult).toBe(true);
    expect(mocks.deleteProduct).toHaveBeenCalledTimes(2);
  });
});
