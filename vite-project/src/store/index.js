import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './searchSlice';

// 仅配置Redux Store，无任何JSX代码
export const store = configureStore({
  reducer: {
    search: searchReducer,
  },
});