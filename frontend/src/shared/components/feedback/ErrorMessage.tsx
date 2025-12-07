import { UI_MESSAGES } from '@/shared/constants/messages'

interface ErrorMessageProps {
  title?: string
  message?: string
  onRetry?: () => void
  showRetry?: boolean
}

export function ErrorMessage({
  title = 'Error',
  message = UI_MESSAGES.genericError,
  onRetry,
  showRetry = true,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="bg-danger-soft border-2 border-red-300 rounded-lg p-6 text-center"
    >
      <div className="text-danger text-4xl mb-3">⚠️</div>

      <h2 className="text-xl font-bold text-red-900 mb-2">{title}</h2>

      <p className="text-base text-red-800 mb-4">{message}</p>

      {showRetry && onRetry && (
        <button
          onClick={onRetry}
          className="bg-danger text-white font-semibold py-2.5 px-6 rounded-lg hover:bg-danger-soft focus:outline-none focus:ring-2 focus:ring-danger focus:ring-offset-2 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  )
}
