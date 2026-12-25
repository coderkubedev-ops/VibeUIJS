import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { ElectricBorder } from '../electric-border'

describe('ElectricBorder Component', () => {
  it('renders children, canvas overlay, data-slot, and forwarded ref', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, getByText, unmount } = render(
      <ElectricBorder ref={ref} className="custom-electric">
        <div>Lightning Card Content</div>
      </ElectricBorder>,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'electric-border')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-electric')
    expect(el.querySelector('canvas')).toBeInTheDocument()
    expect(getByText('Lightning Card Content')).toBeInTheDocument()
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(
        <ElectricBorder variant={variant}>Panel</ElectricBorder>,
      )
      const el = container.firstChild as HTMLElement
      expect(el).toHaveAttribute('data-variant', variant)
      if (variant === 'retro' || variant === 'cyberpunk') {
        expect(el).toHaveClass('rounded-none')
      }
    },
  )

  it('supports color, chaos, thickness, and pointer surge events', () => {
    const { container } = render(
      <ElectricBorder
        color="#c084fc"
        speed={1.4}
        chaos={0.65}
        thickness={2.5}
        borderRadius={20}
        mouseSurge={true}
      >
        <span>Charged</span>
      </ElectricBorder>,
    )
    const el = container.firstChild as HTMLElement
    fireEvent.pointerMove(el, { clientX: 40, clientY: 20 })
    fireEvent.pointerLeave(el)
    expect(el.style.borderRadius).toBe('20px')
  })
})
