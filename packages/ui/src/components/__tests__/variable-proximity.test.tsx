import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { VariableProximity } from '../variable-proximity'

describe('VariableProximity Component', () => {
  it('renders accessible label, split letters, data-slot, and forwarded ref', () => {
    const ref = React.createRef<HTMLSpanElement>()
    const { container, unmount } = render(
      <VariableProximity ref={ref} label="VibeUIJS" className="custom-prox" />,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'variable-proximity')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveAttribute('aria-label', 'VibeUIJS')
    expect(el).toHaveClass('custom-prox')
    expect(el.querySelectorAll('span > span > span')).toHaveLength(8)
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(
        <VariableProximity label="Hover" variant={variant} />,
      )
      expect(container.firstChild).toHaveAttribute('data-variant', variant)
    },
  )

  it('responds cleanly to pointer move and leave events', () => {
    const { container } = render(
      <VariableProximity
        label="Motion"
        radius={140}
        falloff="gaussian"
        minWeight={300}
        maxWeight={900}
      />,
    )
    const el = container.firstChild as HTMLElement
    fireEvent.pointerMove(el, { clientX: 50, clientY: 20 })
    fireEvent.pointerLeave(el)
    expect(el).toBeInTheDocument()
  })
})
