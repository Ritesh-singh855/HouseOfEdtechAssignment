import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { coursesApi } from "@/api/courses";
import { transformProductToCourse, transformUserToInstructor } from "@/utils/transformers";
import type { Course, CoursesState } from "@/types";

const initialState: CoursesState = {
  list: [],
  selected: null,
  searchQuery: "",
  loading: false,
  error: null,
  refreshing: false,
  enrolledIds: [],
};

export const fetchCoursesThunk = createAsyncThunk(
  "courses/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const [usersRes, productsRes] = await Promise.all([
        coursesApi.getInstructors(),
        coursesApi.getCourses(),
      ]);

      const users = usersRes.data?.data?.data ?? [];
      const products = productsRes.data?.data?.data ?? [];

      const instructors = users.map((u, i) => transformUserToInstructor(u, i));
      const courses = products.map((p, i) =>
        transformProductToCourse(p, instructors[i % instructors.length], i)
      );

      return courses;
    } catch (error: unknown) {
      const msg =
        (error as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Failed to load courses. Pull down to retry.";
      return rejectWithValue(msg);
    }
  }
);

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    setSelected: (state, action: PayloadAction<Course | null>) => {
      state.selected = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    enrollCourse: (state, action: PayloadAction<string>) => {
      if (!state.enrolledIds.includes(action.payload)) {
        state.enrolledIds.push(action.payload);
        const course = state.list.find((c) => c.id === action.payload);
        if (course) course.enrolledCount += 1;
      }
    },
    setRefreshing: (state, action: PayloadAction<boolean>) => {
      state.refreshing = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoursesThunk.pending, (state) => {
        state.loading = state.list.length === 0;
        state.error = null;
      })
      .addCase(fetchCoursesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.refreshing = false;
        state.list = action.payload;
      })
      .addCase(fetchCoursesThunk.rejected, (state, action) => {
        state.loading = false;
        state.refreshing = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelected, setSearchQuery, enrollCourse, setRefreshing, clearError } =
  coursesSlice.actions;
export default coursesSlice.reducer;
