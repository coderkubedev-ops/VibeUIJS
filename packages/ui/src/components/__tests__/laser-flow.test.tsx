import React from 'react'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { LaserFlow } from '../laser-flow'

describe('LaserFlow Component', () => {
  it('renders container with data-slot and forwards ref cleanly', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, unmount } = render(
      <LaserFlow ref={ref} className="custom-laser-flow" fogIntensity={0.9} />,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'laser-flow')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-laser-flow')
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(<LaserFlow variant={variant} />)
      expect(container.firstChild).toHaveAttribute('data-variant', variant)
    },
  )

  it('supports offset, beamWidth, and wiggleStrength props', () => {
    const { container } = render(
      <LaserFlow
        color="#38bdf8"
        horizontalBeamOffset={0.15}
        verticalBeamOffset={-0.12}
        beamWidth={1.4}
        wiggleStrength={0.8}
      />,
    )
    expect(container.firstChild).toBeInTheDocument()
  })
})
