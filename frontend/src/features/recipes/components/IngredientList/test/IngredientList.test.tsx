import { render } from '@testing-library/react'

import { IngredientList } from '../IngredientList'
import type { Ingredient } from '../../../types'

const mockIngredients: Ingredient[] = [
  {
    id: 1,
    name: 'Chicken Breast',
    amount: 200,
    unit: 'g',
    calories: 330,
  },
  {
    id: 2,
    name: 'Pasta',
    amount: 100,
    unit: 'g',
    calories: 131,
  },
]

describe('IngredientList', () => {
  it('renders ingredients correctly', () => {
    const mockOnToggle = jest.fn()
    const { container } = render(
      <IngredientList
        ingredients={mockIngredients}
        excludedIds={[]}
        onToggle={mockOnToggle}
      />
    )
    expect(container).toMatchSnapshot()
  })

  it('renders with excluded ingredients correctly', () => {
    const mockOnToggle = jest.fn()
    const { container } = render(
      <IngredientList
        ingredients={mockIngredients}
        excludedIds={[1]}
        onToggle={mockOnToggle}
      />
    )
    expect(container).toMatchSnapshot()
  })

  it('renders empty state correctly', () => {
    const mockOnToggle = jest.fn()
    const { container } = render(
      <IngredientList
        ingredients={[]}
        excludedIds={[]}
        onToggle={mockOnToggle}
      />
    )
    expect(container).toMatchSnapshot()
  })
})

