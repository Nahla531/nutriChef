import { render } from '@testing-library/react'

// Mock LoadingSpinner - Jest automatically uses __mocks__ folder
// Use the same import path as SearchBar.tsx uses
jest.mock('@/shared/components/feedback/LoadingSpinner')

import { SearchBar } from '../SearchBar'

describe('SearchBar', () => {
  it('renders correctly', () => {
    const mockOnSearch = jest.fn()
    const { container } = render(<SearchBar onSearch={mockOnSearch} />)
    expect(container).toMatchSnapshot()
  })

  it('renders with loading state correctly', () => {
    const mockOnSearch = jest.fn()
    const { container } = render(
      <SearchBar onSearch={mockOnSearch} isLoading={true} />
    )
    expect(container).toMatchSnapshot()
  })
})

