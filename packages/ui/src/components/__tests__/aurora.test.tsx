import React from 'react'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { Aurora } from '../aurora'

describe('Aurora Component', () => {
  it('renders container with data-slot and forwards ref cleanly', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, unmount } = render(
      <Aurora ref={ref} className="custom-aurora" speed={1.2} />,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'aurora')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-aurora')
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(<Aurora variant={variant} />)
      expect(container.firstChild).toHaveAttribute('data-variant', variant)
    },
  )

  it('supports custom colorStops, amplitude, and blend props', () => {
    const { container } = render(
      <Aurora
        colorStops={['#5227FF', '#7cff67', '#5227FF']}
        amplitude={1.2}
        blend={0.6}
      />,
    )
    expect(container.firstChild).toBeInTheDocument()
  })
})
