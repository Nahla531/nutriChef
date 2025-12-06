import type { SerializedError } from '@reduxjs/toolkit'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'

import { UI_MESSAGES } from '../constants/messages'

/**
 * Simple error response from backend
 */
interface ErrorResponse {
  status: number
  message: string
}

/**
 * Extract user-friendly error message from RTK Query error.
 * Priority: Backend message > Client-side fallback > Generic fallback
 */
export function getErrorMessage(
  error: FetchBaseQueryError | SerializedError | undefined
): string {
  if (!error) {
    return UI_MESSAGES.genericError
  }

  // Handle FetchBaseQueryError
  if ('status' in error) {
    if (error.data && typeof error.data === 'object') {
      const backendError = error.data as ErrorResponse
      if (backendError.message) {
        return backendError.message
      }
    }

    // PRIORITY 2: Handle client-side network errors (no backend involved)
    const status = error.status

    if (status === 'FETCH_ERROR') {
      return UI_MESSAGES.networkError
    }

    if (status === 'PARSING_ERROR') {
      return UI_MESSAGES.parsingError
    }

    if (status === 'TIMEOUT_ERROR') {
      return UI_MESSAGES.timeoutError
    }
  }

  // Handle SerializedError
  if ('message' in error && error.message) {
    return error.message
  }

  return UI_MESSAGES.genericError
}

/**
 * Get error title based on status code or error type
 */
export function getErrorTitle(
  error: FetchBaseQueryError | SerializedError | undefined
): string {
  if (!error) {
    return UI_MESSAGES.errorTitle
  }

  if ('status' in error) {
    const status = error.status

    if (status === 'FETCH_ERROR') {
      return UI_MESSAGES.networkErrorTitle
    }

    if (typeof status === 'number') {
      switch (status) {
        case 400:
          return UI_MESSAGES.invalidRequestTitle
        case 404:
          return UI_MESSAGES.apiNotFoundTitle
        case 429:
          return UI_MESSAGES.tooManyRequestsTitle
        case 500:
          return UI_MESSAGES.serverErrorTitle
        case 502:
        case 503:
        case 504:
          return UI_MESSAGES.serviceUnavailableTitle
        default:
          return UI_MESSAGES.errorTitle
      }
    }
  }

  return UI_MESSAGES.errorTitle
}
