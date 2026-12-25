'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const fuzzyTextVariants = tv({
  base: 'relative inline-flex items-center justify-center select-none',
  variants: {
    variant: {
      default: 'text-foreground',
      glass: 'text-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]',
      glow: 'text-purple-400 drop-shadow-[0_0_16px_rgba(168,85,247,0.45)]',
      retro: 'text-amber-500 font-black tracking-wide',
      cyberpunk: 'text-emerald-400 font-mono tracking-wider',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type FuzzyTextVariant = NonNullable<
  VariantProps<typeof fuzzyTextVariants>['variant']
>

const VARIANT_HEX: Record<FuzzyTextVariant, string> = {
  default: '#f8fafc',
  glass: '#38bdf8',
  glow: '#c084fc',
  retro: '#f59e0b',
  cyberpunk: '#34d399',
}

export interface FuzzyTextProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof fuzzyTextVariants> {
  /** Text displayed on the scanline-distorted canvas */
  children: React.ReactNode
  /** CSS font size string or number in pixels */
  fontSize?: number | string
  /** Font weight passed to Canvas text measurement */
  fontWeight?: number | string
  /** Override hex color for the rendered text */
  color?: string
  /** Enable hover-reactive distortion boost */
  enableHover?: boolean
  /** Resting static fuzz intensity (0 to 1) */
  baseIntensity?: number
  /** Peak fuzz intensity when hovered (0 to 1) */
  hoverIntensity?: number
  /** Split horizontal RGB chromatic channels during fuzz */
  rgbSplit?: boolean
}

const FuzzyText = React.forwardRef<HTMLDivElement, FuzzyTextProps>(
  (
    {
      children,
      className,
      variant = 'default',
      fontSize = 'clamp(2rem, 6vw, 4.25rem)',
      fontWeight = 900,
      color,
      enableHover = true,
      baseIntensity = 0.18,
      hoverIntensity = 0.65,
      rgbSplit = true,
      ...props
    },
    ref,
  ) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const isHoverRef = useRef(false)
    const textValue = React.Children.toArray(children).join('')
    const resolvedColor = color ?? VARIANT_HEX[variant ?? 'default']

    const cfgRef = useRef({
      text: textValue,
      fontSize,
      fontWeight,
      color: resolvedColor,
      baseIntensity,
      hoverIntensity,
      rgbSplit,
      enableHover,
    })

    useEffect(() => {
      cfgRef.current = {
        text: textValue,
        fontSize,
        fontWeight,
        color: resolvedColor,
        baseIntensity,
        hoverIntensity,
        rgbSplit,
        enableHover,
      }
    }, [
      textValue,
      fontSize,
      fontWeight,
      resolvedColor,
      baseIntensity,
      hoverIntensity,
      rgbSplit,
      enableHover,
    ])

    useEffect(() => {
      const canvas = canvasRef.current
      if (!canvas) return

      let ctx: CanvasRenderingContext2D | null = null
      try {
        ctx = canvas.getContext('2d')
      } catch {
        ctx = null
      }
      if (!ctx) return

      const offscreen = document.createElement('canvas')
      let offCtx: CanvasRenderingContext2D | null = null
      try {
        offCtx = offscreen.getContext('2d')
      } catch {
        offCtx = null
      }
      if (!offCtx) return

      let rafId = 0
      let cancelled = false

      const measureNumericFont = (fs: number | string) => {
        if (typeof fs === 'number') return fs
        const probe = document.createElement('span')
        probe.style.fontSize = fs
        probe.style.position = 'absolute'
        probe.style.visibility = 'hidden'
        probe.textContent = 'M'
        document.body.appendChild(probe)
        const computed = parseFloat(window.getComputedStyle(probe).fontSize) || 48
        document.body.removeChild(probe)
        return computed
      }

      const draw = () => {
        if (cancelled || !ctx || !offCtx) return
        const cfg = cfgRef.current
        const numSize = measureNumericFont(cfg.fontSize)
        const fontStr = `${cfg.fontWeight} ${numSize}px ui-sans-serif, system-ui, -apple-system, sans-serif`

        offCtx.font = fontStr
        const metrics = offCtx.measureText(cfg.text || 'VibeUIJS')
        const padX = Math.max(24, Math.ceil(numSize * 0.45))
        const padY = Math.max(12, Math.ceil(numSize * 0.25))
        const w = Math.max(80, Math.ceil(metrics.width) + padX * 2)
        const h = Math.max(40, Math.ceil(numSize * 1.25) + padY * 2)

        if (offscreen.width !== w || offscreen.height !== h) {
          offscreen.width = w
          offscreen.height = h
          canvas.width = w
          canvas.height = h
        }

        offCtx.clearRect(0, 0, w, h)
        offCtx.font = fontStr
        offCtx.textBaseline = 'middle'
        offCtx.textAlign = 'center'
        offCtx.fillStyle = cfg.color
        offCtx.fillText(cfg.text || 'VibeUIJS', w / 2, h / 2)

        ctx.clearRect(0, 0, w, h)
        const intensity =
          cfg.enableHover && isHoverRef.current
            ? cfg.hoverIntensity
            : cfg.baseIntensity
        const maxShift = Math.max(0, intensity * 18)

        for (let y = 0; y < h; y++) {
          const dx = (Math.random() - 0.5) * maxShift
          if (cfg.rgbSplit && intensity > 0.12 && Math.random() < intensity * 0.45) {
            ctx.globalAlpha = 0.72
            ctx.drawImage(offscreen, 0, y, w, 1, dx - 2.5 * intensity, y, w, 1)
            ctx.globalAlpha = 0.72
            ctx.drawImage(offscreen, 0, y, w, 1, dx + 2.5 * intensity, y, w, 1)
            ctx.globalAlpha = 1
          }
          ctx.drawImage(offscreen, 0, y, w, 1, dx, y, w, 1)
        }

        rafId = requestAnimationFrame(draw)
      }

      rafId = requestAnimationFrame(draw)

      return () => {
        cancelled = true
        cancelAnimationFrame(rafId)
      }
    }, [])

    return (
      <div
        ref={ref}
        data-slot="fuzzy-text"
        data-variant={variant}
        className={cn(fuzzyTextVariants({ variant }), className)}
        onPointerEnter={() => {
          isHoverRef.current = true
        }}
        onPointerLeave={() => {
          isHoverRef.current = false
        }}
        {...props}
      >
        <span className="sr-only">{textValue}</span>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block max-w-full h-auto"
        />
      </div>
    )
  },
)
FuzzyText.displayName = 'FuzzyText'

export { FuzzyText, fuzzyTextVariants }
export default FuzzyText
