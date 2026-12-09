import { beforeEach, describe, expect, it, vi } from "vitest";
import { http, HttpResponse } from "msw";
import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@/store/api/baseApi";
import { productsApi } from "@/features/products/api/productsApi";
import { server } from "../mocks/server";
import {
  productA,
  productB,
  productC,
  productsResponse,
} from "../fixtures/products";
import type { ProductQueryParams } from "@/types/product";

const BASE_URL = "https://dummyjson.com";

function createTestStore() {
  return configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
  });
}

const defaultQuery: ProductQueryParams = {
  limit: 10,
  skip: 0,
};

describe("productsApi", () => {
  beforeEach(() => {
    vi.spyOn(Math, "random").mockReturnValue(0.99);
  });

  describe("getProducts", () => {
    it("fetches all products", async () => {
      server.use(
        http.get(`${BASE_URL}/products`, () => {
          return HttpResponse.json(productsResponse);
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getProducts.initiate(defaultQuery),
      );

      expect(result.data?.products).toHaveLength(3);
      expect(result.data?.total).toBe(3);

      const cachedArgs = productsApi.util.selectCachedArgsForQuery(
        store.getState(),
        "getProducts",
      );

      expect(cachedArgs).toHaveLength(1);
    });

    it("searches products by keyword", async () => {
      server.use(
        http.get(`${BASE_URL}/products/search`, ({ request }) => {
          const url = new URL(request.url);

          expect(url.searchParams.get("q")).toBe("iphone");

          return HttpResponse.json({
            products: [productA],
            total: 1,
            skip: 0,
            limit: 1,
          });
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getProducts.initiate({
          ...defaultQuery,
          search: "iphone",
        }),
      );

      expect(result.data?.products).toHaveLength(1);
      expect(result.data?.products[0].id).toBe(1);
    });

    it("filters products by category", async () => {
      server.use(
        http.get(`${BASE_URL}/products/category/laptops`, () => {
          return HttpResponse.json({
            products: [productC],
            total: 1,
            skip: 0,
            limit: 1,
          });
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getProducts.initiate({
          ...defaultQuery,
          category: "laptops",
        }),
      );

      expect(result.data?.products).toHaveLength(1);
      expect(result.data?.products[0].category).toBe("laptops");
    });

    it("combines search and category filters", async () => {
      server.use(
        http.get(`${BASE_URL}/products/search`, () => {
          return HttpResponse.json({
            products: [productA, productC],
            total: 2,
            skip: 0,
            limit: 2,
          });
        }),
        http.get(`${BASE_URL}/products/category/smartphones`, () => {
          return HttpResponse.json({
            products: [productA, productB],
            total: 2,
            skip: 0,
            limit: 2,
          });
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getProducts.initiate({
          ...defaultQuery,
          search: "phone",
          category: "smartphones",
        }),
      );

      expect(result.data?.products).toHaveLength(1);
      expect(result.data?.products[0].id).toBe(1);
    });

    it("sorts products in ascending order", async () => {
      server.use(
        http.get(`${BASE_URL}/products`, () => {
          return HttpResponse.json(productsResponse);
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getProducts.initiate({
          ...defaultQuery,
          sortBy: "title",
          order: "asc",
        }),
      );

      expect(result.data?.products.map((product) => product.title)).toEqual([
        "iPhone 15",
        "MacBook Air",
        "Samsung Galaxy",
      ]);
    });

    it("sorts products in descending order", async () => {
      server.use(
        http.get(`${BASE_URL}/products`, () => {
          return HttpResponse.json(productsResponse);
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getProducts.initiate({
          ...defaultQuery,
          sortBy: "title",
          order: "desc",
        }),
      );

      expect(result.data?.products.map((product) => product.title)).toEqual([
        "Samsung Galaxy",
        "MacBook Air",
        "iPhone 15",
      ]);
    });

    it("applies pagination", async () => {
      server.use(
        http.get(`${BASE_URL}/products`, () => {
          return HttpResponse.json(productsResponse);
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getProducts.initiate({
          limit: 1,
          skip: 1,
        }),
      );

      expect(result.data?.products).toHaveLength(1);
      expect(result.data?.products[0].id).toBe(2);
      expect(result.data?.total).toBe(3);
    });

    it("returns an error when the request fails", async () => {
      server.use(
        http.get(`${BASE_URL}/products`, () => {
          return HttpResponse.json(
            { message: "Server error" },
            { status: 500 },
          );
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getProducts.initiate(defaultQuery),
      );

      expect(result.error).toBeDefined();
    });
  });

  describe("getProductById", () => {
    it("fetches a product by id", async () => {
      server.use(
        http.get(`${BASE_URL}/products/1`, () => {
          return HttpResponse.json(productA);
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getProductById.initiate(1),
      );

      expect(result.data?.id).toBe(1);
      expect(result.data?.title).toBe("iPhone 15");
    });
  });

  describe("getCategories", () => {
    it("fetches product categories", async () => {
      server.use(
        http.get(`${BASE_URL}/products/categories`, () => {
          return HttpResponse.json([
            {
              slug: "smartphones",
              name: "Smartphones",
              url: `${BASE_URL}/products/category/smartphones`,
            },
          ]);
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.getCategories.initiate(),
      );

      expect(result.data).toHaveLength(1);
      expect(result.data?.[0].slug).toBe("smartphones");
    });
  });

  describe("addProduct", () => {
    it("adds a product", async () => {
      server.use(
        http.post(`${BASE_URL}/products/add`, async ({ request }) => {
          const body = (await request.json()) as {
            title: string;
            price: number;
          };

          return HttpResponse.json({
            ...productA,
            id: 101,
            title: body.title,
            price: body.price,
          });
        }),
      );

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.addProduct.initiate({
          title: "New Product",
          description: "Test product",
          category: "smartphones",
          price: 500,
          brand: "Test",
          stock: 10,
        }),
      );

      expect(result.data?.id).toBe(101);
      expect(result.data?.title).toBe("New Product");
    });
  });

  describe("updateProduct", () => {
    it("optimistically updates a product", async () => {
      let resolveRequest: (() => void) | undefined;

      server.use(
        http.get(`${BASE_URL}/products`, () => {
          return HttpResponse.json(productsResponse);
        }),
        http.put(`${BASE_URL}/products/1`, async ({ request }) => {
          const body = (await request.json()) as { title: string };

          await new Promise<void>((resolve) => {
            resolveRequest = resolve;
          });

          return HttpResponse.json({
            ...productA,
            ...body,
          });
        }),
      );

      const store = createTestStore();

      await store.dispatch(
        productsApi.endpoints.getProducts.initiate(defaultQuery),
      );

      const cachedArgs = productsApi.util.selectCachedArgsForQuery(
        store.getState(),
        "getProducts",
      );

      expect(cachedArgs).toHaveLength(1);

      const mutation = store.dispatch(
        productsApi.endpoints.updateProduct.initiate({
          id: 1,
          body: { title: "Updated iPhone" },
        }),
      );
      await vi.waitFor(() => {
        expect(resolveRequest).toBeDefined();
      });

      const query = productsApi.endpoints.getProducts.select(defaultQuery)(
        store.getState(),
      );

      expect(
        query.data?.products.find((product) => product.id === 1)?.title,
      ).toBe("Updated iPhone");

      resolveRequest?.();

      const result = await mutation;

      expect(result.data?.title).toBe("Updated iPhone");
    });

    it("rolls back optimistic update when request fails", async () => {
      server.use(
        http.get(`${BASE_URL}/products`, () => {
          return HttpResponse.json(productsResponse);
        }),
        http.put(`${BASE_URL}/products/1`, () => {
          return HttpResponse.json(
            { message: "Update failed" },
            { status: 500 },
          );
        }),
      );

      const store = createTestStore();

      await store.dispatch(
        productsApi.endpoints.getProducts.initiate(defaultQuery),
      );

      await store.dispatch(
        productsApi.endpoints.updateProduct.initiate({
          id: 1,
          body: { title: "Updated iPhone" },
        }),
      );

      const query = productsApi.endpoints.getProducts.select(defaultQuery)(
        store.getState(),
      );

      expect(
        query.data?.products.find((product) => product.id === 1)?.title,
      ).toBe("iPhone 15");
    });
  });

  describe("deleteProduct", () => {
    it("optimistically deletes a product", async () => {
      let resolveRequest: (() => void) | undefined;

      server.use(
        http.get(`${BASE_URL}/products`, () => {
          return HttpResponse.json(productsResponse);
        }),
        http.delete(`${BASE_URL}/products/1`, async () => {
          await new Promise<void>((resolve) => {
            resolveRequest = resolve;
          });

          return HttpResponse.json({
            id: 1,
            isDeleted: true,
          });
        }),
      );

      const store = createTestStore();

      await store.dispatch(
        productsApi.endpoints.getProducts.initiate(defaultQuery),
      );

      const cachedArgs = productsApi.util.selectCachedArgsForQuery(
        store.getState(),
        "getProducts",
      );

      expect(cachedArgs).toHaveLength(1);

      const mutation = store.dispatch(
        productsApi.endpoints.deleteProduct.initiate(1),
      );

      await vi.waitFor(() => {
        expect(resolveRequest).toBeDefined();
      });

      const query = productsApi.endpoints.getProducts.select(defaultQuery)(
        store.getState(),
      );

      expect(query.data?.products.some((product) => product.id === 1)).toBe(
        false,
      );

      resolveRequest?.();

      const result = await mutation;

      expect(result.data?.isDeleted).toBe(true);
    });

    it("rolls back optimistic delete when request fails", async () => {
      server.use(
        http.get(`${BASE_URL}/products`, () => {
          return HttpResponse.json(productsResponse);
        }),
        http.delete(`${BASE_URL}/products/1`, () => {
          return HttpResponse.json(
            { message: "Delete failed" },
            { status: 500 },
          );
        }),
      );

      const store = createTestStore();

      await store.dispatch(
        productsApi.endpoints.getProducts.initiate(defaultQuery),
      );

      await store.dispatch(productsApi.endpoints.deleteProduct.initiate(1));

      const query = productsApi.endpoints.getProducts.select(defaultQuery)(
        store.getState(),
      );

      expect(query.data?.products.some((product) => product.id === 1)).toBe(
        true,
      );
      expect(query.data?.total).toBe(3);
    });
  });

  describe("simulated mutation failure", () => {
    it("returns a simulated error when random value is below 0.2", async () => {
      vi.spyOn(Math, "random").mockReturnValue(0.1);

      const store = createTestStore();

      const result = await store.dispatch(
        productsApi.endpoints.addProduct.initiate({
          title: "New Product",
          description: "Test",
          category: "smartphones",
          price: 100,
          brand: "Test",
          stock: 5,
        }),
      );

      expect(result.error).toBeDefined();

      if ("error" in result) {
        expect(result.error).toMatchObject({
          status: 503,
        });
      }
    });
  });
});
