import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./api/baseApi";
import inventoryReducer from "./slices/inventorySlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      inventory: inventoryReducer,
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
