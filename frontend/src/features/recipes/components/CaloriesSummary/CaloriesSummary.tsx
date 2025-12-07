import { UI_MESSAGES } from '@/shared/constants/messages'

interface CaloriesSummaryProps {
  totalCalories: number | null
  hasExclusions?: boolean
}

export function CaloriesSummary({
  totalCalories,
  hasExclusions = false,
}: CaloriesSummaryProps) {
  const displayCalories = totalCalories ? Math.round(totalCalories) : 0

  return (
    <div className="bg-surface rounded-lg shadow p-6 border-t-4 border-yellow-500">
      <div className="text-center">
        <h2 className="text-base font-semibold text-gray-800 mb-1">
          {UI_MESSAGES.nutritionFacts}
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          {UI_MESSAGES.perServing}
        </p>

        <div className="mb-2">
          <div className="text-5xl font-bold text-yellow-700">
            {displayCalories}
          </div>
          <div className="text-sm uppercase tracking-wide text-gray-700 font-medium">
            {UI_MESSAGES.caloriesLabel}
          </div>
        </div>

        {hasExclusions && (
          <p className="text-sm text-green-700 font-medium italic mt-3">
            {UI_MESSAGES.adjustedCalories}
          </p>
        )}

        <p className="text-sm text-gray-600 mt-4">
          {UI_MESSAGES.breakdownEstimate}
        </p>
      </div>
    </div>
  )
}

