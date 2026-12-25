'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const prismaticBurstVariants = tv({
  base: 'relative h-full w-full overflow-hidden select-none',
  variants: {
    variant: {
      default: 'bg-[#04030c]',
      glass: 'bg-slate-950/90 backdrop-blur-md',
      glow: 'bg-[#0b0419] shadow-[inset_0_0_60px_rgba(168,85,247,0.18)]',
      retro: 'bg-[#120b04] border-2 border-foreground rounded-none',
      cyberpunk: 'bg-[#020c08] border border-emerald-500/40 rounded-none',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type PrismaticBurstVariant = NonNullable<
  VariantProps<typeof prismaticBurstVariants>['variant']
>
export type PrismaticBurstMode = 'rotate' | 'rotate3d' | 'hover'

const VARIANT_PALETTES: Record<
  PrismaticBurstVariant,
  { colors: string[]; backgroundColor: string }
> = {
  default: {
    colors: ['#ff007a', '#4d3dff', '#00e5ff'],
    backgroundColor: '#04030c',
  },
  glass: {
    colors: ['#e0f2fe', '#7dd3fc', '#818cf8'],
    backgroundColor: '#050b18',
  },
  glow: {
    colors: ['#f472b6', '#a855f7', '#6366f1'],
    backgroundColor: '#0b0419',
  },
  retro: {
    colors: ['#fde047', '#fb7185', '#f97316'],
    backgroundColor: '#120b04',
  },
  cyberpunk: {
    colors: ['#34d399', '#06b6d4', '#a3e635'],
    backgroundColor: '#020c08',
  },
}

export interface PrismaticBurstProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof prismaticBurstVariants> {
  /** Up to 6 hex colors forming the spectral prism rays */
  colors?: string[]
  /** Ambient base background hex color */
  backgroundColor?: string
  /** Overall luminous intensity of the prism rays */
  intensity?: number
  /** Animation rotation and shimmer speed */
  speed?: number
  /** Ray motion mode: continuous rotate, 3D tilt, or cursor-driven */
  animationType?: PrismaticBurstMode
  /** Number of symmetric ray lobes */
  rayCount?: number
  /** Chromatic ribbon distortion curvature */
  distort?: number
  /** Focal center offset [x, y] in [-1..1] */
  offset?: [number, number]
  /** Damping factor controlling cursor tilt responsiveness */
  hoverDampness?: number
  /** Trigger a cascading wave of light when clicked */
  clickBurst?: boolean
  /** Overall canvas opacity (0 to 1) */
  opacity?: number
  /** Pause animation without tearing down WebGL */
  paused?: boolean
  /** Maximum device pixel ratio */
  dpr?: number
}

type RGB = [number, number, number]

const MAX_COLORS = 6

const hexToRgb = (hex: string): RGB => {
  const clean = hex.replace('#', '').trim()
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0')
  const num = parseInt(full.slice(0, 6), 16)
  if (Number.isNaN(num)) return [1, 1, 1]
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255]
}

const buildPalette = (input: string[]): { palette: RGB[]; count: number } => {
  const source = input.length > 0 ? input.slice(0, MAX_COLORS) : ['#ff007a']
  const palette: RGB[] = []
  for (let i = 0; i < MAX_COLORS; i++) {
    palette.push(hexToRgb(source[i % source.length]))
  }
  return { palette, count: source.length }
}

const vertex = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const fragment = `#version 300 es
precision highp float;

uniform vec2 iResolution;
uniform float iTime;
uniform vec2 uMouse;
uniform vec2 uOffset;
uniform float uIntensity;
uniform float uSpeed;
uniform int uMode;
uniform float uRayCount;
uniform float uDistort;
uniform float uBurstTime;
uniform float uClickBurst;
uniform float uOpacity;

uniform vec3 uColor0;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform vec3 uColor4;
uniform vec3 uColor5;
uniform int uColorCount;
uniform vec3 uBgColor;

out vec4 fragColor;

vec3 getCol(int i) {
  if (i == 0) return uColor0;
  if (i == 1) return uColor1;
  if (i == 2) return uColor2;
  if (i == 3) return uColor3;
  if (i == 4) return uColor4;
  return uColor5;
}

vec3 sampleSpectrum(float t) {
  int cnt = max(1, uColorCount);
  if (cnt == 1) return uColor0;
  float sc = fract(t) * float(cnt);
  int i0 = int(floor(sc)) % cnt;
  int i1 = (i0 + 1) % cnt;
  float f = smoothstep(0.0, 1.0, fract(sc));
  return mix(getCol(i0), getCol(i1), f);
}

void main() {
  vec2 res = max(iResolution.xy, vec2(1.0));
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / min(res.x, res.y);
  vec2 mouseOffset = (uMouse - 0.5) * 0.55;
  uv -= uOffset * 0.4;

  float t = iTime * uSpeed;
  vec2 p = uv - mouseOffset;

  if (uMode == 1) {
    // 3D perspective tilt modulation
    float tilt = 1.0 + p.y * 0.35 + sin(t * 0.7) * 0.12;
    p.x /= max(0.35, tilt);
    p.y *= 1.0 + cos(t * 0.5) * 0.15;
  }

  float r = length(p);
  float baseAngle = atan(p.y, p.x);

  float spinAngle = uMode == 2
    ? mouseOffset.x * 2.2
    : t * 0.32;

  float distortWave = sin(r * 5.0 - t * 1.4) * uDistort * 0.35;
  float a = baseAngle + spinAngle + distortWave;

  float lobes = max(3.0, floor(uRayCount));
  vec3 prism = vec3(0.0);

  // Chromatic dispersion across R/G/B angular offsets
  for (int ch = 0; ch < 3; ch++) {
    float disp = (float(ch) - 1.0) * (0.045 + uDistort * 0.03);
    float theta = a + disp;
    float ray1 = pow(max(0.0, cos(theta * lobes)), 3.0);
    float ray2 = pow(max(0.0, cos(theta * lobes * 0.5 + t * 0.4)), 2.0);
    float band = (ray1 * 0.75 + ray2 * 0.45) * exp(-r * 1.35);

    float specPos = fract(theta / 6.28318530718 + r * 0.25 + float(ch) * 0.08 - t * 0.08);
    vec3 c = sampleSpectrum(specPos);
    prism += c * band;
  }

  // Core prism flare + click cascading light wave
  float coreGlow = exp(-r * r * 6.5) * 0.75;
  float burstAge = iTime - uBurstTime;
  float burstRing = 0.0;
  if (uClickBurst > 0.5 && uBurstTime >= 0.0 && burstAge >= 0.0 && burstAge < 2.2) {
    float front = burstAge * 0.95;
    float delta = abs(r - front);
    burstRing = exp(-delta * delta * 36.0) * exp(-burstAge * 1.35) * 1.25;
  }

  vec3 specBurst = sampleSpectrum(r * 0.6 - t * 0.2) * burstRing;
  vec3 lit = prism * uIntensity + uColor0 * coreGlow * 0.65 * uIntensity + specBurst;
  vec3 finalRgb = uBgColor * (0.65 + 0.35 * exp(-r * 1.5)) + lit;

  fragColor = vec4(finalRgb * uOpacity, uOpacity);
}
`

interface OglContext {
  renderer: Renderer
  program: Program
  mesh: Mesh
  gl: Renderer['gl']
}

const ctxMap = new WeakMap<HTMLDivElement, OglContext>()

const PrismaticBurst = React.forwardRef<HTMLDivElement, PrismaticBurstProps>(
  (
    {
      className,
      variant = 'default',
      colors,
      backgroundColor,
      intensity = 1.35,
      speed = 0.8,
      animationType = 'rotate3d',
      rayCount = 8,
      distort = 0.65,
      offset = [0, 0],
      hoverDampness = 0.25,
      clickBurst = true,
      opacity = 1.0,
      paused = false,
      dpr = 2,
      onClick,
      style,
      ...props
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLDivElement | null>(null)
    const setRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
      },
      [ref],
    )

    const preset = VARIANT_PALETTES[variant ?? 'default']
    const resolvedColors = colors && colors.length > 0 ? colors : preset.colors
    const resolvedBg = backgroundColor ?? preset.backgroundColor

    const mouseTargetRef = useRef<[number, number]>([0.5, 0.5])
    const mouseCurrentRef = useRef<[number, number]>([0.5, 0.5])
    const hoverDampRef = useRef(hoverDampness)
    const clickBurstRef = useRef(clickBurst)
    const pausedRef = useRef(paused)
    const burstRequestRef = useRef(false)
    const elapsedRef = useRef(0)

    useEffect(() => {
      const container = containerRef.current
      if (!container) return

      let renderer: Renderer
      let gl: Renderer['gl']
      let canvas: HTMLCanvasElement

      try {
        renderer = new Renderer({
          alpha: true,
          premultipliedAlpha: false,
          dpr: Math.min(window.devicePixelRatio || 1, dpr),
          powerPreference: 'high-performance',
        })
        gl = renderer.gl
        canvas = gl.canvas as HTMLCanvasElement
        canvas.style.width = '100%'
        canvas.style.height = '100%'
        canvas.style.display = 'block'
        container.appendChild(canvas)
      } catch {
        return
      }

      const { palette, count } = buildPalette(resolvedColors)
      const bgRgb = hexToRgb(resolvedBg)
      const geometry = new Triangle(gl)
      const modeInt =
        animationType === 'hover' ? 2 : animationType === 'rotate3d' ? 1 : 0

      const program = new Program(gl, {
        vertex,
        fragment,
        uniforms: {
          iResolution: { value: new Float32Array([1, 1]) },
          iTime: { value: 0 },
          uMouse: { value: new Float32Array([0.5, 0.5]) },
          uOffset: { value: new Float32Array([offset[0], offset[1]]) },
          uIntensity: { value: intensity },
          uSpeed: { value: speed },
          uMode: { value: modeInt },
          uRayCount: { value: rayCount },
          uDistort: { value: distort },
          uBurstTime: { value: -10.0 },
          uClickBurst: { value: clickBurst ? 1.0 : 0.0 },
          uOpacity: { value: opacity },
          uColor0: { value: new Float32Array(palette[0]) },
          uColor1: { value: new Float32Array(palette[1]) },
          uColor2: { value: new Float32Array(palette[2]) },
          uColor3: { value: new Float32Array(palette[3]) },
          uColor4: { value: new Float32Array(palette[4]) },
          uColor5: { value: new Float32Array(palette[5]) },
          uColorCount: { value: count },
          uBgColor: { value: new Float32Array(bgRgb) },
        },
        transparent: true,
        depthTest: false,
        depthWrite: false,
      })

      const mesh = new Mesh(gl, { geometry, program })
      ctxMap.set(container, { renderer, program, mesh, gl })

      const resize = () => {
        if (!container) return
        const w = Math.max(1, container.clientWidth)
        const h = Math.max(1, container.clientHeight)
        renderer.setSize(w, h)
        const resU = program.uniforms.iResolution.value as Float32Array
        resU[0] = gl.drawingBufferWidth || w
        resU[1] = gl.drawingBufferHeight || h
      }

      const ro = new ResizeObserver(resize)
      ro.observe(container)
      resize()

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        mouseTargetRef.current = [
          (e.clientX - rect.left) / rect.width,
          1.0 - (e.clientY - rect.top) / rect.height,
        ]
      }
      const handlePointerLeave = () => {
        mouseTargetRef.current = [0.5, 0.5]
      }
      const handlePointerDown = () => {
        if (clickBurstRef.current) burstRequestRef.current = true
      }

      container.addEventListener('pointermove', handlePointerMove, { passive: true })
      container.addEventListener('pointerleave', handlePointerLeave)
      container.addEventListener('pointerdown', handlePointerDown)

      let rafId = 0
      let isVisible = true
      let isPageVisible = !document.hidden
      let lastTs = performance.now()
      let isContextLost = false

      const tick = (now: number) => {
        rafId = 0
        if (isContextLost) return
        const dt = Math.min((now - lastTs) / 1000, 0.05)
        lastTs = now
        if (!pausedRef.current) elapsedRef.current += dt

        if (burstRequestRef.current) {
          program.uniforms.uBurstTime.value = elapsedRef.current
          burstRequestRef.current = false
        }

        const rate = 2.0 + (1.0 - Math.min(0.95, Math.max(0.0, hoverDampRef.current))) * 10.0
        const ease = 1.0 - Math.exp(-rate * dt)
        mouseCurrentRef.current[0] += (mouseTargetRef.current[0] - mouseCurrentRef.current[0]) * ease
        mouseCurrentRef.current[1] += (mouseTargetRef.current[1] - mouseCurrentRef.current[1]) * ease

        const mouseU = program.uniforms.uMouse.value as Float32Array
        mouseU[0] = mouseCurrentRef.current[0]
        mouseU[1] = mouseCurrentRef.current[1]
        program.uniforms.iTime.value = elapsedRef.current

        renderer.render({ scene: mesh })
        if (isVisible && isPageVisible) rafId = requestAnimationFrame(tick)
      }

      const startLoop = () => {
        if (!rafId && isVisible && isPageVisible && !isContextLost) {
          lastTs = performance.now()
          rafId = requestAnimationFrame(tick)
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

      const onVisibility = () => {
        isPageVisible = !document.hidden
        if (isPageVisible) startLoop()
        else stopLoop()
      }
      document.addEventListener('visibilitychange', onVisibility)

      const onLost = (e: Event) => {
        e.preventDefault()
        isContextLost = true
        stopLoop()
      }
      const onRestored = () => {
        isContextLost = false
        startLoop()
      }
      canvas.addEventListener('webglcontextlost', onLost)
      canvas.addEventListener('webglcontextrestored', onRestored)

      startLoop()

      return () => {
        stopLoop()
        ro.disconnect()
        io.disconnect()
        document.removeEventListener('visibilitychange', onVisibility)
        container.removeEventListener('pointermove', handlePointerMove)
        container.removeEventListener('pointerleave', handlePointerLeave)
        container.removeEventListener('pointerdown', handlePointerDown)
        canvas.removeEventListener('webglcontextlost', onLost)
        canvas.removeEventListener('webglcontextrestored', onRestored)
        ctxMap.delete(container)
        try {
          if (canvas.parentNode === container) container.removeChild(canvas)
        } catch {}
        gl.getExtension('WEBGL_lose_context')?.loseContext()
      }
    }, [dpr])

    useEffect(() => {
      hoverDampRef.current = hoverDampness
      clickBurstRef.current = clickBurst
      pausedRef.current = paused

      const container = containerRef.current
      if (!container) return
      const ctx = ctxMap.get(container)
      if (!ctx) return

      const u = ctx.program.uniforms as Record<string, { value: any }>
      const { palette, count } = buildPalette(resolvedColors)
      const bgRgb = hexToRgb(resolvedBg)
      for (let i = 0; i < MAX_COLORS; i++) {
        const target = u[`uColor${i}`].value as Float32Array
        target[0] = palette[i][0]
        target[1] = palette[i][1]
        target[2] = palette[i][2]
      }
      u.uColorCount.value = count
      const bgU = u.uBgColor.value as Float32Array
      bgU[0] = bgRgb[0]
      bgU[1] = bgRgb[1]
      bgU[2] = bgRgb[2]
      const offU = u.uOffset.value as Float32Array
      offU[0] = offset[0]
      offU[1] = offset[1]
      u.uIntensity.value = intensity
      u.uSpeed.value = speed
      u.uMode.value = animationType === 'hover' ? 2 : animationType === 'rotate3d' ? 1 : 0
      u.uRayCount.value = rayCount
      u.uDistort.value = distort
      u.uClickBurst.value = clickBurst ? 1.0 : 0.0
      u.uOpacity.value = opacity
    }, [
      resolvedColors,
      resolvedBg,
      intensity,
      speed,
      animationType,
      rayCount,
      distort,
      offset,
      hoverDampness,
      clickBurst,
      opacity,
      paused,
    ])

    return (
      <div
        ref={setRef}
        data-slot="prismatic-burst"
        data-variant={variant}
        className={cn(prismaticBurstVariants({ variant }), className)}
        style={{ backgroundColor: resolvedBg, ...style }}
        onClick={onClick}
        {...props}
      />
    )
  },
)
PrismaticBurst.displayName = 'PrismaticBurst'

export { PrismaticBurst, prismaticBurstVariants }
export default PrismaticBurst
