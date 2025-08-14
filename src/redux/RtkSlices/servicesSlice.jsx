import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiUrl } from "../../constans/url";

export const servicesSlice = createApi({
  reducerPath: "servicesSlice",
  baseQuery: fetchBaseQuery({ baseUrl: apiUrl }),
  keepUnusedDataFor: 2,
  endpoints: (builder) => ({
    getServices: builder.mutation({
      query: ({ headers }) => ({
        url: `services`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getEvents: builder.mutation({
      query: ({ headers }) => ({
        url: ``,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
 
    getImages: builder.mutation({
      query: ({ headers }) => ({
        url: ``,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),


  }),
});

export const { useGetServicesMutation, useGetEventsMutation  ,useGetImagesMutation} = servicesSlice;
