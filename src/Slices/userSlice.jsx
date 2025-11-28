import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,           // whole user object from backend
  accessToken: "",
  refreshToken: "",
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: (state, action) => {
      const { user, accessToken, refreshToken } = action.payload;

      state.user = user;                    // backend user object
      state.accessToken = accessToken;      // JWT access token
      state.refreshToken = refreshToken;    // refresh token
      state.isAuthenticated = true;
    },

     updateUserProfile: (state, action) => {
      if (state.user) {
        state.user.username = action.payload.username;
        state.user.email = action.payload.email;
      }
    },

    updateAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },

    logout: (state) => {
      state.user = null;
      state.accessToken = "";
      state.refreshToken = "";
      state.isAuthenticated = false;
    },
  },
});

export const { setUserData, updateAccessToken,updateUserProfile, logout } = userSlice.actions;
export default userSlice.reducer;
