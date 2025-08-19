import { configureStore } from "@reduxjs/toolkit";
import { servicesSlice } from "./RtkSlices/servicesSlice";
import { newsSlice } from "./RtkSlices/newsSlice";
import dataSlice from "./RtkSlices/dataSlice";
import { racesSlice } from "./RtkSlices/racesSlice";
import storage from "redux-persist/lib/storage"; // default to localStorage for web
import { persistStore, persistReducer } from "redux-persist";

// Persist config for `dataSlice`
const dataPersistConfig = {
  key: "dataSlice",
  storage,
};

// Persisted reducer
const persistedDataReducer = persistReducer(dataPersistConfig, dataSlice);

const store = configureStore({
  reducer: {
    [servicesSlice.reducerPath]: servicesSlice.reducer,
    [newsSlice.reducerPath]: newsSlice.reducer,
    [racesSlice.reducerPath]: racesSlice.reducer,
    dataSlice: persistedDataReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(
      servicesSlice.middleware,
      newsSlice.middleware,
      racesSlice.middleware
    ),
});

export const persistor = persistStore(store);
export default store;
