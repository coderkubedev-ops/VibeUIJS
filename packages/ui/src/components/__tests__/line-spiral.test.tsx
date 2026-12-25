import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { LineSpiral } from '../line-spiral'

describe('LineSpiral Component', () => {
  it('renders container with data-slot and forwards ref cleanly', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, unmount } = render(
      <LineSpiral ref={ref} className="custom-line-spiral" speed={1.25} />,
    )

    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'line-spiral')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-line-spiral')
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(<LineSpiral variant={variant} />)
      const el = container.firstChild as HTMLElement
      expect(el).toHaveAttribute('data-variant', variant)
      if (variant === 'retro' || variant === 'cyberpunk') {
        expect(el).toHaveClass('rounded-none')
      }
    },
  )

  it('supports custom colors, layer settings, and pointer click bursts', () => {
    let clicked = false
    const { container } = render(
      <LineSpiral
        colors={['#f2f5ff', '#7fb2ff', '#2f6bff']}
        lines={18}
        layers={4}
        twist={3.0}
        warp={0.5}
        streaks={0.9}
        clickBurst={true}
        onClick={() => {
          clicked = true
        }}
      />,
    )

    const el = container.firstChild as HTMLElement
    fireEvent.pointerDown(el)
    fireEvent.click(el)
    expect(clicked).toBe(true)
  })
})
