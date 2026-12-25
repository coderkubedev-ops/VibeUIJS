import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { FuzzyText } from '../fuzzy-text'

describe('FuzzyText Component', () => {
  it('renders accessible label, canvas, data-slot, and forwarded ref', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container, getByText, unmount } = render(
      <FuzzyText ref={ref} className="custom-fuzzy">VibeUIJS</FuzzyText>,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'fuzzy-text')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-fuzzy')
    expect(getByText('VibeUIJS')).toHaveClass('sr-only')
    expect(el.querySelector('canvas')).toBeInTheDocument()
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(<FuzzyText variant={variant}>404</FuzzyText>)
      expect(container.firstChild).toHaveAttribute('data-variant', variant)
    },
  )

  it('handles hover enter/leave cleanly', () => {
    const { container } = render(
      <FuzzyText baseIntensity={0.2} hoverIntensity={0.8} rgbSplit={true}>
        Static
      </FuzzyText>,
    )
    const el = container.firstChild as HTMLElement
    fireEvent.pointerEnter(el)
    fireEvent.pointerLeave(el)
    expect(el).toBeInTheDocument()
  })
})
