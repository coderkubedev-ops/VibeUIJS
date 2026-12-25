'use client'

import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const decryptedTextVariants = tv({
  base: 'relative inline-block whitespace-pre-wrap select-none',
  variants: {
    variant: {
      default: 'text-foreground',
      glass: 'text-sky-500 dark:text-sky-300',
      glow: 'text-purple-500 dark:text-purple-300 drop-shadow-[0_0_12px_rgba(168,85,247,0.45)]',
      retro: 'text-foreground font-black uppercase tracking-wider',
      cyberpunk: 'text-emerald-500 dark:text-emerald-400 font-mono',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type DecryptedTextVariant = NonNullable<
  VariantProps<typeof decryptedTextVariants>['variant']
>

export interface DecryptedTextProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof decryptedTextVariants> {
  /** Final readable string revealed after scrambling */
  text: string
  /** Interval in milliseconds per scramble step */
  speed?: number
  /** Number of scramble cycles before settling when non-sequential */
  maxIterations?: number
  /** Reveal characters one by one instead of simultaneously */
  sequential?: boolean
  /** Direction characters unlock in sequential mode */
  revealDirection?: 'start' | 'end' | 'center'
  /** Allowed glyph pool used during scramble frames */
  characters?: string
  /** Trigger condition for decryption playback */
  animateOn?: 'hover' | 'view' | 'both'
  /** Optional class applied to glyphs still scrambled */
  encryptedClassName?: string
}

const DEFAULT_CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'

const DecryptedText = React.forwardRef<HTMLSpanElement, DecryptedTextProps>(
  (
    {
      text,
      speed = 45,
      maxIterations = 12,
      sequential = true,
      revealDirection = 'start',
      characters = DEFAULT_CHARS,
      animateOn = 'both',
      variant = 'default',
      encryptedClassName = 'opacity-60 text-muted-foreground',
      className,
      onMouseEnter,
      ...props
    },
    ref,
  ) => {
    const [displayText, setDisplayText] = useState(text)
    const [revealedIndices, setRevealedIndices] = useState<Set<number>>(
      () => new Set(text.split('').map((_, i) => i)),
    )
    const [isScrambling, setIsScrambling] = useState(false)
    const localRef = useRef<HTMLSpanElement | null>(null)
    const hasPlayedRef = useRef(false)
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

    const setRef = React.useCallback(
      (node: HTMLSpanElement | null) => {
        localRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) (ref as React.MutableRefObject<HTMLSpanElement | null>).current = node
      },
      [ref],
    )

    const getNextIndex = useCallback(
      (revealed: Set<number>) => {
        const len = text.length
        if (revealDirection === 'end') return len - 1 - revealed.size
        if (revealDirection === 'center') {
          const mid = Math.floor(len / 2)
          const offset = Math.floor(revealed.size / 2)
          const next =
            revealed.size % 2 === 0 ? mid + offset : mid - offset - 1
          if (next >= 0 && next < len && !revealed.has(next)) return next
          for (let i = 0; i < len; i++) {
            if (!revealed.has(i)) return i
          }
          return 0
        }
        return revealed.size
      },
      [revealDirection, text.length],
    )

    const startScramble = useCallback(() => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      setIsScrambling(true)
      const revealed = new Set<number>()
      let iter = 0
      const pool = characters.length > 0 ? characters : DEFAULT_CHARS

      intervalRef.current = setInterval(() => {
        if (sequential) {
          if (revealed.size < text.length) {
            const idx = getNextIndex(revealed)
            revealed.add(idx)
            setRevealedIndices(new Set(revealed))
            setDisplayText(
              text
                .split('')
                .map((char, i) => {
                  if (char === ' ') return ' '
                  if (revealed.has(i)) return text[i]
                  return pool[Math.floor(Math.random() * pool.length)]
                })
                .join(''),
            )
          } else {
            if (intervalRef.current) clearInterval(intervalRef.current)
            intervalRef.current = null
            setDisplayText(text)
            setIsScrambling(false)
          }
        } else {
          iter++
          setDisplayText(
            text
              .split('')
              .map((char, i) => {
                if (char === ' ') return ' '
                if (iter >= maxIterations) return text[i]
                return pool[Math.floor(Math.random() * pool.length)]
              })
              .join(''),
          )
          if (iter >= maxIterations) {
            if (intervalRef.current) clearInterval(intervalRef.current)
            intervalRef.current = null
            setRevealedIndices(new Set(text.split('').map((_, i) => i)))
            setDisplayText(text)
            setIsScrambling(false)
          }
        }
      }, Math.max(16, speed))
    }, [characters, getNextIndex, maxIterations, sequential, speed, text])

    useEffect(() => {
      setDisplayText(text)
      setRevealedIndices(new Set(text.split('').map((_, i) => i)))
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
    }, [text])

    useEffect(() => {
      if (animateOn === 'hover') return
      const el = localRef.current
      if (!el || typeof IntersectionObserver === 'undefined') return
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !hasPlayedRef.current) {
              hasPlayedRef.current = true
              startScramble()
              observer.disconnect()
            }
          }
        },
        { threshold: 0.1 },
      )
      observer.observe(el)
      return () => observer.disconnect()
    }, [animateOn, startScramble])

    const handleEnter = (e: React.MouseEvent<HTMLSpanElement>) => {
      if (animateOn === 'hover' || animateOn === 'both') {
        startScramble()
      }
      onMouseEnter?.(e)
    }

    return (
      <span
        ref={setRef}
        data-slot="decrypted-text"
        data-variant={variant}
        className={cn(
          decryptedTextVariants({ variant }),
          'font-semibold',
          className,
        )}
        onMouseEnter={handleEnter}
        {...props}
      >
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {displayText.split('').map((char, idx) => {
            const isRevealed = !isScrambling || revealedIndices.has(idx)
            return (
              <span
                key={idx}
                className={isRevealed ? undefined : encryptedClassName}
              >
                {char}
              </span>
            )
          })}
        </span>
      </span>
    )
  },
)
DecryptedText.displayName = 'DecryptedText'

export { DecryptedText, decryptedTextVariants }
export default DecryptedText
