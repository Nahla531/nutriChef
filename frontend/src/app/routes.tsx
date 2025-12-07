import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'

import { PageLayout } from '@/shared/components/layout/PageLayout'
import { RouteErrorPage } from '@/shared/components/pages/RouteErrorPage'

import { ROUTE_PATHS } from './config/routes'

// Lazy load pages for code splitting
const SearchPage = lazy(() =>
  import('@/features/recipes/pages/SearchPage').then((m) => ({ default: m.SearchPage }))
)
const RecipeDetailPage = lazy(() =>
  import('@/features/recipes/pages/RecipeDetailPage').then((m) => ({ default: m.RecipeDetailPage }))
)
const NotFoundPage = lazy(() =>
  import('@/shared/components/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
)

export const router = createBrowserRouter([
  {
    element: <PageLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        path: ROUTE_PATHS.home,
        element: <SearchPage />,
        errorElement: <RouteErrorPage />,
      },
      {
        path: ROUTE_PATHS.recipeDetail,
        element: <RecipeDetailPage />,
        errorElement: <RouteErrorPage />,
      },
      // 404 catch-all route - must be last
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
