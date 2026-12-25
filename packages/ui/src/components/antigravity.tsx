'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const antigravityVariants = tv({
  base: 'relative h-full w-full overflow-hidden select-none',
  variants: {
    variant: {
      default: 'bg-background',
      glass: 'bg-card/40 backdrop-blur-md',
      glow: 'bg-[#090418] shadow-[inset_0_0_60px_rgba(168,85,247,0.16)]',
      retro: 'bg-background border-2 border-foreground rounded-none',
      cyberpunk: 'bg-[#020c08] border border-emerald-500/40 rounded-none',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type AntigravityVariant = NonNullable<
  VariantProps<typeof antigravityVariants>['variant']
>
export type AntigravityShape = 'capsule' | 'sphere' | 'box' | 'tetrahedron'
export type AntigravityColorMode = 'flow' | 'conic' | 'radial' | 'random'
export type AntigravityFieldMode = 'attract' | 'repel'

const VARIANT_PALETTES: Record<AntigravityVariant, string[]> = {
  default: ['#2C64ED', '#F84240', '#FFD200', '#16A34A'],
  glass: ['#38bdf8', '#818cf8', '#c4b5fd'],
  glow: ['#e879f9', '#a855f7', '#6366f1'],
  retro: ['#f59e0b', '#ef4444', '#18181b'],
  cyberpunk: ['#34d399', '#10b981', '#06b6d4'],
}

export interface AntigravityProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof antigravityVariants> {
  /** Array of hex colors sampled across particles */
  colors?: string[]
  /** Override palette with a single solid hex color */
  color?: string
  /** Color assignment strategy across the particle field */
  colorMode?: AntigravityColorMode
  /** Speed of color drift / hue cycling */
  colorSpeed?: number
  /** Total number of particles in the field */
  count?: number
  /** Base scale multiplier for particle size */
  particleSize?: number
  /** Geometry drawn for each particle */
  particleShape?: AntigravityShape
  /** Whether the cursor ring pulls particles into orbit or repels them */
  fieldMode?: AntigravityFieldMode
  /** Influence radius of the magnetic field in CSS pixels */
  magnetRadius?: number
  /** Target orbital ring radius in CSS pixels */
  ringRadius?: number
  /** Force multiplier applied by the magnetic field */
  fieldStrength?: number
  /** Frequency/speed of harmonic ring undulation */
  waveSpeed?: number
  /** Angular swirl velocity around the focal center */
  rotationSpeed?: number
  /** Perspective depth variation (0 = flat, 1.5 = deep parallax) */
  depthFactor?: number
  /** Drift the focal center gently when pointer is not hovering */
  autoAnimate?: boolean
  /** Trigger an expanding dispersion wave on pointer click */
  clickBurst?: boolean
  /** Global canvas opacity (0 to 1) */
  opacity?: number
  /** Pause physics simulation without clearing the canvas */
  paused?: boolean
  /** Maximum device pixel ratio */
  dpr?: number
}

interface ParticleState {
  hx: number
  hy: number
  x: number
  y: number
  vx: number
  vy: number
  z: number
  phase: number
  seed: number
  angleOffset: number
}

interface Shockwave {
  x: number
  y: number
  age: number
}

const parseHexRgb = (hex: string): [number, number, number] => {
  const clean = hex.replace('#', '').trim()
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0')
  const num = parseInt(full.slice(0, 6), 16)
  if (Number.isNaN(num)) return [44, 100, 237]
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

const samplePaletteCss = (
  palette: [number, number, number][],
  t: number,
  alpha: number,
): string => {
  if (palette.length === 1) {
    const [r, g, b] = palette[0]
    return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
  }
  const norm = ((t % 1) + 1) % 1
  const scaled = norm * palette.length
  const i0 = Math.floor(scaled) % palette.length
  const i1 = (i0 + 1) % palette.length
  const f = scaled - Math.floor(scaled)
  const r = Math.round(palette[i0][0] + (palette[i1][0] - palette[i0][0]) * f)
  const g = Math.round(palette[i0][1] + (palette[i1][1] - palette[i0][1]) * f)
  const b = Math.round(palette[i0][2] + (palette[i1][2] - palette[i0][2]) * f)
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
}

const buildParticles = (count: number): ParticleState[] => {
  const safeCount = Math.max(10, Math.min(2000, Math.round(count)))
  const list: ParticleState[] = []
  const cols = Math.max(1, Math.ceil(Math.sqrt(safeCount * 1.5)))
  const rows = Math.max(1, Math.ceil(safeCount / cols))
  for (let i = 0; i < safeCount; i++) {
    const col = i % cols
    const row = Math.floor(i / cols)
    const hx = Math.min(0.99, Math.max(0.01, (col + 0.15 + Math.random() * 0.7) / cols))
    const hy = Math.min(0.99, Math.max(0.01, (row + 0.15 + Math.random() * 0.7) / rows))
    list.push({
      hx,
      hy,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      z: 0.35 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      seed: Math.random(),
      angleOffset: Math.random() * Math.PI * 2,
    })
  }
  return list
}

const Antigravity = React.forwardRef<HTMLDivElement, AntigravityProps>(
  (
    {
      className,
      variant = 'default',
      colors,
      color,
      colorMode = 'conic',
      colorSpeed = 0.6,
      count = 420,
      particleSize = 2.2,
      particleShape = 'capsule',
      fieldMode = 'attract',
      magnetRadius = 180,
      ringRadius = 110,
      fieldStrength = 1.0,
      waveSpeed = 1.0,
      rotationSpeed = 0.55,
      depthFactor = 1.0,
      autoAnimate = true,
      clickBurst = true,
      opacity = 1.0,
      paused = false,
      dpr = 2,
      onClick,
      ...props
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLDivElement | null>(null)
    const canvasRef = useRef<HTMLCanvasElement | null>(null)

    const setRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node
        if (typeof ref === 'function') {
          ref(node)
        } else if (ref) {
          ;(ref as React.MutableRefObject<HTMLDivElement | null>).current = node
        }
      },
      [ref],
    )

    const resolvedColors = React.useMemo(() => {
      if (color) return [color]
      if (colors && colors.length > 0) return colors
      return VARIANT_PALETTES[variant ?? 'default']
    }, [color, colors, variant])

    const configRef = useRef({
      palette: resolvedColors.map(parseHexRgb),
      colorMode,
      colorSpeed,
      count,
      particleSize,
      particleShape,
      fieldMode,
      magnetRadius,
      ringRadius,
      fieldStrength,
      waveSpeed,
      rotationSpeed,
      depthFactor,
      autoAnimate,
      clickBurst,
      opacity,
      paused,
      dpr,
    })

    const particlesRef = useRef<ParticleState[]>(buildParticles(count))
    const shockwavesRef = useRef<Shockwave[]>([])
    const pointerRef = useRef<{
      active: boolean
      x: number
      y: number
    }>({ active: false, x: 0.5, y: 0.5 })
    const focusRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 })

    useEffect(() => {
      const prevCount = particlesRef.current.length
      const nextCount = Math.max(10, Math.min(2000, Math.round(count)))
      if (prevCount !== nextCount) {
        particlesRef.current = buildParticles(nextCount)
      }
      configRef.current = {
        palette: resolvedColors.map(parseHexRgb),
        colorMode,
        colorSpeed,
        count: nextCount,
        particleSize,
        particleShape,
        fieldMode,
        magnetRadius,
        ringRadius,
        fieldStrength,
        waveSpeed,
        rotationSpeed,
        depthFactor,
        autoAnimate,
        clickBurst,
        opacity,
        paused,
        dpr,
      }
    }, [
      resolvedColors,
      colorMode,
      colorSpeed,
      count,
      particleSize,
      particleShape,
      fieldMode,
      magnetRadius,
      ringRadius,
      fieldStrength,
      waveSpeed,
      rotationSpeed,
      depthFactor,
      autoAnimate,
      clickBurst,
      opacity,
      paused,
      dpr,
    ])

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

      let width = Math.max(1, container.clientWidth)
      let height = Math.max(1, container.clientHeight)
      let activeDpr = Math.min(window.devicePixelRatio || 1, configRef.current.dpr)

      const resize = () => {
        if (!container || !canvas) return
        width = Math.max(1, container.clientWidth)
        height = Math.max(1, container.clientHeight)
        activeDpr = Math.min(window.devicePixelRatio || 1, configRef.current.dpr)
        canvas.width = Math.round(width * activeDpr)
        canvas.height = Math.round(height * activeDpr)
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
      }

      const ro = new ResizeObserver(resize)
      ro.observe(container)
      resize()

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        pointerRef.current = {
          active: true,
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        }
      }

      const handlePointerLeave = () => {
        pointerRef.current.active = false
      }

      const handlePointerDown = (e: PointerEvent) => {
        if (!configRef.current.clickBurst) return
        const rect = container.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        shockwavesRef.current.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          age: 0,
        })
        if (shockwavesRef.current.length > 6) {
          shockwavesRef.current.shift()
        }
      }

      container.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      })
      container.addEventListener('pointerleave', handlePointerLeave)
      container.addEventListener('pointerdown', handlePointerDown)

      const reduceMotionQuery =
        typeof window.matchMedia === 'function'
          ? window.matchMedia('(prefers-reduced-motion: reduce)')
          : null

      let rafId = 0
      let isVisible = true
      let isPageVisible = !document.hidden
      let lastTs = performance.now()
      let elapsed = 0

      const drawParticle = (
        c: CanvasRenderingContext2D,
        px: number,
        py: number,
        angle: number,
        size: number,
        shape: AntigravityShape,
        stretch: number,
        fillStyle: string,
      ) => {
        c.fillStyle = fillStyle
        if (shape === 'sphere') {
          c.beginPath()
          c.arc(px, py, size * 0.9, 0, Math.PI * 2)
          c.fill()
          return
        }

        c.save()
        c.translate(px, py)
        c.rotate(angle)

        if (shape === 'box') {
          const s = size * 1.65
          c.fillRect(-s * 0.5, -s * 0.5, s, s)
        } else if (shape === 'tetrahedron') {
          const r = size * 1.35
          c.beginPath()
          c.moveTo(r, 0)
          c.lineTo(-r * 0.75, r * 0.72)
          c.lineTo(-r * 0.75, -r * 0.72)
          c.closePath()
          c.fill()
        } else {
          // Default capsule dash oriented toward focal center
          const halfLen = size * (1.5 + stretch * 1.4)
          const halfThick = size * 0.58
          c.beginPath()
          c.roundRect(-halfLen, -halfThick, halfLen * 2, halfThick * 2, halfThick)
          c.fill()
        }
        c.restore()
      }

      const renderFrame = (now: number) => {
        rafId = 0
        if (!ctx) return

        const cfg = configRef.current
        const dt = Math.min((now - lastTs) / 1000, 0.05)
        lastTs = now

        const reducedMotion = Boolean(reduceMotionQuery?.matches)
        if (!cfg.paused && !reducedMotion) {
          elapsed += dt
        }

        // Update focus point (cursor or gentle Lissajous drift)
        let targetFx = pointerRef.current.x
        let targetFy = pointerRef.current.y
        if (!pointerRef.current.active && cfg.autoAnimate && !reducedMotion) {
          targetFx = 0.5 + Math.sin(elapsed * 0.55) * 0.16
          targetFy = 0.5 + Math.cos(elapsed * 0.42) * 0.12
        }
        const focusEase = 1 - Math.exp(-6.5 * dt)
        focusRef.current.x += (targetFx - focusRef.current.x) * focusEase
        focusRef.current.y += (targetFy - focusRef.current.y) * focusEase

        const fx = focusRef.current.x * width
        const fy = focusRef.current.y * height

        // Update click shockwaves
        const activeWaves = shockwavesRef.current
        for (let i = activeWaves.length - 1; i >= 0; i--) {
          activeWaves[i].age += dt
          if (activeWaves[i].age > 1.8) {
            activeWaves.splice(i, 1)
          }
        }

        ctx.setTransform(activeDpr, 0, 0, activeDpr, 0, 0)
        ctx.clearRect(0, 0, width, height)

        const particles = particlesRef.current
        const magR = Math.max(20, cfg.magnetRadius)
        const baseRingR = Math.max(12, cfg.ringRadius)
        const influenceRadius = magR * 1.45
        const follow = 1 - Math.exp(-8.0 * dt)
        const swirlOffset = (elapsed * cfg.rotationSpeed * 0.45) % (Math.PI * 2)

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const depthScale = 1 - cfg.depthFactor * 0.45 * (1 - p.z)
          const pxCurr = p.x * width
          const pyCurr = p.y * height
          const homeX =
            p.hx * width +
            Math.cos(elapsed * 0.45 + p.phase) * 8 * p.z
          const homeY =
            p.hy * height +
            Math.sin(elapsed * 0.38 + p.phase) * 8 * p.z

          // Compute field response deterministically from home position (never recursively)
          const hdx = homeX - fx
          const hdy = homeY - fy
          const homeDist = Math.hypot(hdx, hdy) || 0.001
          const homeAngle = Math.atan2(hdy, hdx)

          let targetX = homeX
          let targetY = homeY
          let intensity = 0

          if (homeDist < influenceRadius) {
            const rawT = Math.max(0, 1 - homeDist / influenceRadius)
            const smoothT = rawT * rawT * (3 - 2 * rawT)
            const wave =
              Math.sin(homeAngle * 3 + elapsed * 2.2 * cfg.waveSpeed + p.phase * 0.25) *
              14
            const bandSigma = Math.max(24, magR * 0.42)
            const bandFocus = Math.exp(
              -Math.pow((homeDist - baseRingR) / bandSigma, 2),
            )
            const orbitR = baseRingR * (0.72 + p.seed * 0.56) + wave

            if (cfg.fieldMode === 'repel') {
              const pushR = Math.max(homeDist, baseRingR + smoothT * magR * 0.42)
              targetX = fx + Math.cos(homeAngle) * pushR
              targetY = fy + Math.sin(homeAngle) * pushR
            } else {
              // Strongly align particles near the ring & clear the center, while keeping outer flow continuous
              const centerClear = homeDist < baseRingR * 0.72 ? 0.92 : 0.22 + bandFocus * 0.55
              const blend = Math.min(1, smoothT * centerClear * cfg.fieldStrength)
              const targetR = homeDist + (orbitR - homeDist) * blend
              const theta = homeAngle + swirlOffset * (0.25 + bandFocus * 0.75) * smoothT
              targetX = fx + Math.cos(theta) * targetR
              targetY = fy + Math.sin(theta) * targetR
            }
            intensity = Math.max(bandFocus * smoothT, smoothT * 0.6)
          }

          // Click burst shockwaves (bounded displacement from current ring front)
          for (let w = 0; w < activeWaves.length; w++) {
            const wave = activeWaves[w]
            const bx = pxCurr - wave.x
            const by = pyCurr - wave.y
            const bDist = Math.hypot(bx, by) || 0.001
            const ringFront = wave.age * 420
            const ringDelta = Math.abs(bDist - ringFront)
            if (ringDelta < 75) {
              const kick = (1 - ringDelta / 75) * (1 - wave.age / 1.8)
              targetX += (bx / bDist) * kick * 42
              targetY += (by / bDist) * kick * 42
              intensity = Math.max(intensity, kick)
            }
          }

          const nextX = pxCurr + (targetX - pxCurr) * follow
          const nextY = pyCurr + (targetY - pyCurr) * follow
          p.x = nextX / width
          p.y = nextY / height

          const dx = nextX - fx
          const dy = nextY - fy
          const dist = Math.hypot(dx, dy) || 0.001
          const angle = Math.atan2(dy, dx)

          let colorT = 0
          if (cfg.colorMode === 'conic') {
            colorT =
              (angle / (Math.PI * 2) + 0.5) +
              elapsed * 0.08 * cfg.colorSpeed
          } else if (cfg.colorMode === 'radial') {
            colorT = dist / magR + elapsed * 0.1 * cfg.colorSpeed
          } else if (cfg.colorMode === 'random') {
            colorT = p.seed + elapsed * 0.03 * cfg.colorSpeed
          } else {
            // 'flow'
            colorT = p.x * 0.45 + p.y * 0.45 + elapsed * 0.12 * cfg.colorSpeed
          }

          const alpha = Math.min(
            1,
            (0.35 + p.z * 0.45 + intensity * 0.35) * cfg.opacity,
          )
          const fill = samplePaletteCss(cfg.palette, colorT, alpha)
          const drawAngle =
            cfg.particleShape === 'capsule'
              ? Math.atan2(fy - nextY, fx - nextX)
              : angle + swirlOffset + p.angleOffset
          const finalSize =
            cfg.particleSize * depthScale * (0.85 + intensity * 0.35)

          drawParticle(
            ctx,
            nextX,
            nextY,
            drawAngle,
            finalSize,
            cfg.particleShape,
            intensity * 0.7,
            fill,
          )
        }

        if (isVisible && isPageVisible && !reducedMotion) {
          rafId = requestAnimationFrame(renderFrame)
        }
      }

      const startLoop = () => {
        if (!rafId && isVisible && isPageVisible) {
          lastTs = performance.now()
          rafId = requestAnimationFrame(renderFrame)
        }
      }

      const stopLoop = () => {
        if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      }

      const io = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting
          if (isVisible) startLoop()
          else stopLoop()
        },
        { threshold: 0 },
      )
      io.observe(container)

      const onVisibilityChange = () => {
        isPageVisible = !document.hidden
        if (isPageVisible) startLoop()
        else stopLoop()
      }
      document.addEventListener('visibilitychange', onVisibilityChange)

      startLoop()

      return () => {
        stopLoop()
        ro.disconnect()
        io.disconnect()
        document.removeEventListener('visibilitychange', onVisibilityChange)
        container.removeEventListener('pointermove', handlePointerMove)
        container.removeEventListener('pointerleave', handlePointerLeave)
        container.removeEventListener('pointerdown', handlePointerDown)
      }
    }, [])

    return (
      <div
        ref={setRef}
        data-slot="antigravity"
        data-variant={variant}
        className={cn(antigravityVariants({ variant }), className)}
        onClick={onClick}
        {...props}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none block h-full w-full"
        />
      </div>
    )
  },
)
Antigravity.displayName = 'Antigravity'

export { Antigravity, antigravityVariants }
export default Antigravity
