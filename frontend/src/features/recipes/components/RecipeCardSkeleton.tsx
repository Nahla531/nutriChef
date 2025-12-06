import { Skeleton } from '@/shared/components/feedback/Skeleton'

export function RecipeCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Image area with time badge */}
      <div className="relative">
        <Skeleton className="h-48 w-full rounded-none" />
        <Skeleton className="absolute top-2 right-2 h-6 w-14 rounded-full" />
      </div>

      <div className="p-4 space-y-3">
        {/* Title */}
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-2/3" />

        {/* Bottom row: Calories badge + View Details */}
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  )
}

