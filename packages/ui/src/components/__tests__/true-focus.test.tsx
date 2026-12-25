import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { TrueFocus } from '../true-focus'

describe('TrueFocus Component', () => {
  it('renders words, data-slot, and forwards ref cleanly', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, getByText, unmount } = render(
      <TrueFocus ref={ref} sentence="Vibe UI Kit" className="custom-focus" />,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'true-focus')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-focus')
    expect(getByText('Vibe')).toBeInTheDocument()
    expect(getByText('UI')).toBeInTheDocument()
    expect(getByText('Kit')).toBeInTheDocument()
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(
        <TrueFocus sentence="Alpha Beta" variant={variant} />,
      )
      expect(container.firstChild).toHaveAttribute('data-variant', variant)
    },
  )

  it('supports manualMode hover-to-focus switching', () => {
    const { getByText } = render(
      <TrueFocus sentence="First Second" manualMode={true} blurAmount={6} />,
    )
    const second = getByText('Second')
    fireEvent.mouseEnter(second)
    expect(second.style.filter).toBe('blur(0px)')
    fireEvent.mouseLeave(second)
  })
})
