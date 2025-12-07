import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'

import { UI_MESSAGES } from '@/shared/constants/messages'
import { LoadingSpinner } from '@/shared/components/feedback/LoadingSpinner'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { sanitizeInput, sanitizeIngredientList } from '@/shared/utils/sanitizeInput'

interface SearchBarProps {
  onSearch: (query: string, excludeIngredients: string[]) => void
  isLoading?: boolean
}

export function SearchBar({ onSearch, isLoading = false }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [excludeIngredients, setExcludeIngredients] = useState('')

  const debouncedQuery = useDebounce(query, 700)
  const debouncedExclude = useDebounce(excludeIngredients, 700)

  useEffect(() => {
    const trimmedQuery = debouncedQuery.trim()
    
    if (trimmedQuery.length >= 2) {
      const sanitizedQuery = sanitizeInput(trimmedQuery)
      const excludeList = sanitizeIngredientList(debouncedExclude)

      onSearch(sanitizedQuery, excludeList)
    }
  }, [debouncedQuery, debouncedExclude, onSearch])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedQuery = query.trim()
    if (!trimmedQuery) return

    const sanitizedQuery = sanitizeInput(trimmedQuery)
    const excludeList = sanitizeIngredientList(excludeIngredients)

    onSearch(sanitizedQuery, excludeList)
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
              maxLength={200}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              aria-describedby="search-help"
            />
            <small id="search-help" className="text-gray-500 text-xs mt-1 block">
              Search by recipe name or ingredients (e.g., "pasta chicken")
            </small>
          </div>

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
              maxLength={500}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
            <small id="exclude-help" className="text-gray-500 text-xs mt-1 block">
              {UI_MESSAGES.excludeIngredientsHint}
            </small>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary-strong text-white font-semibold py-3 px-4 rounded-lg hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-strong focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isLoading && <LoadingSpinner size="small" className="text-white" />}
            {isLoading ? UI_MESSAGES.searchingButton : UI_MESSAGES.searchButton}
          </button>
        </div>
      </fieldset>
    </form>
  )
}

