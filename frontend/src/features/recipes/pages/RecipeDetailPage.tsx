import { useParams } from 'react-router-dom'

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>()

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Recipe Detail</h1>
      <p>Recipe ID: {id}</p>
      {/* TODO: Recipe info, ingredients, calories */}
    </div>
  )
}
