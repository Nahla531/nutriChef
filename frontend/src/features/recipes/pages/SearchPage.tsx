import { useMemo, useState, useEffect } from 'react'

import { UI_MESSAGES } from '@/shared/constants/messages'
import { ErrorMessage } from '@/shared/components/feedback/ErrorMessage'
import { LoadingSpinner } from '@/shared/components/feedback/LoadingSpinner'
import { getErrorMessage, getErrorTitle } from '@/shared/utils/errorUtils'

import { useSearchRecipesQuery } from '../api/recipesApi'
import { RecipeGrid } from '../components/RecipeGrid/RecipeGrid'
import { SearchBar } from '../components/SearchBar/SearchBar'
import type { RecipeBasic } from '../types'

const RESULTS_PER_PAGE = 10

export function SearchPage() {
  const [query, setQuery] = useState('')
  const [excludeList, setExcludeList] = useState<string[]>([])
  const [offset, setOffset] = useState(0)
  const [hasSearched, setHasSearched] = useState(false)
  const [previousResults, setPreviousResults] = useState<RecipeBasic[]>([])

  const { data, isLoading, isFetching, error } = useSearchRecipesQuery(
    {
      query,
      excludeIngredients: excludeList.length > 0 ? excludeList : undefined,
      number: RESULTS_PER_PAGE,
      offset,
    },
    { skip: !query.trim() }
  )

  const handleSearch = (newQuery: string, newExcludeList: string[]) => {
    setQuery(newQuery)
    setExcludeList(newExcludeList)
    setOffset(0)
    setPreviousResults([])
    setHasSearched(true)
  }

  const handleLoadMore = () => {
    if (data?.results) {
      setPreviousResults((prev) => [...prev, ...data.results])
    }
    setOffset((prev) => prev + RESULTS_PER_PAGE)
  }

  const allRecipes = useMemo(() => {
    if (offset === 0 && data?.results) {
      return data.results
    }
    if (data?.results) {
      return [...previousResults, ...data.results]
    }
    return previousResults
  }, [data, offset, previousResults])

  const hasMore = data ? allRecipes.length < data.totalResults : false
  const showLoadMore = hasMore && !isLoading && !isFetching

  const handleRetry = () => {
    handleSearch(query, excludeList)
  }

  // Update page title based on search
  useEffect(() => {
    if (query && hasSearched) {
      document.title = `${query} - Recipes | NutriChef`
    } else {
      document.title = 'Find Healthy Recipes | NutriChef'
    }
  }, [query, hasSearched])

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">
        {UI_MESSAGES.searchPageTitle}
      </h1>

      <SearchBar onSearch={handleSearch} isLoading={isLoading || isFetching} />

      {error && hasSearched && (
        <ErrorMessage
          title={getErrorTitle(error)}
          message={getErrorMessage(error)}
          onRetry={handleRetry}
        />
      )}

      {!error && (
        <RecipeGrid
          recipes={allRecipes}
          isLoading={isLoading && offset === 0}
          hasSearched={hasSearched}
        />
      )}

      {!error && showLoadMore && (
        <div className="text-center">
          <button
            onClick={handleLoadMore}
            disabled={isFetching}
            className="bg-green-700 text-white font-semibold py-3 px-8 rounded-lg hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            {isFetching && <LoadingSpinner size="small" className="text-white" />}
            {isFetching ? 'Loading...' : 'Load More'}
          </button>

          <p className="text-base text-gray-700 mt-3 font-medium">
            Showing {allRecipes.length} of {data.totalResults} recipes
          </p>
        </div>
      )}
    </div>
  )
}
