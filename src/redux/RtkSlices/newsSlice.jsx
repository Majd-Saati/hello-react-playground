import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiUrl } from "../../constans/url";

export const newsSlice = createApi({
  reducerPath: "newsSlice",
  baseQuery: fetchBaseQuery({ baseUrl: apiUrl }),
  keepUnusedDataFor: 2,
  endpoints: (builder) => ({

    getlatestNews: builder.query({
      query: ({ headers }) => ({
        url: `latest_knews`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600, // 1 hour cache
    }),

    getNews: builder.query({
      query: ({ headers }) => ({
        url: `knews`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600, // 1 hour cache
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

export const { useGetlatestNewsQuery, useGetNewsQuery, useSendEmailMutation } = newsSlice;
