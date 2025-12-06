import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'

import { UI_MESSAGES } from '@/shared/constants/messages'
import { LoadingSpinner } from '@/shared/components/feedback/LoadingSpinner'
import { useDebounce } from '@/shared/hooks/useDebounce'

interface SearchBarProps {
  onSearch: (query: string, excludeIngredients: string[]) => void
  isLoading?: boolean
}

export function SearchBar({ onSearch, isLoading = false }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [excludeIngredients, setExcludeIngredients] = useState('')

  // Debounce search query (700ms delay to reduce API calls while typing)
  const debouncedQuery = useDebounce(query, 700)
  const debouncedExclude = useDebounce(excludeIngredients, 700)

  // Auto-search when debounced values change
  useEffect(() => {
    const trimmedQuery = debouncedQuery.trim()
    
    // Only search if there's a query (min 2 characters)
    if (trimmedQuery.length >= 2) {
      const excludeList = debouncedExclude
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item.length > 0)

      onSearch(trimmedQuery, excludeList)
    }
  }, [debouncedQuery, debouncedExclude, onSearch])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedQuery = query.trim()
    if (!trimmedQuery) return

    const excludeList = excludeIngredients
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0)

    onSearch(trimmedQuery, excludeList)
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      aria-label="Recipe search"
      className="bg-white p-6 rounded-lg shadow"
    >
      <fieldset disabled={isLoading}>
        <legend className="sr-only">Search for recipes</legend>

        <div className="space-y-4">
          {/* Recipe search - required */}
          <div>
            <label
              htmlFor="search-query"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              {UI_MESSAGES.searchRecipesLabel}
            </label>
            <input
              id="search-query"
              name="query"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={UI_MESSAGES.searchPlaceholder}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              aria-describedby="search-help"
            />
            <small id="search-help" className="text-gray-500 text-xs mt-1 block">
              Search by recipe name or ingredients (e.g., "pasta chicken")
            </small>
          </div>

          {/* Exclude ingredients - optional */}
          <div>
            <label
              htmlFor="exclude-ingredients"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              {UI_MESSAGES.excludeIngredientsLabel}
              <span className="text-gray-500 font-normal">
                {' '}
                {UI_MESSAGES.excludeIngredientsOptional}
              </span>
            </label>
            <input
              id="exclude-ingredients"
              name="excludeIngredients"
              type="text"
              value={excludeIngredients}
              onChange={(e) => setExcludeIngredients(e.target.value)}
              aria-describedby="exclude-help"
              placeholder={UI_MESSAGES.excludePlaceholder}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
            <small id="exclude-help" className="text-gray-500 text-xs mt-1 block">
              {UI_MESSAGES.excludeIngredientsHint}
            </small>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-700 text-white font-semibold py-3 px-4 rounded-lg hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isLoading && <LoadingSpinner size="small" className="text-white" />}
            {isLoading ? UI_MESSAGES.searchingButton : UI_MESSAGES.searchButton}
          </button>
        </div>
      </fieldset>
    </form>
  )
}

