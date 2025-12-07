import type { ErrorInfo, ReactNode } from 'react'
import { Component } from 'react'
import { Link } from 'react-router-dom'

import { APP_ROUTES } from '@/app/config/routes'
import { UI_MESSAGES } from '@/shared/constants/messages'
import { ErrorLogger } from '@/shared/services/errorLogger'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to monitoring service
    ErrorLogger.logComponentError(error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
          <div
            role="alert"
            className="bg-surface rounded-lg shadow-lg p-8 max-w-md w-full text-center"
          >
            <div className="text-danger text-5xl mb-4">⚠️</div>

            <h1 className="text-2xl font-bold text-gray-900 mb-3">
              {UI_MESSAGES.routeErrorTitle}
            </h1>

            <p className="text-base text-gray-700 mb-6">
              {UI_MESSAGES.genericError}
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={this.handleReset}
                className="w-full bg-primary-strong text-white font-semibold py-3 px-4 rounded-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-strong focus:ring-offset-2 transition-colors"
              >
                {UI_MESSAGES.tryAgain}
              </button>

              <Link
                to={APP_ROUTES.home}
                className="w-full inline-block text-center bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
              >
                {UI_MESSAGES.goHome}
              </Link>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

