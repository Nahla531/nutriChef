import { UI_MESSAGES } from '@/shared/constants/messages'

import { RecipeCard } from '../RecipeCard/RecipeCard'
import { RecipeCardSkeleton } from '../RecipeCardSkeleton/RecipeCardSkeleton'
import type { RecipeBasic } from '../../types'

interface RecipeGridProps {
  recipes: RecipeBasic[]
  isLoading?: boolean
  hasSearched?: boolean
  skeletonCount?: number
  emptyMessage?: string
}

export function RecipeGrid({
  recipes,
  isLoading = false,
  hasSearched = false,
  skeletonCount = 6,
  emptyMessage = UI_MESSAGES.noRecipesFound,
}: RecipeGridProps) {
  const isEmpty = recipes.length === 0 && !isLoading

  return (
    <section aria-labelledby="recipe-results-heading">
      <h2
        id="recipe-results-heading"
        className="text-xl font-semibold text-gray-900 mb-4 text-center"
      >
        {UI_MESSAGES.recipeResults}
      </h2>

      <div
        role="status"
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {isLoading
          ? UI_MESSAGES.loadingRecipes
          : hasSearched
            ? UI_MESSAGES.recipesFound(recipes.length)
            : ''}
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
        {isLoading
          ? Array.from({ length: skeletonCount }).map((_, index) => (
              <li key={`skeleton-${index}`}>
                <RecipeCardSkeleton />
              </li>
            ))
          : recipes.map((recipe) => (
              <li key={recipe.id}>
                <RecipeCard recipe={recipe} />
              </li>
            ))}
      </ul>

      {isEmpty && hasSearched && (
        <div className="text-center py-12">
          <p className="text-lg text-gray-700">{emptyMessage}</p>
        </div>
      )}
    </section>
  )
}

