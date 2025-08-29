import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

type InitState = {
  appLoading: boolean;
  assets:
    | {
      icons?: Record<string, string>;
      images?: Record<string, string>;
      videos?: Record<string, string>;
      jsons?: Record<string, string>;
      sounds?: Record<string, string>;
    }
    | undefined;
  safePadding: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };

  error: string | null;
};

const initialState: InitState = {
  appLoading: false,
  assets: undefined,
  safePadding: {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  error: null,
};

const mainSlice = createSlice({
  name: 'main',
  initialState,
  reducers: {
    turnOnLoading(state) {
      state.appLoading = true;
    },
    turnOffLoading(state) {
      state.appLoading = false;
    },
    setSafePadding(state, action: PayloadAction<InitState['safePadding']>) {
      state.safePadding = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

const { actions, reducer } = mainSlice;
export const {
  setError,
  turnOnLoading,
  turnOffLoading,
  setSafePadding,
} = actions;
export default reducer;
