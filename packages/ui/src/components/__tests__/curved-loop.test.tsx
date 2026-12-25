import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { CurvedLoop } from '../curved-loop'

describe('CurvedLoop Component', () => {
  it('renders curved SVG marquee with data-slot and forwarded ref', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, unmount } = render(
      <CurvedLoop ref={ref} marqueeText="VibeUIJS Components" className="custom-curve" />,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'curved-loop')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-curve')
    expect(el.querySelector('svg')).toHaveAttribute('aria-label', 'VibeUIJS Components')
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(
        <CurvedLoop marqueeText="VibeUIJS" variant={variant} />,
      )
      expect(container.firstChild).toHaveAttribute('data-variant', variant)
    },
  )

  it('handles pointer drag interaction without throwing', () => {
    const { container } = render(
      <CurvedLoop marqueeText="Drag Me" curveAmount={180} interactive={true} />,
    )
    const el = container.firstChild as HTMLElement
    fireEvent.pointerDown(el, { clientX: 50, pointerId: 1 })
    fireEvent.pointerMove(el, { clientX: 110, pointerId: 1 })
    fireEvent.pointerUp(el, { pointerId: 1 })
    expect(el).toBeInTheDocument()
  })
})
