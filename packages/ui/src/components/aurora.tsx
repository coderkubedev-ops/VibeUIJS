'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const auroraVariants = tv({
  base: 'relative h-full w-full overflow-hidden select-none',
  variants: {
    variant: {
      default: 'bg-[#030712]',
      glass: 'bg-slate-950/90 backdrop-blur-md',
      glow: 'bg-[#080316] shadow-[inset_0_0_60px_rgba(168,85,247,0.18)]',
      retro: 'bg-[#120b05] border-2 border-foreground rounded-none',
      cyberpunk: 'bg-[#020c08] border border-emerald-500/40 rounded-none',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type AuroraVariant = NonNullable<VariantProps<typeof auroraVariants>['variant']>

const VARIANT_PALETTES: Record<
  AuroraVariant,
  { colorStops: [string, string, string]; backgroundColor: string }
> = {
  default: {
    colorStops: ['#3A29FF', '#FF94B4', '#FF3232'],
    backgroundColor: '#030712',
  },
  glass: {
    colorStops: ['#38bdf8', '#818cf8', '#e0f2fe'],
    backgroundColor: '#050c1b',
  },
  glow: {
    colorStops: ['#7c3aed', '#e879f9', '#38bdf8'],
    backgroundColor: '#080316',
  },
  retro: {
    colorStops: ['#f59e0b', '#ef4444', '#fde047'],
    backgroundColor: '#120b05',
  },
  cyberpunk: {
    colorStops: ['#059669', '#34d399', '#06b6d4'],
    backgroundColor: '#020c08',
  },
}

export interface AuroraProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof auroraVariants> {
  /** Three hex color stops blended horizontally across the aurora curtains */
  colorStops?: [string, string, string] | string[]
  /** Base sky color behind the aurora ribbons */
  backgroundColor?: string
  /** Vertical undulation amplitude of the aurora curtains */
  amplitude?: number
  /** Smoothness/blend width of the aurora curtain edge */
  blend?: number
  /** Flow speed multiplier */
  speed?: number
  /** Overall opacity (0 to 1) */
  opacity?: number
  /** Subtle pointer parallax distortion */
  mouseInteraction?: boolean
  /** Pause the render loop cleanly */
  paused?: boolean
  /** Maximum device pixel ratio */
  dpr?: number
}

type RGB = [number, number, number]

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
uniform float uMouseEnabled;
uniform vec3 uColor0;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uBgColor;
uniform float uAmplitude;
uniform float uBlend;
uniform float uSpeed;
uniform float uOpacity;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 res = max(iResolution.xy, vec2(1.0));
  vec2 uv = gl_FragCoord.xy / res;
  vec2 pointer = (uMouse - 0.5) * uMouseEnabled * 0.16;

  float t = iTime * uSpeed * 0.35;
  vec3 rampColor = uv.x < 0.5
    ? mix(uColor0, uColor1, smoothstep(0.0, 0.5, uv.x))
    : mix(uColor1, uColor2, smoothstep(0.5, 1.0, uv.x));

  float heightWave = snoise(vec2(uv.x * 2.2 + t * 0.45 + pointer.x, t * 0.25)) * 0.5 * uAmplitude;
  heightWave += snoise(vec2(uv.x * 4.5 - t * 0.3, t * 0.4 + pointer.y)) * 0.22 * uAmplitude;
  heightWave = exp(heightWave);
  float curtainY = (uv.y * 2.0 - heightWave + 0.22);

  float intensity = 0.62 * curtainY;
  float midPoint = 0.24;
  float safeBlend = max(0.05, uBlend);
  float auroraAlpha = smoothstep(midPoint - safeBlend * 0.5, midPoint + safeBlend * 0.5, intensity);

  // Add subtle vertical curtain striations
  float striation = 0.82 + 0.18 * snoise(vec2(uv.x * 11.0 + t * 0.5, uv.y * 2.0));
  vec3 auroraRgb = intensity * rampColor * striation * 1.15;

  vec3 finalRgb = mix(uBgColor, clamp(uBgColor + auroraRgb, 0.0, 1.25), auroraAlpha);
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

const Aurora = React.forwardRef<HTMLDivElement, AuroraProps>(
  (
    {
      className,
      variant = 'default',
      colorStops,
      backgroundColor,
      amplitude = 1.0,
      blend = 0.5,
      speed = 1.0,
      opacity = 1.0,
      mouseInteraction = true,
      paused = false,
      dpr = 2,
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
    const stops =
      colorStops && colorStops.length >= 3
        ? [colorStops[0], colorStops[1], colorStops[2]]
        : colorStops && colorStops.length > 0
          ? [colorStops[0], colorStops[1] ?? colorStops[0], colorStops[2] ?? colorStops[0]]
          : preset.colorStops
    const resolvedBg = backgroundColor ?? preset.backgroundColor

    const mouseTargetRef = useRef<[number, number]>([0.5, 0.5])
    const mouseCurrentRef = useRef<[number, number]>([0.5, 0.5])
    const mouseEnabledRef = useRef(mouseInteraction)
    const pausedRef = useRef(paused)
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

      const geometry = new Triangle(gl)
      const program = new Program(gl, {
        vertex,
        fragment,
        uniforms: {
          iResolution: { value: new Float32Array([1, 1]) },
          iTime: { value: 0 },
          uMouse: { value: new Float32Array([0.5, 0.5]) },
          uMouseEnabled: { value: mouseInteraction ? 1.0 : 0.0 },
          uColor0: { value: new Float32Array(hexToRgb(stops[0])) },
          uColor1: { value: new Float32Array(hexToRgb(stops[1])) },
          uColor2: { value: new Float32Array(hexToRgb(stops[2])) },
          uBgColor: { value: new Float32Array(hexToRgb(resolvedBg)) },
          uAmplitude: { value: amplitude },
          uBlend: { value: blend },
          uSpeed: { value: speed },
          uOpacity: { value: opacity },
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
        if (!mouseEnabledRef.current) return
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
      container.addEventListener('pointermove', handlePointerMove, { passive: true })
      container.addEventListener('pointerleave', handlePointerLeave)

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

        const ease = 1.0 - Math.exp(-6.0 * dt)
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
      mouseEnabledRef.current = mouseInteraction
      pausedRef.current = paused

      const container = containerRef.current
      if (!container) return
      const ctx = ctxMap.get(container)
      if (!ctx) return

      const u = ctx.program.uniforms as Record<string, { value: any }>
      const c0 = hexToRgb(stops[0])
      const c1 = hexToRgb(stops[1])
      const c2 = hexToRgb(stops[2])
      const bg = hexToRgb(resolvedBg)
      ;(u.uColor0.value as Float32Array).set(c0)
      ;(u.uColor1.value as Float32Array).set(c1)
      ;(u.uColor2.value as Float32Array).set(c2)
      ;(u.uBgColor.value as Float32Array).set(bg)
      u.uMouseEnabled.value = mouseInteraction ? 1.0 : 0.0
      u.uAmplitude.value = amplitude
      u.uBlend.value = blend
      u.uSpeed.value = speed
      u.uOpacity.value = opacity
    }, [stops, resolvedBg, amplitude, blend, speed, opacity, mouseInteraction, paused])

    return (
      <div
        ref={setRef}
        data-slot="aurora"
        data-variant={variant}
        className={cn(auroraVariants({ variant }), className)}
        style={{ backgroundColor: resolvedBg, ...style }}
        {...props}
      />
    )
  },
)
Aurora.displayName = 'Aurora'

export { Aurora, auroraVariants }
export default Aurora
