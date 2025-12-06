import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { APP_ROUTES } from '@/app/config/routes'
import { UI_MESSAGES } from '@/shared/constants/messages'
import { ErrorMessage } from '@/shared/components/feedback/ErrorMessage'
import { FullScreenLoader } from '@/shared/components/feedback/FullScreenLoader'
import { getErrorMessage, getErrorTitle } from '@/shared/utils/errorUtils'

import { useGetRecipeDetailQuery } from '../api/recipesApi'
import { CaloriesSummary } from '../components/CaloriesSummary/CaloriesSummary'
import { IngredientList } from '../components/IngredientList/IngredientList'

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const recipeId = Number(id)

  const { data: recipe, isLoading, error } = useGetRecipeDetailQuery(recipeId)

  const [excludedIds, setExcludedIds] = useState<number[]>([])

  const handleToggleIngredient = (ingredientId: number) => {
    setExcludedIds((prev) =>
      prev.includes(ingredientId)
        ? prev.filter((id) => id !== ingredientId)
        : [...prev, ingredientId]
    )
  }

  const handleResetExclusions = () => {
    setExcludedIds([])
  }

  const adjustedCalories = useMemo(() => {
    if (!recipe) return null

    if (excludedIds.length === 0) {
      return recipe.totalCalories
    }

    const remainingIngredients = recipe.ingredients.filter(
      (ing) => !excludedIds.includes(ing.id)
    )

    return remainingIngredients.reduce(
      (sum, ing) => sum + (ing.calories || 0),
      0
    )
  }, [recipe, excludedIds])

  // Update page title and meta when recipe loads
  useEffect(() => {
    if (recipe) {
      document.title = `${recipe.title} | NutriChef`

      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]')
      if (metaDescription) {
        const calories = recipe.totalCalories
          ? `${Math.round(recipe.totalCalories)} calories`
          : ''
        const time = recipe.readyInMinutes
          ? `Ready in ${recipe.readyInMinutes} min`
          : ''
        const description = [calories, time].filter(Boolean).join(' · ')
        metaDescription.setAttribute('content', description || recipe.title)
      }
    }
  }, [recipe])

  if (isLoading) {
    return <FullScreenLoader message={UI_MESSAGES.loadingRecipe} />
  }

  if (error || !recipe) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto p-6 space-y-4">
          <Link
            to={APP_ROUTES.home}
            className="inline-flex items-center text-base text-green-700 font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 rounded"
          >
            {UI_MESSAGES.backToSearch}
          </Link>

          <ErrorMessage
            title={getErrorTitle(error)}
            message={getErrorMessage(error)}
            showRetry={false}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto p-6">
        {/* Back link */}
        <Link
          to={APP_ROUTES.home}
          className="inline-flex items-center text-base text-green-700 font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 rounded mb-4"
        >
          {UI_MESSAGES.backToSearch}
        </Link>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Recipe content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero image */}
            <div className="relative">
              {recipe.image ? (
                <img
                  src={recipe.image}
                  alt={`${recipe.title} - Recipe photo`}
                  className="w-full h-96 object-cover rounded-lg"
                  loading="eager"
                />
              ) : (
                <div className="w-full h-96 bg-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-6xl font-bold">
                    {recipe.title.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {/* Title and meta */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {recipe.title}
              </h1>

              <div className="flex flex-wrap gap-4 text-base text-gray-700 font-medium">
                {recipe.readyInMinutes && (
                  <span className="flex items-center gap-1">
                    🕐 {recipe.readyInMinutes} mins
                  </span>
                )}
                {recipe.servings && (
                  <span className="flex items-center gap-1">
                    🍽️ {recipe.servings} servings
                  </span>
                )}
              </div>
            </div>

            {/* Overview */}
            {recipe.summary && (
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                  {UI_MESSAGES.overview}
                </h2>
                <div
                  className="text-base text-gray-800 leading-relaxed prose prose-base max-w-none"
                  dangerouslySetInnerHTML={{ __html: recipe.summary }}
                />
              </section>
            )}

            {/* Instructions */}
            {recipe.instructions && (
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                  {UI_MESSAGES.instructions}
                </h2>
                <div
                  className="text-base text-gray-800 leading-relaxed prose prose-base max-w-none"
                  dangerouslySetInnerHTML={{ __html: recipe.instructions }}
                />
              </section>
            )}
          </div>

          {/* Right column - Nutrition & Ingredients */}
          <div className="space-y-6">
            {/* Nutrition Facts Card */}
            <CaloriesSummary
              totalCalories={adjustedCalories}
              hasExclusions={excludedIds.length > 0}
            />

            {/* Ingredients Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  {UI_MESSAGES.ingredientsTitle}
                </h2>
                {excludedIds.length > 0 && (
                  <button
                    onClick={handleResetExclusions}
                    className="text-sm font-semibold text-green-700 hover:text-green-900 hover:underline focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 rounded"
                  >
                    {UI_MESSAGES.resetAll}
                  </button>
                )}
              </div>

              <p className="text-sm text-gray-700 italic mb-4">
                {UI_MESSAGES.excludeIngredientsInstructions}
              </p>

              <IngredientList
                ingredients={recipe.ingredients}
                excludedIds={excludedIds}
                onToggle={handleToggleIngredient}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
