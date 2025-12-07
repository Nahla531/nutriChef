import type { ErrorInfo } from 'react'

/**
 * Centralized error logging service.
 * TODO: Integrate with Sentry, LogRocket, or similar service
 */
export class ErrorLogger {
  /**
   * Log React component errors
   */
  static logComponentError(error: Error, errorInfo: ErrorInfo): void {
    // In production, send to error tracking service
    if (import.meta.env.PROD) {
      // TODO: Send to Sentry/LogRocket
      // Sentry.captureException(error, { contexts: { react: errorInfo } })
    }

    // Always log to console for debugging
    console.error('Component Error:', {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: new Date().toISOString(),
    })
  }

  /**
   * Log API errors
   */
  static logApiError(
    endpoint: string,
    status: number | string,
    message: string
  ): void {
    if (import.meta.env.PROD) {
      // TODO: Send to error tracking service
      // Sentry.captureMessage(`API Error: ${endpoint}`, {...})
    }

    console.error('API Error:', {
      endpoint,
      status,
      message,
      timestamp: new Date().toISOString(),
    })
  }

  /**
   * Log general errors
   */
  static logError(error: Error, context?: Record<string, unknown>): void {
    if (import.meta.env.PROD) {
      // TODO: Send to error tracking service
      // Sentry.captureException(error, { extra: context })
    }

    console.error('Error:', {
      message: error.message,
      stack: error.stack,
      context,
      timestamp: new Date().toISOString(),
    })
  }
}

