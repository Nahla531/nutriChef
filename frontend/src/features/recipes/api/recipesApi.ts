import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { API_BASE_URL, API_ENDPOINTS } from '@/app/config/api'

import type {
  RecipeDetail,
  RecipeExcludeIngredientsRequest,
  RecipeSearchParams,
  RecipeSearchResponse,
} from '../types'

export const recipesApi = createApi({
  reducerPath: 'recipesApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (builder) => ({
    searchRecipes: builder.query<RecipeSearchResponse, RecipeSearchParams>({
      query: (params) => ({
        url: API_ENDPOINTS.recipes.search,
        params: {
          query: params.query,
          excludeIngredients: params.excludeIngredients?.join(','),
          number: params.number,
          offset: params.offset,
        },
      }),
    }),

    getRecipeDetail: builder.query<RecipeDetail, number>({
      query: (id) => API_ENDPOINTS.recipes.detail(id),
    }),

    excludeIngredients: builder.mutation<
      RecipeDetail,
      { recipeId: number; body: RecipeExcludeIngredientsRequest }
    >({
      query: ({ recipeId, body }) => ({
        url: API_ENDPOINTS.recipes.exclude(recipeId),
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const {
  useSearchRecipesQuery,
  useGetRecipeDetailQuery,
  useExcludeIngredientsMutation,
} = recipesApi
