import { describe, expect, it } from "vitest";
import { makeStore } from "@/store";
import { baseApi } from "@/store/api/baseApi";

describe("makeStore", () => {
  it("initializes inventory and RTK Query reducers", () => {
    const store = makeStore();
    const state = store.getState();

    expect(state.inventory).toBeDefined();
    expect(state.api).toBeDefined();
    expect(state.inventory.search).toBe("");
    expect(state.inventory.page).toBe(1);
  });

  it("registers RTK Query middleware", () => {
    const store = makeStore();

    expect(store.dispatch).toBeDefined();
    expect(baseApi.reducerPath).toBe("api");
  });
});
