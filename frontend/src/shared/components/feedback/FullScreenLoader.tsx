import { LoadingSpinner } from './LoadingSpinner'

interface FullScreenLoaderProps {
  message?: string
}

export function FullScreenLoader({ message = 'Loading...' }: FullScreenLoaderProps) {
  return (
    <div
      className="fixed inset-0 bg-white bg-opacity-90 backdrop-blur-sm flex items-center justify-center z-50"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="text-center">
        <LoadingSpinner size="large" className="text-green-600 mx-auto mb-4" />
        <p className="text-lg font-medium text-gray-800">{message}</p>
      </div>
    </div>
  )
}

