import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  estaAutenticado: false,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action) {
      state.estaAutenticado = true;
      state.user = action.payload;
    },
    logoutSuccess(state) {
      state.estaAutenticado = false;
      state.user = null;
    },
  },
});

export const { loginSuccess, logoutSuccess } = authSlice.actions;
export default authSlice.reducer;
