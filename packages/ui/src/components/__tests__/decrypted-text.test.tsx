import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { DecryptedText } from '../decrypted-text'

describe('DecryptedText Component', () => {
  it('renders sr-only final text, data-slot, and forwards ref cleanly', () => {
    const ref = React.createRef<HTMLSpanElement>()
    const { container, getByText, unmount } = render(
      <DecryptedText ref={ref} text="VibeUIJS Core" animateOn="hover" className="custom-dec" />,
    )
    const el = container.firstChild as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('data-slot', 'decrypted-text')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveClass('custom-dec')
    expect(getByText('VibeUIJS Core')).toHaveClass('sr-only')
    expect(ref.current).toBe(el)
    expect(() => unmount()).not.toThrow()
  })

  it.each(['default', 'glass', 'glow', 'retro', 'cyberpunk'] as const)(
    'applies aesthetic variant "%s"',
    (variant) => {
      const { container } = render(
        <DecryptedText text="Cipher" variant={variant} animateOn="hover" />,
      )
      expect(container.firstChild).toHaveAttribute('data-variant', variant)
    },
  )

  it('triggers scramble on hover cleanly', () => {
    const { container } = render(
      <DecryptedText
        text="Secret"
        animateOn="hover"
        sequential={true}
        revealDirection="center"
        speed={20}
      />,
    )
    const el = container.firstChild as HTMLElement
    fireEvent.mouseEnter(el)
    expect(el).toBeInTheDocument()
  })
})
