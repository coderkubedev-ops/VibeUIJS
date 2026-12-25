import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { PrismaticBurst } from '../prismatic-burst'

describe('PrismaticBurst Component', () => {
  it('renders container with data-slot and forwards ref cleanly', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, unmount } = render(
      <PrismaticBurst ref={ref} className="custom-prism" intensity={1.5} />,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'prismatic-burst')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-prism')
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(<PrismaticBurst variant={variant} />)
      expect(container.firstChild).toHaveAttribute('data-variant', variant)
    },
  )

  it('supports rayCount, animationType, and clickBurst events', () => {
    let clicked = false
    const { container } = render(
      <PrismaticBurst
        colors={['#ff007a', '#4d3dff']}
        animationType="rotate3d"
        rayCount={10}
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
