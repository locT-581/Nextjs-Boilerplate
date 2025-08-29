'use client';

import { createSlice } from '@reduxjs/toolkit';

type InitState = {
  token?: string;
};

const initialState: InitState = {
  token: undefined,
};

const authSlice = createSlice({
  name: 'authSlice',
  initialState,
  reducers: {
    setToken(state, action) {
      state.token = action.payload;
    },
  },
});

const { actions, reducer } = authSlice;
export const { setToken } = actions;
export default reducer;
