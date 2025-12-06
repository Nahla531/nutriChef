import { render } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

// Mock react-router-dom Link to simplify snapshots
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  Link: ({ children, to, ...props }: { children: React.ReactNode; to: string }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}))

import { RecipeCard } from '../RecipeCard'
import type { RecipeBasic } from '../../../types'

const mockRecipeWithImage: RecipeBasic = {
  id: 1,
  title: 'Chicken Pasta',
  image: 'https://example.com/pasta.jpg',
  summary: 'Delicious pasta',
  readyInMinutes: 30,
  totalCalories: 450,
}

const mockRecipeWithoutImage: RecipeBasic = {
  id: 2,
  title: 'Vegetable Salad',
  image: null,
  summary: 'Healthy salad',
  readyInMinutes: 15,
  totalCalories: 200,
}

describe('RecipeCard', () => {
  it('renders with image correctly', () => {
    const { container } = render(
      <BrowserRouter>
        <RecipeCard recipe={mockRecipeWithImage} />
      </BrowserRouter>
    )
    expect(container).toMatchSnapshot()
  })

  it('renders without image correctly', () => {
    const { container } = render(
      <BrowserRouter>
        <RecipeCard recipe={mockRecipeWithoutImage} />
      </BrowserRouter>
    )
    expect(container).toMatchSnapshot()
  })
})
