import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

interface RecipesState {
  // Search state
  searchQuery: string
  excludeIngredients: string[]

  // Detail page state
  excludedIngredientIds: number[]
}

const initialState: RecipesState = {
  searchQuery: '',
  excludeIngredients: [],
  excludedIngredientIds: [],
}

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    addExcludeIngredient: (state, action: PayloadAction<string>) => {
      if (!state.excludeIngredients.includes(action.payload)) {
        state.excludeIngredients.push(action.payload)
      }
    },
    removeExcludeIngredient: (state, action: PayloadAction<string>) => {
      state.excludeIngredients = state.excludeIngredients.filter(
        (ingredient) => ingredient !== action.payload
      )
    },
    clearExcludeIngredients: (state) => {
      state.excludeIngredients = []
    },

    toggleIngredientExclusion: (state, action: PayloadAction<number>) => {
      const id = action.payload
      if (state.excludedIngredientIds.includes(id)) {
        state.excludedIngredientIds = state.excludedIngredientIds.filter(
          (existingId) => existingId !== id
        )
      } else {
        state.excludedIngredientIds.push(id)
      }
    },
    clearExcludedIngredientIds: (state) => {
      state.excludedIngredientIds = []
    },
  },
})

export const {
  setSearchQuery,
  addExcludeIngredient,
  removeExcludeIngredient,
  clearExcludeIngredients,
  toggleIngredientExclusion,
  clearExcludedIngredientIds,
} = recipesSlice.actions

export default recipesSlice.reducer
