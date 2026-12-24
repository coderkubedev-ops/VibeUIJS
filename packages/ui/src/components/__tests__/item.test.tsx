import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Item, ItemGroup } from '../item'

describe('Item Component', () => {
  it('renders items in a list layout group correctly with listitem roles', () => {
    render(
      <ItemGroup>
        <Item>List item content</Item>
      </ItemGroup>,
    )

    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getByRole('listitem')).toHaveTextContent('List item content')
  })

  it('does not attach listitem role to standalone Item outside ItemGroup', () => {
    render(<Item>Standalone item</Item>)
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
    expect(screen.getByText('Standalone item')).toBeInTheDocument()
  })
})
