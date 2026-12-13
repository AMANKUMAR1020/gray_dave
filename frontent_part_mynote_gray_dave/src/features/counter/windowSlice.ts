import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface WindowState {
  height: number;
  width: number;
}

const initialState: WindowState = {
  height: window.innerHeight,
  width: window.innerWidth,
}

export const windowSlice = createSlice({
  name: 'window',
  initialState,
  reducers: {
    setWindowSize: (state, action: PayloadAction<{height: number; width: number}>) => {
      state.height = action.payload.height;
      state.width = action.payload.width;
    },
    getWindowSize: (state) => {
      state.height = window.innerHeight;
      state.width = window.innerWidth;
    }
  },
})

export const { setWindowSize, getWindowSize } = windowSlice.actions

export default windowSlice.reducer