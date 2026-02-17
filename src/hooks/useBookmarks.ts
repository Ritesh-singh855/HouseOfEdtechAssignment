import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "./useRedux";
import {
  toggleBookmark,
  markNotificationSent,
} from "@/store/slices/bookmarksSlice";
import {
  selectBookmarkIds,
  selectBookmarkCount,
  selectNotificationSent,
  selectNotificationsEnabled,
} from "@/store/selectors";
import {
  scheduleBookmarkNotification,
} from "@/utils/notifications";
import { BOOKMARK_NOTIFICATION_THRESHOLD } from "@/constants";

export function useBookmarks() {
  const dispatch = useAppDispatch();
  const bookmarkIds = useAppSelector(selectBookmarkIds);
  const bookmarkCount = useAppSelector(selectBookmarkCount);
  const notificationSent = useAppSelector(selectNotificationSent);
  const notificationsEnabled = useAppSelector(selectNotificationsEnabled);

  const handleToggle = useCallback(
    async (courseId: string) => {
      dispatch(toggleBookmark(courseId));

      const isAdding = !bookmarkIds.includes(courseId);
      const newCount = isAdding ? bookmarkCount + 1 : bookmarkCount - 1;

      if (
        isAdding &&
        newCount >= BOOKMARK_NOTIFICATION_THRESHOLD &&
        !notificationSent &&
        notificationsEnabled
      ) {
        await scheduleBookmarkNotification();
        dispatch(markNotificationSent());
      }
    },
    [dispatch, bookmarkIds, bookmarkCount, notificationSent, notificationsEnabled]
  );

  const isBookmarked = useCallback(
    (courseId: string) => bookmarkIds.includes(courseId),
    [bookmarkIds]
  );

  return { bookmarkIds, bookmarkCount, handleToggle, isBookmarked };
}
