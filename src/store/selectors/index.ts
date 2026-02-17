import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../index";

export const selectAuth = (state: RootState) => state.auth;
export const selectCourses = (state: RootState) => state.courses;
export const selectBookmarks = (state: RootState) => state.bookmarks;
export const selectPreferences = (state: RootState) => state.preferences;

export const selectIsAuthenticated = createSelector(
  selectAuth,
  (auth) => auth.isAuthenticated
);

export const selectCurrentUser = createSelector(selectAuth, (auth) => auth.user);

export const selectAuthLoading = createSelector(selectAuth, (auth) => auth.loading);

export const selectAuthError = createSelector(selectAuth, (auth) => auth.error);

export const selectAllCourses = createSelector(selectCourses, (c) => c.list);

export const selectSearchQuery = createSelector(selectCourses, (c) => c.searchQuery);

export const selectCoursesLoading = createSelector(selectCourses, (c) => c.loading);

export const selectCoursesError = createSelector(selectCourses, (c) => c.error);

export const selectSelectedCourse = createSelector(selectCourses, (c) => c.selected);

export const selectEnrolledIds = createSelector(selectCourses, (c) => c.enrolledIds);

export const selectFilteredCourses = createSelector(
  selectAllCourses,
  selectSearchQuery,
  (courses, query) => {
    if (!query.trim()) return courses;
    const q = query.toLowerCase();
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.instructor.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }
);

export const selectBookmarkIds = createSelector(selectBookmarks, (b) => b.ids);

export const selectBookmarkCount = createSelector(
  selectBookmarks,
  (b) => b.ids.length
);

export const selectNotificationSent = createSelector(
  selectBookmarks,
  (b) => b.notificationSent
);

export const selectBookmarkedCourses = createSelector(
  selectAllCourses,
  selectBookmarkIds,
  (courses, ids) => courses.filter((c) => ids.includes(c.id))
);

export const selectIsBookmarked = (courseId: string) =>
  createSelector(selectBookmarkIds, (ids) => ids.includes(courseId));

export const selectIsEnrolled = (courseId: string) =>
  createSelector(selectEnrolledIds, (ids) => ids.includes(courseId));

export const selectNotificationsEnabled = createSelector(
  selectPreferences,
  (p) => p.notificationsEnabled
);

export const selectTheme = createSelector(selectPreferences, (p) => p.theme);