import { Link } from 'react-router-dom'

import { APP_ROUTES } from '@/app/config/routes'

export function Header() {
  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <Link
          to={APP_ROUTES.home}
          className="text-xl font-bold text-green-600 hover:text-green-700"
        >
          NutriChef
        </Link>
      </nav>
    </header>
  )
}
