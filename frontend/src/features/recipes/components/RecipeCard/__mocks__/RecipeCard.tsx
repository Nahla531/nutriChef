import type { RecipeBasic } from '../../../types'

interface RecipeCardProps {
  recipe: RecipeBasic
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div data-testid="recipe-card">
      <div data-testid="recipe-title">{recipe.title}</div>
      <div data-testid="recipe-calories">{recipe.totalCalories}</div>
      <div data-testid="recipe-image">{recipe.image ? 'has-image' : 'no-image'}</div>
    </div>
  )
}

