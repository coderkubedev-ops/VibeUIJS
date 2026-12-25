'use client'

import * as React from 'react'
import { useRef } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const variableProximityVariants = tv({
  base: 'relative inline-flex flex-wrap items-center justify-center cursor-default select-none',
  variants: {
    variant: {
      default: 'text-foreground',
      glass: 'text-sky-500 dark:text-sky-300',
      glow: 'text-purple-500 dark:text-purple-300',
      retro: 'text-foreground uppercase tracking-wide',
      cyberpunk: 'text-emerald-600 dark:text-emerald-400 font-mono',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type VariableProximityVariant = NonNullable<
  VariantProps<typeof variableProximityVariants>['variant']
>

export interface VariableProximityProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof variableProximityVariants> {
  /** Text string split into cursor-reactive letters */
  label: string
  /** Radius in CSS pixels around the pointer where letters respond */
  radius?: number
  /** Attenuation curve across the proximity radius */
  falloff?: 'linear' | 'exponential' | 'gaussian'
  /** Resting font weight */
  minWeight?: number
  /** Peak font weight under the cursor */
  maxWeight?: number
  /** Maximum scale boost applied to the closest letters */
  scaleBoost?: number
}

const computeFalloff = (
  dist: number,
  radius: number,
  mode: 'linear' | 'exponential' | 'gaussian',
) => {
  if (dist >= radius) return 0
  const norm = Math.max(0, 1 - dist / radius)
  if (mode === 'exponential') return norm * norm
  if (mode === 'gaussian') return Math.exp(-Math.pow(dist / (radius / 2.2), 2))
  return norm
}

const VariableProximity = React.forwardRef<HTMLSpanElement, VariableProximityProps>(
  (
    {
      label,
      radius = 120,
      falloff = 'gaussian',
      minWeight = 350,
      maxWeight = 900,
      scaleBoost = 0.22,
      variant = 'default',
      className,
      onPointerMove,
      onPointerLeave,
      ...props
    },
    ref,
  ) => {
    const letterRefs = useRef<(HTMLSpanElement | null)[]>([])

    const handleMove = (e: React.PointerEvent<HTMLSpanElement>) => {
      const px = e.clientX
      const py = e.clientY
      for (const el of letterRefs.current) {
        if (!el) continue
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dist = Math.hypot(px - cx, py - cy)
        const factor = computeFalloff(dist, radius, falloff)
        const weight = Math.round(minWeight + (maxWeight - minWeight) * factor)
        const scale = 1 + factor * scaleBoost
        el.style.fontWeight = String(weight)
        el.style.fontVariationSettings = `'wght' ${weight}`
        el.style.transform = `scale(${scale.toFixed(3)}) translateY(${(-factor * 3).toFixed(1)}px)`
        el.style.opacity = String((0.68 + factor * 0.32).toFixed(2))
      }
      onPointerMove?.(e)
    }

    const handleLeave = (e: React.PointerEvent<HTMLSpanElement>) => {
      for (const el of letterRefs.current) {
        if (!el) continue
        el.style.fontWeight = String(minWeight)
        el.style.fontVariationSettings = `'wght' ${minWeight}`
        el.style.transform = 'scale(1) translateY(0px)'
        el.style.opacity = '0.85'
      }
      onPointerLeave?.(e)
    }

    const words = label.split(' ')
    let charIndex = 0

    return (
      <span
        ref={ref}
        data-slot="variable-proximity"
        data-variant={variant}
        className={cn(
          variableProximityVariants({ variant }),
          'text-3xl sm:text-5xl tracking-tight gap-x-[0.28em]',
          className,
        )}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        aria-label={label}
        {...props}
      >
        {words.map((word, wordIdx) => (
          <span
            key={`${word}-${wordIdx}`}
            aria-hidden="true"
            className="inline-flex whitespace-nowrap"
          >
            {word.split('').map((char) => {
              const idx = charIndex++
              return (
                <span
                  key={`${char}-${idx}`}
                  ref={(el) => {
                    letterRefs.current[idx] = el
                  }}
                  className="inline-block transition-[transform,opacity,font-weight] duration-150 ease-out will-change-transform"
                  style={{
                    fontWeight: minWeight,
                    fontVariationSettings: `'wght' ${minWeight}`,
                    opacity: 0.85,
                  }}
                >
                  {char}
                </span>
              )
            })}
          </span>
        ))}
      </span>
    )
  },
)
VariableProximity.displayName = 'VariableProximity'

export { VariableProximity, variableProximityVariants }
export default VariableProximity
