'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const acidSquaresVariants = tv({
  base: 'relative h-full w-full overflow-hidden select-none',
  variants: {
    variant: {
      default: 'bg-[#07060d]',
      glass: 'bg-slate-950/90 backdrop-blur-md',
      glow: 'bg-[#0c041a] shadow-[inset_0_0_60px_rgba(168,85,247,0.18)]',
      retro: 'bg-[#140c04] border-2 border-foreground rounded-none',
      cyberpunk: 'bg-[#030d09] border border-emerald-500/40 rounded-none',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type AcidSquaresVariant = NonNullable<
  VariantProps<typeof acidSquaresVariants>['variant']
>

const VARIANT_PALETTES: Record<
  AcidSquaresVariant,
  { colors: string[]; backgroundColor: string; roundness?: number }
> = {
  default: {
    colors: ['#38bdf8', '#a855f7', '#ec4899'],
    backgroundColor: '#07060d',
  },
  glass: {
    colors: ['#e0f2fe', '#7dd3fc', '#818cf8'],
    backgroundColor: '#08101c',
  },
  glow: {
    colors: ['#f0abfc', '#c084fc', '#6366f1'],
    backgroundColor: '#0c041a',
  },
  retro: {
    colors: ['#fde047', '#fb923c', '#f43f5e'],
    backgroundColor: '#140c04',
    roundness: 0.08,
  },
  cyberpunk: {
    colors: ['#6ee7b7', '#10b981', '#06b6d4'],
    backgroundColor: '#030d09',
    roundness: 0.12,
  },
}

export interface AcidSquaresProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof acidSquaresVariants> {
  /** Array of up to 4 hex colors for drifting glossy lights */
  colors?: string[]
  /** Base dark/ambient background color behind the square tiles */
  backgroundColor?: string
  /** Square tile dimension in pixels */
  tileSize?: number
  /** Fractional gap between tiles (0.02 to 0.5) */
  gap?: number
  /** Corner roundness of each tile (0 to 0.9) */
  roundness?: number
  /** Edge softness of tile shading (0 to 1) */
  softness?: number
  /** 3D convex surface bulge intensity */
  bulge?: number
  /** Grid rotation angle in degrees */
  rotation?: number
  /** Glossy specular highlight intensity */
  gloss?: number
  /** Spatial frequency of the rolling elevation waves */
  waveScale?: number
  /** Animation speed multiplier for waves and drifting lights */
  speed?: number
  /** Chromatic split / color separation between drifting lights */
  lightSplit?: number
  /** Enable center-outward intro reveal wave on mount */
  introAnimation?: boolean
  /** Enable subtle animated film grain */
  grain?: boolean
  /** Grain amplitude */
  grainIntensity?: number
  /** Overall WebGL canvas opacity (0 to 1) */
  opacity?: number
  /** Enable pointer hover depression and spotlight highlight */
  mouseInteraction?: boolean
  /** Pointer interaction intensity */
  mouseStrength?: number
  /** Emit a shockwave pulse across the tiles when clicked */
  clickPulse?: boolean
  /** Pause the render loop without destroying WebGL resources */
  paused?: boolean
  /** Maximum device pixel ratio */
  dpr?: number
}

type RGB = [number, number, number]

const MAX_COLORS = 4

const hexToRgb = (hex: string): RGB => {
  const clean = hex.replace('#', '').trim()
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0')
  const num = parseInt(expanded.slice(0, 6), 16)
  if (Number.isNaN(num)) return [1, 1, 1]
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255]
}

const prepareColors = (input: string[]): RGB[] => {
  const src = input.length > 0 ? input.slice(0, MAX_COLORS) : ['#38bdf8']
  const out: RGB[] = []
  for (let i = 0; i < MAX_COLORS; i++) {
    out.push(hexToRgb(src[i % src.length]))
  }
  return out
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
uniform float uMouseStrength;
uniform float uClickPulse;
uniform float uBurstTime;
uniform vec2 uBurstPos;

uniform vec3 uColor0;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform vec3 uBgColor;

uniform float uTileSize;
uniform float uGap;
uniform float uRoundness;
uniform float uSoftness;
uniform float uBulge;
uniform float uRotation;
uniform float uGloss;
uniform float uWaveScale;
uniform float uSpeed;
uniform float uLightSplit;
uniform float uIntro;
uniform float uGrain;
uniform float uGrainIntensity;
uniform float uOpacity;

out vec4 fragColor;

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float waveHeight(vec2 p, float t) {
  vec2 sp = p * 0.0085 * uWaveScale;
  float w1 = sin(sp.x * 1.15 + sp.y * 0.75 - t * 1.45);
  float w2 = cos(sp.x * 0.65 - sp.y * 1.25 + t * 1.10);
  return 0.5 * (w1 + w2);
}

void main() {
  vec2 res = max(iResolution.xy, vec2(1.0));
  vec2 center = 0.5 * res;
  vec2 pos = gl_FragCoord.xy - center;

  float rad = radians(uRotation);
  mat2 rot = mat2(cos(rad), -sin(rad), sin(rad), cos(rad));
  vec2 rotPos = rot * pos;

  vec2 mousePx = (uMouse - 0.5) * res;
  vec2 rotMouse = rot * mousePx;

  vec2 burstPx = (uBurstPos - 0.5) * res;
  vec2 rotBurst = rot * burstPx;

  float cellPx = max(12.0, uTileSize * (res.y / 420.0));
  vec2 gridUv = rotPos / cellPx;
  vec2 cellId = floor(gridUv);
  vec2 cellCenter = (cellId + 0.5) * cellPx;
  vec2 local = (fract(gridUv) - 0.5) * 2.0;

  float t = iTime * uSpeed;

  // Center-outward intro reveal
  float radialDist = length(cellCenter) / max(min(res.x, res.y) * 0.68, 1.0);
  float reveal = uIntro > 0.5 ? smoothstep(radialDist - 0.22, radialDist + 0.04, iTime * 1.35) : 1.0;

  // Wave elevation and local finite-difference tilt
  float h0 = waveHeight(cellCenter, t);
  float hx = waveHeight(cellCenter + vec2(cellPx * 0.6, 0.0), t);
  float hy = waveHeight(cellCenter + vec2(0.0, cellPx * 0.6), t);
  vec2 waveGrad = vec2(hx - h0, hy - h0) * 2.2;

  // Cursor interaction ripple
  float dCursor = length(cellCenter - rotMouse) / max(cellPx * 3.2, 1.0);
  float cursorField = uMouseEnabled * uMouseStrength * exp(-dCursor * dCursor);
  vec2 cursorDir = length(cellCenter - rotMouse) > 0.5 ? normalize(cellCenter - rotMouse) : vec2(0.0);

  // Click shockwave
  float pulseAge = iTime - uBurstTime;
  float burstEnergy = 0.0;
  vec2 burstTilt = vec2(0.0);
  if (uClickPulse > 0.5 && uBurstTime >= 0.0 && pulseAge >= 0.0 && pulseAge < 2.6) {
    float distFromClick = length(cellCenter - rotBurst) / max(cellPx, 1.0);
    float ringFront = pulseAge * 11.5;
    float ring = exp(-pow((distFromClick - ringFront) * 0.38, 2.0)) * exp(-pulseAge * 1.15);
    burstEnergy = ring;
    vec2 dir = distFromClick > 0.05 ? normalize(cellCenter - rotBurst) : vec2(0.0);
    burstTilt = dir * ring * 0.9;
  }

  float halfSize = clamp(1.0 - uGap, 0.28, 0.98) * mix(0.18, 1.0, reveal);
  float cornerR = clamp(uRoundness, 0.0, 0.95) * halfSize;
  float sd = sdRoundedBox(local, vec2(halfSize), cornerR);

  float edgeFeather = max(0.015, uSoftness * 0.22);
  float tileMask = (1.0 - smoothstep(-edgeFeather, edgeFeather, sd)) * reveal;

  // 3D convex surface normal + bevel
  float rimSlope = smoothstep(-0.35, 0.04, sd);
  vec2 normalXy = -local * (uBulge * 0.65 + rimSlope * 0.55) + waveGrad * 0.65 - cursorDir * cursorField * 0.35 + burstTilt;
  vec3 N = normalize(vec3(normalXy, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);

  // Three drifting colored lights
  vec2 lPos0 = vec2(cos(t * 0.72), sin(t * 0.55)) * 0.65 * res / cellPx;
  vec2 lPos1 = vec2(sin(t * 0.63 + 2.1), cos(t * 0.48 + 1.0)) * 0.72 * res / cellPx;
  vec2 lPos2 = vec2(cos(t * 0.51 + 4.2), sin(t * 0.81 + 3.1)) * 0.58 * res / cellPx;

  vec2 cellNorm = cellCenter / max(cellPx, 1.0);
  float phaseShift = (h0 * 0.5 + 0.5) * uLightSplit;

  vec3 L0 = normalize(vec3((lPos0 - cellNorm) * 0.16, 1.15));
  vec3 L1 = normalize(vec3((lPos1 - cellNorm) * 0.16, 1.15));
  vec3 L2 = normalize(vec3((lPos2 - cellNorm) * 0.16, 1.15));

  float specPow = mix(10.0, 44.0, clamp(uGloss * 0.5, 0.0, 1.0));
  float diff0 = max(dot(N, L0), 0.0);
  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);

  float spec0 = pow(max(dot(N, normalize(L0 + V)), 0.0), specPow) * uGloss;
  float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), specPow) * uGloss;
  float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), specPow) * uGloss;

  float tintMix = fract(phaseShift + cellId.x * 0.035 + cellId.y * 0.035 + t * 0.08);
  vec3 cA = mix(uColor0, uColor1, smoothstep(0.0, 0.5, tintMix));
  vec3 cB = mix(uColor1, uColor2, smoothstep(0.3, 0.85, tintMix));
  vec3 cC = mix(uColor2, uColor3, smoothstep(0.55, 1.0, tintMix));

  vec3 litTile = uBgColor * 0.45
    + cA * (0.28 + diff0 * 0.65 + spec0 * 0.85)
    + cB * (0.22 + diff1 * 0.55 + spec1 * 0.75)
    + cC * (0.16 + diff2 * 0.45 + spec2 * 0.65);

  // Boost rim gloss + cursor/click bursts
  litTile *= 0.82 + 0.38 * (h0 * 0.5 + 0.5);
  litTile += (uColor0 + vec3(0.45)) * (cursorField * 0.42 + burstEnergy * 0.85);

  vec3 finalRgb = mix(uBgColor, litTile, tileMask);

  if (uGrain > 0.5) {
    float g = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + iTime * 19.0) * 43758.5453) - 0.5) * uGrainIntensity;
    finalRgb = clamp(finalRgb + g, 0.0, 1.0);
  }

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

