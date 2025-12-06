import { render } from '@testing-library/react'

import { CaloriesSummary } from '../CaloriesSummary'

describe('CaloriesSummary', () => {
  it('renders with calories correctly', () => {
    const { container } = render(<CaloriesSummary totalCalories={450} />)
    expect(container).toMatchSnapshot()
  })

  it('renders with exclusions correctly', () => {
    const { container } = render(
      <CaloriesSummary totalCalories={350} hasExclusions={true} />
    )
    expect(container).toMatchSnapshot()
  })

  it('renders with null calories correctly', () => {
    const { container } = render(<CaloriesSummary totalCalories={null} />)
    expect(container).toMatchSnapshot()
  })
})

