import { Link } from 'react-router-dom'

import { APP_ROUTES } from '@/app/config/routes'
import { UI_MESSAGES } from '@/shared/constants/messages'

export function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <Link
          to={APP_ROUTES.home}
          className="text-2xl font-bold text-green-600 hover:text-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 rounded transition-colors"
          aria-label={`${UI_MESSAGES.appName} - Go to home page`}
        >
          {UI_MESSAGES.appName}
        </Link>
      </nav>
    </header>
  )
}
