import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { BookmarksState } from "@/types";

const initialState: BookmarksState = {
  ids: [],
  notificationSent: false,
};

const bookmarksSlice = createSlice({
  name: "bookmarks",
  initialState,
  reducers: {
    toggleBookmark: (state, action: PayloadAction<string>) => {
      const index = state.ids.indexOf(action.payload);
      if (index >= 0) {
        state.ids.splice(index, 1);
      } else {
        state.ids.push(action.payload);
      }
    },
    markNotificationSent: (state) => {
      state.notificationSent = true;
    },
    resetNotificationFlag: (state) => {
      state.notificationSent = false;
    },
  },
});

export const { toggleBookmark, markNotificationSent, resetNotificationFlag } =
  bookmarksSlice.actions;
export default bookmarksSlice.reducer;
