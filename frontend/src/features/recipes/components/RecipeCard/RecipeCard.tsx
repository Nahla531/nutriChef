import { useState } from 'react'
import { Link } from 'react-router-dom'

import { APP_ROUTES } from '@/app/config/routes'
import { UI_MESSAGES } from '@/shared/constants/messages'

import type { RecipeBasic } from '../../types'

interface RecipeCardProps {
  recipe: RecipeBasic
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const { id, title, image, totalCalories, readyInMinutes } = recipe
  const [imageError, setImageError] = useState(false)
  const showPlaceholder = !image || imageError

  return (
    <Link
      to={APP_ROUTES.recipeDetail(id)}
      aria-labelledby={`recipe-title-${id}`}
      className="bg-surface rounded-lg shadow overflow-hidden hover:shadow-xl transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 flex flex-col w-full group"
    >
      <div className="relative h-48 w-full flex-shrink-0">
        {showPlaceholder ? (
          <div
            className="w-full h-full bg-orange-500 flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-white text-4xl font-bold">
              {title.charAt(0).toUpperCase()}
            </span>
          </div>
        ) : (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            width={400}
            height={192}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
          />
        )}

        {readyInMinutes && (
          <span
            className="absolute top-2 right-2 bg-white px-3 py-1.5 rounded-full text-sm font-bold text-gray-900 shadow-md"
            aria-label={UI_MESSAGES.readyInMinutes(readyInMinutes)}
          >
            <time dateTime={`PT${readyInMinutes}M`}>
              🕐 {UI_MESSAGES.minutesShort(readyInMinutes)}
            </time>
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h2
          id={`recipe-title-${id}`}
          className="font-semibold text-lg text-gray-900 mb-4 line-clamp-2 min-h-[3.5rem] group-hover:text-primary-strong transition-colors"
        >
          {title}
        </h2>

        <div className="flex items-center justify-between mt-auto">
          {totalCalories ? (
            <span
              className="bg-yellow-100 text-yellow-900 px-3 py-1.5 rounded-full text-sm font-bold border border-yellow-300"
              aria-label={UI_MESSAGES.calories(Math.round(totalCalories))}
            >
              {UI_MESSAGES.caloriesShort(Math.round(totalCalories))}
            </span>
          ) : (
            <span />
          )}

          <span className="text-primary-strong text-sm font-semibold group-hover:text-primary group-hover:underline transition-colors">
            {UI_MESSAGES.viewDetails}
          </span>
        </div>
      </div>
    </Link>
  )
}

