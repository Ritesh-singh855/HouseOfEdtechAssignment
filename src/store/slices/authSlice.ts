import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { authApi } from "@/api/auth";
import { secureStorage } from "@/utils/secureStorage";
import { STORAGE_KEYS } from "@/constants";
import type { AuthState, LoginCredentials, RegisterCredentials, User } from "@/types";

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const { data } = await authApi.login(credentials);
      return data.data;
    } catch (error: unknown) {
      const msg =
        (error as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Login failed. Please try again.";
      return rejectWithValue(msg);
    }
  }
);

export const registerThunk = createAsyncThunk(
  "auth/register",
  async (credentials: RegisterCredentials, { rejectWithValue }) => {
    try {
      const { data } = await authApi.register(credentials);
      return data.data;
    } catch (error: unknown) {
      const msg =
        (error as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Registration failed. Please try again.";
      return rejectWithValue(msg);
    }
  }
);

export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout();
    } catch (error) {
      console.log("Backend logout failed");
    } finally {
      await secureStorage.delete(STORAGE_KEYS.ACCESS_TOKEN);
      await secureStorage.delete(STORAGE_KEYS.REFRESH_TOKEN);
    }
  }
);

export const restoreSessionThunk = createAsyncThunk(
  "auth/restoreSession",
  async (_, { rejectWithValue }) => {
    try {
      const token = await secureStorage.get(STORAGE_KEYS.ACCESS_TOKEN);
      if (!token) return rejectWithValue("No session");

      const { data } = await authApi.getCurrentUser();
      return { user: data.data, accessToken: token };
    } catch {
      await secureStorage.delete(STORAGE_KEYS.ACCESS_TOKEN);
      await secureStorage.delete(STORAGE_KEYS.REFRESH_TOKEN);
      return rejectWithValue("Session expired");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    updateUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    const handlePending = (state: AuthState) => {
      state.loading = true;
      state.error = null;
    };

    builder
      .addCase(loginThunk.pending, handlePending)
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
        secureStorage.set(STORAGE_KEYS.ACCESS_TOKEN, action.payload.accessToken);
        secureStorage.set(STORAGE_KEYS.REFRESH_TOKEN, action.payload.refreshToken);
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(registerThunk.pending, handlePending)
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
        secureStorage.set(STORAGE_KEYS.ACCESS_TOKEN, action.payload.accessToken);
        secureStorage.set(STORAGE_KEYS.REFRESH_TOKEN, action.payload.refreshToken);
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
     .addCase(logoutThunk.fulfilled, () => initialState)
     .addCase(logoutThunk.rejected, () => initialState)
      .addCase(restoreSessionThunk.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.isAuthenticated = true;
      })
      .addCase(restoreSessionThunk.rejected, () => initialState);
  },
});

export const { clearError, updateUser } = authSlice.actions;
export default authSlice.reducer;
