/**
 * TypeScript types matching backend DTOs
 * Keep in sync with: backend/src/main/java/com/nutriChef/api/dto/
 */

// ============================================
// Request Types
// ============================================

/**
 * Request params for searching recipes
 * Maps to: RecipeSearchRequest.java
 */
export interface RecipeSearchParams {
  query: string
  excludeIngredients?: string[]
  number?: number // 1-100, default 10
  offset?: number // >= 0, default 0
}

/**
 * Request body for excluding ingredients from a recipe
 * Maps to: RecipeExcludeIngredientsRequest.java
 */
export interface RecipeExcludeIngredientsRequest {
  excludeIngredientIds: number[]
}

// ============================================
// Response Types
// ============================================

/**
 * Single ingredient with calorie info
 * Maps to: IngredientResponse.java
 */
export interface Ingredient {
  id: number
  name: string
  amount: number
  unit: string
  calories: number | null
}

/**
 * Basic recipe info for search results / grid view
 * Maps to: RecipeBasicResponse.java
 */
export interface RecipeBasic {
  id: number
  title: string
  image: string | null
  summary: string | null
  readyInMinutes: number | null
  totalCalories: number | null
}

/**
 * Detailed recipe info with ingredients
 * Maps to: RecipeDetailResponse.java
 */
export interface RecipeDetail {
  id: number
  title: string
  image: string | null
  summary: string | null
  sourceUrl: string | null
  readyInMinutes: number | null
  servings: number | null
  totalCalories: number | null
  ingredients: Ingredient[]
  instructions: string | null
}

/**
 * Paginated search response
 * Maps to: RecipeSearchResponse.java
 */
export interface RecipeSearchResponse {
  results: RecipeBasic[]
  totalResults: number
  number: number
  offset: number
}
