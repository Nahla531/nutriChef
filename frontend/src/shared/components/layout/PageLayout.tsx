import { Outlet } from 'react-router-dom'

import { UI_MESSAGES } from '@/shared/constants/messages'

import { Footer } from './Footer'
import { Header } from './Header'

export function PageLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Skip to main content link - visible on focus */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-green-600 focus:text-white focus:rounded focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2"
      >
        {UI_MESSAGES.skipToMainContent}
      </a>

      <Header />

      <main id="main-content" className="flex-1" tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
