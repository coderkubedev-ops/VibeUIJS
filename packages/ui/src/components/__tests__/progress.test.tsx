import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Progress, CircularProgress } from '../progress'

describe('Progress Components', () => {
  it('renders progress bar with accessible name and valuenow attribute', () => {
    render(<Progress value={45} aria-label="Download status" />)
    const progress = screen.getByRole('progressbar', { name: 'Download status' })
    expect(progress).toBeInTheDocument()
    expect(progress).toHaveAttribute('aria-valuenow', '45')
  })

  it('provides fallback accessible name when omitted', () => {
    render(<Progress value={30} />)
    expect(screen.getByRole('progressbar', { name: 'Progress' })).toBeInTheDocument()
  })

  it('renders circular progress bar with percentage text', () => {
    render(<CircularProgress value={70} max={100} showValue />)
    expect(screen.getByText('70%')).toBeInTheDocument()
  })
})
