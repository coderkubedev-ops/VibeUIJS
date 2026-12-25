import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { Antigravity } from '../antigravity'

describe('Antigravity Component', () => {
  it('renders container and canvas with data-slot and forwarded ref', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, unmount } = render(
      <Antigravity ref={ref} className="custom-antigravity" count={250} />,
    )

    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'antigravity')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-antigravity')
    expect(el.querySelector('canvas')).toBeInTheDocument()
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(<Antigravity variant={variant} />)
      const el = container.firstChild as HTMLElement
      expect(el).toHaveAttribute('data-variant', variant)
      if (variant === 'retro' || variant === 'cyberpunk') {
        expect(el).toHaveClass('rounded-none')
      }
    },
  )

  it('supports shape, fieldMode, color, and clickBurst interactions', () => {
    let clicked = false
    const { container } = render(
      <Antigravity
        colors={['#2C64ED', '#F84240', '#FFD200']}
        particleShape="capsule"
        fieldMode="repel"
        colorMode="conic"
        ringRadius={120}
        magnetRadius={200}
        clickBurst={true}
        onClick={() => {
          clicked = true
        }}
      />,
    )

    const el = container.firstChild as HTMLElement
    fireEvent.pointerMove(el, { clientX: 80, clientY: 60 })
    fireEvent.pointerDown(el, { clientX: 80, clientY: 60 })
    fireEvent.click(el)
    expect(clicked).toBe(true)
  })
})
