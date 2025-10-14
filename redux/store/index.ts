import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../slices/counter.slice";

// Khởi tạo store cho toàn bộ ứng dụng
const store = configureStore({
  reducer: {
    counter: counterSlice,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
