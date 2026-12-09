import { baseApi } from "@/store/api/baseApi";
import type {
  Product,
  ProductsResponse,
  ProductQueryParams,
  ProductCategoriesResponse,
  CreateProductRequest,
  UpdateProductRequest,
} from "@/types/product";

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, ProductQueryParams>({
      async queryFn(args, _queryApi, _extraOptions, baseQuery) {
        const { search, category, sortBy, order, limit, skip } = args;

        const fetchAll = async (endpoint: string) =>
          baseQuery(
            `${endpoint}${endpoint.includes("?") ? "&" : "?"}limit=0&skip=0`,
          );

        let products: Product[] = [];
        let total = 0;

        if (search && category) {
          const [searchResult, categoryResult] = await Promise.all([
            fetchAll(`products/search?q=${encodeURIComponent(search)}`),
            fetchAll(`products/category/${encodeURIComponent(category)}`),
          ]);

          if (searchResult.error) return { error: searchResult.error };
          if (categoryResult.error) return { error: categoryResult.error };

          const searchData = searchResult.data as ProductsResponse;
          const categoryData = categoryResult.data as ProductsResponse;

          const categoryIds = new Set(
            categoryData.products.map((product) => product.id),
          );

          products = searchData.products.filter((product) =>
            categoryIds.has(product.id),
          );
          total = products.length;
        } else {
          const endpoint = search
            ? `products/search?q=${encodeURIComponent(search)}`
            : category
              ? `products/category/${encodeURIComponent(category)}`
              : "products";

          const result = await fetchAll(endpoint);

          if (result.error) return { error: result.error };

          const data = result.data as ProductsResponse;
          products = data.products;
          total = data.total;
        }

        const state = _queryApi.getState() as {
          inventory?: { localProducts?: Product[] };
        };

        const localProducts = state.inventory?.localProducts ?? [];

        const existingIds = new Set(products.map((product) => product.id));

        products = [
          ...products,
          ...localProducts.filter((product) => !existingIds.has(product.id)),
        ];

        total = products.length;

        if (sortBy) {
          products.sort((a, b) => {
            const first = a[sortBy as keyof Product];
            const second = b[sortBy as keyof Product];

            const comparison =
              typeof first === "string" && typeof second === "string"
                ? first.localeCompare(second)
                : Number(first) - Number(second);

            return order === "desc" ? -comparison : comparison;
          });
        }

        return {
          data: {
            products: products.slice(skip, skip + limit),
            total,
            skip,
            limit,
          },
        };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.products.map(({ id }) => ({
                type: "Product" as const,
                id,
              })),
              { type: "Product" as const, id: "LIST" },
            ]
          : [{ type: "Product" as const, id: "LIST" }],
    }),

    getProductById: builder.query<Product, number>({
      query: (id) => `products/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Product", id }],
    }),

    getCategories: builder.query<ProductCategoriesResponse[], void>({
      query: () => "products/categories",
    }),

    addProduct: builder.mutation<Product, CreateProductRequest>({
      query: (body) => ({
        url: "products/add",
        method: "POST",
        body,
      }),

      async onQueryStarted(body, { dispatch, getState, queryFulfilled }) {
        try {
          const { data: product } = await queryFulfilled;

          const cachedArgs = productsApi.util.selectCachedArgsForQuery(
            getState(),
            "getProducts",
          );

          cachedArgs.forEach((args) => {
            dispatch(
              productsApi.util.updateQueryData("getProducts", args, (draft) => {
                const matchesSearch =
                  !args.search ||
                  [product.title, product.description, product.brand]
                    .join(" ")
                    .toLowerCase()
                    .includes(args.search.toLowerCase());

                const matchesCategory =
                  !args.category || product.category === args.category;

                if (!matchesSearch || !matchesCategory) return;

                draft.total += 1;

                if (args.skip === 0) {
                  draft.products.unshift(product);

                  if (args.sortBy) {
                    draft.products.sort((a, b) => {
                      const first = a[args.sortBy as keyof Product];
                      const second = b[args.sortBy as keyof Product];

                      const comparison =
                        typeof first === "string" && typeof second === "string"
                          ? first.localeCompare(second)
                          : Number(first) - Number(second);

                      return args.order === "desc" ? -comparison : comparison;
                    });
                  }

                  draft.products = draft.products.slice(0, args.limit);
                }
              }),
            );
          });
        } catch {
          // Failed requests do not modify the cache.
        }
      },
    }),

    updateProduct: builder.mutation<
      Product,
      { id: number; body: UpdateProductRequest }
    >({
      query: ({ id, body }) => ({
        url: `products/${id}`,
        method: "PUT",
        body,
      }),

      async onQueryStarted(
        { id, body },
        { dispatch, getState, queryFulfilled },
      ) {
        const cachedArgs = productsApi.util.selectCachedArgsForQuery(
          getState(),
          "getProducts",
        );

        const patches = cachedArgs.map((args) =>
          dispatch(
            productsApi.util.updateQueryData("getProducts", args, (draft) => {
              const product = draft.products.find((item) => item.id === id);

              if (product) {
                Object.assign(product, body);
              }
            }),
          ),
        );

        const detailPatch = dispatch(
          productsApi.util.updateQueryData("getProductById", id, (draft) => {
            Object.assign(draft, body);
          }),
        );

        try {
          await queryFulfilled;
        } catch {
          patches.forEach((patch) => patch.undo());
          detailPatch.undo();
        }
      },

      // invalidatesTags: (result, error, { id }) =>
      //   error
      //     ? []
      //     : [
      //         { type: "Product", id },
      //         { type: "Product", id: "LIST" },
      //       ],
    }),

    deleteProduct: builder.mutation<{ id: number; isDeleted: boolean }, number>(
      {
        query: (id) => ({
          url: `products/${id}`,
          method: "DELETE",
        }),

        async onQueryStarted(id, { dispatch, getState, queryFulfilled }) {
          const cachedArgs = productsApi.util.selectCachedArgsForQuery(
            getState(),
            "getProducts",
          );

          const patches = cachedArgs.map((args) =>
            dispatch(
              productsApi.util.updateQueryData("getProducts", args, (draft) => {
                const index = draft.products.findIndex(
                  (product) => product.id === id,
                );

                if (index !== -1) {
                  draft.products.splice(index, 1);
                  draft.total = Math.max(0, draft.total - 1);
                }
              }),
            ),
          );

          try {
            await queryFulfilled;
          } catch {
            patches.forEach((patch) => patch.undo());
          }
        },

        invalidatesTags: (_result, error) =>
          error ? [] : [{ type: "Product", id: "LIST" }],
      },
    ),
  }),
  overrideExisting: true,
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