const AcidSquares = React.forwardRef<HTMLDivElement, AcidSquaresProps>(
  (
    {
      className,
      variant = 'default',
      colors,
      backgroundColor,
      tileSize = 42,
      gap = 0.14,
      roundness,
      softness = 0.25,
      bulge = 0.85,
      rotation = 0,
      gloss = 1.2,
      waveScale = 1.1,
      speed = 0.85,
      lightSplit = 1.0,
      introAnimation = true,
      grain = false,
      grainIntensity = 0.05,
      opacity = 1.0,
      mouseInteraction = true,
      mouseStrength = 0.9,
      clickPulse = true,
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
        if (typeof ref === 'function') {
          ref(node)
        } else if (ref) {
          ;(ref as React.MutableRefObject<HTMLDivElement | null>).current = node
        }
      },
      [ref],
    )

    const preset = VARIANT_PALETTES[variant ?? 'default']
    const resolvedColors = colors && colors.length > 0 ? colors : preset.colors
    const resolvedBg = backgroundColor ?? preset.backgroundColor
    const resolvedRoundness = roundness ?? preset.roundness ?? 0.28

    const mouseTargetRef = useRef<[number, number]>([0.5, 0.5])
    const mouseCurrentRef = useRef<[number, number]>([0.5, 0.5])
    const mouseEnabledRef = useRef(mouseInteraction)
    const clickPulseRef = useRef(clickPulse)
    const pausedRef = useRef(paused)
    const burstRequestRef = useRef<[number, number] | null>(null)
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

      const palette = prepareColors(resolvedColors)
      const bgRgb = hexToRgb(resolvedBg)
      const geometry = new Triangle(gl)

      const program = new Program(gl, {
        vertex,
        fragment,
        uniforms: {
          iResolution: { value: new Float32Array([1, 1]) },
          iTime: { value: 0 },
          uMouse: { value: new Float32Array([0.5, 0.5]) },
          uMouseEnabled: { value: mouseInteraction ? 1.0 : 0.0 },
          uMouseStrength: { value: mouseStrength },
          uClickPulse: { value: clickPulse ? 1.0 : 0.0 },
          uBurstTime: { value: -10.0 },
          uBurstPos: { value: new Float32Array([0.5, 0.5]) },
          uColor0: { value: new Float32Array(palette[0]) },
          uColor1: { value: new Float32Array(palette[1]) },
          uColor2: { value: new Float32Array(palette[2]) },
          uColor3: { value: new Float32Array(palette[3]) },
          uBgColor: { value: new Float32Array(bgRgb) },
          uTileSize: { value: tileSize },
          uGap: { value: gap },
          uRoundness: { value: resolvedRoundness },
          uSoftness: { value: softness },
          uBulge: { value: bulge },
          uRotation: { value: rotation },
          uGloss: { value: gloss },
          uWaveScale: { value: waveScale },
          uSpeed: { value: speed },
          uLightSplit: { value: lightSplit },
          uIntro: { value: introAnimation ? 1.0 : 0.0 },
          uGrain: { value: grain ? 1.0 : 0.0 },
          uGrainIntensity: { value: grainIntensity },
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

      const handlePointerDown = (e: PointerEvent) => {
        if (!clickPulseRef.current) return
        const rect = container.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        burstRequestRef.current = [
          (e.clientX - rect.left) / rect.width,
          1.0 - (e.clientY - rect.top) / rect.height,
        ]
      }

      container.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      })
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

        const dt = Math.min((now - lastTs) / 1000, 0.1)
        lastTs = now

        if (!pausedRef.current) {
          elapsedRef.current += dt
        }

        if (burstRequestRef.current) {
          program.uniforms.uBurstTime.value = elapsedRef.current
          const burstPosU = program.uniforms.uBurstPos.value as Float32Array
          burstPosU[0] = burstRequestRef.current[0]
          burstPosU[1] = burstRequestRef.current[1]
          burstRequestRef.current = null
        }

        const ease = 1.0 - Math.exp(-9.0 * dt)
        mouseCurrentRef.current[0] +=
          (mouseTargetRef.current[0] - mouseCurrentRef.current[0]) * ease
        mouseCurrentRef.current[1] +=
          (mouseTargetRef.current[1] - mouseCurrentRef.current[1]) * ease

        const mouseU = program.uniforms.uMouse.value as Float32Array
        mouseU[0] = mouseCurrentRef.current[0]
        mouseU[1] = mouseCurrentRef.current[1]
        program.uniforms.iTime.value = elapsedRef.current

        renderer.render({ scene: mesh })

        if (isVisible && isPageVisible) {
          rafId = requestAnimationFrame(tick)
        }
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

      const onVisibilityChange = () => {
        isPageVisible = !document.hidden
        if (isPageVisible) startLoop()
        else stopLoop()
      }
      document.addEventListener('visibilitychange', onVisibilityChange)

      const onContextLost = (e: Event) => {
        e.preventDefault()
        isContextLost = true
        stopLoop()
      }
      const onContextRestored = () => {
        isContextLost = false
        startLoop()
      }
      canvas.addEventListener('webglcontextlost', onContextLost)
      canvas.addEventListener('webglcontextrestored', onContextRestored)

      startLoop()

      return () => {
        stopLoop()
        ro.disconnect()
        io.disconnect()
        document.removeEventListener('visibilitychange', onVisibilityChange)
        container.removeEventListener('pointermove', handlePointerMove)
        container.removeEventListener('pointerleave', handlePointerLeave)
        container.removeEventListener('pointerdown', handlePointerDown)
        canvas.removeEventListener('webglcontextlost', onContextLost)
        canvas.removeEventListener('webglcontextrestored', onContextRestored)
        ctxMap.delete(container)
        try {
          if (canvas.parentNode === container) {
            container.removeChild(canvas)
          }
        } catch {}
        gl.getExtension('WEBGL_lose_context')?.loseContext()
      }
    }, [dpr])

    useEffect(() => {
      mouseEnabledRef.current = mouseInteraction
      clickPulseRef.current = clickPulse
      pausedRef.current = paused

      const container = containerRef.current
      if (!container) return
      const ctx = ctxMap.get(container)
      if (!ctx) return

      const u = ctx.program.uniforms as Record<string, { value: any }>
      const palette = prepareColors(resolvedColors)
      const bgRgb = hexToRgb(resolvedBg)

      for (let i = 0; i < MAX_COLORS; i++) {
        const target = u[`uColor${i}`].value as Float32Array
        target[0] = palette[i][0]
        target[1] = palette[i][1]
        target[2] = palette[i][2]
      }

      const bgU = u.uBgColor.value as Float32Array
      bgU[0] = bgRgb[0]
      bgU[1] = bgRgb[1]
      bgU[2] = bgRgb[2]

      u.uTileSize.value = tileSize
      u.uGap.value = gap
      u.uRoundness.value = resolvedRoundness
      u.uSoftness.value = softness
      u.uBulge.value = bulge
      u.uRotation.value = rotation
      u.uGloss.value = gloss
      u.uWaveScale.value = waveScale
      u.uSpeed.value = speed
      u.uLightSplit.value = lightSplit
      u.uIntro.value = introAnimation ? 1.0 : 0.0
      u.uGrain.value = grain ? 1.0 : 0.0
      u.uGrainIntensity.value = grainIntensity
      u.uOpacity.value = opacity
      u.uMouseEnabled.value = mouseInteraction ? 1.0 : 0.0
      u.uMouseStrength.value = mouseStrength
      u.uClickPulse.value = clickPulse ? 1.0 : 0.0
    }, [
      resolvedColors,
      resolvedBg,
      tileSize,
      gap,
      resolvedRoundness,
      softness,
      bulge,
      rotation,
      gloss,
      waveScale,
      speed,
      lightSplit,
      introAnimation,
      grain,
      grainIntensity,
      opacity,
      mouseInteraction,
      mouseStrength,
      clickPulse,
      paused,
    ])

    return (
      <div
        ref={setRef}
        data-slot="acid-squares"
        data-variant={variant}
        className={cn(acidSquaresVariants({ variant }), className)}
        style={{ backgroundColor: resolvedBg, ...style }}
        onClick={onClick}
        {...props}
      />
    )
  },
)
AcidSquares.displayName = 'AcidSquares'

export { AcidSquares, acidSquaresVariants }
export default AcidSquares
