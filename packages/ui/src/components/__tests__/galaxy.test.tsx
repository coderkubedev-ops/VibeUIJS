import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { Galaxy } from '../galaxy'

describe('Galaxy Component', () => {
  it('renders container with data-slot and forwards ref cleanly', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, unmount } = render(
      <Galaxy ref={ref} className="custom-galaxy" density={1.2} />,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'galaxy')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-galaxy')
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(<Galaxy variant={variant} />)
      expect(container.firstChild).toHaveAttribute('data-variant', variant)
    },
  )

  it('supports repulsion, hueShift, and clickWarp interactions', () => {
    let clicked = false
    const { container } = render(
      <Galaxy
        hueShift={220}
        mouseRepulsion={true}
        repulsionStrength={2.0}
        clickWarp={true}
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
