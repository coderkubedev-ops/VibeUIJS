'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const lineSpiralVariants = tv({
  base: 'relative h-full w-full overflow-hidden select-none',
  variants: {
    variant: {
      default: 'bg-[#030712]',
      glass: 'bg-slate-950/90 backdrop-blur-md',
      glow: 'bg-[#090418] shadow-[inset_0_0_60px_rgba(168,85,247,0.18)]',
      retro: 'bg-[#120b05] border-2 border-foreground rounded-none',
      cyberpunk: 'bg-[#020c08] border border-emerald-500/40 rounded-none',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type LineSpiralVariant = NonNullable<
  VariantProps<typeof lineSpiralVariants>['variant']
>

const VARIANT_PALETTES: Record<
  LineSpiralVariant,
  { colors: string[]; backgroundColor: string }
> = {
  default: {
    colors: ['#f2f5ff', '#7fb2ff', '#2f6bff'],
    backgroundColor: '#030712',
  },
  glass: {
    colors: ['#f8fafc', '#bae6fd', '#38bdf8'],
    backgroundColor: '#060c18',
  },
  glow: {
    colors: ['#faf5ff', '#c084fc', '#6d28d9'],
    backgroundColor: '#090418',
  },
  retro: {
    colors: ['#fffbeb', '#fbbf24', '#ea580c'],
    backgroundColor: '#120b05',
  },
  cyberpunk: {
    colors: ['#ecfdf5', '#34d399', '#059669'],
    backgroundColor: '#020c08',
  },
}

export interface LineSpiralProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof lineSpiralVariants> {
  /** Array of hex colors (up to 6) flowing along the spiraling lines */
  colors?: string[]
  /** Ambient background glow/base color */
  backgroundColor?: string
  /** Number of spiraling lines per depth layer */
  lines?: number
  /** Number of stacked depth layers (1 to 4) */
  layers?: number
  /** Helical twist tightness down the tunnel */
  twist?: number
  /** Base ribbon thickness multiplier */
  thickness?: number
  /** Forward travel speed of light streaks down the spiral */
  speed?: number
  /** Angular rotation speed of the spiral */
  spin?: number
  /** Organic wave distortion along tunnel depth */
  warp?: number
  /** Traveling light pulse intensity (0 to 1.5) */
  streaks?: number
  /** Tunnel perspective depth scale */
  depth?: number
  /** How rapidly palette colors transition along depth */
  colorSpread?: number
  /** Autonomous color palette cycling speed */
  colorSpeed?: number
  /** Additive halo/bloom around each spiraling line */
  glow?: number
  /** Soft edge feathering on the line core */
  blur?: number
  /** Overall brightness multiplier */
  brightness?: number
  /** Enable subtle animated film grain */
  grain?: boolean
  /** Intensity of film grain overlay */
  grainIntensity?: number
  /** Overall opacity of the WebGL canvas layer (0 to 1) */
  opacity?: number
  /** Enable cursor brightening & subtle parallax interaction */
  mouseInteraction?: boolean
  /** Strength of cursor illumination & parallax */
  mouseStrength?: number
  /** Trigger an expanding pulse wave down the tunnel when clicked */
  clickBurst?: boolean
  /** Pause the render loop */
  paused?: boolean
  /** Maximum device pixel ratio for WebGL rendering */
  dpr?: number
}

type RGB = [number, number, number]

const MAX_COLORS = 6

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

const preparePalette = (input: string[]): { palette: RGB[]; count: number } => {
  const source = input.length > 0 ? input.slice(0, MAX_COLORS) : ['#f2f5ff']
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
uniform float uMouseEnabled;
uniform float uMouseStrength;
uniform float uClickBurst;
uniform float uBurstTime;

uniform vec3 uColor0;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform vec3 uColor4;
uniform vec3 uColor5;
uniform int uColorCount;
uniform vec3 uBgColor;

uniform float uLines;
uniform int uLayers;
uniform float uTwist;
uniform float uThickness;
uniform float uSpeed;
uniform float uSpin;
uniform float uWarp;
uniform float uStreaks;
uniform float uDepth;
uniform float uColorSpread;
uniform float uColorSpeed;
uniform float uGlow;
uniform float uBlur;
uniform float uBrightness;
uniform float uGrain;
uniform float uGrainIntensity;
uniform float uOpacity;

out vec4 fragColor;

vec3 getColorByIndex(int idx) {
  if (idx == 0) return uColor0;
  if (idx == 1) return uColor1;
  if (idx == 2) return uColor2;
  if (idx == 3) return uColor3;
  if (idx == 4) return uColor4;
  return uColor5;
}

vec3 samplePalette(float t) {
  int count = max(1, uColorCount);
  if (count == 1) return uColor0;
  float scaled = fract(t) * float(count);
  int idx0 = int(floor(scaled)) % count;
  int idx1 = (idx0 + 1) % count;
  float f = fract(scaled);
  f = f * f * (3.0 - 2.0 * f);
  return mix(getColorByIndex(idx0), getColorByIndex(idx1), f);
}

void main() {
  vec2 res = max(iResolution.xy, vec2(1.0));
  float minDim = min(res.x, res.y);
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / minDim;
  vec2 mouseUv = (uMouse - 0.5) * res / minDim;

  // Subtle parallax drift toward cursor
  uv -= mouseUv * (uMouseEnabled * uMouseStrength * 0.14);

  float r = length(uv);
  float angle = atan(uv.y, uv.x);
  float tunnelDepth = -log(max(r, 1e-4)) * max(uDepth, 0.2);

  // Cursor radial highlight
  float mouseDist = length(uv - mouseUv);
  float cursorGlow = uMouseEnabled * uMouseStrength * exp(-mouseDist * mouseDist * 4.5);

  // Expanding tunnel light wave upon click
  float burstAge = iTime - uBurstTime;
  float burstWave = 0.0;
  if (uClickBurst > 0.5 && uBurstTime >= 0.0 && burstAge >= 0.0 && burstAge < 3.2) {
    float front = burstAge * 4.2;
    float ringDist = abs(tunnelDepth - front);
    burstWave = exp(-ringDist * ringDist * 1.1) * exp(-burstAge * 1.15);
  }

  vec3 accumColor = vec3(0.0);
  float accumAlpha = 0.0;
  float baseLineCount = max(2.0, floor(uLines));

  for (int layer = 0; layer < 4; layer++) {
    if (layer >= uLayers) break;

    float fl = float(layer);
    float layerDim = pow(0.68, fl);
    float layerThin = pow(0.76, fl);
    float lineCount = max(2.0, floor(baseLineCount * (1.0 - fl * 0.12)));

    float warpPhase = sin(tunnelDepth * 1.35 - iTime * 0.9 + fl * 1.7) * (uWarp * 0.14);
    float twistPhase = tunnelDepth * (uTwist * 0.18) * (1.0 + fl * 0.15);
    float spinPhase = iTime * (uSpin * 0.16) * (1.0 - fl * 0.2) + fl * 0.29;

    float angleNorm = fract((angle / 6.28318530718) + 0.5 + twistPhase + warpPhase + spinPhase);
    float cellPos = angleNorm * lineCount;
    float lineId = floor(cellPos);
    float distToLine = abs(fract(cellPos) - 0.5);

    float rand = fract(sin((lineId + fl * 47.0) * 12.9898) * 43758.5453);
    float perspScale = clamp(r * 1.5, 0.32, 1.35);
    float halfWidth = clamp((0.022 * uThickness * layerThin * (0.7 + 0.55 * rand)) / perspScale, 0.005, 0.38);
    float feather = clamp(0.012 + uBlur * 0.065, 0.004, 0.25);

    float core = 1.0 - smoothstep(halfWidth * 0.35, halfWidth + feather, distToLine);
    float halo = exp(-distToLine / max(halfWidth * (1.5 + uGlow * 1.6), 0.018)) * 0.42 * uGlow;

    float travel = tunnelDepth * 0.9 - iTime * uSpeed * (0.65 + rand * 0.7) + rand * 6.2831853;
    float pulse = pow(0.5 + 0.5 * sin(travel * 2.2), 3.5);
    float streakGain = mix(1.0, 0.4 + 1.6 * pulse, clamp(uStreaks, 0.0, 1.5));

    float localEnergy = (core + halo) * streakGain * layerDim;
    localEnergy *= 1.0 + cursorGlow * 1.25 + burstWave * 1.8;

    float colorT = fract(
      tunnelDepth * 0.13 * uColorSpread +
      (lineId / lineCount) * 0.35 +
      iTime * 0.12 * uColorSpeed +
      fl * 0.15
    );
    vec3 col = samplePalette(colorT);

    accumColor += col * localEnergy;
    accumAlpha += localEnergy * 0.75;
  }

  float centerFade = smoothstep(0.015, 0.22, r);
  float outerFade = 1.0 - smoothstep(0.85, 1.75, r);
  float tunnelMask = centerFade * mix(0.65, 1.0, outerFade);

  vec3 bgAmbient = uBgColor * (0.35 + 0.55 * (1.0 - smoothstep(0.0, 1.1, r)));
  vec3 finalRgb = bgAmbient + accumColor * tunnelMask * uBrightness;
  finalRgb += uColor0 * (burstWave * 0.35 + cursorGlow * 0.08) * centerFade;

  if (uGrain > 0.5) {
    float g = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + iTime * 17.0) * 43758.5453) - 0.5) * uGrainIntensity;
    finalRgb = clamp(finalRgb + g, 0.0, 1.0);
  }

  float finalAlpha = clamp(max(accumAlpha * tunnelMask, 0.25) * uOpacity, 0.0, 1.0);
  fragColor = vec4(finalRgb * uOpacity, finalAlpha);
}
`

interface OglContext {
  renderer: Renderer
  program: Program
  mesh: Mesh
  gl: Renderer['gl']
}

const ctxMap = new WeakMap<HTMLDivElement, OglContext>()

const LineSpiral = React.forwardRef<HTMLDivElement, LineSpiralProps>(
  (
    {
      className,
      variant = 'default',
      colors,
      backgroundColor,
      lines = 14,
      layers = 3,
      twist = 2.4,
      thickness = 1.0,
      speed = 1.0,
      spin = 0.4,
      warp = 0.35,
      streaks = 0.75,
      depth = 1.0,
      colorSpread = 1.0,
      colorSpeed = 0.4,
      glow = 1.2,
      blur = 0.25,
      brightness = 1.0,
      grain = false,
      grainIntensity = 0.05,
      opacity = 1.0,
      mouseInteraction = true,
      mouseStrength = 0.85,
      clickBurst = true,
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

    const mouseTargetRef = useRef<[number, number]>([0.5, 0.5])
    const mouseCurrentRef = useRef<[number, number]>([0.5, 0.5])
    const mouseEnabledRef = useRef(mouseInteraction)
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

      const { palette, count } = preparePalette(resolvedColors)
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
          uClickBurst: { value: clickBurst ? 1.0 : 0.0 },
          uBurstTime: { value: -10.0 },
          uColor0: { value: new Float32Array(palette[0]) },
          uColor1: { value: new Float32Array(palette[1]) },
          uColor2: { value: new Float32Array(palette[2]) },
          uColor3: { value: new Float32Array(palette[3]) },
          uColor4: { value: new Float32Array(palette[4]) },
          uColor5: { value: new Float32Array(palette[5]) },
          uColorCount: { value: count },
          uBgColor: { value: new Float32Array(bgRgb) },
          uLines: { value: lines },
          uLayers: { value: Math.max(1, Math.min(4, Math.round(layers))) },
          uTwist: { value: twist },
          uThickness: { value: thickness },
          uSpeed: { value: speed },
          uSpin: { value: spin },
          uWarp: { value: warp },
          uStreaks: { value: streaks },
          uDepth: { value: depth },
          uColorSpread: { value: colorSpread },
          uColorSpeed: { value: colorSpeed },
          uGlow: { value: glow },
          uBlur: { value: blur },
          uBrightness: { value: brightness },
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
        const resUniform = program.uniforms.iResolution.value as Float32Array
        resUniform[0] = gl.drawingBufferWidth || w
        resUniform[1] = gl.drawingBufferHeight || h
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

      const handlePointerDown = () => {
        if (!clickBurstRef.current) return
        burstRequestRef.current = true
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
          burstRequestRef.current = false
        }

        const ease = 1.0 - Math.exp(-8.0 * dt)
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
      clickBurstRef.current = clickBurst
      pausedRef.current = paused

      const container = containerRef.current
      if (!container) return
      const ctx = ctxMap.get(container)
      if (!ctx) return

      const u = ctx.program.uniforms as Record<string, { value: any }>
      const { palette, count } = preparePalette(resolvedColors)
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

      u.uLines.value = lines
      u.uLayers.value = Math.max(1, Math.min(4, Math.round(layers)))
      u.uTwist.value = twist
      u.uThickness.value = thickness
      u.uSpeed.value = speed
      u.uSpin.value = spin
      u.uWarp.value = warp
      u.uStreaks.value = streaks
      u.uDepth.value = depth
      u.uColorSpread.value = colorSpread
      u.uColorSpeed.value = colorSpeed
      u.uGlow.value = glow
      u.uBlur.value = blur
      u.uBrightness.value = brightness
      u.uGrain.value = grain ? 1.0 : 0.0
      u.uGrainIntensity.value = grainIntensity
      u.uOpacity.value = opacity
      u.uMouseEnabled.value = mouseInteraction ? 1.0 : 0.0
      u.uMouseStrength.value = mouseStrength
      u.uClickBurst.value = clickBurst ? 1.0 : 0.0
    }, [
      resolvedColors,
      resolvedBg,
      lines,
      layers,
      twist,
      thickness,
      speed,
      spin,
      warp,
      streaks,
      depth,
      colorSpread,
      colorSpeed,
      glow,
      blur,
      brightness,
      grain,
      grainIntensity,
      opacity,
      mouseInteraction,
      mouseStrength,
      clickBurst,
      paused,
    ])

    return (
      <div
        ref={setRef}
        data-slot="line-spiral"
        data-variant={variant}
        className={cn(lineSpiralVariants({ variant }), className)}
        style={{ backgroundColor: resolvedBg, ...style }}
        onClick={onClick}
        {...props}
      />
    )
  },
)
LineSpiral.displayName = 'LineSpiral'

export { LineSpiral, lineSpiralVariants }
export default LineSpiral
