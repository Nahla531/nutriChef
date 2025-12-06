import { createBrowserRouter } from 'react-router-dom'

import { ErrorTestPage } from '@/features/recipes/pages/ErrorTestPage'
import { RecipeDetailPage } from '@/features/recipes/pages/RecipeDetailPage'
import { SearchPage } from '@/features/recipes/pages/SearchPage'
import { PageLayout } from '@/shared/components/layout/PageLayout'
import { NotFoundPage } from '@/shared/components/pages/NotFoundPage'
import { RouteErrorPage } from '@/shared/components/pages/RouteErrorPage'

import { ROUTE_PATHS } from './config/routes'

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
      {
        path: '/error-test',
        element: <ErrorTestPage />,
        errorElement: <RouteErrorPage />,
      },
      // 404 catch-all route - must be last
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
