import api, { apiCallWithRetry } from "./client";
import { ENDPOINTS } from "@/constants";
import type {
  ApiResponse,
  AuthTokens,
  LoginCredentials,
  RegisterCredentials,
  User,
} from "@/types";

export const authApi = {
  login: (credentials: LoginCredentials) =>
    apiCallWithRetry(() =>
      api.post<ApiResponse<{ user: User } & AuthTokens>>(
        ENDPOINTS.LOGIN,
        credentials
      )
    ),

  register: (credentials: RegisterCredentials) =>
    apiCallWithRetry(() =>
      api.post<ApiResponse<{ user: User } & AuthTokens>>(
        ENDPOINTS.REGISTER,
        credentials
      )
    ),

  logout: () =>
    apiCallWithRetry(() => api.post(ENDPOINTS.LOGOUT)),

  getCurrentUser: () =>
    apiCallWithRetry(() =>
      api.get<ApiResponse<User>>(ENDPOINTS.CURRENT_USER)
    ),

  updateAvatar: (formData: FormData) =>
    apiCallWithRetry(() =>
      api.patch<ApiResponse<User>>(ENDPOINTS.UPDATE_AVATAR, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
    ),
};
