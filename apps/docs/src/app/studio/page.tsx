'use client'

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import Link from 'next/link'
import { cn } from '../../lib/utils'
import {
  Download,
  RotateCcw,
  Code,
  ArrowLeft,
  Palette,
  Sparkles,
} from 'lucide-react'
import { ThemeCustomizer } from './theme-customizer'
import { Highlight, themes } from 'prism-react-renderer'
import * as SliderPrimitive from '@radix-ui/react-slider'
import { useTheme } from 'next-themes'
import {
  LightTunnel,
  WebThreads,
  SlicedWaves,
  Switch,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  Lightfall,
  LineSpiral,
  AcidSquares,
  Antigravity,
  PrismaticBurst,
  Aurora,
  Galaxy,
  LaserFlow,
} from '@vibeuijs/ui'

// Reusable card element for parameters inside the Studio sidebar (Theme-aware)
const ParameterCard = ({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) => (
  <div className="flex items-center justify-between gap-3 px-3.5 py-1.5 rounded-xl border border-zinc-200 dark:border-white/5 bg-zinc-100 dark:bg-zinc-900/30 hover:bg-zinc-200/50 dark:hover:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-white/10 transition-all select-none w-full min-h-[46px]">
    <span className="text-[11px] font-bold text-zinc-800 dark:text-zinc-300 tracking-wide truncate max-w-[120px]">
      {label}
    </span>
    <div className="flex items-center justify-end flex-1 min-w-0 font-semibold text-xs">
      {children}
    </div>
  </div>
)

// Custom React hook to debounce callbacks inline
function useDebouncedCallback<T extends (...args: any[]) => void>(
  callback: T,
  delay: number
): T {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  return useCallback(
    (...args: any[]) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => {
        callbackRef.current(...args)
      }, delay)
    },
    [delay]
  ) as unknown as T
}

// Reusable Color picker widget (Theme-aware with debounced parent state updates)
const ColorPicker = ({
  value,
  onChange,
}: {
  value: string
  onChange: (val: string) => void
}) => {
  const [localVal, setLocalVal] = useState(value)

  useEffect(() => {
    setLocalVal(value)
  }, [value])

  const debouncedOnChange = useDebouncedCallback(onChange, 80)

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setLocalVal(val)
    debouncedOnChange(val)
  }

  return (
    <div className="relative flex items-center gap-1.5 border border-zinc-200 dark:border-white/5 bg-zinc-200/50 dark:bg-zinc-950/60 hover:border-zinc-300 dark:hover:border-white/20 text-zinc-800 dark:text-zinc-300 rounded-lg px-2 py-1 transition-all shrink-0 cursor-pointer">
      <div
        className="w-3.5 h-3.5 rounded border border-black/10 dark:border-white/10 shrink-0"
        style={{ backgroundColor: localVal }}
      />
      <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
        {localVal}
      </span>
      <input
        type="color"
        value={localVal}
        onChange={handleColorChange}
        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
      />
    </div>
  )
}

// Premium Dial Slider Widget using the entire card box as the track (Theme-aware, with debounced updates)
const StudioSlider = ({
  min,
  max,
  step,
  value,
  onChange,
  label,
}: {
  min: number
  max: number
  step: number
  value: number
  onChange: (val: number) => void
  label: string
}) => {
  const formatVal = (v: number) => {
    if (step >= 1) return v.toFixed(0)
    if (step >= 0.1) return v.toFixed(1)
    return v.toFixed(2)
  }

  const [localVal, setLocalVal] = useState(value)

  useEffect(() => {
    setLocalVal(value)
  }, [value])

  const debouncedOnChange = useDebouncedCallback(onChange, 80)

  const handleValueChange = (vals: number[]) => {
    const val = vals[0]
    setLocalVal(val)
    debouncedOnChange(val)
  }

  const range = max - min
  const percentage = range > 0 ? ((localVal - min) / range) * 100 : 0
  const ticks = 9

  return (
    <div className="relative w-full select-none">
      <SliderPrimitive.Root
        min={min}
        max={max}
        step={step}
        value={[localVal]}
        onValueChange={handleValueChange}
        className="group/slider relative flex items-center justify-between px-3.5 py-1.5 rounded-xl border border-zinc-200 dark:border-white/5 bg-zinc-100 dark:bg-zinc-900/30 hover:bg-zinc-200/50 dark:hover:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-white/10 shadow-sm dark:shadow-none transition-all select-none w-full min-h-[46px] cursor-pointer overflow-hidden outline-none"
      >
        {/* Progress fill block representing the value track */}
        <div 
          className="absolute inset-y-0 left-0 bg-zinc-200/60 dark:bg-zinc-800/50 pointer-events-none"
          style={{ width: `${percentage}%` }}
        />

        {/* Ticks inside the track */}
        <div className="absolute inset-0 flex items-center justify-between pointer-events-none px-4 opacity-[0.05]">
          {[...Array(ticks)].map((_, i) => (
            <div key={i} className="w-[1px] h-2 rounded-full bg-black dark:bg-white" />
          ))}
        </div>

        {/* Track wrapper for Radix slider */}
        <SliderPrimitive.Track className="relative grow h-full bg-transparent" />

        {/* Capsule Thumb */}
        <SliderPrimitive.Thumb 
          className="block w-[5px] h-[26px] bg-black/95 dark:bg-white/95 rounded-full transition-all focus:outline-none cursor-grab active:cursor-grabbing shadow-[0_0_8px_rgba(0,0,0,0.15)] dark:shadow-[0_0_10px_rgba(255,255,255,0.4)] opacity-30 group-hover/slider:opacity-90 group-focus-within:opacity-90"
          style={{ transform: 'translateX(-2.5px)' }}
        />

        {/* Text overlays inside the track */}
        <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none z-10 select-none">
          <span className="text-[11px] font-bold text-zinc-800 dark:text-zinc-300 tracking-wide uppercase">
            {label}
          </span>
        </div>

        <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none z-10 select-none">
          <span className="text-[11px] font-bold font-mono text-zinc-900 dark:text-white tracking-wider">
            {formatVal(localVal)}
          </span>
        </div>
      </SliderPrimitive.Root>
    </div>
  )
}

const BG_IDS = [
  { id: 'light-tunnel', name: 'Light Tunnel' },
  { id: 'web-threads', name: 'Web Threads' },
  { id: 'sliced-waves', name: 'Sliced Waves' },
  { id: 'scanner', name: 'Scanner' },
  { id: 'lightfall', name: 'Lightfall' },
  { id: 'line-spiral', name: 'Line Spiral' },
  { id: 'acid-squares', name: 'Acid Squares' },
  { id: 'antigravity', name: 'Antigravity' },
  { id: 'prismatic-burst', name: 'Prismatic Burst' },
  { id: 'aurora', name: 'Aurora' },
  { id: 'galaxy', name: 'Galaxy' },
  { id: 'laser-flow', name: 'Laser Flow' },
]

