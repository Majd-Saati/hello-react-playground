// RtkSlices/editSlice.js
import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  services: [],
  laNews: [],
  portalRounds: [],
  Runs: [],
  winners: [],
  points: [],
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
    setInfo: (state, action) => {
      const { who, vision, goal, hours, address, numbers } = action.payload;
      state.info = { who, vision, goal, hours, address, numbers };
    },
    setPoints: (state, action) => {
      state.points = action.payload;
    },
  },
});

export const {
  setServices,
  setPortalRounds,
  setRuns,
  setWinners,
  setInfo,
  setPoints,
} = dataSlice.actions;
export default dataSlice.reducer;
