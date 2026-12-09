import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: "https://dummyjson.com/",
});

const baseQueryWithFailure: typeof rawBaseQuery = async (
  args,
  api,
  extraOptions,
) => {
  if (api.type === "mutation" && Math.random() < 0.2) {
    return {
      error: {
        status: 503,
        data: {
          message: "Simulated server failure. Please retry.",
        },
      },
    };
  }

  return rawBaseQuery(args, api, extraOptions);
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithFailure,
  tagTypes: ["Product"],
  endpoints: () => ({}),
});
