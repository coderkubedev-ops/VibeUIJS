import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { AcidSquares } from '../acid-squares'

describe('AcidSquares Component', () => {
  it('renders container with data-slot and forwards ref cleanly', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, unmount } = render(
      <AcidSquares ref={ref} className="custom-acid-squares" tileSize={48} />,
    )

    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'acid-squares')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-acid-squares')
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(<AcidSquares variant={variant} />)
      const el = container.firstChild as HTMLElement
      expect(el).toHaveAttribute('data-variant', variant)
      if (variant === 'retro' || variant === 'cyberpunk') {
        expect(el).toHaveClass('rounded-none')
      }
    },
  )

  it('supports custom colors, geometry controls, and click pulse interaction', () => {
    let clicked = false
    const { container } = render(
      <AcidSquares
        colors={['#38bdf8', '#a855f7', '#ec4899']}
        tileSize={36}
        gap={0.18}
        roundness={0.35}
        bulge={1.1}
        gloss={1.4}
        clickPulse={true}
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
