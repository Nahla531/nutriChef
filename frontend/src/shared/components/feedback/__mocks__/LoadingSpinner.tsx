interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large'
  className?: string
}

export function LoadingSpinner({ size, className }: LoadingSpinnerProps) {
  return (
    <div data-testid="loading-spinner" data-size={size} className={className}>
      Loading...
    </div>
  )
}

