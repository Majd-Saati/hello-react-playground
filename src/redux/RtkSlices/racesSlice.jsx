import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { racesUrl } from "../../constans/url";

export const racesSlice = createApi({
  reducerPath: "racesSlice",
  baseQuery: fetchBaseQuery({ baseUrl: racesUrl }),
  keepUnusedDataFor: 2,
  endpoints: (builder) => ({
    getRaces: builder.query({
      query: ({ headers }) => ({
        url: `race/races`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getRace: builder.query({
      query: ({id, headers }) => ({
        url: `race/race/${id}`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getSex: builder.query({
      query: ({ selectedRaceId, type, headers }) => ({
        url: `race/round_camel_sex?race=${selectedRaceId}&type=${type}`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getAge: builder.query({
      query: ({ selectedRaceId, type, sex, headers }) => ({
        url: `/race/round_camel_age?race=${selectedRaceId}&type=${type}&sex=${sex}`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),

    getRounds: builder.query({
      query: ({ selectedRaceId, type, sex, age, headers }) => ({
        url: `/race/portal_rounds?race=${selectedRaceId}&sex=${sex}&age=${age}&type=${type}`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),

    getInfo: builder.query({
      query: ({ headers }) => ({
        url: `/portal/data`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getRuns: builder.query({
      query: ({ id, headers }) => ({
        url: `/race/rounds?race=${id}`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getWinners: builder.query({
      query: ({ id, headers }) => ({
        url: `/race/portal_winners?round=${id}`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getPoints: builder.query({
      query: ({ headers }) => ({
        url: `/portal/sword_of_point`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getAllSeasons: builder.query({
      query: ({ headers }) => ({
        url: "/portal/all_seasons",
        method: "GET",
        headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getTrainerOfSeason: builder.query({
      query: ({ headers, season_id }) => ({
        url: `/portal/trainer_of_season?season_id=${season_id}`,
        method: "GET",
        headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getRiderOfSeason: builder.query({
      query: ({ headers, season_id }) => ({
        url: `/portal/rider_of_a_season?season_id=${season_id}`,
        method: "GET",
        headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getSwordOfSeason: builder.query({
      query: ({ headers, season_id }) => ({
        url: `/portal/saudi_sword_of_a_season?season_id=${season_id}`,
        method: "GET",
        headers,
      }),
      keepUnusedDataFor: 3600,
    }),
    getStatistics: builder.query({
      query: ({ headers }) => ({
        url: `/portal/statistics`,
        headers: headers,
      }),
      keepUnusedDataFor: 3600,
    }),
  }),
});

export const {
  useGetRacesQuery,
  useGetSexQuery,
  useGetAgeQuery,
  useGetRoundsQuery,
  useGetInfoQuery,
  useGetRunsQuery,
  useGetWinnersQuery,
  useGetPointsQuery,
  useGetRaceQuery,
  useGetAllSeasonsQuery,
  useGetTrainerOfSeasonQuery,
  useGetRiderOfSeasonQuery,
  useGetSwordOfSeasonQuery,
  useGetStatisticsQuery,
} = racesSlice;
