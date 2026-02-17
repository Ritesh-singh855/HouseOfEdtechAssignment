import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { PreferencesState } from "@/types";

const initialState: PreferencesState = {
  theme: "system",
  notificationsEnabled: false,
  lastActiveAt: null,
  onboardingComplete: false,
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<PreferencesState["theme"]>) => {
      state.theme = action.payload;
    },
    setNotificationsEnabled: (state, action: PayloadAction<boolean>) => {
      state.notificationsEnabled = action.payload;
    },
    updateLastActive: (state) => {
      state.lastActiveAt = new Date().toISOString();
    },
    setOnboardingComplete: (state) => {
      state.onboardingComplete = true;
    },
  },
});

export const {
  setTheme,
  setNotificationsEnabled,
  updateLastActive,
  setOnboardingComplete,
} = preferencesSlice.actions;
export default preferencesSlice.reducer;
