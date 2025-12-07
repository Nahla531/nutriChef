import { configureStore } from '@reduxjs/toolkit'

import { recipesApi } from '@/features/recipes/api/recipesApi'
import recipesReducer from '@/features/recipes/slices/recipesSlice'
import { uiReducer } from '@/features/ui/slices/uiSlice'

export const store = configureStore({
  reducer: {
    [recipesApi.reducerPath]: recipesApi.reducer,
    recipes: recipesReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(recipesApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
