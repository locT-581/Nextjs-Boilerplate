import { combineReducers } from '@reduxjs/toolkit';

import { api } from '@/libs/rtk-query/api';
import mainSlice from './mainSlice';
import authSlice from './authSlice';

export default combineReducers({
  [api.reducerPath]: api.reducer,
  mainSlice,
  authSlice,
});
