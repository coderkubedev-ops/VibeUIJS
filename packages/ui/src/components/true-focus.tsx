'use client'

import * as React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const trueFocusVariants = tv({
  base: 'relative inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 select-none',
  variants: {
    variant: {
      default: 'text-foreground',
      glass: 'text-foreground',
      glow: 'text-purple-400 dark:text-purple-200',
      retro: 'text-foreground font-black uppercase tracking-wider',
      cyberpunk: 'text-emerald-500 dark:text-emerald-400 font-mono uppercase',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type TrueFocusVariant = NonNullable<
  VariantProps<typeof trueFocusVariants>['variant']
>

const VARIANT_BORDER_COLOR: Record<TrueFocusVariant, string> = {
  default: 'var(--primary, #38bdf8)',
  glass: '#38bdf8',
  glow: '#c084fc',
  retro: '#f59e0b',
  cyberpunk: '#10b981',
}

export interface TrueFocusProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof trueFocusVariants> {
  /** Space-separated phrase whose words cycle in camera focus */
  sentence?: string
  /** Switch from automatic cycling to hover-to-focus */
  manualMode?: boolean
  /** Gaussian blur applied to unfocused words (px) */
  blurAmount?: number
  /** Reticle bracket color overriding preset */
  borderColor?: string
  /** Focus box glow color */
  glowColor?: string
  /** Transition duration between words (seconds) */
  animationDuration?: number
  /** Pause duration on each focused word (seconds) */
  pauseBetweenAnimations?: number
}

const TrueFocus = React.forwardRef<HTMLDivElement, TrueFocusProps>(
  (
    {
      sentence = 'VibeUIJS True Focus',
      manualMode = false,
      blurAmount = 5,
      borderColor,
      glowColor,
      animationDuration = 0.5,
      pauseBetweenAnimations = 1.2,
      variant = 'default',
      className,
      ...props
    },
    ref,
  ) => {
    const words = useMemo(
      () => sentence.trim().split(/\s+/).filter(Boolean),
      [sentence],
    )
    const [currentIndex, setCurrentIndex] = useState(0)
    const [lastHovered, setLastHovered] = useState<number | null>(null)
    const containerRef = useRef<HTMLDivElement | null>(null)
    const wordRefs = useRef<(HTMLSpanElement | null)[]>([])
    const [focusRect, setFocusRect] = useState({
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    })

    const setRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
      },
      [ref],
    )

    const resolvedBorder = borderColor ?? VARIANT_BORDER_COLOR[variant ?? 'default']
    const resolvedGlow = glowColor ?? resolvedBorder

    useEffect(() => {
      if (manualMode || words.length <= 1) return
      const ms = Math.max(250, (animationDuration + pauseBetweenAnimations) * 1000)
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length)
      }, ms)
      return () => clearInterval(timer)
    }, [manualMode, animationDuration, pauseBetweenAnimations, words.length])

    useEffect(() => {
      const parent = containerRef.current
      const activeEl = wordRefs.current[currentIndex]
      if (!parent || !activeEl) return
      const pRect = parent.getBoundingClientRect()
      const aRect = activeEl.getBoundingClientRect()
      setFocusRect({
        x: aRect.left - pRect.left,
        y: aRect.top - pRect.top,
        width: aRect.width,
        height: aRect.height,
      })
    }, [currentIndex, words.length, sentence])

    return (
      <div
        ref={setRef}
        data-slot="true-focus"
        data-variant={variant}
        className={cn(trueFocusVariants({ variant }), className)}
        {...props}
      >
        {words.map((word, index) => {
          const isActive = index === currentIndex
          return (
            <span
              key={`${word}-${index}`}
              ref={(el) => {
                wordRefs.current[index] = el
              }}
              className="relative cursor-pointer px-1 text-3xl sm:text-4xl font-extrabold tracking-tight transition-[filter,opacity] ease-out"
              style={{
                filter: isActive ? 'blur(0px)' : `blur(${blurAmount}px)`,
                opacity: isActive ? 1 : 0.45,
                transitionDuration: `${animationDuration}s`,
              }}
              onMouseEnter={() => {
                if (!manualMode) return
                setLastHovered(index)
                setCurrentIndex(index)
              }}
              onMouseLeave={() => {
                if (!manualMode || lastHovered === null) return
                setCurrentIndex(lastHovered)
              }}
            >
              {word}
            </span>
          )
        })}

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 box-content"
          animate={{
            x: focusRect.x - 8,
            y: focusRect.y - 4,
            width: Math.max(0, focusRect.width + 16),
            height: Math.max(0, focusRect.height + 8),
            opacity: focusRect.width > 0 ? 1 : 0,
          }}
          transition={{ duration: animationDuration, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className="absolute left-0 top-0 h-3 w-3 rounded-[2px] border-l-[3px] border-t-[3px]"
            style={{
              borderColor: resolvedBorder,
              filter: `drop-shadow(0 0 6px ${resolvedGlow})`,
            }}
          />
          <span
            className="absolute right-0 top-0 h-3 w-3 rounded-[2px] border-r-[3px] border-t-[3px]"
            style={{
              borderColor: resolvedBorder,
              filter: `drop-shadow(0 0 6px ${resolvedGlow})`,
            }}
          />
          <span
            className="absolute bottom-0 left-0 h-3 w-3 rounded-[2px] border-b-[3px] border-l-[3px]"
            style={{
              borderColor: resolvedBorder,
              filter: `drop-shadow(0 0 6px ${resolvedGlow})`,
            }}
          />
          <span
            className="absolute bottom-0 right-0 h-3 w-3 rounded-[2px] border-b-[3px] border-r-[3px]"
            style={{
              borderColor: resolvedBorder,
              filter: `drop-shadow(0 0 6px ${resolvedGlow})`,
            }}
          />
        </motion.div>
      </div>
    )
  },
)
TrueFocus.displayName = 'TrueFocus'

export { TrueFocus, trueFocusVariants }
export default TrueFocus
