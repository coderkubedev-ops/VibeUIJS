import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { InteractiveGlobe } from '../interactive-globe'

describe('InteractiveGlobe Component', () => {
  it('renders WebGL canvas, floating avatar/badge marker pins, HUD, and unmounts cleanly', () => {
    const ref = React.createRef<HTMLDivElement>()
    const onMarkerClick = vi.fn()
    const { container, unmount } = render(
      <InteractiveGlobe
        ref={ref}
        markers={[
          { lat: 37.77, lng: -122.41, label: 'San Francisco', initials: 'SF' },
          { lat: 51.5, lng: -0.12, label: 'London', initials: 'LD' },
        ]}
        arcs={[{ from: [37.77, -122.41], to: [51.5, -0.12] }]}
        onMarkerClick={onMarkerClick}
      />,
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(
      screen.getByLabelText('Interactive 3D globe visualization'),
    ).toBeInTheDocument()
    expect(screen.getByText('2 Nodes · 1 Arcs')).toBeInTheDocument()

    const markerBtn = screen.getByRole('button', { name: 'San Francisco' })
    fireEvent.click(markerBtn)
    expect(onMarkerClick).toHaveBeenCalledTimes(1)

    expect(container.querySelector('[data-slot="interactive-globe"]')).toHaveAttribute(
      'data-variant',
      'default',
    )
    expect(() => unmount()).not.toThrow()
  })

  it('supports all 5 aesthetic variants and showHud={false}', () => {
    const variants = ['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const

    for (const variant of variants) {
      const { container } = render(
        <InteractiveGlobe variant={variant} showHud={false} />,
      )
      const root = container.querySelector('[data-slot="interactive-globe"]')
      expect(root).toHaveAttribute('data-variant', variant)
      if (variant === 'retro') {
        expect(root).toHaveClass('rounded-none', 'border-2')
      } else if (variant === 'cyberpunk') {
        expect(root).toHaveClass('font-mono', 'rounded-none')
      }
    }
    expect(screen.queryByText(/Nodes/)).not.toBeInTheDocument()
  })

  it('handles pointer drag interactions without errors', () => {
    const { container } = render(<InteractiveGlobe interactive />)
    const root = container.querySelector('[data-slot="interactive-globe"]')!

    fireEvent.pointerDown(root, { pointerId: 1, clientX: 50, clientY: 50 })
    fireEvent.pointerMove(root, { pointerId: 1, clientX: 90, clientY: 70 })
    fireEvent.pointerUp(root, { pointerId: 1, clientX: 90, clientY: 70 })

    expect(root).toHaveClass('cursor-grab')
  })
})
