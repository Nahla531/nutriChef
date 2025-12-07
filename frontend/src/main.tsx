import { StrictMode, Suspense } from 'react'
import { Provider } from 'react-redux'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'

import { router } from './app/routes'
import { store } from './app/store'
import { ErrorBoundary } from './shared/components/boundaries/ErrorBoundary'
import { FullScreenLoader } from './shared/components/feedback/FullScreenLoader'

import './index.css'

const rootElement = document.getElementById('root')

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <ErrorBoundary>
        <Provider store={store}>
          <Suspense fallback={<FullScreenLoader />}>
            <RouterProvider router={router} />
          </Suspense>
        </Provider>
      </ErrorBoundary>
    </StrictMode>
  )
}