export default function BackgroundStudio() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [studioMode, setStudioMode] = useState<'backgrounds' | 'themes'>('backgrounds')
  const [activeBg, setActiveBg] = useState<
    | 'light-tunnel'
    | 'web-threads'
    | 'sliced-waves'
    | 'scanner'
    | 'lightfall'
    | 'line-spiral'
    | 'acid-squares'
    | 'antigravity'
    | 'prismatic-burst'
    | 'aurora'
    | 'galaxy'
    | 'laser-flow'
  >('light-tunnel')
  const [showDemoContent, setShowDemoContent] = useState(true)
  const [copied, setCopied] = useState(false)
  const [showCodeModal, setShowCodeModal] = useState(false)
  const previewRef = useRef<HTMLDivElement | null>(null)

  // Parse URL search parameters on load to auto-select background or mode
  useEffect(() => {
    setMounted(true)
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const tabParam = params.get('tab') || params.get('mode')
      if (tabParam === 'themes' || tabParam === 'theme') {
        setStudioMode('themes')
      }
      const bgParam = params.get('bg')
      if (bgParam && BG_IDS.some((b) => b.id === bgParam)) {
        setActiveBg(bgParam as any)
      }
    }
  }, [])

  // ── 1. LIGHT TUNNEL PARAMETERS ──
  const [ltCanvasBg, setLtCanvasBg] = useState('#120f17')
  const [ltCableColor, setLtCableColor] = useState('#8b5cf6')
  const [ltPulseColor, setLtPulseColor] = useState('#c084fc')
  const [ltSpeed, setLtSpeed] = useState(0.15)
  const [ltFlowDirection, setLtFlowDirection] = useState<'outward' | 'inward'>('outward')
  const [ltCableCount, setLtCableCount] = useState(20)
  const [ltThickness, setLtThickness] = useState(0.35)
  const [ltWaviness, setLtWaviness] = useState(0.3)
  const [ltPulseSpeed, setLtPulseSpeed] = useState(2.0)
  const [ltPulseLength, setLtPulseLength] = useState(0.28)
  const [ltGlow, setLtGlow] = useState(1.0)

  // ── 5. LIGHTFALL PARAMETERS ──
  const [lfCanvasBg, setLfCanvasBg] = useState('#080515')
  const [lfColor1, setLfColor1] = useState('#A6C8FF')
  const [lfColor2, setLfColor2] = useState('#5227FF')
  const [lfColor3, setLfColor3] = useState('#FF9FFC')
  const [lfSpeed, setLfSpeed] = useState(0.4)
  const [lfStreakCount, setLfStreakCount] = useState(3)
  const [lfStreakWidth, setLfStreakWidth] = useState(1.5)
  const [lfStreakLength, setLfStreakLength] = useState(1.2)
  const [lfDensity, setLfDensity] = useState(0.5)
  const [lfGlow, setLfGlow] = useState(1.2)
  const [lfTwinkle, setLfTwinkle] = useState(1.0)
  const [lfZoom, setLfZoom] = useState(3.5)
  const [lfBackgroundGlow, setLfBackgroundGlow] = useState(0.6)

  // ── 6. LINE SPIRAL PARAMETERS ──
  const [lsCanvasBg, setLsCanvasBg] = useState('#030712')
  const [lsColor1, setLsColor1] = useState('#f2f5ff')
  const [lsColor2, setLsColor2] = useState('#7fb2ff')
  const [lsColor3, setLsColor3] = useState('#2f6bff')
  const [lsLines, setLsLines] = useState(14)
  const [lsLayers, setLsLayers] = useState(3)
  const [lsTwist, setLsTwist] = useState(2.4)
  const [lsThickness, setLsThickness] = useState(1.0)
  const [lsSpeed, setLsSpeed] = useState(1.0)
  const [lsSpin, setLsSpin] = useState(0.4)
  const [lsWarp, setLsWarp] = useState(0.35)
  const [lsStreaks, setLsStreaks] = useState(0.75)
  const [lsGlow, setLsGlow] = useState(1.2)

  // ── 7. ACID SQUARES PARAMETERS ──
  const [asCanvasBg, setAsCanvasBg] = useState('#07060d')
  const [asColor1, setAsColor1] = useState('#38bdf8')
  const [asColor2, setAsColor2] = useState('#a855f7')
  const [asColor3, setAsColor3] = useState('#ec4899')
  const [asTileSize, setAsTileSize] = useState(42)
  const [asGap, setAsGap] = useState(0.14)
  const [asRoundness, setAsRoundness] = useState(0.28)
  const [asBulge, setAsBulge] = useState(0.85)
  const [asRotation, setAsRotation] = useState(0)
  const [asGloss, setAsGloss] = useState(1.2)
  const [asWaveScale, setAsWaveScale] = useState(1.1)
  const [asSpeed, setAsSpeed] = useState(0.85)

  // ── 8. ANTIGRAVITY PARAMETERS ──
  const [agCanvasBg, setAgCanvasBg] = useState('#09090b')
  const [agColor1, setAgColor1] = useState('#2C64ED')
  const [agColor2, setAgColor2] = useState('#F84240')
  const [agColor3, setAgColor3] = useState('#FFD200')
  const [agCount, setAgCount] = useState(420)
  const [agParticleSize, setAgParticleSize] = useState(2.2)
  const [agParticleShape, setAgParticleShape] = useState<'capsule' | 'sphere' | 'box' | 'tetrahedron'>('capsule')
  const [agFieldMode, setAgFieldMode] = useState<'attract' | 'repel'>('attract')
  const [agRingRadius, setAgRingRadius] = useState(110)
  const [agMagnetRadius, setAgMagnetRadius] = useState(180)
  const [agFieldStrength, setAgFieldStrength] = useState(1.0)
  const [agWaveSpeed, setAgWaveSpeed] = useState(1.0)
  const [agRotationSpeed, setAgRotationSpeed] = useState(0.55)

  // ── 9. PRISMATIC BURST PARAMETERS ──
  const [pbCanvasBg, setPbCanvasBg] = useState('#04030c')
  const [pbColor1, setPbColor1] = useState('#ff007a')
  const [pbColor2, setPbColor2] = useState('#4d3dff')
  const [pbColor3, setPbColor3] = useState('#00e5ff')
  const [pbIntensity, setPbIntensity] = useState(1.35)
  const [pbSpeed, setPbSpeed] = useState(0.8)
  const [pbRayCount, setPbRayCount] = useState(8)
  const [pbDistort, setPbDistort] = useState(0.65)

  // ── 10. AURORA PARAMETERS ──
  const [auCanvasBg, setAuCanvasBg] = useState('#030712')
  const [auStop1, setAuStop1] = useState('#3A29FF')
  const [auStop2, setAuStop2] = useState('#FF94B4')
  const [auStop3, setAuStop3] = useState('#FF3232')
  const [auAmplitude, setAuAmplitude] = useState(1.0)
  const [auBlend, setAuBlend] = useState(0.5)
  const [auSpeed, setAuSpeed] = useState(1.0)

  // ── 11. GALAXY PARAMETERS ──
  const [gxCanvasBg, setGxCanvasBg] = useState('#02030a')
  const [gxDensity, setGxDensity] = useState(1.0)
  const [gxSpeed, setGxSpeed] = useState(1.0)
  const [gxGlow, setGxGlow] = useState(0.75)
  const [gxHue, setGxHue] = useState(140)
  const [gxSaturation, setGxSaturation] = useState(0.75)
  const [gxTwinkle, setGxTwinkle] = useState(0.55)

  // ── 12. LASER FLOW PARAMETERS ──
  const [laCanvasBg, setLaCanvasBg] = useState('#06030f')
  const [laColor, setLaColor] = useState('#ff79c6')
  const [laHoriz, setLaHoriz] = useState(0.0)
  const [laVert, setLaVert] = useState(-0.1)
  const [laWidth, setLaWidth] = useState(1.0)
  const [laFog, setLaFog] = useState(0.85)
  const [laSpeed, setLaSpeed] = useState(1.0)

  // ── 2. WEB THREADS PARAMETERS ──
  const [wtCanvasBg, setWtCanvasBg] = useState('#120f17')
  const [wtColor1, setWtColor1] = useState('#5227FF')
  const [wtColor2, setWtColor2] = useState('#FF9FFC')
  const [wtColor3, setWtColor3] = useState('#5227FF')
  const [wtSpeed, setWtSpeed] = useState(0.2)
  const [wtThreadCount, setWtThreadCount] = useState(6)
  const [wtFanMode, setWtFanMode] = useState<'center' | 'left' | 'right'>('center')
  const [wtFrequency, setWtFrequency] = useState(5.0)
  const [wtSpread, setWtSpread] = useState(0.18)
  const [wtThickness, setWtThickness] = useState(1.1)
  const [wtGlow, setWtGlow] = useState(0.02)

  // ── 3. SLICED WAVES PARAMETERS ──
  const [swCanvasBg, setSwCanvasBg] = useState('#120f17')
  const [swColor1, setSwColor1] = useState('#FF9FFC')
  const [swColor2, setSwColor2] = useState('#5227FF')
  const [swColor3, setSwColor3] = useState('#B497CF')
  const [swColumns, setSwColumns] = useState(14)
  const [swRows, setSwRows] = useState(8)
  const [swBarThickness, setSwBarThickness] = useState(0.1)
  const [swSpeed, setSwSpeed] = useState(0.35)
  const [swOrientation, setSwOrientation] = useState<'horizontal' | 'vertical'>('horizontal')
  const [swTravel, setSwTravel] = useState(0.7)
  const [swWaveSpread, setSwWaveSpread] = useState(0.9)
  const [swGlow, setSwGlow] = useState(0.0)
  const [swSoftness, setSwSoftness] = useState(0.05)

  // ── 4. SCANNER PARAMETERS ──
  const [scCanvasBg, setScCanvasBg] = useState('#120f17')
  const [scColor1, setScColor1] = useState('#5227FF')
  const [scColor2, setScColor2] = useState('#FF9FFC')
  const [scColor3, setScColor3] = useState('#FFFFFF')
  const [scSpeed, setScSpeed] = useState(0.5)
  const [scSweepSpeed, setScSweepSpeed] = useState(0.25)
  const [scSweepWidth, setScSweepWidth] = useState(1.6)
  const [scSweepFalloff, setScSweepFalloff] = useState(6)
  const [scBandDensity, setScBandDensity] = useState(11)
  const [scLineSharpness, setScLineSharpness] = useState(5.5)
  const [scScanDirection, setScScanDirection] = useState<'vertical' | 'horizontal' | 'diagonal'>('vertical')
  const [scScale, setScScale] = useState(1.5)
  const [scRipple, setScRipple] = useState(0.22)
  const [scGlow, setScGlow] = useState(0.22)

  // Auto-transition presets for all effects when theme changes
  useEffect(() => {
    if (!mounted) return
    if (resolvedTheme === 'light') {
      // Light Tunnel
      if (ltCanvasBg === '#120f17') setLtCanvasBg('#ffffff')
      if (ltCableColor === '#8b5cf6') setLtCableColor('#4f46e5')
      if (ltPulseColor === '#c084fc') setLtPulseColor('#06b6d4')

      // Web Threads
      if (wtCanvasBg === '#120f17') setWtCanvasBg('#ffffff')
      if (wtColor1 === '#5227FF') setWtColor1('#3b82f6')
      if (wtColor2 === '#FF9FFC') setWtColor2('#8b5cf6')
      if (wtColor3 === '#5227FF') setWtColor3('#3b82f6')

      // Sliced Waves
      if (swCanvasBg === '#120f17') setSwCanvasBg('#ffffff')
      if (swColor1 === '#FF9FFC') setSwColor1('#4f46e5')
      if (swColor2 === '#5227FF') setSwColor2('#06b6d4')
      if (swColor3 === '#B497CF') setSwColor3('#10b981')

      // Scanner
      if (scCanvasBg === '#120f17') setScCanvasBg('#ffffff')
      if (scColor1 === '#5227FF') setScColor1('#4f46e5')
      if (scColor2 === '#FF9FFC') setScColor2('#ef4444')
      if (scColor3 === '#FFFFFF') setScColor3('#000000')

      // Lightfall
      if (lfCanvasBg === '#080515') setLfCanvasBg('#fcfcfd')
      if (lfColor1 === '#A6C8FF') setLfColor1('#2563eb')
      if (lfColor2 === '#5227FF') setLfColor2('#7c3aed')
      if (lfColor3 === '#FF9FFC') setLfColor3('#db2777')

      // Line Spiral
      if (lsCanvasBg === '#030712') setLsCanvasBg('#f8fafc')

      // Acid Squares
      if (asCanvasBg === '#07060d') setAsCanvasBg('#f8fafc')

      // Antigravity
      if (agCanvasBg === '#09090b') setAgCanvasBg('#fafafa')
    } else {
      // Light Tunnel
      if (ltCanvasBg === '#ffffff') setLtCanvasBg('#120f17')
      if (ltCableColor === '#4f46e5') setLtCableColor('#8b5cf6')
      if (ltPulseColor === '#06b6d4') setLtPulseColor('#c084fc')

      // Web Threads
      if (wtCanvasBg === '#ffffff') setWtCanvasBg('#120f17')
      if (wtColor1 === '#3b82f6') setWtColor1('#5227FF')
      if (wtColor2 === '#8b5cf6') setWtColor2('#FF9FFC')
      if (wtColor3 === '#3b82f6') setWtColor3('#5227FF')

      // Sliced Waves
      if (swCanvasBg === '#ffffff') setSwCanvasBg('#120f17')
      if (swColor1 === '#4f46e5') setSwColor1('#FF9FFC')
      if (swColor2 === '#06b6d4') setSwColor2('#5227FF')
      if (swColor3 === '#10b981') setSwColor3('#B497CF')

      // Scanner
      if (scCanvasBg === '#ffffff') setScCanvasBg('#120f17')
      if (scColor1 === '#4f46e5') setScColor1('#5227FF')
      if (scColor2 === '#ef4444') setScColor2('#FF9FFC')
      if (scColor3 === '#000000') setScColor3('#FFFFFF')

      // Lightfall
      if (lfCanvasBg === '#fcfcfd') setLfCanvasBg('#080515')
      if (lfColor1 === '#2563eb') setLfColor1('#A6C8FF')
      if (lfColor2 === '#7c3aed') setLfColor2('#5227FF')
      if (lfColor3 === '#db2777') setLfColor3('#FF9FFC')

      // Line Spiral
      if (lsCanvasBg === '#f8fafc') setLsCanvasBg('#030712')

      // Acid Squares
      if (asCanvasBg === '#f8fafc') setAsCanvasBg('#07060d')

      // Antigravity
      if (agCanvasBg === '#fafafa') setAgCanvasBg('#09090b')
    }
  }, [resolvedTheme, mounted])

  // Dynamic reset handlers
  const handleReset = () => {
    const isLight = resolvedTheme === 'light'
    if (activeBg === 'light-tunnel') {
      setLtCanvasBg(isLight ? '#ffffff' : '#120f17')
      setLtCableColor(isLight ? '#4f46e5' : '#8b5cf6')
      setLtPulseColor(isLight ? '#06b6d4' : '#c084fc')
      setLtSpeed(0.15)
      setLtFlowDirection('outward')
      setLtCableCount(20)
      setLtThickness(0.35)
      setLtWaviness(0.3)
      setLtPulseSpeed(2.0)
      setLtPulseLength(0.28)
      setLtGlow(1.0)
    } else if (activeBg === 'web-threads') {
      setWtCanvasBg(isLight ? '#ffffff' : '#120f17')
      setWtColor1(isLight ? '#3b82f6' : '#5227FF')
      setWtColor2(isLight ? '#8b5cf6' : '#FF9FFC')
      setWtColor3(isLight ? '#3b82f6' : '#5227FF')
      setWtSpeed(0.2)
      setWtThreadCount(6)
      setWtFanMode('center')
      setWtFrequency(5.0)
      setWtSpread(0.18)
      setWtThickness(1.1)
      setWtGlow(0.02)
    } else if (activeBg === 'sliced-waves') {
      setSwCanvasBg(isLight ? '#ffffff' : '#120f17')
      setSwColor1(isLight ? '#4f46e5' : '#FF9FFC')
      setSwColor2(isLight ? '#06b6d4' : '#5227FF')
      setSwColor3(isLight ? '#10b981' : '#B497CF')
      setSwColumns(14)
      setSwRows(8)
      setSwBarThickness(0.1)
      setSwSpeed(0.35)
      setSwOrientation('horizontal')
      setSwTravel(0.7)
      setSwWaveSpread(0.9)
      setSwGlow(0.0)
      setSwSoftness(0.05)
    } else if (activeBg === 'scanner') {
      setScCanvasBg(isLight ? '#ffffff' : '#120f17')
      setScColor1(isLight ? '#4f46e5' : '#5227FF')
      setScColor2(isLight ? '#ef4444' : '#FF9FFC')
      setScColor3(isLight ? '#000000' : '#FFFFFF')
      setScSpeed(0.5)
      setScSweepSpeed(0.25)
      setScSweepWidth(1.6)
      setScSweepFalloff(6)
      setScBandDensity(11)
      setScLineSharpness(5.5)
      setScScanDirection('vertical')
      setScScale(1.5)
      setScRipple(0.22)
      setScGlow(0.22)
    } else if (activeBg === 'lightfall') {
      setLfCanvasBg(isLight ? '#fcfcfd' : '#080515')
      setLfColor1(isLight ? '#2563eb' : '#A6C8FF')
      setLfColor2(isLight ? '#7c3aed' : '#5227FF')
      setLfColor3(isLight ? '#db2777' : '#FF9FFC')
      setLfSpeed(0.4)
      setLfStreakCount(3)
      setLfStreakWidth(1.5)
      setLfStreakLength(1.2)
      setLfDensity(0.5)
      setLfGlow(1.2)
      setLfTwinkle(1.0)
      setLfZoom(3.5)
      setLfBackgroundGlow(0.6)
    } else if (activeBg === 'line-spiral') {
      setLsCanvasBg(isLight ? '#f8fafc' : '#030712')
      setLsColor1('#f2f5ff')
      setLsColor2('#7fb2ff')
      setLsColor3('#2f6bff')
      setLsLines(14)
      setLsLayers(3)
      setLsTwist(2.4)
      setLsThickness(1.0)
      setLsSpeed(1.0)
      setLsSpin(0.4)
      setLsWarp(0.35)
      setLsStreaks(0.75)
      setLsGlow(1.2)
    } else if (activeBg === 'acid-squares') {
      setAsCanvasBg(isLight ? '#f8fafc' : '#07060d')
      setAsColor1('#38bdf8')
      setAsColor2('#a855f7')
      setAsColor3('#ec4899')
      setAsTileSize(42)
      setAsGap(0.14)
      setAsRoundness(0.28)
      setAsBulge(0.85)
      setAsRotation(0)
      setAsGloss(1.2)
      setAsWaveScale(1.1)
      setAsSpeed(0.85)
    } else if (activeBg === 'antigravity') {
      setAgCanvasBg(isLight ? '#fafafa' : '#09090b')
      setAgColor1('#2C64ED')
      setAgColor2('#F84240')
      setAgColor3('#FFD200')
      setAgCount(420)
      setAgParticleSize(2.2)
      setAgParticleShape('capsule')
      setAgFieldMode('attract')
      setAgRingRadius(110)
      setAgMagnetRadius(180)
      setAgFieldStrength(1.0)
      setAgWaveSpeed(1.0)
      setAgRotationSpeed(0.55)
    } else if (activeBg === 'prismatic-burst') {
      setPbCanvasBg('#04030c')
      setPbColor1('#ff007a')
      setPbColor2('#4d3dff')
      setPbColor3('#00e5ff')
      setPbIntensity(1.35)
      setPbSpeed(0.8)
      setPbRayCount(8)
      setPbDistort(0.65)
    } else if (activeBg === 'aurora') {
      setAuCanvasBg('#030712')
      setAuStop1('#3A29FF')
      setAuStop2('#FF94B4')
      setAuStop3('#FF3232')
      setAuAmplitude(1.0)
      setAuBlend(0.5)
      setAuSpeed(1.0)
    } else if (activeBg === 'galaxy') {
      setGxCanvasBg('#02030a')
      setGxDensity(1.0)
      setGxSpeed(1.0)
      setGxGlow(0.75)
      setGxHue(140)
      setGxSaturation(0.75)
      setGxTwinkle(0.55)
    } else if (activeBg === 'laser-flow') {
      setLaCanvasBg('#06030f')
      setLaColor('#ff79c6')
      setLaHoriz(0.0)
      setLaVert(-0.1)
      setLaWidth(1.0)
      setLaFog(0.85)
      setLaSpeed(1.0)
    }
  }

  // Active BG helper states
  const activeCanvasBg = useMemo(() => {
    if (activeBg === 'light-tunnel') return ltCanvasBg
    if (activeBg === 'web-threads') return wtCanvasBg
    if (activeBg === 'sliced-waves') return swCanvasBg
    if (activeBg === 'lightfall') return lfCanvasBg
    if (activeBg === 'line-spiral') return lsCanvasBg
    if (activeBg === 'acid-squares') return asCanvasBg
    if (activeBg === 'antigravity') return agCanvasBg
    if (activeBg === 'prismatic-burst') return pbCanvasBg
    if (activeBg === 'aurora') return auCanvasBg
    if (activeBg === 'galaxy') return gxCanvasBg
    if (activeBg === 'laser-flow') return laCanvasBg
    return scCanvasBg
  }, [
    activeBg,
    ltCanvasBg,
    wtCanvasBg,
    swCanvasBg,
    lfCanvasBg,
    lsCanvasBg,
    asCanvasBg,
    agCanvasBg,
    pbCanvasBg,
    auCanvasBg,
    gxCanvasBg,
    laCanvasBg,
    scCanvasBg,
  ])

  // Screenshot handler
  const downloadImage = () => {
    const sourceCanvas = previewRef.current?.querySelector('canvas')
    if (!sourceCanvas) {
      alert('Error: WebGL Canvas element not found.')
      return
    }

    try {
      // Create a temporary 2D canvas to composite the background color and the WebGL canvas
      const compositeCanvas = document.createElement('canvas')
      compositeCanvas.width = sourceCanvas.width
      compositeCanvas.height = sourceCanvas.height
      const ctx = compositeCanvas.getContext('2d')
      if (ctx) {
        // Draw the background color (activeCanvasBg)
        ctx.fillStyle = activeCanvasBg
        ctx.fillRect(0, 0, compositeCanvas.width, compositeCanvas.height)
        
        // Draw the WebGL canvas on top
        ctx.drawImage(sourceCanvas, 0, 0)
        
        const dataUrl = compositeCanvas.toDataURL('image/png')
        const link = document.createElement('a')
        link.download = `${activeBg}-${Date.now()}.png`
        link.href = dataUrl
        link.click()
      } else {
        // Fallback if 2D context fails
        const dataUrl = sourceCanvas.toDataURL('image/png')
        const link = document.createElement('a')
        link.download = `${activeBg}-${Date.now()}.png`
        link.href = dataUrl
        link.click()
      }
    } catch (err) {
      console.error('Failed to capture canvas image:', err)
      alert('Failed to capture canvas image. Make sure the WebGL context is initialized.')
    }
  }

  // Active code generator
  const activeCodeString = useMemo(() => {
    if (activeBg === 'light-tunnel') {
      return `import { LightTunnel } from '@/components/ui/light-tunnel'

export default function LightTunnelDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${ltCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <LightTunnel
          cableColor="${ltCableColor}"
          pulseColor="${ltPulseColor}"
          speed={${ltSpeed}}
          flowDirection="${ltFlowDirection}"
          cableCount={${ltCableCount}}
          thickness={${ltThickness}}
          waviness={${ltWaviness}}
          pulseSpeed={${ltPulseSpeed}}
          pulseLength={${ltPulseLength}}
          glow={${ltGlow}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'web-threads') {
      return `import { WebThreads } from '@/components/ui/web-threads'

export default function WebThreadsDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${wtCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <WebThreads
          color1="${wtColor1}"
          color2="${wtColor2}"
          color3="${wtColor3}"
          speed={${wtSpeed}}
          threadCount={${wtThreadCount}}
          fanMode="${wtFanMode}"
          frequency={${wtFrequency}}
          spread={${wtSpread}}
          thickness={${wtThickness}}
          glow={${wtGlow}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'sliced-waves') {
      return `import { SlicedWaves } from '@/components/ui/sliced-waves'

export default function SlicedWavesDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${swCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <SlicedWaves
          color1="${swColor1}"
          color2="${swColor2}"
          color3="${swColor3}"
          columns={${swColumns}}
          rows={${swRows}}
          barThickness={${swBarThickness}}
          speed={${swSpeed}}
          orientation="${swOrientation}"
          travel={${swTravel}}
          waveSpread={${swWaveSpread}}
          glow={${swGlow}}
          softness={${swSoftness}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'scanner') {
      return `import { Scanner } from '@/components/ui/scanner'

export default function ScannerDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${scCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Scanner
          color1="${scColor1}"
          color2="${scColor2}"
          color3="${scColor3}"
          speed={${scSpeed}}
          sweepSpeed={${scSweepSpeed}}
          sweepWidth={${scSweepWidth}}
          sweepFalloff={${scSweepFalloff}}
          bandDensity={${scBandDensity}}
          lineSharpness={${scLineSharpness}}
          scanDirection="${scScanDirection}"
          scale={${scScale}}
          ripple={${scRipple}}
          glow={${scGlow}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'lightfall') {
      return `import { Lightfall } from '@/components/ui/lightfall'

export default function LightfallDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${lfCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Lightfall
          colors={['${lfColor1}', '${lfColor2}', '${lfColor3}']}
          backgroundColor="${lfCanvasBg}"
          speed={${lfSpeed}}
          streakCount={${lfStreakCount}}
          streakWidth={${lfStreakWidth}}
          streakLength={${lfStreakLength}}
          density={${lfDensity}}
          glow={${lfGlow}}
          twinkle={${lfTwinkle}}
          zoom={${lfZoom}}
          backgroundGlow={${lfBackgroundGlow}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'line-spiral') {
      return `import { LineSpiral } from '@/components/ui/line-spiral'

export default function LineSpiralDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${lsCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <LineSpiral
          colors={['${lsColor1}', '${lsColor2}', '${lsColor3}']}
          backgroundColor="${lsCanvasBg}"
          lines={${lsLines}}
          layers={${lsLayers}}
          twist={${lsTwist}}
          thickness={${lsThickness}}
          speed={${lsSpeed}}
          spin={${lsSpin}}
          warp={${lsWarp}}
          streaks={${lsStreaks}}
          glow={${lsGlow}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'acid-squares') {
      return `import { AcidSquares } from '@/components/ui/acid-squares'

export default function AcidSquaresDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${asCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <AcidSquares
          colors={['${asColor1}', '${asColor2}', '${asColor3}']}
          backgroundColor="${asCanvasBg}"
          tileSize={${asTileSize}}
          gap={${asGap}}
          roundness={${asRoundness}}
          bulge={${asBulge}}
          rotation={${asRotation}}
          gloss={${asGloss}}
          waveScale={${asWaveScale}}
          speed={${asSpeed}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'antigravity') {
      return `import { Antigravity } from '@/components/ui/antigravity'

export default function AntigravityDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${agCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Antigravity
          colors={['${agColor1}', '${agColor2}', '${agColor3}']}
          count={${agCount}}
          particleSize={${agParticleSize}}
          particleShape="${agParticleShape}"
          fieldMode="${agFieldMode}"
          ringRadius={${agRingRadius}}
          magnetRadius={${agMagnetRadius}}
          fieldStrength={${agFieldStrength}}
          waveSpeed={${agWaveSpeed}}
          rotationSpeed={${agRotationSpeed}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="pointer-events-none relative z-10 text-zinc-900 dark:text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'prismatic-burst') {
      return `import { PrismaticBurst } from '@/components/ui/prismatic-burst'

export default function PrismaticBurstDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${pbCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <PrismaticBurst
          colors={['${pbColor1}', '${pbColor2}', '${pbColor3}']}
          backgroundColor="${pbCanvasBg}"
          intensity={${pbIntensity}}
          speed={${pbSpeed}}
          rayCount={${pbRayCount}}
          distort={${pbDistort}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'aurora') {
      return `import { Aurora } from '@/components/ui/aurora'

export default function AuroraDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${auCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={['${auStop1}', '${auStop2}', '${auStop3}']}
          backgroundColor="${auCanvasBg}"
          amplitude={${auAmplitude}}
          blend={${auBlend}}
          speed={${auSpeed}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'galaxy') {
      return `import { Galaxy } from '@/components/ui/galaxy'

export default function GalaxyDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${gxCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Galaxy
          backgroundColor="${gxCanvasBg}"
          density={${gxDensity}}
          speed={${gxSpeed}}
          glowIntensity={${gxGlow}}
          hueShift={${gxHue}}
          saturation={${gxSaturation}}
          twinkleIntensity={${gxTwinkle}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    if (activeBg === 'laser-flow') {
      return `import { LaserFlow } from '@/components/ui/laser-flow'

export default function LaserFlowDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${laCanvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <LaserFlow
          color="${laColor}"
          backgroundColor="${laCanvasBg}"
          horizontalBeamOffset={${laHoriz}}
          verticalBeamOffset={${laVert}}
          beamWidth={${laWidth}}
          fogIntensity={${laFog}}
          flowSpeed={${laSpeed}}
        />
      </div>
      ${
        showDemoContent
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`
    }

    return ''
  }, [
    activeBg,
    showDemoContent,
    ltCanvasBg,
    ltCableColor,
    ltPulseColor,
    ltSpeed,
    ltFlowDirection,
    ltCableCount,
    ltThickness,
    ltWaviness,
    ltPulseSpeed,
    ltPulseLength,
    ltGlow,
    wtCanvasBg,
    wtColor1,
    wtColor2,
    wtColor3,
    wtSpeed,
    wtThreadCount,
    wtFanMode,
    wtFrequency,
    wtSpread,
    wtThickness,
    wtGlow,
    swCanvasBg,
    swColor1,
    swColor2,
    swColor3,
    swColumns,
    swRows,
    swBarThickness,
    swSpeed,
    swOrientation,
    swTravel,
    swWaveSpread,
    swGlow,
    swSoftness,
    scCanvasBg,
    scColor1,
    scColor2,
    scColor3,
    scSpeed,
    scSweepSpeed,
    scSweepWidth,
    scSweepFalloff,
    scBandDensity,
    scLineSharpness,
    scScanDirection,
    scScale,
    scRipple,
    scGlow,
    lsCanvasBg,
    lsColor1,
    lsColor2,
    lsColor3,
    lsLines,
    lsLayers,
    lsTwist,
    lsThickness,
    lsSpeed,
    lsSpin,
    lsWarp,
    lsStreaks,
    lsGlow,
    asCanvasBg,
    asColor1,
    asColor2,
    asColor3,
    asTileSize,
    asGap,
    asRoundness,
    asBulge,
    asRotation,
    asGloss,
    asWaveScale,
    asSpeed,
    agCanvasBg,
    agColor1,
    agColor2,
    agColor3,
    agCount,
    agParticleSize,
    agParticleShape,
    agFieldMode,
    agRingRadius,
    agMagnetRadius,
    agFieldStrength,
    agWaveSpeed,
    agRotationSpeed,
    pbCanvasBg,
    pbColor1,
    pbColor2,
    pbColor3,
    pbIntensity,
    pbSpeed,
    pbRayCount,
    pbDistort,
    auCanvasBg,
    auStop1,
    auStop2,
    auStop3,
    auAmplitude,
    auBlend,
    auSpeed,
    gxCanvasBg,
    gxDensity,
    gxSpeed,
    gxGlow,
    gxHue,
    gxSaturation,
    gxTwinkle,
    laCanvasBg,
    laColor,
    laHoriz,
    laVert,
    laWidth,
    laFog,
    laSpeed,
  ])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(activeCodeString)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isDark = resolvedTheme === 'dark'

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white font-sans overflow-hidden transition-colors duration-200">
      {/* ── TOP HEADER BAR ── */}
      <header className="flex h-14 items-center justify-between px-6 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 backdrop-blur-md shrink-0 transition-colors duration-200">
        <div className="flex items-center gap-3">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-8 px-3 text-xs font-semibold rounded-lg text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 transition-all cursor-pointer active:scale-95 shadow-sm select-none"
          >
            <Link href={studioMode === 'themes' ? '/docs' : `/docs/backgrounds/${activeBg}`}>
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
              Back to Docs
            </Link>
          </Button>
          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
          <h1 className="text-xs font-extrabold tracking-widest uppercase bg-gradient-to-r from-purple-600 via-indigo-500 to-pink-600 dark:from-purple-400 dark:via-indigo-300 dark:to-pink-400 bg-clip-text text-transparent select-none">
            VibeUIJS Studio
          </h1>
        </div>

        {/* Central Studio Mode Switcher */}
        <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 p-1 bg-zinc-100 dark:bg-zinc-900/80 shadow-inner select-none">
          <button
            onClick={() => setStudioMode('backgrounds')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer',
              studioMode === 'backgrounds'
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            )}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            Background Shaders
          </button>
          <button
            onClick={() => setStudioMode('themes')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer',
              studioMode === 'themes'
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            )}
          >
            <Palette className="w-3.5 h-3.5 text-indigo-500" />
            Theme Customizer & CSS Exporter
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {studioMode === 'backgrounds' ? (
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500 select-none">
                Demo Content
              </span>
              <Switch
                checked={showDemoContent}
                onCheckedChange={setShowDemoContent}
              />
            </div>
          ) : (
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-600 dark:text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
              Live Theme Engine
            </span>
          )}
        </div>
      </header>

      {/* ── MAIN STUDIO CONTENT ── */}
      {studioMode === 'themes' ? (
        <ThemeCustomizer />
      ) : (
        <div className="flex-1 flex overflow-hidden">
        {/* LEFT SIDEBAR: CONTROLS PANEL */}
        <aside className="w-[320px] shrink-0 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 backdrop-blur-sm flex flex-col h-full overflow-hidden select-none transition-colors duration-200">
          {/* Scrollable controls area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-none">
            {/* Background component selector card */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-extrabold uppercase tracking-widest text-zinc-500">
                Active Effect
              </label>
              <div className="relative">
                <Select
                  value={activeBg}
                  onValueChange={(val) => setActiveBg(val as any)}
                  variant="glass"
                >
                  <SelectTrigger className="w-full bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 text-zinc-800 dark:text-zinc-200 text-xs font-bold py-2.5 h-10 rounded-xl focus:ring-0">
                    <SelectValue placeholder="Select Effect" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 text-zinc-800 dark:text-zinc-300">
                    {BG_IDS.map((bg) => (
                      <SelectItem
                        key={bg.id}
                        value={bg.id}
                        className="hover:bg-zinc-100 dark:hover:bg-zinc-900 focus:bg-zinc-100 dark:focus:bg-zinc-900 cursor-pointer text-xs font-semibold py-2"
                      >
                        {bg.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="h-px bg-zinc-200 dark:bg-zinc-800/60 my-2" />

            <div className="space-y-2">
              <label className="text-[9px] font-extrabold uppercase tracking-widest text-zinc-500 block">
                Parameters
              </label>

              {/* DYNAMIC PARAMETERS GRID BASED ON ACTIVE BG */}
              {activeBg === 'light-tunnel' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG">
                    <ColorPicker value={ltCanvasBg} onChange={setLtCanvasBg} />
                  </ParameterCard>
                  <ParameterCard label="Cable">
                    <ColorPicker value={ltCableColor} onChange={setLtCableColor} />
                  </ParameterCard>
                  <ParameterCard label="Pulse">
                    <ColorPicker value={ltPulseColor} onChange={setLtPulseColor} />
                  </ParameterCard>
                  <StudioSlider
                    label="Speed"
                    min={0.01}
                    max={0.5}
                    step={0.01}
                    value={ltSpeed}
                    onChange={setLtSpeed}
                  />
                  <StudioSlider
                    label="Cables"
                    min={5}
                    max={40}
                    step={1}
                    value={ltCableCount}
                    onChange={setLtCableCount}
                  />
                  <StudioSlider
                    label="Thick"
                    min={0.05}
                    max={1.0}
                    step={0.01}
                    value={ltThickness}
                    onChange={setLtThickness}
                  />
                  <StudioSlider
                    label="Wave"
                    min={0.0}
                    max={1.0}
                    step={0.05}
                    value={ltWaviness}
                    onChange={setLtWaviness}
                  />
                  <StudioSlider
                    label="P-Speed"
                    min={0.5}
                    max={5.0}
                    step={0.1}
                    value={ltPulseSpeed}
                    onChange={setLtPulseSpeed}
                  />
                  <StudioSlider
                    label="P-Len"
                    min={0.05}
                    max={0.8}
                    step={0.01}
                    value={ltPulseLength}
                    onChange={setLtPulseLength}
                  />
                  <StudioSlider
                    label="Glow"
                    min={0.0}
                    max={3.0}
                    step={0.1}
                    value={ltGlow}
                    onChange={setLtGlow}
                  />
                  <ParameterCard label="Dir">
                    <ButtonGroup
                      value={ltFlowDirection}
                      onValueChange={(val) => setLtFlowDirection(val as any)}
                      variant="glass"
                      radius="lg"
                      className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2.5 cursor-pointer"
                    >
                      <ButtonGroupItem value="outward" className="capitalize">
                        outward
                      </ButtonGroupItem>
                      <ButtonGroupItem value="inward" className="capitalize">
                        inward
                      </ButtonGroupItem>
                    </ButtonGroup>
                  </ParameterCard>
                </div>
              )}

              {activeBg === 'web-threads' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG">
                    <ColorPicker value={wtCanvasBg} onChange={setWtCanvasBg} />
                  </ParameterCard>
                  <ParameterCard label="Color 1">
                    <ColorPicker value={wtColor1} onChange={setWtColor1} />
                  </ParameterCard>
                  <ParameterCard label="Color 2">
                    <ColorPicker value={wtColor2} onChange={setWtColor2} />
                  </ParameterCard>
                  <ParameterCard label="Color 3">
                    <ColorPicker value={wtColor3} onChange={setWtColor3} />
                  </ParameterCard>
                  <StudioSlider
                    label="Speed"
                    min={0.01}
                    max={1.0}
                    step={0.01}
                    value={wtSpeed}
                    onChange={setWtSpeed}
                  />
                  <StudioSlider
                    label="Count"
                    min={1}
                    max={10}
                    step={1}
                    value={wtThreadCount}
                    onChange={setWtThreadCount}
                  />
                  <StudioSlider
                    label="Freq"
                    min={1.0}
                    max={10.0}
                    step={0.5}
                    value={wtFrequency}
                    onChange={setWtFrequency}
                  />
                  <StudioSlider
                    label="Spread"
                    min={0.05}
                    max={0.5}
                    step={0.01}
                    value={wtSpread}
                    onChange={setWtSpread}
                  />
                  <StudioSlider
                    label="Thick"
                    min={0.1}
                    max={3.0}
                    step={0.1}
                    value={wtThickness}
                    onChange={setWtThickness}
                  />
                  <StudioSlider
                    label="Glow"
                    min={0.001}
                    max={0.1}
                    step={0.005}
                    value={wtGlow}
                    onChange={setWtGlow}
                  />
                  <ParameterCard label="Fan">
                    <ButtonGroup
                      value={wtFanMode}
                      onValueChange={(val) => setWtFanMode(val as any)}
                      variant="glass"
                      radius="lg"
                      className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2.5 cursor-pointer"
                    >
                      <ButtonGroupItem value="center" className="capitalize">
                        center
                      </ButtonGroupItem>
                      <ButtonGroupItem value="left" className="capitalize">
                        left
                      </ButtonGroupItem>
                      <ButtonGroupItem value="right" className="capitalize">
                        right
                      </ButtonGroupItem>
                    </ButtonGroup>
                  </ParameterCard>
                </div>
              )}

              {activeBg === 'sliced-waves' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG">
                    <ColorPicker value={swCanvasBg} onChange={setSwCanvasBg} />
                  </ParameterCard>
                  <ParameterCard label="Color 1">
                    <ColorPicker value={swColor1} onChange={setSwColor1} />
                  </ParameterCard>
                  <ParameterCard label="Color 2">
                    <ColorPicker value={swColor2} onChange={setSwColor2} />
                  </ParameterCard>
                  <ParameterCard label="Color 3">
                    <ColorPicker value={swColor3} onChange={setSwColor3} />
                  </ParameterCard>
                  <StudioSlider
                    label="Columns"
                    min={1}
                    max={30}
                    step={1}
                    value={swColumns}
                    onChange={setSwColumns}
                  />
                  <StudioSlider
                    label="Rows"
                    min={1}
                    max={30}
                    step={1}
                    value={swRows}
                    onChange={setSwRows}
                  />
                  <StudioSlider
                    label="Thickness"
                    min={0.01}
                    max={0.5}
                    step={0.01}
                    value={swBarThickness}
                    onChange={setSwBarThickness}
                  />
                  <StudioSlider
                    label="Speed"
                    min={0.01}
                    max={1.5}
                    step={0.01}
                    value={swSpeed}
                    onChange={setSwSpeed}
                  />
                  <StudioSlider
                    label="Travel"
                    min={0.1}
                    max={2.0}
                    step={0.1}
                    value={swTravel}
                    onChange={setSwTravel}
                  />
                  <StudioSlider
                    label="W-Spread"
                    min={0.1}
                    max={3.0}
                    step={0.1}
                    value={swWaveSpread}
                    onChange={setSwWaveSpread}
                  />
                  <StudioSlider
                    label="Glow"
                    min={0.0}
                    max={2.0}
                    step={0.1}
                    value={swGlow}
                    onChange={setSwGlow}
                  />
                  <StudioSlider
                    label="Soft"
                    min={0.01}
                    max={0.5}
                    step={0.01}
                    value={swSoftness}
                    onChange={setSwSoftness}
                  />
                  <ParameterCard label="Dir">
                    <ButtonGroup
                      value={swOrientation}
                      onValueChange={(val) => setSwOrientation(val as any)}
                      variant="glass"
                      radius="lg"
                      className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2.5 cursor-pointer"
                    >
                      <ButtonGroupItem value="horizontal" className="capitalize">
                        horizontal
                      </ButtonGroupItem>
                      <ButtonGroupItem value="vertical" className="capitalize">
                        vertical
                      </ButtonGroupItem>
                    </ButtonGroup>
                  </ParameterCard>
                </div>
              )}

              {activeBg === 'scanner' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG">
                    <ColorPicker value={scCanvasBg} onChange={setScCanvasBg} />
                  </ParameterCard>
                  <ParameterCard label="Color 1">
                    <ColorPicker value={scColor1} onChange={setScColor1} />
                  </ParameterCard>
                  <ParameterCard label="Color 2">
                    <ColorPicker value={scColor2} onChange={setScColor2} />
                  </ParameterCard>
                  <ParameterCard label="Color 3">
                    <ColorPicker value={scColor3} onChange={setScColor3} />
                  </ParameterCard>
                  <StudioSlider
                    label="Noise"
                    min={0.01}
                    max={2.0}
                    step={0.01}
                    value={scSpeed}
                    onChange={setScSpeed}
                  />
                  <StudioSlider
                    label="Sweep"
                    min={0.01}
                    max={1.0}
                    step={0.01}
                    value={scSweepSpeed}
                    onChange={setScSweepSpeed}
                  />
                  <StudioSlider
                    label="Width"
                    min={0.1}
                    max={3.0}
                    step={0.1}
                    value={scSweepWidth}
                    onChange={setScSweepWidth}
                  />
                  <StudioSlider
                    label="Falloff"
                    min={1}
                    max={12}
                    step={1}
                    value={scSweepFalloff}
                    onChange={setScSweepFalloff}
                  />
                  <StudioSlider
                    label="Density"
                    min={1}
                    max={30}
                    step={1}
                    value={scBandDensity}
                    onChange={setScBandDensity}
                  />
                  <StudioSlider
                    label="Sharpness"
                    min={0.5}
                    max={15}
                    step={0.5}
                    value={scLineSharpness}
                    onChange={setScLineSharpness}
                  />
                  <StudioSlider
                    label="Scale"
                    min={0.5}
                    max={3.0}
                    step={0.1}
                    value={scScale}
                    onChange={setScScale}
                  />
                  <StudioSlider
                    label="Ripple"
                    min={0.0}
                    max={1.0}
                    step={0.05}
                    value={scRipple}
                    onChange={setScRipple}
                  />
                  <StudioSlider
                    label="Glow"
                    min={0.0}
                    max={1.0}
                    step={0.05}
                    value={scGlow}
                    onChange={setScGlow}
                  />
                  <ParameterCard label="Dir">
                    <ButtonGroup
                      value={scScanDirection}
                      onValueChange={(val) => setScScanDirection(val as any)}
                      variant="glass"
                      radius="lg"
                      className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2.5 cursor-pointer"
                    >
                      <ButtonGroupItem value="vertical" className="capitalize">
                        vertical
                      </ButtonGroupItem>
                      <ButtonGroupItem value="horizontal" className="capitalize">
                        horizontal
                      </ButtonGroupItem>
                      <ButtonGroupItem value="diagonal" className="capitalize">
                        diagonal
                      </ButtonGroupItem>
                    </ButtonGroup>
                  </ParameterCard>
                </div>
              )}

              {activeBg === 'lightfall' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG">
                    <ColorPicker value={lfCanvasBg} onChange={setLfCanvasBg} />
                  </ParameterCard>
                  <ParameterCard label="Color 1">
                    <ColorPicker value={lfColor1} onChange={setLfColor1} />
                  </ParameterCard>
                  <ParameterCard label="Color 2">
                    <ColorPicker value={lfColor2} onChange={setLfColor2} />
                  </ParameterCard>
                  <ParameterCard label="Color 3">
                    <ColorPicker value={lfColor3} onChange={setLfColor3} />
                  </ParameterCard>
                  <StudioSlider
                    label="Speed"
                    min={0.05}
                    max={2.0}
                    step={0.05}
                    value={lfSpeed}
                    onChange={setLfSpeed}
                  />
                  <StudioSlider
                    label="Streaks"
                    min={1}
                    max={16}
                    step={1}
                    value={lfStreakCount}
                    onChange={setLfStreakCount}
                  />
                  <StudioSlider
                    label="Width"
                    min={0.1}
                    max={5.0}
                    step={0.1}
                    value={lfStreakWidth}
                    onChange={setLfStreakWidth}
                  />
                  <StudioSlider
                    label="Length"
                    min={0.1}
                    max={5.0}
                    step={0.1}
                    value={lfStreakLength}
                    onChange={setLfStreakLength}
                  />
                  <StudioSlider
                    label="Density"
                    min={0.05}
                    max={2.0}
                    step={0.05}
                    value={lfDensity}
                    onChange={setLfDensity}
                  />
                  <StudioSlider
                    label="Glow"
                    min={0.1}
                    max={3.0}
                    step={0.1}
                    value={lfGlow}
                    onChange={setLfGlow}
                  />
                  <StudioSlider
                    label="Twinkle"
                    min={0.0}
                    max={2.0}
                    step={0.1}
                    value={lfTwinkle}
                    onChange={setLfTwinkle}
                  />
                  <StudioSlider
                    label="Zoom"
                    min={0.5}
                    max={8.0}
                    step={0.1}
                    value={lfZoom}
                    onChange={setLfZoom}
                  />
                  <StudioSlider
                    label="Bg Glow"
                    min={0.0}
                    max={2.0}
                    step={0.1}
                    value={lfBackgroundGlow}
                    onChange={setLfBackgroundGlow}
                  />
                </div>
              )}

              {activeBg === 'line-spiral' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG">
                    <ColorPicker value={lsCanvasBg} onChange={setLsCanvasBg} />
                  </ParameterCard>
                  <ParameterCard label="Color 1">
                    <ColorPicker value={lsColor1} onChange={setLsColor1} />
                  </ParameterCard>
                  <ParameterCard label="Color 2">
                    <ColorPicker value={lsColor2} onChange={setLsColor2} />
                  </ParameterCard>
                  <ParameterCard label="Color 3">
                    <ColorPicker value={lsColor3} onChange={setLsColor3} />
                  </ParameterCard>
                  <StudioSlider label="Lines" min={4} max={32} step={1} value={lsLines} onChange={setLsLines} />
                  <StudioSlider label="Layers" min={1} max={4} step={1} value={lsLayers} onChange={setLsLayers} />
                  <StudioSlider label="Twist" min={0} max={6} step={0.1} value={lsTwist} onChange={setLsTwist} />
                  <StudioSlider label="Thickness" min={0.2} max={3} step={0.1} value={lsThickness} onChange={setLsThickness} />
                  <StudioSlider label="Speed" min={0.1} max={3} step={0.1} value={lsSpeed} onChange={setLsSpeed} />
                  <StudioSlider label="Spin" min={-2} max={2} step={0.1} value={lsSpin} onChange={setLsSpin} />
                  <StudioSlider label="Warp" min={0} max={1.5} step={0.05} value={lsWarp} onChange={setLsWarp} />
                  <StudioSlider label="Streaks" min={0} max={1.5} step={0.05} value={lsStreaks} onChange={setLsStreaks} />
                  <StudioSlider label="Glow" min={0} max={2.5} step={0.1} value={lsGlow} onChange={setLsGlow} />
                </div>
              )}

              {activeBg === 'acid-squares' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG">
                    <ColorPicker value={asCanvasBg} onChange={setAsCanvasBg} />
                  </ParameterCard>
                  <ParameterCard label="Color 1">
                    <ColorPicker value={asColor1} onChange={setAsColor1} />
                  </ParameterCard>
                  <ParameterCard label="Color 2">
                    <ColorPicker value={asColor2} onChange={setAsColor2} />
                  </ParameterCard>
                  <ParameterCard label="Color 3">
                    <ColorPicker value={asColor3} onChange={setAsColor3} />
                  </ParameterCard>
                  <StudioSlider label="Tile Size" min={18} max={96} step={2} value={asTileSize} onChange={setAsTileSize} />
                  <StudioSlider label="Gap" min={0.02} max={0.45} step={0.02} value={asGap} onChange={setAsGap} />
                  <StudioSlider label="Roundness" min={0} max={0.9} step={0.05} value={asRoundness} onChange={setAsRoundness} />
                  <StudioSlider label="Bulge" min={0} max={2} step={0.05} value={asBulge} onChange={setAsBulge} />
                  <StudioSlider label="Rotation" min={-45} max={45} step={1} value={asRotation} onChange={setAsRotation} />
                  <StudioSlider label="Gloss" min={0.1} max={2.5} step={0.1} value={asGloss} onChange={setAsGloss} />
                  <StudioSlider label="Wave Scale" min={0.3} max={3} step={0.1} value={asWaveScale} onChange={setAsWaveScale} />
                  <StudioSlider label="Speed" min={0.1} max={2.5} step={0.05} value={asSpeed} onChange={setAsSpeed} />
                </div>
              )}

              {activeBg === 'antigravity' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG">
                    <ColorPicker value={agCanvasBg} onChange={setAgCanvasBg} />
                  </ParameterCard>
                  <ParameterCard label="Color 1">
                    <ColorPicker value={agColor1} onChange={setAgColor1} />
                  </ParameterCard>
                  <ParameterCard label="Color 2">
                    <ColorPicker value={agColor2} onChange={setAgColor2} />
                  </ParameterCard>
                  <ParameterCard label="Color 3">
                    <ColorPicker value={agColor3} onChange={setAgColor3} />
                  </ParameterCard>
                  <StudioSlider label="Count" min={100} max={1000} step={20} value={agCount} onChange={setAgCount} />
                  <StudioSlider label="Size" min={1} max={5} step={0.1} value={agParticleSize} onChange={setAgParticleSize} />
                  <StudioSlider label="Ring Radius" min={40} max={200} step={5} value={agRingRadius} onChange={setAgRingRadius} />
                  <StudioSlider label="Magnet" min={80} max={320} step={10} value={agMagnetRadius} onChange={setAgMagnetRadius} />
                  <StudioSlider label="Strength" min={0.2} max={2.5} step={0.1} value={agFieldStrength} onChange={setAgFieldStrength} />
                  <StudioSlider label="Wave Speed" min={0} max={3} step={0.1} value={agWaveSpeed} onChange={setAgWaveSpeed} />
                  <StudioSlider label="Rotation" min={-2} max={2} step={0.05} value={agRotationSpeed} onChange={setAgRotationSpeed} />
                  <ParameterCard label="Field Mode">
                    <ButtonGroup
                      value={agFieldMode}
                      onValueChange={(v) => v && setAgFieldMode(v as 'attract' | 'repel')}
                      className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2.5 cursor-pointer"
                    >
                      <ButtonGroupItem value="attract">Attract</ButtonGroupItem>
                      <ButtonGroupItem value="repel">Repel</ButtonGroupItem>
                    </ButtonGroup>
                  </ParameterCard>
                  <ParameterCard label="Shape">
                    <ButtonGroup
                      value={agParticleShape}
                      onValueChange={(v) =>
                        v && setAgParticleShape(v as 'capsule' | 'sphere' | 'box' | 'tetrahedron')
                      }
                      className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2 cursor-pointer"
                    >
                      <ButtonGroupItem value="capsule">Cap</ButtonGroupItem>
                      <ButtonGroupItem value="sphere">Dot</ButtonGroupItem>
                      <ButtonGroupItem value="box">Box</ButtonGroupItem>
                      <ButtonGroupItem value="tetrahedron">Tri</ButtonGroupItem>
                    </ButtonGroup>
                  </ParameterCard>
                </div>
              )}

              {activeBg === 'prismatic-burst' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG"><ColorPicker value={pbCanvasBg} onChange={setPbCanvasBg} /></ParameterCard>
                  <ParameterCard label="Color 1"><ColorPicker value={pbColor1} onChange={setPbColor1} /></ParameterCard>
                  <ParameterCard label="Color 2"><ColorPicker value={pbColor2} onChange={setPbColor2} /></ParameterCard>
                  <ParameterCard label="Color 3"><ColorPicker value={pbColor3} onChange={setPbColor3} /></ParameterCard>
                  <StudioSlider label="Intensity" min={0.4} max={2.5} step={0.05} value={pbIntensity} onChange={setPbIntensity} />
                  <StudioSlider label="Speed" min={0.1} max={2.5} step={0.05} value={pbSpeed} onChange={setPbSpeed} />
                  <StudioSlider label="Rays" min={3} max={20} step={1} value={pbRayCount} onChange={setPbRayCount} />
                  <StudioSlider label="Distort" min={0} max={2} step={0.05} value={pbDistort} onChange={setPbDistort} />
                </div>
              )}

              {activeBg === 'aurora' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Sky BG"><ColorPicker value={auCanvasBg} onChange={setAuCanvasBg} /></ParameterCard>
                  <ParameterCard label="Stop 1"><ColorPicker value={auStop1} onChange={setAuStop1} /></ParameterCard>
                  <ParameterCard label="Stop 2"><ColorPicker value={auStop2} onChange={setAuStop2} /></ParameterCard>
                  <ParameterCard label="Stop 3"><ColorPicker value={auStop3} onChange={setAuStop3} /></ParameterCard>
                  <StudioSlider label="Amplitude" min={0.2} max={2} step={0.05} value={auAmplitude} onChange={setAuAmplitude} />
                  <StudioSlider label="Blend" min={0.1} max={1} step={0.05} value={auBlend} onChange={setAuBlend} />
                  <StudioSlider label="Speed" min={0.1} max={2.5} step={0.05} value={auSpeed} onChange={setAuSpeed} />
                </div>
              )}

              {activeBg === 'galaxy' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Space BG"><ColorPicker value={gxCanvasBg} onChange={setGxCanvasBg} /></ParameterCard>
                  <StudioSlider label="Density" min={0.2} max={1.5} step={0.05} value={gxDensity} onChange={setGxDensity} />
                  <StudioSlider label="Speed" min={0.1} max={2.5} step={0.05} value={gxSpeed} onChange={setGxSpeed} />
                  <StudioSlider label="Glow" min={0.2} max={1.5} step={0.05} value={gxGlow} onChange={setGxGlow} />
                  <StudioSlider label="Hue Shift" min={0} max={360} step={5} value={gxHue} onChange={setGxHue} />
                  <StudioSlider label="Saturation" min={0} max={1} step={0.05} value={gxSaturation} onChange={setGxSaturation} />
                  <StudioSlider label="Twinkle" min={0} max={1} step={0.05} value={gxTwinkle} onChange={setGxTwinkle} />
                </div>
              )}

              {activeBg === 'laser-flow' && (
                <div className="space-y-2 pb-6">
                  <ParameterCard label="Canvas BG"><ColorPicker value={laCanvasBg} onChange={setLaCanvasBg} /></ParameterCard>
                  <ParameterCard label="Beam Color"><ColorPicker value={laColor} onChange={setLaColor} /></ParameterCard>
                  <StudioSlider label="Horiz Offset" min={-0.4} max={0.4} step={0.02} value={laHoriz} onChange={setLaHoriz} />
                  <StudioSlider label="Vert Horizon" min={-0.4} max={0.3} step={0.02} value={laVert} onChange={setLaVert} />
                  <StudioSlider label="Beam Width" min={0.3} max={2.2} step={0.05} value={laWidth} onChange={setLaWidth} />
                  <StudioSlider label="Fog" min={0} max={1.8} step={0.05} value={laFog} onChange={setLaFog} />
                  <StudioSlider label="Flow Speed" min={0.1} max={2.5} step={0.05} value={laSpeed} onChange={setLaSpeed} />
                </div>
              )}
            </div>
          </div>

          {/* SIDEBAR FOOTER: Reset and Code Export */}
          <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-100/50 dark:bg-zinc-950/80 flex items-center gap-2 transition-colors duration-200">
            <Button
              onClick={handleReset}
              variant="outline"
              size="sm"
              className="flex items-center justify-center gap-1.5 h-10 px-3 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 hover:bg-zinc-200/80 dark:hover:bg-zinc-900 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 text-xs font-bold rounded-xl flex-1 cursor-pointer transition-all active:scale-95 shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </Button>
            <Button
              onClick={() => setShowCodeModal(true)}
              variant="default"
              size="sm"
              className="flex items-center justify-center gap-1.5 h-10 px-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl flex-1 cursor-pointer transition-all active:scale-95 shadow-md shadow-purple-900/10"
            >
              <Code className="w-3.5 h-3.5" />
              Export
            </Button>
          </div>
        </aside>

        {/* RIGHT AREA: CANVAS PREVIEW WORKSPACE */}
        <main className="flex-1 h-full bg-zinc-100 dark:bg-zinc-950 relative flex items-center justify-center overflow-hidden transition-colors duration-200">
          {/* Main Visual Preview Area */}
          <div
            ref={previewRef}
            className="relative flex-1 h-full items-center justify-center flex overflow-hidden select-none transition-colors duration-300"
            style={{ backgroundColor: activeCanvasBg }}
          >
            {activeBg === 'light-tunnel' && (
              <LightTunnel
                key={`${ltCableColor}-${ltPulseColor}-${ltSpeed}-${ltFlowDirection}-${ltCableCount}-${ltThickness}-${ltWaviness}-${ltPulseSpeed}-${ltPulseLength}-${ltGlow}`}
                cableColor={ltCableColor}
                pulseColor={ltPulseColor}
                speed={ltSpeed}
                flowDirection={ltFlowDirection}
                cableCount={ltCableCount}
                thickness={ltThickness}
                waviness={ltWaviness}
                pulseSpeed={ltPulseSpeed}
                pulseLength={ltPulseLength}
                glow={ltGlow}
              />
            )}
            {activeBg === 'web-threads' && (
              <WebThreads
                key={`${wtColor1}-${wtColor2}-${wtColor3}-${wtSpeed}-${wtThreadCount}-${wtFanMode}-${wtFrequency}-${wtSpread}-${wtThickness}-${wtGlow}`}
                color1={wtColor1}
                color2={wtColor2}
                color3={wtColor3}
                speed={wtSpeed}
                threadCount={wtThreadCount}
                fanMode={wtFanMode}
                frequency={wtFrequency}
                spread={wtSpread}
                thickness={wtThickness}
                glow={wtGlow}
              />
            )}
            {activeBg === 'sliced-waves' && (
              <SlicedWaves
                key={`${swColor1}-${swColor2}-${swColor3}-${swColumns}-${swRows}-${swBarThickness}-${swSpeed}-${swOrientation}-${swTravel}-${swWaveSpread}-${swGlow}-${swSoftness}`}
                color1={swColor1}
                color2={swColor2}
                color3={swColor3}
                columns={swColumns}
                rows={swRows}
                barThickness={swBarThickness}
                speed={swSpeed}
                orientation={swOrientation}
                travel={swTravel}
                waveSpread={swWaveSpread}
                glow={swGlow}
                softness={swSoftness}
              />
            )}
            {activeBg === 'lightfall' && (
              <Lightfall
                key={`${lfCanvasBg}-${lfColor1}-${lfColor2}-${lfColor3}-${lfSpeed}-${lfStreakCount}-${lfStreakWidth}-${lfStreakLength}-${lfDensity}-${lfGlow}-${lfTwinkle}-${lfZoom}-${lfBackgroundGlow}`}
                colors={[lfColor1, lfColor2, lfColor3]}
                backgroundColor={lfCanvasBg}
                speed={lfSpeed}
                streakCount={lfStreakCount}
                streakWidth={lfStreakWidth}
                streakLength={lfStreakLength}
                density={lfDensity}
                glow={lfGlow}
                twinkle={lfTwinkle}
                zoom={lfZoom}
                backgroundGlow={lfBackgroundGlow}
              />
            )}
            {activeBg === 'line-spiral' && (
              <LineSpiral
                colors={[lsColor1, lsColor2, lsColor3]}
                backgroundColor={lsCanvasBg}
                lines={lsLines}
                layers={lsLayers}
                twist={lsTwist}
                thickness={lsThickness}
                speed={lsSpeed}
                spin={lsSpin}
                warp={lsWarp}
                streaks={lsStreaks}
                glow={lsGlow}
              />
            )}
            {activeBg === 'acid-squares' && (
              <AcidSquares
                colors={[asColor1, asColor2, asColor3]}
                backgroundColor={asCanvasBg}
                tileSize={asTileSize}
                gap={asGap}
                roundness={asRoundness}
                bulge={asBulge}
                rotation={asRotation}
                gloss={asGloss}
                waveScale={asWaveScale}
                speed={asSpeed}
              />
            )}
            {activeBg === 'antigravity' && (
              <Antigravity
                colors={[agColor1, agColor2, agColor3]}
                count={agCount}
                particleSize={agParticleSize}
                particleShape={agParticleShape}
                fieldMode={agFieldMode}
                ringRadius={agRingRadius}
                magnetRadius={agMagnetRadius}
                fieldStrength={agFieldStrength}
                waveSpeed={agWaveSpeed}
                rotationSpeed={agRotationSpeed}
                className="bg-transparent"
              />
            )}
            {activeBg === 'prismatic-burst' && (
              <PrismaticBurst
                colors={[pbColor1, pbColor2, pbColor3]}
                backgroundColor={pbCanvasBg}
                intensity={pbIntensity}
                speed={pbSpeed}
                rayCount={pbRayCount}
                distort={pbDistort}
              />
            )}
            {activeBg === 'aurora' && (
              <Aurora
                colorStops={[auStop1, auStop2, auStop3]}
                backgroundColor={auCanvasBg}
                amplitude={auAmplitude}
                blend={auBlend}
                speed={auSpeed}
              />
            )}
            {activeBg === 'galaxy' && (
              <Galaxy
                backgroundColor={gxCanvasBg}
                density={gxDensity}
                speed={gxSpeed}
                glowIntensity={gxGlow}
                hueShift={gxHue}
                saturation={gxSaturation}
                twinkleIntensity={gxTwinkle}
              />
            )}
            {activeBg === 'laser-flow' && (
              <LaserFlow
                color={laColor}
                backgroundColor={laCanvasBg}
                horizontalBeamOffset={laHoriz}
                verticalBeamOffset={laVert}
                beamWidth={laWidth}
                fogIntensity={laFog}
                flowSpeed={laSpeed}
              />
            )}
          </div>

          {/* Floating watermarked label in the top-left */}
          <div className="absolute top-6 left-6 z-10 bg-white/90 dark:bg-zinc-950/80 border border-zinc-200/80 dark:border-zinc-800/80 px-3 py-1.5 rounded-lg select-none shadow-sm transition-colors duration-200">
            <span className="text-[10px] font-extrabold tracking-wider text-zinc-700 dark:text-zinc-400 capitalize">
              {BG_IDS.find((b) => b.id === activeBg)?.name}
            </span>
          </div>

          {/* Floating watermarked label in the bottom-left (Download screenshot controls) */}
          <div className="absolute bottom-6 left-6 z-10 flex gap-2 select-none">
            <Button
              onClick={downloadImage}
              variant="outline"
              size="sm"
              className="flex items-center gap-1.5 h-10 px-3.5 bg-white/90 dark:bg-zinc-950/90 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-350 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-850 dark:text-zinc-300 text-xs font-bold rounded-xl transition-all cursor-pointer active:scale-95 shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              Image
            </Button>
          </div>

          {/* Centered branding demo logo */}
          {showDemoContent && (
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none select-none">
              <span className="text-zinc-900 dark:text-white font-extrabold text-6xl tracking-tight opacity-90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                VibeUIJS
              </span>
            </div>
          )}
        </main>
      </div>
      )}

      {/* ── CODE EXPORT MODAL DIALOG ── */}
      {showCodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950 select-none text-zinc-900 dark:text-white">
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <h3 className="text-xs font-bold tracking-wide uppercase">
                  Export React Code
                </h3>
              </div>
              <Button
                onClick={() => setShowCodeModal(false)}
                variant="ghost"
                size="icon"
                className="w-7 h-7 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white text-zinc-500 dark:text-zinc-400 flex items-center justify-center cursor-pointer transition-all active:scale-95"
              >
                ✕
              </Button>
            </div>

            {/* Modal Body: Highlighted code display */}
            <div className="flex-1 overflow-auto bg-zinc-50 dark:bg-zinc-950 p-6 border-b border-zinc-200 dark:border-zinc-900">
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                <Highlight
                  theme={isDark ? themes.vsDark : themes.vsLight}
                  code={activeCodeString}
                  language="tsx"
                >
                  {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <pre
                      className={cn(
                        'overflow-x-auto p-6 text-xs font-mono leading-relaxed',
                        className
                      )}
                      style={{ ...style, backgroundColor: 'transparent' }}
                    >
                      {tokens.map((line, i) => (
                        <div
                          key={i}
                          {...getLineProps({ line })}
                          className="table-row"
                        >
                          <span className="table-cell select-none text-right pr-4 text-zinc-400 dark:text-zinc-700 w-6 align-top pt-0.5">
                            {i + 1}
                          </span>
                          <span className="table-cell align-top whitespace-pre text-zinc-800 dark:text-zinc-300">
                            {line.map((token, key) => (
                              <span key={key} {...getTokenProps({ token })} />
                            ))}
                          </span>
                        </div>
                      ))}
                    </pre>
                  )}
                </Highlight>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-end gap-2 select-none">
              <Button
                onClick={copyToClipboard}
                variant="default"
                size="sm"
                className="flex items-center justify-center gap-1.5 h-10 px-4 bg-purple-600 hover:bg-purple-500 active:scale-95 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md"
              >
                {copied ? 'Copied!' : 'Copy Code'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
