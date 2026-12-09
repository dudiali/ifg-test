import { Product } from "@/types/product";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type SortField = "title" | "price" | "rating" | "stock";

export type SortOrder = "asc" | "desc";

export type ViewMode = "table" | "grid";

export interface InventoryFilters {
  search: string;
  category: string;
  sortBy: SortField;
  order: SortOrder;
  page: number;
  limit: number;
}

interface InventoryState extends InventoryFilters {
  viewMode: ViewMode;
  isFilterDrawerOpen: boolean;
  localProducts: Product[];
}

export const initialState: InventoryState = {
  search: "",
  category: "",
  sortBy: "title",
  order: "asc",
  page: 1,
  limit: 10,
  viewMode: "table",
  isFilterDrawerOpen: false,
  localProducts: [],
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },

    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
      state.page = 1;
    },

    setSorting: (
      state,
      action: PayloadAction<{
        sortBy: SortField;
        order: SortOrder;
      }>,
    ) => {
      state.sortBy = action.payload.sortBy;
      state.order = action.payload.order;
      state.page = 1;
    },

    setPage: (state, action: PayloadAction<number>) => {
      state.page = Math.max(1, action.payload);
    },

    setLimit: (state, action: PayloadAction<number>) => {
      state.limit = Math.max(1, action.payload);
      state.page = 1;
    },

    setViewMode: (state, action: PayloadAction<ViewMode>) => {
      state.viewMode = action.payload;
    },

    setFilterDrawer: (state, action: PayloadAction<boolean>) => {
      state.isFilterDrawerOpen = action.payload;
    },

    resetFilters: (state) => {
      state.search = "";
      state.category = "";
      state.sortBy = "title";
      state.order = "asc";
      state.page = 1;
      state.limit = 10;
    },

    hydrateFilters: (
      state,
      action: PayloadAction<Partial<InventoryFilters>>,
    ) => {
      Object.assign(state, action.payload);
    },

    addLocalProduct: (state, action: PayloadAction<Product>) => {
      state.localProducts.unshift(action.payload);
    },
  },
});

export const {
  setSearch,
  setCategory,
  setSorting,
  setPage,
  setLimit,
  setViewMode,
  setFilterDrawer,
  resetFilters,
  hydrateFilters,
  addLocalProduct,
} = inventorySlice.actions;

export default inventorySlice.reducer;
