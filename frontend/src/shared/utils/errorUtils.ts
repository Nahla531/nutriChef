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
 * Priority: Backend message > Generic fallback
 */
export function getErrorMessage(
  error: FetchBaseQueryError | SerializedError | undefined
): string {
  if (!error) {
    return UI_MESSAGES.genericError
  }

  // Handle FetchBaseQueryError
  if ('status' in error) {
    // PRIORITY 1: Use backend error message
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
      return 'Failed to process server response. Please try again.'
    }

    if (status === 'TIMEOUT_ERROR') {
      return 'Request timed out. Please check your connection and try again.'
    }
  }

  // Handle SerializedError
  if ('message' in error && error.message) {
    return error.message
  }

  return UI_MESSAGES.genericError
}

/**
 * Get error title based on status code
 */
export function getErrorTitle(
  error: FetchBaseQueryError | SerializedError | undefined
): string {
  if (!error) {
    return 'Error'
  }

  if ('status' in error) {
    const status = error.status

    if (status === 'FETCH_ERROR') {
      return 'Network Error'
    }

    if (typeof status === 'number') {
      switch (status) {
        case 400:
          return 'Invalid Request'
        case 404:
          return 'Not Found'
        case 429:
          return 'Too Many Requests'
        case 500:
          return 'Server Error'
        case 502:
        case 503:
        case 504:
          return 'Service Unavailable'
        default:
          return 'Error'
      }
    }
  }

  return 'Error'
}
