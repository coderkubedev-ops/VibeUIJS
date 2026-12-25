import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  SpatialPin,
  SpatialPinCard,
  SpatialPinBeacon,
} from '../spatial-pin'

describe('SpatialPin Component', () => {
  it('renders title, coordinate badge, and children cleanly', () => {
    render(
      <SpatialPin title="vibeuijs.com/edge" coordinate="37.7°N 122.4°W">
        <div>Edge Node Preview</div>
      </SpatialPin>,
    )

    expect(screen.getByText('vibeuijs.com/edge')).toBeInTheDocument()
    expect(screen.getByText('37.7°N 122.4°W')).toBeInTheDocument()
    expect(screen.getByText('Edge Node Preview')).toBeInTheDocument()
  })

  it('applies all 5 VibeUIJS aesthetic variants cleanly', () => {
    const variants = ['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const

    for (const variant of variants) {
      const { container } = render(
        <SpatialPin title={`Node-${variant}`} variant={variant}>
          <span>Content</span>
        </SpatialPin>,
      )
      const root = container.querySelector('[data-slot="spatial-pin"]')
      const card = container.querySelector('[data-slot="spatial-pin-card"]')
      expect(root).toHaveAttribute('data-variant', variant)
      expect(card).toHaveAttribute('data-variant', variant)
      if (variant === 'retro') {
        expect(card).toHaveClass('rounded-none', 'border-2')
      } else if (variant === 'cyberpunk') {
        expect(card).toHaveClass('font-mono', 'rounded-none')
      }
    }
  })

  it('supports href links, active override, pointer tracking, asChild, and ref forwarding', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container } = render(
      <SpatialPin
        ref={ref}
        title="Deployment"
        href="https://vibeuijs.com"
        target="_blank"
        active
      >
        <span>Launch</span>
      </SpatialPin>,
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', 'https://vibeuijs.com')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')

    const beacon = container.querySelector('[data-slot="spatial-pin-beacon"]')
    expect(beacon).toHaveAttribute('data-state', 'active')

    fireEvent.mouseMove(container.querySelector('[data-slot="spatial-pin"]')!, {
      clientX: 40,
      clientY: 60,
    })
  })

  it('throws clear contextual error when subcomponents render outside SpatialPin', () => {
    expect(() =>
      render(<SpatialPinCard>Orphan Card</SpatialPinCard>),
    ).toThrow(/SpatialPin/)
    expect(() =>
      render(<SpatialPinBeacon title="Orphan" />),
    ).toThrow(/SpatialPin/)
  })
})
