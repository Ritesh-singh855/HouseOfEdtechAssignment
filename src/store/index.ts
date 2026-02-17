import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";

import authReducer from "./slices/authSlice";
import coursesReducer from "./slices/coursesSlice";
import bookmarksReducer from "./slices/bookmarksSlice";
import preferencesReducer from "./slices/preferencesSlice";

const coursesPersistConfig = {
  key: "courses",
  storage: AsyncStorage,
  whitelist: ["enrolledIds"], // only persist enrolledIds
};

const rootReducer = combineReducers({
  auth: authReducer,
  courses: persistReducer(coursesPersistConfig, coursesReducer),
  bookmarks: bookmarksReducer,
  preferences: preferencesReducer,
});

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["auth", "bookmarks", "preferences", "courses"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
