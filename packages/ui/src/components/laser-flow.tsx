'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const laserFlowVariants = tv({
  base: 'relative h-full w-full overflow-hidden select-none',
  variants: {
    variant: {
      default: 'bg-[#06030f]',
      glass: 'bg-slate-950/95 backdrop-blur-md',
      glow: 'bg-[#0b0419] shadow-[inset_0_0_60px_rgba(168,85,247,0.18)]',
      retro: 'bg-[#120a04] border-2 border-foreground rounded-none',
      cyberpunk: 'bg-[#020c08] border border-emerald-500/40 rounded-none',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type LaserFlowVariant = NonNullable<
  VariantProps<typeof laserFlowVariants>['variant']
>

const VARIANT_PALETTES: Record<
  LaserFlowVariant,
  { color: string; backgroundColor: string }
> = {
  default: { color: '#ff79c6', backgroundColor: '#06030f' },
  glass: { color: '#38bdf8', backgroundColor: '#040b18' },
  glow: { color: '#c084fc', backgroundColor: '#0b0419' },
  retro: { color: '#fb923c', backgroundColor: '#120a04' },
  cyberpunk: { color: '#34d399', backgroundColor: '#020c08' },
}

export interface LaserFlowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof laserFlowVariants> {
  /** Primary laser beam and mist color */
  color?: string
  /** Base dark canvas background hex color */
  backgroundColor?: string
  /** Horizontal normalized beam anchor (-0.4 to 0.4) */
  horizontalBeamOffset?: number
  /** Vertical normalized horizon/splash level (-0.45 to 0.45) */
  verticalBeamOffset?: number
  /** Beam horizontal core width multiplier */
  beamWidth?: number
  /** Splash and atmospheric mist intensity */
  fogIntensity?: number
  /** Wisp streak turbulence speed along the beam */
  flowSpeed?: number
  /** Sway wiggle amplitude along the falling beam */
  wiggleStrength?: number
  /** Ambient dust particle sparkle strength */
  dustStrength?: number
  /** Tilt and horizontal follow toward pointer */
  mouseInteraction?: boolean
  /** Overall canvas opacity (0 to 1) */
  opacity?: number
  /** Pause animation cleanly */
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
  if (Number.isNaN(num)) return [1, 0.47, 0.78]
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
uniform vec3 uColor;
uniform vec3 uBgColor;
uniform float uHorizOffset;
uniform float uVertOffset;
uniform float uBeamWidth;
uniform float uFogIntensity;
uniform float uFlowSpeed;
uniform float uWiggle;
uniform float uDust;
uniform float uOpacity;

out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 res = max(iResolution.xy, vec2(1.0));
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / min(res.x, res.y);
  float t = iTime * uFlowSpeed;

  float mouseTilt = uMouseEnabled * (uMouse.x - 0.5) * 0.25;
  float beamCenter = uHorizOffset + mouseTilt * (0.45 - uv.y);
  float horizonY = uVertOffset;

  // Vertical beam above the splash horizon
  float wiggle = sin(uv.y * 7.0 + t * 2.4) * 0.015 * uWiggle;
  float distX = abs(uv.x - beamCenter - wiggle);
  float aboveSplash = smoothstep(horizonY - 0.06, horizonY + 0.08, uv.y);

  float bw = max(0.008, 0.025 * uBeamWidth);
  float beamCore = exp(-distX * distX / (bw * bw * 0.5)) * aboveSplash;
  float beamHalo = exp(-distX / (bw * 2.8)) * aboveSplash;

  // Flowing laser energy wisps traveling downward
  float flowNoise = fbm(vec2(uv.x * 9.0, uv.y * 4.5 + t * 2.6));
  float streaks = (beamCore * (1.2 + flowNoise * 0.9) + beamHalo * 0.45 * (0.7 + flowNoise));

  // Splash lip spreading horizontally at horizonY and pouring smoothly around edges
  float splashY = abs(uv.y - horizonY);
  float spreadCurve = exp(-abs(uv.x - beamCenter) * 2.1);
  float splashEdge = exp(-splashY * splashY / 0.0022) * spreadCurve * 1.4;
  float spillDown = exp(-max(0.0, horizonY - uv.y) * 5.2) * exp(-abs(uv.x - beamCenter) * 1.65);

  // Rising luminous fog/mist around impact zone
  float fogField = fbm(vec2(uv.x * 2.6 - t * 0.25, uv.y * 2.4 - t * 0.45));
  float fogMask = exp(-abs(uv.x - beamCenter) * 1.4) * exp(-abs(uv.y - horizonY) * 2.4);
  float mist = fogField * fogMask * uFogIntensity * 0.95;

  // Ambient dust sparkles near beam
  float dustCell = noise(gl_FragCoord.xy * 0.14 + vec2(0.0, t * 8.0));
  float dust = smoothstep(0.87, 0.99, dustCell) * (beamHalo + clamp(spillDown, 0.0, 1.0)) * uDust * 0.8;

  vec3 hotCore = mix(uColor, vec3(1.0), 0.72);
  vec3 rgb = uBgColor
    + hotCore * (beamCore * 1.35 + splashEdge * 1.1)
    + uColor * (streaks * 0.85 + spillDown * 0.55 + mist + dust);

  fragColor = vec4(rgb * uOpacity, uOpacity);
}
`

interface OglContext {
  renderer: Renderer
  program: Program
  mesh: Mesh
  gl: Renderer['gl']
}

const ctxMap = new WeakMap<HTMLDivElement, OglContext>()

const LaserFlow = React.forwardRef<HTMLDivElement, LaserFlowProps>(
  (
    {
      className,
      variant = 'default',
      color,
      backgroundColor,
      horizontalBeamOffset = 0.0,
      verticalBeamOffset = -0.1,
      beamWidth = 1.0,
      fogIntensity = 0.85,
      flowSpeed = 1.0,
      wiggleStrength = 0.7,
      dustStrength = 0.75,
      mouseInteraction = true,
      opacity = 1.0,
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
    const resolvedColor = color ?? preset.color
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
          uColor: { value: new Float32Array(hexToRgb(resolvedColor)) },
          uBgColor: { value: new Float32Array(hexToRgb(resolvedBg)) },
          uHorizOffset: { value: horizontalBeamOffset },
          uVertOffset: { value: verticalBeamOffset },
          uBeamWidth: { value: beamWidth },
          uFogIntensity: { value: fogIntensity },
          uFlowSpeed: { value: flowSpeed },
          uWiggle: { value: wiggleStrength },
          uDust: { value: dustStrength },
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

        const ease = 1.0 - Math.exp(-7.0 * dt)
        mouseCurrentRef.current[0] += (mouseTargetRef.current[0] - mouseCurrentRef.current[0]) * ease
        mouseCurrentRef.current[1] += (mouseTargetRef.current[1] - mouseCurrentRef.current[1]) * ease
        ;(program.uniforms.uMouse.value as Float32Array).set(mouseCurrentRef.current)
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
      ;(u.uColor.value as Float32Array).set(hexToRgb(resolvedColor))
      ;(u.uBgColor.value as Float32Array).set(hexToRgb(resolvedBg))
      u.uMouseEnabled.value = mouseInteraction ? 1.0 : 0.0
      u.uHorizOffset.value = horizontalBeamOffset
      u.uVertOffset.value = verticalBeamOffset
      u.uBeamWidth.value = beamWidth
      u.uFogIntensity.value = fogIntensity
      u.uFlowSpeed.value = flowSpeed
      u.uWiggle.value = wiggleStrength
      u.uDust.value = dustStrength
      u.uOpacity.value = opacity
    }, [
      resolvedColor,
      resolvedBg,
      horizontalBeamOffset,
      verticalBeamOffset,
      beamWidth,
      fogIntensity,
      flowSpeed,
      wiggleStrength,
      dustStrength,
      mouseInteraction,
      opacity,
      paused,
    ])

    return (
      <div
        ref={setRef}
        data-slot="laser-flow"
        data-variant={variant}
        className={cn(laserFlowVariants({ variant }), className)}
        style={{ backgroundColor: resolvedBg, ...style }}
        {...props}
      />
    )
  },
)
LaserFlow.displayName = 'LaserFlow'

export { LaserFlow, laserFlowVariants }
export default LaserFlow
