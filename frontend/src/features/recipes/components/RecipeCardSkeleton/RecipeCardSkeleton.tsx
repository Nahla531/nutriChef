import { Skeleton } from '@/shared/components/feedback/Skeleton'

export function RecipeCardSkeleton() {
  return (
    <div
      className="bg-white rounded-lg shadow overflow-hidden flex flex-col w-full"
      aria-busy="true"
    >
      <span className="sr-only">Loading recipe...</span>

      {/* Image area with time badge */}
      <div className="relative h-48 w-full flex-shrink-0">
        <Skeleton className="h-full w-full rounded-none" />
        <Skeleton className="absolute top-2 right-2 h-6 w-14 rounded-full" />
      </div>

      <div className="p-4 flex flex-col flex-1">
        {/* Title - matching min-height of real card */}
        <div className="min-h-[3.5rem] mb-4 space-y-2">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-2/3" />
        </div>

        {/* Bottom row: Calories badge + View Details */}
        <div className="flex items-center justify-between mt-auto">
          <Skeleton className="h-7 w-20 rounded-full" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
    </div>
  )
}

