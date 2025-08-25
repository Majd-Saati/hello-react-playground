// RtkSlices/editSlice.js
import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  services: [],
  laNews: [],
  portalRounds: [],
  Runs: [],
  winners: [],
  winners2: [],
  points: [],
  statistics : {},
  info: [
    // {
    //   hours: null,
    //   address: null,
    //   numbers: null,
    // },
  ],
};

export const dataSlice = createSlice({
  name: "dataSlice",
  initialState,
  reducers: {
    setServices: (state, action) => {
      state.services = action.payload;
    },

    setPortalRounds: (state, action) => {
      state.portalRounds = action.payload;
    },
    setRuns: (state, action) => {
      state.Runs = action.payload;
    },
    setWinners: (state, action) => {
      state.winners = action.payload;
    },
    setWinners2: (state, action) => {
      state.winners2 = action.payload;
    },
    setInfo: (state, action) => {
      const { who, vision, goal, hours, address, numbers } = action.payload;
      state.info = { who, vision, goal, hours, address, numbers };
    },
    setPoints: (state, action) => {
      state.points = action.payload;
    },
    setStatistics : (state, action) => {
      state.statistics = action.payload;
    },
  },
});

export const {
  setServices,
  setPortalRounds,
  setRuns,
  setWinners,setWinners2,
  setInfo,
  setPoints,
  setStatistics
} = dataSlice.actions;
export default dataSlice.reducer;
