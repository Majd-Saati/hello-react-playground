import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiUrl } from "../../constans/url";

export const newsSlice = createApi({
  reducerPath: "newsSlice",
  baseQuery: fetchBaseQuery({ baseUrl: apiUrl }),
  keepUnusedDataFor: 2,
  endpoints: (builder) => ({

    getlatestNews: builder.mutation({
      query: ({ headers }) => ({
        url: `latest_knews`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),

    getNews: builder.mutation({
      query: ({ headers }) => ({
        url: `knews`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
sendEmail: builder.mutation({
  query: ({ headers, body }) => ({
    url: `send_email`,
    method: 'POST',
    headers: headers,
    body: body,  // <- important!
  }),
  keepUnusedDataFor: 20,
}),


  }),
});

export const { useGetlatestNewsMutation, useGetNewsMutation, useSendEmailMutation } = newsSlice;
