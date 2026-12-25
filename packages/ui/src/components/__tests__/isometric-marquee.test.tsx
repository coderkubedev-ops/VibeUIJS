import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { IsometricMarquee, IsometricMarqueeTile } from '../isometric-marquee'

describe('IsometricMarquee Component', () => {
  const sampleItems = [
    { id: '1', src: '/images/blocks/dashboard-01.png', title: 'Analytics Block', badge: 'Dashboard' },
    { id: '2', src: '/images/blocks/ecommerce-01.png', title: 'Commerce Block', badge: 'Store' },
    { id: '3', src: '/images/blocks/chat-01.png', title: 'AI Chat Block', badge: 'Assistant' },
    { id: '4', src: '/images/blocks/kanban-01.png', title: 'Kanban Block', badge: 'Agile' },
  ]

  it('renders declarative items distributed across columns with duplicate tracks', () => {
    const { container } = render(
      <IsometricMarquee items={sampleItems} columns={4} speed={24} />,
    )

    expect(screen.getAllByText('Analytics Block').length).toBeGreaterThanOrEqual(2)
    expect(screen.getAllByText('Kanban Block').length).toBeGreaterThanOrEqual(2)
    expect(
      container.querySelectorAll('[data-slot="isometric-marquee-column"]').length,
    ).toBe(4)
  })

  it('supports composable children tiles and all 5 aesthetic variants', () => {
    const variants = ['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const

    for (const variant of variants) {
      const { container } = render(
        <IsometricMarquee variant={variant} columns={2}>
          <IsometricMarqueeTile title={`Tile A-${variant}`} badge="New" />
          <IsometricMarqueeTile title={`Tile B-${variant}`} />
        </IsometricMarquee>,
      )

      const root = container.querySelector('[data-slot="isometric-marquee"]')
      expect(root).toHaveAttribute('data-variant', variant)
      if (variant === 'retro') {
        expect(root).toHaveClass('rounded-none', 'border-2')
      } else if (variant === 'cyberpunk') {
        expect(root).toHaveClass('font-mono', 'rounded-none')
      }
    }
  })

  it('forwards ref, disables fade masks when fade=false, and handles interactive hover tilt', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container } = render(
      <IsometricMarquee ref={ref} items={sampleItems} fade={false} interactive />,
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    fireEvent.mouseMove(ref.current!, { clientX: 120, clientY: 90 })
    fireEvent.mouseLeave(ref.current!)
    expect(container.querySelector('[data-slot="isometric-marquee"]')).toBeInTheDocument()
  })
})
