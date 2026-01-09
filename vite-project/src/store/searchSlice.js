import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
  name: 'search',
  initialState: { history: [] },
  reducers: {
    // 添加搜索历史（去重、最多10条）
    addHistory: (state, action) => {
      const val = action.payload.trim();
      state.history = [val, ...state.history.filter(item => item !== val)].slice(0, 10);
    },
    // 清空历史
    clearHistory: (state) => { state.history = []; },
    // 点击历史置顶
    moveToTop: (state, action) => {
      const val = action.payload;
      state.history = [val, ...state.history.filter(item => item !== val)];
    },
  },
});

export const { addHistory, clearHistory, moveToTop } = searchSlice.actions;
export default searchSlice.reducer; 