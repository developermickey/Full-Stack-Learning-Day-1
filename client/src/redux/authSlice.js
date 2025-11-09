import { createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios";
import { API_BASE_URL } from "../api/config";

// ✅ Login async thunk
export const loginUser = createAsyncThunk("auth/logginUser", async(credentials, {rejectWithValue}) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/api/user/login`, credentials, {
            withCredentials: true,
        })
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
         return response.data;
    } catch (error) {
         return rejectWithValue(error.response?.data || { message: "Server Error" });
    }
})

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem("token"),
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    },extraReducers: (builder) => {
    builder
    .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
    }
}); 

export const { logout } = authSlice.actions;
export default authSlice.reducer;