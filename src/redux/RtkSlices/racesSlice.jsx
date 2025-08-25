import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { racesUrl } from "../../constans/url";

export const racesSlice = createApi({
  reducerPath: "racesSlice",
  baseQuery: fetchBaseQuery({ baseUrl: racesUrl }),
  keepUnusedDataFor: 2,
  endpoints: (builder) => ({
    getRaces: builder.mutation({
      query: ({ headers }) => ({
        url: `race/races`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getRace: builder.mutation({
      query: ({id, headers }) => ({
        url: `race/race/${id}`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getSex: builder.mutation({
      query: ({ selectedRaceId, type, headers }) => ({
        url: `race/round_camel_sex?race=${selectedRaceId}&type=${type}`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getAge: builder.mutation({
      query: ({ selectedRaceId, type, sex, headers }) => ({
        url: `/race/round_camel_age?race=${selectedRaceId}&type=${type}&sex=${sex}`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),

    getRounds: builder.mutation({
      query: ({ selectedRaceId, type, sex, age, headers }) => ({
        url: `/race/portal_rounds?race=${selectedRaceId}&sex=${sex}&age=${age}&type=${type}`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),

    getInfo: builder.mutation({
      query: ({ headers }) => ({
        url: `/portal/data`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getRuns: builder.mutation({
      query: ({ id, headers }) => ({
        url: `/race/rounds?race=${id}`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getWinners: builder.mutation({
      query: ({ id, headers }) => ({
        url: `/race/portal_winners?round=${id}`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getPoints: builder.mutation({
      query: ({ headers }) => ({
        url: `/portal/sword_of_point`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getAllSeasons: builder.mutation({
      query: ({ headers }) => ({
        url: "/portal/all_seasons",
        method: "GET",
        headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getTrainerOfSeason: builder.mutation({
      query: ({ headers, season_id }) => ({
        url: `/portal/trainer_of_season?season_id=${season_id}`,
        method: "GET",
        headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getRiderOfSeason: builder.mutation({
      query: ({ headers, season_id }) => ({
        url: `/portal/rider_of_a_season?season_id=${season_id}`,
        method: "GET",
        headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getSwordOfSeason: builder.mutation({
      query: ({ headers, season_id }) => ({
        url: `/portal/saudi_sword_of_a_season?season_id=${season_id}`,
        method: "GET",
        headers,
      }),
      keepUnusedDataFor: 20,
    }),
    getStatistics: builder.mutation({
      query: ({ headers }) => ({
        url: `/portal/statistics`,
        headers: headers,
      }),
      keepUnusedDataFor: 20,
    }),
  }),
});

export const {
  useGetRacesMutation,
  useGetSexMutation,
  useGetAgeMutation,
  useGetRoundsMutation,
  useGetInfoMutation,
  useGetRunsMutation,
  useGetWinnersMutation,
  useGetPointsMutation,
  useGetRaceMutation,
  useGetAllSeasonsMutation,
  useGetTrainerOfSeasonMutation,
  useGetRiderOfSeasonMutation,
  useGetSwordOfSeasonMutation,
  useGetStatisticsMutation,
} = racesSlice;
