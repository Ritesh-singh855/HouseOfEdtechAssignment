import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from "axios";
import { API_BASE_URL, API_TIMEOUT, RETRY_ATTEMPTS, STORAGE_KEYS } from "@/constants";
import { secureStorage } from "@/utils/secureStorage";

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await secureStorage.get(STORAGE_KEYS.ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
      _retryCount?: number;
    };

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = await secureStorage.get(STORAGE_KEYS.REFRESH_TOKEN);
        if (!refreshToken) return Promise.reject(error);

        const { data } = await axios.post(`${API_BASE_URL}/api/v1/users/refresh-token`, {
          refreshToken,
        });

        const newToken = data?.data?.accessToken;
        if (newToken) {
          await secureStorage.set(STORAGE_KEYS.ACCESS_TOKEN, newToken);
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }
          return api(originalRequest);
        }
      } catch {
        await secureStorage.delete(STORAGE_KEYS.ACCESS_TOKEN);
        await secureStorage.delete(STORAGE_KEYS.REFRESH_TOKEN);
      }
    }

    return Promise.reject(error);
  }
);

export async function apiCallWithRetry<T>(
  fn: () => Promise<T>,
  retries = RETRY_ATTEMPTS
): Promise<T> {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      const isLast = attempt === retries - 1;
      const axiosError = error as AxiosError;
      const isNetworkError = !axiosError.response;
      const isServerError = (axiosError.response?.status ?? 0) >= 500;

      if (isLast || (!isNetworkError && !isServerError)) {
        throw error;
      }

      await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }
  throw new Error("Max retries exceeded");
}

export default api;
