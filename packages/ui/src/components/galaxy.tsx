'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const galaxyVariants = tv({
  base: 'relative h-full w-full overflow-hidden select-none',
  variants: {
    variant: {
      default: 'bg-[#02030a]',
      glass: 'bg-slate-950/95 backdrop-blur-md',
      glow: 'bg-[#070214] shadow-[inset_0_0_60px_rgba(168,85,247,0.18)]',
      retro: 'bg-[#100904] border-2 border-foreground rounded-none',
      cyberpunk: 'bg-[#020a07] border border-emerald-500/40 rounded-none',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type GalaxyVariant = NonNullable<VariantProps<typeof galaxyVariants>['variant']>

const VARIANT_PRESETS: Record<
  GalaxyVariant,
  { hueShift: number; saturation: number; backgroundColor: string }
> = {
  default: { hueShift: 140, saturation: 0.75, backgroundColor: '#02030a' },
  glass: { hueShift: 205, saturation: 0.85, backgroundColor: '#030916' },
  glow: { hueShift: 275, saturation: 0.9, backgroundColor: '#070214' },
  retro: { hueShift: 35, saturation: 0.95, backgroundColor: '#100904' },
  cyberpunk: { hueShift: 155, saturation: 0.9, backgroundColor: '#020a07' },
}

export interface GalaxyProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof galaxyVariants> {
  /** Base deep-space background hex color */
  backgroundColor?: string
  /** Focal center [x, y] in normalized coordinates */
  focal?: [number, number]
  /** Overall starfield density multiplier */
  density?: number
  /** Drift and swirl speed multiplier */
  speed?: number
  /** Starlight glow/bloom intensity */
  glowIntensity?: number
  /** Color saturation of spectral stars (0 = monochrome, 1 = vivid) */
  saturation?: number
  /** Hue offset in degrees (0 to 360) */
  hueShift?: number
  /** Autonomous rotation velocity */
  rotationSpeed?: number
  /** Enable cursor repulsion force around pointer */
  mouseRepulsion?: boolean
  /** Repulsion radius/strength around cursor */
  repulsionStrength?: number
  /** Twinkle sparkle modulation intensity */
  twinkleIntensity?: number
  /** Enable cursor parallax interaction */
  mouseInteraction?: boolean
  /** Trigger temporary warp speed burst on click */
  clickWarp?: boolean
  /** Overall opacity (0 to 1) */
  opacity?: number
  /** Pause render loop cleanly */
  paused?: boolean
  /** Maximum device pixel ratio */
  dpr?: number
}

const hexToRgb = (hex: string): [number, number, number] => {
  const clean = hex.replace('#', '').trim()
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0')
  const num = parseInt(full.slice(0, 6), 16)
  if (Number.isNaN(num)) return [0.01, 0.01, 0.04]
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
uniform float uMouseActive;
uniform vec2 uFocal;
uniform vec3 uBgColor;
uniform float uDensity;
uniform float uSpeed;
uniform float uGlowIntensity;
uniform float uSaturation;
uniform float uHueShift;
uniform float uRotationSpeed;
uniform float uMouseRepulsion;
uniform float uRepulsionStrength;
uniform float uTwinkleIntensity;
uniform float uMouseInteraction;
uniform float uWarpBoost;
uniform float uOpacity;

out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float starFlare(vec2 uv, float flare) {
  float d = length(uv);
  float m = (0.045 * uGlowIntensity) / max(d, 0.008);
  float rays = max(0.0, 1.0 - abs(uv.x * uv.y * 900.0));
  m += rays * flare * 0.65 * uGlowIntensity;
  m *= smoothstep(0.95, 0.15, d);
  return m;
}

vec3 starLayer(vec2 uv, float time) {
  vec3 col = vec3(0.0);
  vec2 gv = fract(uv) - 0.5;
  vec2 id = floor(uv);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offs = vec2(float(x), float(y));
      float n = hash21(id + offs);
      if (n > clamp(uDensity * 0.72, 0.1, 0.96)) continue;

      float size = fract(n * 345.32);
      vec2 shift = vec2(n - 0.5, fract(n * 34.0) - 0.5) * 0.72;
      vec2 starPos = gv - offs - shift;
      float flare = smoothstep(0.72, 1.0, size);
      float s = starFlare(starPos, flare) * size;

      float twinkle = 1.0 - uTwinkleIntensity * 0.45 * (0.5 + 0.5 * sin(time * (2.5 + n * 4.0) + n * 24.0));
      float hue = fract((uHueShift / 360.0) + n * 0.35 + time * 0.02);
      vec3 starCol = hsv2rgb(vec3(hue, uSaturation, 1.0));
      col += s * twinkle * starCol;
    }
  }
  return col;
}

void main() {
  vec2 res = max(iResolution.xy, vec2(1.0));
  vec2 uv = (gl_FragCoord.xy - uFocal * res) / min(res.x, res.y);
  vec2 mouseUv = (uMouse - uFocal) * res / min(res.x, res.y);

  float t = iTime * uSpeed;
  if (uMouseInteraction > 0.5) {
    vec2 diff = uv - mouseUv;
    float md = length(diff);
    if (uMouseRepulsion > 0.5 && uMouseActive > 0.5) {
      float push = exp(-md * md * 3.8) * uRepulsionStrength * 0.14;
      uv += normalize(diff + 1e-4) * push;
    } else {
      uv -= mouseUv * 0.08;
    }
  }

  uv *= rot2(t * 0.06 * uRotationSpeed);

  vec3 stars = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    float fi = float(i) / 4.0;
    float depth = fract(fi + t * 0.06 * (1.0 + uWarpBoost * 3.2));
    float scale = mix(14.0, 0.8, depth);
    float fade = depth * smoothstep(1.0, 0.86, depth);
    stars += starLayer(uv * scale + fi * 137.4, iTime) * fade;
  }

  // Subtle nebula backdrop tint
  float neb = exp(-length(uv) * 1.45) * 0.16;
  vec3 nebCol = hsv2rgb(vec3(fract(uHueShift / 360.0 + 0.1), uSaturation * 0.75, 1.0)) * neb;
  vec3 finalRgb = uBgColor + nebCol + stars;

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

const Galaxy = React.forwardRef<HTMLDivElement, GalaxyProps>(
  (
    {
      className,
      variant = 'default',
      backgroundColor,
      focal = [0.5, 0.5],
      density = 1.0,
      speed = 1.0,
      glowIntensity = 0.75,
      saturation,
      hueShift,
      rotationSpeed = 0.6,
      mouseRepulsion = true,
      repulsionStrength = 1.5,
      twinkleIntensity = 0.55,
      mouseInteraction = true,
      clickWarp = true,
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

    const preset = VARIANT_PRESETS[variant ?? 'default']
    const resolvedBg = backgroundColor ?? preset.backgroundColor
    const resolvedHue = hueShift ?? preset.hueShift
    const resolvedSat = saturation ?? preset.saturation

    const mouseTargetRef = useRef<[number, number]>([0.5, 0.5])
    const mouseCurrentRef = useRef<[number, number]>([0.5, 0.5])
    const mouseActiveRef = useRef(0)
    const warpTargetRef = useRef(0)
    const warpCurrentRef = useRef(0)
    const clickWarpRef = useRef(clickWarp)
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
          uMouseActive: { value: 0 },
          uFocal: { value: new Float32Array([focal[0], focal[1]]) },
          uBgColor: { value: new Float32Array(hexToRgb(resolvedBg)) },
          uDensity: { value: density },
          uSpeed: { value: speed },
          uGlowIntensity: { value: glowIntensity },
          uSaturation: { value: resolvedSat },
          uHueShift: { value: resolvedHue },
          uRotationSpeed: { value: rotationSpeed },
          uMouseRepulsion: { value: mouseRepulsion ? 1.0 : 0.0 },
          uRepulsionStrength: { value: repulsionStrength },
          uTwinkleIntensity: { value: twinkleIntensity },
          uMouseInteraction: { value: mouseInteraction ? 1.0 : 0.0 },
          uWarpBoost: { value: 0 },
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
        const rect = container.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        mouseActiveRef.current = 1
        mouseTargetRef.current = [
          (e.clientX - rect.left) / rect.width,
          1.0 - (e.clientY - rect.top) / rect.height,
        ]
      }
      const handlePointerLeave = () => {
        mouseActiveRef.current = 0
        mouseTargetRef.current = [0.5, 0.5]
      }
      const handlePointerDown = () => {
        if (clickWarpRef.current) warpTargetRef.current = 1.0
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

        warpTargetRef.current *= Math.exp(-2.2 * dt)
        warpCurrentRef.current += (warpTargetRef.current - warpCurrentRef.current) * (1 - Math.exp(-8 * dt))

        const ease = 1.0 - Math.exp(-7.5 * dt)
        mouseCurrentRef.current[0] += (mouseTargetRef.current[0] - mouseCurrentRef.current[0]) * ease
        mouseCurrentRef.current[1] += (mouseTargetRef.current[1] - mouseCurrentRef.current[1]) * ease

        ;(program.uniforms.uMouse.value as Float32Array).set(mouseCurrentRef.current)
        program.uniforms.uMouseActive.value +=
          (mouseActiveRef.current - (program.uniforms.uMouseActive.value as number)) * ease
        program.uniforms.uWarpBoost.value = warpCurrentRef.current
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
      clickWarpRef.current = clickWarp
      pausedRef.current = paused

      const container = containerRef.current
      if (!container) return
      const ctx = ctxMap.get(container)
      if (!ctx) return

      const u = ctx.program.uniforms as Record<string, { value: any }>
      ;(u.uFocal.value as Float32Array).set(focal)
      ;(u.uBgColor.value as Float32Array).set(hexToRgb(resolvedBg))
      u.uDensity.value = density
      u.uSpeed.value = speed
      u.uGlowIntensity.value = glowIntensity
      u.uSaturation.value = resolvedSat
      u.uHueShift.value = resolvedHue
      u.uRotationSpeed.value = rotationSpeed
      u.uMouseRepulsion.value = mouseRepulsion ? 1.0 : 0.0
      u.uRepulsionStrength.value = repulsionStrength
      u.uTwinkleIntensity.value = twinkleIntensity
      u.uMouseInteraction.value = mouseInteraction ? 1.0 : 0.0
      u.uOpacity.value = opacity
    }, [
      focal,
      resolvedBg,
      density,
      speed,
      glowIntensity,
      resolvedSat,
      resolvedHue,
      rotationSpeed,
      mouseRepulsion,
      repulsionStrength,
      twinkleIntensity,
      mouseInteraction,
      clickWarp,
      opacity,
      paused,
    ])

    return (
      <div
        ref={setRef}
        data-slot="galaxy"
        data-variant={variant}
        className={cn(galaxyVariants({ variant }), className)}
        style={{ backgroundColor: resolvedBg, ...style }}
        onClick={onClick}
        {...props}
      />
    )
  },
)
Galaxy.displayName = 'Galaxy'

export { Galaxy, galaxyVariants }
export default Galaxy
