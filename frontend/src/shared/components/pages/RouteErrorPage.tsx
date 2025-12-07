import { Link } from 'react-router-dom'

import { APP_ROUTES } from '@/app/config/routes'
import { UI_MESSAGES } from '@/shared/constants/messages'

export function RouteErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <section
        aria-labelledby="route-error-title"
        className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center"
      >
        <div className="text-danger text-5xl mb-4">⚠️</div>

        <h1
          id="route-error-title"
          className="text-2xl font-bold text-gray-900 mb-3"
        >
          {UI_MESSAGES.routeErrorTitle}
        </h1>

        <p className="text-base text-gray-700 mb-6">
          {UI_MESSAGES.routeErrorMessage}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="bg-primary-strong text-white font-semibold py-3 px-6 rounded-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-strong focus:ring-offset-2 transition-colors"
          >
            {UI_MESSAGES.tryAgain}
          </button>

          <Link
            to={APP_ROUTES.home}
            className="bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
          >
            {UI_MESSAGES.goHome}
          </Link>
        </div>
      </section>
    </div>
  )
}
