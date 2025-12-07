import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface UiState {
  isGlobalLoading: boolean
  loadingMessage: string | null
}

const initialState: UiState = {
  isGlobalLoading: false,
  loadingMessage: null,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showGlobalLoader: (state, action: PayloadAction<string | undefined>) => {
      state.isGlobalLoading = true
      state.loadingMessage = action.payload || 'Loading...'
    },
    hideGlobalLoader: (state) => {
      state.isGlobalLoading = false
      state.loadingMessage = null
    },
  },
})

export const { showGlobalLoader, hideGlobalLoader } = uiSlice.actions
export const uiReducer = uiSlice.reducer
