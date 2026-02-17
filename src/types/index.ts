export interface User {
  _id: string;
  username: string;
  email: string;
  avatar?: {
    url: string;
    localPath: string;
  };
  role: string;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
}

export interface Instructor {
  id: string;
  name: string;
  email: string;
  avatar: string;
  location: string;
  phone: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  instructor: Instructor;
  rating: number;
  enrolledCount: number;
  duration: string;
  level: string;
  tags: string[];
}

export interface CoursesState {
  list: Course[];
  selected: Course | null;
  searchQuery: string;
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  enrolledIds: string[];
}

export interface BookmarksState {
  ids: string[];
  notificationSent: boolean;
}

export interface PreferencesState {
  theme: "light" | "dark" | "system";
  notificationsEnabled: boolean;
  lastActiveAt: string | null;
  onboardingComplete: boolean;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  statusCode: number;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: {
    data: T[];
    page: number;
    limit: number;
    totalPages: number;
    totalItems: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  message: string;
  statusCode: number;
  success: boolean;
}

export interface RandomUser {
  id: { value: string };
  name: { first: string; last: string };
  email: string;
  picture: { large: string; medium: string; thumbnail: string };
  location: { city: string; country: string };
  phone: string;
  cell: string;
}

export interface RandomProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  tags?: string[];
}

export interface WebViewMessage {
  type: string;
  payload: unknown;
}

export type RootStackParamList = {
  "(auth)": undefined;
  "(tabs)": undefined;
  "course/[id]": { id: string };
  "webview/[id]": { id: string };
};
