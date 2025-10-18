import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiUrl } from "../../constans/url";

export const servicesSlice = createApi({
  reducerPath: "servicesSlice",
  baseQuery: fetchBaseQuery({ baseUrl: apiUrl }),
  keepUnusedDataFor: 2,
  endpoints: (builder) => ({
    getServices: builder.query({
      query: ({ headers }) => ({
        url: `services`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600, // 1 hour cache
    }),

    getImages: builder.query({
      query: ({ headers }) => ({
        url: `sliders`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600, // 1 hour cache
    }),


  }),
});

export const { useGetServicesQuery, useGetImagesQuery } = servicesSlice;
