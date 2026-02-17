export const API_BASE_URL = "https://api.freeapi.app";

export const ENDPOINTS = {
  LOGIN: "/api/v1/users/login",
  REGISTER: "/api/v1/users/register",
  LOGOUT: "/api/v1/users/logout",
  REFRESH_TOKEN: "/api/v1/users/refresh-token",
  CURRENT_USER: "/api/v1/users/current-user",
  UPDATE_AVATAR: "/api/v1/users/avatar",
  RANDOM_USERS: "/api/v1/public/randomusers",
  RANDOM_PRODUCTS: "/api/v1/public/randomproducts",
} as const;

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  USER_DATA: "user_data",
  BOOKMARKS: "bookmarks",
  PREFERENCES: "preferences",
  LAST_ACTIVE: "last_active",
  ENROLLED_COURSES: "enrolled_courses",
} as const;

export const NOTIFICATION_IDS = {
  BOOKMARK_MILESTONE: "bookmark-milestone",
  INACTIVITY_REMINDER: "inactivity-reminder",
} as const;

export const BOOKMARK_NOTIFICATION_THRESHOLD = 5;
export const INACTIVITY_HOURS = 24;
export const API_TIMEOUT = 15000;
export const RETRY_ATTEMPTS = 3;
export const PAGE_LIMIT = 10;
