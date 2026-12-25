'use client'

import * as React from 'react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const curvedLoopVariants = tv({
  base: 'relative flex w-full items-center justify-center overflow-hidden select-none',
  variants: {
    variant: {
      default: 'text-foreground',
      glass:
        'text-foreground drop-shadow-[0_2px_12px_rgba(56,189,248,0.28)]',
      glow: 'text-purple-400 dark:text-purple-300 drop-shadow-[0_0_16px_rgba(168,85,247,0.55)]',
      retro: 'text-foreground font-black tracking-widest uppercase',
      cyberpunk:
        'text-emerald-500 dark:text-emerald-400 font-mono uppercase drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type CurvedLoopVariant = NonNullable<
  VariantProps<typeof curvedLoopVariants>['variant']
>

export interface CurvedLoopProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof curvedLoopVariants> {
  /** Repeating text rendered along the curved SVG path */
  marqueeText: string
  /** Scroll speed along the path (pixels per frame scale) */
  speed?: number
  /** Vertical arc bend in SVG viewBox units (negative arches up, positive dips down) */
  curveAmount?: number
  /** Scroll direction */
  direction?: 'left' | 'right'
  /** Allow users to drag and reverse loop direction */
  interactive?: boolean
  /** Font size CSS class or value for the curved SVG text */
  textClassName?: string
}

const CurvedLoop = React.forwardRef<HTMLDivElement, CurvedLoopProps>(
  (
    {
      marqueeText,
      speed = 1.6,
      className,
      textClassName,
      curveAmount = 220,
      direction = 'left',
      interactive = true,
      variant = 'default',
      ...props
    },
    ref,
  ) => {
    const uid = useId().replace(/:/g, '')
    const pathId = `vibe-curved-loop-${uid}`
    const measureRef = useRef<SVGTextElement | null>(null)
    const textPathRef = useRef<SVGTextPathElement | null>(null)
    const [spacing, setSpacing] = useState(0)
    const dragRef = useRef(false)
    const lastXRef = useRef(0)
    const dirRef = useRef<'left' | 'right'>(direction)
    const offsetRef = useRef(0)

    const cleanText = useMemo(() => {
      const trimmed = marqueeText.trim()
      return trimmed.length > 0 ? `${trimmed}\u00A0\u00A0•\u00A0\u00A0` : 'VibeUIJS\u00A0•\u00A0'
    }, [marqueeText])

    const vbHeight = useMemo(
      () => Math.max(220, Math.round(Math.abs(curveAmount) * 0.55 + 165)),
      [curveAmount],
    )

    const anchorY = useMemo(
      () => (curveAmount < 0 ? vbHeight - 64 : 84),
      [curveAmount, vbHeight],
    )

    const pathD = useMemo(
      () => `M-120,${anchorY} Q720,${anchorY + curveAmount} 1560,${anchorY}`,
      [anchorY, curveAmount],
    )

    useEffect(() => {
      dirRef.current = direction
    }, [direction])

    useEffect(() => {
      const el = measureRef.current
      if (!el || typeof el.getComputedTextLength !== 'function') {
        setSpacing(Math.max(120, cleanText.length * 24))
        return
      }
      const len = el.getComputedTextLength()
      setSpacing(len > 0 ? len : Math.max(120, cleanText.length * 24))
    }, [cleanText, textClassName])

    const repeatedText = useMemo(() => {
      if (!spacing) return cleanText.repeat(6)
      const count = Math.max(4, Math.ceil(2400 / spacing) + 2)
      return cleanText.repeat(count)
    }, [cleanText, spacing])

    useEffect(() => {
      if (!spacing) return
      let raf = 0
      const tick = () => {
        const tp = textPathRef.current
        if (tp && !dragRef.current) {
          const delta = dirRef.current === 'right' ? speed : -speed
          offsetRef.current += delta
          if (offsetRef.current <= -spacing) offsetRef.current += spacing
          if (offsetRef.current >= 0) offsetRef.current -= spacing
          tp.setAttribute('startOffset', `${offsetRef.current}px`)
        }
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(raf)
    }, [spacing, speed])

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive) return
      dragRef.current = true
      lastXRef.current = e.clientX
      e.currentTarget.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive || !dragRef.current || !spacing) return
      const dx = e.clientX - lastXRef.current
      lastXRef.current = e.clientX
      if (Math.abs(dx) > 0.5) {
        dirRef.current = dx > 0 ? 'right' : 'left'
      }
      offsetRef.current += dx
      if (offsetRef.current <= -spacing) offsetRef.current += spacing
      if (offsetRef.current >= 0) offsetRef.current -= spacing
      textPathRef.current?.setAttribute('startOffset', `${offsetRef.current}px`)
    }

    const endDrag = () => {
      dragRef.current = false
    }

    return (
      <div
        ref={ref}
        data-slot="curved-loop"
        data-variant={variant}
        className={cn(
          curvedLoopVariants({ variant }),
          interactive ? 'cursor-grab active:cursor-grabbing' : '',
          className,
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        {...props}
      >
        <svg
          className="w-full overflow-visible block"
          style={{ aspectRatio: `1440 / ${vbHeight}` }}
          viewBox={`0 0 1440 ${vbHeight}`}
          role="img"
          aria-label={marqueeText}
        >
          <text
            ref={measureRef}
            xmlSpace="preserve"
            className={cn('text-[56px] font-extrabold tracking-tight', textClassName)}
            style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
          >
            {cleanText}
          </text>
          <defs>
            <path id={pathId} d={pathD} fill="none" stroke="transparent" />
          </defs>
          <text
            xmlSpace="preserve"
            className={cn(
              'fill-current text-[56px] font-extrabold tracking-tight',
              textClassName,
            )}
          >
            <textPath
              ref={textPathRef}
              href={`#${pathId}`}
              startOffset="0px"
              xmlSpace="preserve"
            >
              {repeatedText}
            </textPath>
          </text>
        </svg>
      </div>
    )
  },
)
CurvedLoop.displayName = 'CurvedLoop'

export { CurvedLoop, curvedLoopVariants }
export default CurvedLoop
