import { createBrowserRouter } from 'react-router-dom'

import { ROUTE_PATHS } from './config/routes'
import { RecipeDetailPage } from '@/features/recipes/pages/RecipeDetailPage'
import { SearchPage } from '@/features/recipes/pages/SearchPage'
import { PageLayout } from '@/shared/components/layout/PageLayout'

export const router = createBrowserRouter([
  {
    element: <PageLayout />,
     children: [
          { path: '/', element: <SearchPage /> },
          { path: '/recipes/:id', element: <RecipeDetailPage /> }
    ],
  },
])
