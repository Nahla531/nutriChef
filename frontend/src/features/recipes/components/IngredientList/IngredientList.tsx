import { UI_MESSAGES } from '@/shared/constants/messages'

import type { Ingredient } from '../../types'

interface IngredientListProps {
  ingredients: Ingredient[]
  excludedIds: number[]
  onToggle: (id: number) => void
}

export function IngredientList({
  ingredients,
  excludedIds,
  onToggle,
}: IngredientListProps) {
  if (ingredients.length === 0) {
    return (
      <p className="text-gray-700 text-base">
        {UI_MESSAGES.noIngredientsAvailable}
      </p>
    )
  }

  return (
    <ul className="space-y-3 max-h-96 overflow-y-auto" role="list">
      {ingredients.map((ingredient, index) => {
        const isChecked = !excludedIds.includes(ingredient.id)
        const displayCalories = ingredient.calories
          ? Math.round(ingredient.calories)
          : 0

        return (
          <li key={`${ingredient.id}-${index}`} className="flex items-start gap-3">
            <input
              type="checkbox"
              id={`ingredient-${ingredient.id}`}
              checked={isChecked}
              onChange={() => onToggle(ingredient.id)}
              className="mt-1 h-5 w-5 text-green-600 rounded border-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
              aria-label={
                isChecked
                  ? UI_MESSAGES.excludeIngredient(ingredient.name)
                  : UI_MESSAGES.includeIngredient(ingredient.name)
              }
            />

            <label
              htmlFor={`ingredient-${ingredient.id}`}
              className="flex-1 cursor-pointer"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span
                  className={`text-base ${
                    isChecked ? 'text-gray-900 font-medium' : 'text-gray-500 line-through'
                  }`}
                >
                  {ingredient.name}
                </span>

                <span
                  className={`text-sm font-semibold ${
                    isChecked ? 'text-gray-700' : 'text-gray-500'
                  }`}
                >
                  {displayCalories} cal
                </span>
              </div>

              {ingredient.amount && ingredient.unit && (
                <span className="text-sm text-gray-600">
                  {ingredient.amount} {ingredient.unit}
                </span>
              )}
            </label>
          </li>
        )
      })}
    </ul>
  )
}

