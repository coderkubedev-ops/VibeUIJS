'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const electricBorderVariants = tv({
  base: 'relative inline-block overflow-visible',
  variants: {
    variant: {
      default: 'rounded-2xl bg-card text-card-foreground',
      glass:
        'rounded-2xl bg-card/75 dark:bg-zinc-900/60 backdrop-blur-md text-card-foreground',
      glow: 'rounded-2xl bg-card/90 text-card-foreground shadow-[0_0_25px_rgba(168,85,247,0.18)]',
      retro:
        'rounded-none bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk: 'rounded-none bg-card font-mono text-card-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type ElectricBorderVariant = NonNullable<
  VariantProps<typeof electricBorderVariants>['variant']
>

const VARIANT_COLORS: Record<ElectricBorderVariant, string> = {
  default: '#7df9ff',
  glass: '#38bdf8',
  glow: '#c084fc',
  retro: '#fbbf24',
  cyberpunk: '#10b981',
}

export interface ElectricBorderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof electricBorderVariants> {
  /** Hex stroke color for the electric arcs */
  color?: string
  /** Arc animation speed multiplier */
  speed?: number
  /** Jitter amplitude along the perimeter in pixels */
  chaos?: number
  /** Corner border radius in pixels matching container geometry */
  borderRadius?: number
  /** Base stroke width in pixels */
  thickness?: number
  /** Outer glow blur radius in pixels */
  glowBlur?: number
  /** Surge extra lightning sparks around the cursor on hover */
  mouseSurge?: boolean
}

const getPerimeterPoint = (
  t: number,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): [number, number] => {
  const safeR = Math.min(r, w / 2, h / 2)
  const topLen = Math.max(0, w - 2 * safeR)
  const sideLen = Math.max(0, h - 2 * safeR)
  const cornerLen = (Math.PI / 2) * safeR
  const total = 2 * topLen + 2 * sideLen + 4 * cornerLen
  let d = ((t % 1) + 1) % 1 * total

  if (d <= topLen) return [x + safeR + d, y]
  d -= topLen
  if (d <= cornerLen) {
    const a = -Math.PI / 2 + d / Math.max(1e-4, safeR)
    return [x + w - safeR + Math.cos(a) * safeR, y + safeR + Math.sin(a) * safeR]
  }
  d -= cornerLen
  if (d <= sideLen) return [x + w, y + safeR + d]
  d -= sideLen
  if (d <= cornerLen) {
    const a = d / Math.max(1e-4, safeR)
    return [x + w - safeR + Math.cos(a) * safeR, y + h - safeR + Math.sin(a) * safeR]
  }
  d -= cornerLen
  if (d <= topLen) return [x + w - safeR - d, y + h]
  d -= topLen
  if (d <= cornerLen) {
    const a = Math.PI / 2 + d / Math.max(1e-4, safeR)
    return [x + safeR + Math.cos(a) * safeR, y + h - safeR + Math.sin(a) * safeR]
  }
  d -= cornerLen
  if (d <= sideLen) return [x, y + h - safeR - d]
  d -= sideLen
  const a = Math.PI + d / Math.max(1e-4, safeR)
  return [x + safeR + Math.cos(a) * safeR, y + safeR + Math.sin(a) * safeR]
}

const ElectricBorder = React.forwardRef<HTMLDivElement, ElectricBorderProps>(
  (
    {
      className,
      variant = 'default',
      color,
      speed = 1.0,
      chaos = 0.45,
      borderRadius,
      thickness = 2,
      glowBlur = 12,
      mouseSurge = true,
      children,
      style,
      ...props
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLDivElement | null>(null)
    const canvasRef = useRef<HTMLCanvasElement | null>(null)

    const setRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
      },
      [ref],
    )

    const resolvedColor = color ?? VARIANT_COLORS[variant ?? 'default']
    const resolvedRadius =
      borderRadius ?? (variant === 'retro' || variant === 'cyberpunk' ? 0 : 16)

    const cfgRef = useRef({
      color: resolvedColor,
      speed,
      chaos,
      borderRadius: resolvedRadius,
      thickness,
      glowBlur,
      mouseSurge,
    })

    const pointerRef = useRef<{ active: boolean; x: number; y: number }>({
      active: false,
      x: 0,
      y: 0,
    })

    useEffect(() => {
      cfgRef.current = {
        color: resolvedColor,
        speed,
        chaos,
        borderRadius: resolvedRadius,
        thickness,
        glowBlur,
        mouseSurge,
      }
    }, [resolvedColor, speed, chaos, resolvedRadius, thickness, glowBlur, mouseSurge])

    useEffect(() => {
      const container = containerRef.current
      const canvas = canvasRef.current
      if (!container || !canvas) return

      let ctx: CanvasRenderingContext2D | null = null
      try {
        ctx = canvas.getContext('2d')
      } catch {
        ctx = null
      }
      if (!ctx) return

      const pad = 28
      let width = Math.max(40, container.clientWidth)
      let height = Math.max(40, container.clientHeight)
      let dpr = Math.min(window.devicePixelRatio || 1, 2)

      const resize = () => {
        if (!container || !canvas) return
        width = Math.max(40, container.clientWidth)
        height = Math.max(40, container.clientHeight)
        dpr = Math.min(window.devicePixelRatio || 1, 2)
        const cw = width + pad * 2
        const ch = height + pad * 2
        canvas.width = Math.round(cw * dpr)
        canvas.height = Math.round(ch * dpr)
        canvas.style.width = `${cw}px`
        canvas.style.height = `${ch}px`
      }

      const ro = new ResizeObserver(resize)
      ro.observe(container)
      resize()

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        pointerRef.current = {
          active: true,
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        }
      }
      const handlePointerLeave = () => {
        pointerRef.current.active = false
      }
      container.addEventListener('pointermove', handlePointerMove, { passive: true })
      container.addEventListener('pointerleave', handlePointerLeave)

      const reduceMotion =
        typeof window.matchMedia === 'function'
          ? window.matchMedia('(prefers-reduced-motion: reduce)')
          : null

      let rafId = 0
      let isVisible = true
      let isPageVisible = !document.hidden
      let lastTs = performance.now()
      let time = 0

      const noise1D = (x: number) =>
        Math.sin(x * 1.7) * 0.5 +
        Math.sin(x * 3.9 + 1.3) * 0.3 +
        Math.sin(x * 8.1 + 2.7) * 0.2

      const render = (now: number) => {
        rafId = 0
        if (!ctx) return
        const cfg = cfgRef.current
        const dt = Math.min((now - lastTs) / 1000, 0.05)
        lastTs = now
        if (!reduceMotion?.matches) time += dt * cfg.speed

        const cw = width + pad * 2
        const ch = height + pad * 2
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, cw, ch)

        const steps = 120
        const maxDisp = Math.max(1, cfg.chaos * 16)

        // Outer ambient electric path + crisp inner plasma core
        for (let pass = 0; pass < 2; pass++) {
          ctx.beginPath()
          for (let i = 0; i <= steps; i++) {
            const t = i / steps
            const [bx, by] = getPerimeterPoint(
              t,
              pad,
              pad,
              width,
              height,
              cfg.borderRadius,
            )

            let surge = 1.0
            if (cfg.mouseSurge && pointerRef.current.active) {
              const md = Math.hypot(
                bx - pad - pointerRef.current.x,
                by - pad - pointerRef.current.y,
              )
              surge += Math.exp(-(md * md) / 3600) * 1.35
            }

            const n1 = noise1D(t * 24 + time * 4.5 + pass * 3.1)
            const n2 = noise1D(t * 42 - time * 6.2 + pass * 1.9)
            const px = bx + n1 * maxDisp * surge * 0.55
            const py = by + n2 * maxDisp * surge * 0.55

            if (i === 0) ctx.moveTo(px, py)
            else ctx.lineTo(px, py)
          }
          ctx.closePath()
          ctx.lineJoin = 'round'
          ctx.strokeStyle = pass === 0 ? cfg.color : '#ffffff'
          ctx.globalAlpha = pass === 0 ? 0.9 : 0.65
          ctx.lineWidth = pass === 0 ? cfg.thickness : Math.max(1, cfg.thickness * 0.5)
          ctx.shadowColor = cfg.color
          ctx.shadowBlur = pass === 0 ? cfg.glowBlur : cfg.glowBlur * 0.45
          ctx.stroke()
        }
        ctx.globalAlpha = 1
        ctx.shadowBlur = 0

        if (isVisible && isPageVisible && !reduceMotion?.matches) {
          rafId = requestAnimationFrame(render)
        }
      }

      const start = () => {
        if (!rafId && isVisible && isPageVisible) {
          lastTs = performance.now()
          rafId = requestAnimationFrame(render)
        }
      }
      const stop = () => {
        if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      }

      const io = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting
          if (isVisible) start()
          else stop()
        },
        { threshold: 0 },
      )
      io.observe(container)

      const onVis = () => {
        isPageVisible = !document.hidden
        if (isPageVisible) start()
        else stop()
      }
      document.addEventListener('visibilitychange', onVis)
      start()

      return () => {
        stop()
        ro.disconnect()
        io.disconnect()
        document.removeEventListener('visibilitychange', onVis)
        container.removeEventListener('pointermove', handlePointerMove)
        container.removeEventListener('pointerleave', handlePointerLeave)
      }
    }, [])

    return (
      <div
        ref={setRef}
        data-slot="electric-border"
        data-variant={variant}
        className={cn(electricBorderVariants({ variant }), className)}
        style={{ borderRadius: resolvedRadius, ...style }}
        {...props}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[28px] z-20"
        />
        <div className="relative z-10 h-full w-full">{children}</div>
      </div>
    )
  },
)
ElectricBorder.displayName = 'ElectricBorder'

export { ElectricBorder, electricBorderVariants }
export default ElectricBorder
