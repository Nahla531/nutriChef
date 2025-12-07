import { render } from '@testing-library/react'


jest.mock('../../RecipeCard/RecipeCard')
jest.mock('../../RecipeCardSkeleton/RecipeCardSkeleton')

import { RecipeGrid } from '../RecipeGrid'
import type { RecipeBasic } from '../../../types'

const mockRecipes: RecipeBasic[] = [
  {
    id: 1,
    title: 'Chicken Pasta',
    image: 'https://example.com/pasta.jpg',
    summary: 'Delicious pasta',
    readyInMinutes: 30,
    totalCalories: 450,
  },
  {
    id: 2,
    title: 'Vegetable Salad',
    image: null,
    summary: 'Healthy salad',
    readyInMinutes: 15,
    totalCalories: 200,
  },
]

describe('RecipeGrid', () => {
  it('renders recipes correctly', () => {
    const { container } = render(
      <RecipeGrid recipes={mockRecipes} hasSearched={true} />
    )
    expect(container).toMatchSnapshot()
  })

  it('renders loading skeletons correctly', () => {
    const { container } = render(
      <RecipeGrid recipes={[]} isLoading={true} skeletonCount={3} />
    )
    expect(container).toMatchSnapshot()
  })

  it('renders empty state correctly', () => {
    const { container } = render(
      <RecipeGrid recipes={[]} hasSearched={true} />
    )
    expect(container).toMatchSnapshot()
  })
})

