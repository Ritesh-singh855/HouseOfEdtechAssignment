import api, { apiCallWithRetry } from "./client";
import { ENDPOINTS, PAGE_LIMIT } from "@/constants";
import type { PaginatedResponse, RandomProduct, RandomUser } from "@/types";

export const coursesApi = {
  getInstructors: (page = 1) =>
    apiCallWithRetry(() =>
      api.get<PaginatedResponse<RandomUser>>(ENDPOINTS.RANDOM_USERS, {
        params: { page, limit: PAGE_LIMIT },
      })
    ),

  getCourses: (page = 1) =>
    apiCallWithRetry(() =>
      api.get<PaginatedResponse<RandomProduct>>(ENDPOINTS.RANDOM_PRODUCTS, {
        params: { page, limit: PAGE_LIMIT },
      })
    ),
};
