import { createSlice } from "@reduxjs/toolkit";

const AuthSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    loader: true,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    stopLoading: (state) => {
      state.loader = false;
    },
    startLoading: (state) => {
      state.loader = true;
    },
  },
});

export const { logout, setUser, stopLoading, startLoading } = AuthSlice.actions;
export default AuthSlice.reducer;
