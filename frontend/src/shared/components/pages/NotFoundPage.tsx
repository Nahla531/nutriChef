import { Link } from 'react-router-dom'

import { APP_ROUTES } from '@/app/config/routes'
import { UI_MESSAGES } from '@/shared/constants/messages'

export function NotFoundPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
      <section
        aria-labelledby="not-found-title"
        className="max-w-md w-full text-center"
      >
        <div className="text-8xl font-bold text-primary mb-4">404</div>

        <h1
          id="not-found-title"
          className="text-3xl font-bold text-gray-900 mb-3"
        >
          {UI_MESSAGES.notFoundTitle}
        </h1>

        <p className="text-lg text-gray-700 mb-8">
          {UI_MESSAGES.notFoundMessage}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to={APP_ROUTES.home}
            className="bg-primary-strong text-white font-semibold py-3 px-6 rounded-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-strong focus:ring-offset-2 transition-colors"
          >
            {UI_MESSAGES.backToSearch}
          </Link>

          <button
            onClick={() => window.history.back()}
            className="bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
          >
            {UI_MESSAGES.goBack}
          </button>
        </div>

        <div className="mt-8 text-sm text-gray-600">
          <p>{UI_MESSAGES.notFoundHint}</p>
        </div>
      </section>
    </div>
  )
}
