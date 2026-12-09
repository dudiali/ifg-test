import type { RootState } from "@/store";

export const selectInventoryFilters = (state: RootState) => ({
  search: state.inventory.search,
  category: state.inventory.category,
  sortBy: state.inventory.sortBy,
  order: state.inventory.order,
  page: state.inventory.page,
  limit: state.inventory.limit,
});

export const selectInventoryViewMode = (state: RootState) =>
  state.inventory.viewMode;

export const selectFilterDrawerOpen = (state: RootState) =>
  state.inventory.isFilterDrawerOpen;
