'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { cn } from '../lib/utils'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { Highlight, themes } from 'prism-react-renderer'
import { useTheme } from 'next-themes'
import * as SliderPrimitive from '@radix-ui/react-slider'
import {
  LightTunnel,
  WebThreads,
  SlicedWaves,
  Scanner,
  Lightfall,
  LineSpiral,
  AcidSquares,
  Antigravity,
  PrismaticBurst,
  Aurora,
  Galaxy,
  LaserFlow,
  Switch,
  Button,
  ButtonGroup,
  ButtonGroupItem,
} from '@vibeuijs/ui'

// Reusable card element for parameter rows (used for non-slider elements like switches and color pickers)
export const PlaygroundParameterCard = ({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) => (
  <div className="flex items-center justify-between gap-3 px-3.5 py-1.5 rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-zinc-900/30 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-white/10 shadow-sm dark:shadow-none transition-all select-none w-full min-h-[46px]">
    <span className="text-[11px] font-bold text-zinc-800 dark:text-zinc-300 tracking-wide truncate max-w-[120px]">
      {label}
    </span>
    <div className="flex items-center justify-end flex-1 min-w-0 font-semibold text-xs">
      {children}
    </div>
  </div>
)

// Reusable Color picker widget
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

export const PlaygroundColorPicker = ({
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
    <div className="relative flex items-center gap-1.5 border border-zinc-200 dark:border-white/5 bg-zinc-100 dark:bg-zinc-950/60 hover:border-zinc-300 dark:hover:border-white/20 text-zinc-800 dark:text-zinc-300 rounded-lg px-2 py-1 transition-all shrink-0 cursor-pointer">
      <div
        className="w-3.5 h-3.5 rounded border border-white/10 shrink-0"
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

// Premium Dial Slider Widget using the entire card box as the track (Theme-aware, matching VibeUIJS dial)
export const DialSlider = ({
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
        className="group/slider relative flex items-center justify-between px-3.5 py-1.5 rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-zinc-900/30 hover:bg-zinc-50 hover:border-zinc-300 dark:hover:bg-zinc-900/50 dark:hover:border-white/10 shadow-sm dark:shadow-none transition-all select-none w-full min-h-[46px] cursor-pointer overflow-hidden outline-none"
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

interface CustomizerWrapperProps {
  code: string | ((showDemoContent: boolean) => string)
  preview: React.ReactNode
  canvasBg: string
  bgId?: string
  children: React.ReactNode
}

export function CustomizerWrapper({
  code,
  preview,
  canvasBg,
  bgId,
  children,
}: CustomizerWrapperProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [tab, setTab] = useState<'preview' | 'code'>('preview')
  const [copied, setCopied] = useState(false)
  const [showDemoContent, setShowDemoContent] = useState(true)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted ? resolvedTheme === 'dark' : true

  const activeCode = typeof code === 'function' ? code(showDemoContent) : code

  const copyToClipboard = () => {
    navigator.clipboard.writeText(activeCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const CopyIcon = Copy as any
  const CheckIcon = Check as any

  return (
    <div className="group relative my-6 flex flex-col space-y-2">
      {/* Tabs Switcher and Copy Button */}
      <div className="flex items-center justify-between border-b border-border pb-2">
        <div className="flex items-center gap-4 text-sm font-medium">
          <button
            onClick={() => setTab('preview')}
            className={cn(
              'border-b-2 px-1 pb-1 transition-all cursor-pointer font-semibold text-sm',
              tab === 'preview'
                ? 'border-primary text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            Preview
          </button>
          <button
            onClick={() => setTab('code')}
            className={cn(
              'border-b-2 px-1 pb-1 transition-all cursor-pointer font-semibold text-sm',
              tab === 'code'
                ? 'border-primary text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            Code
          </button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-8 px-3 text-[10.5px] font-bold rounded-lg cursor-pointer no-underline hover:no-underline text-foreground"
          >
            <a
              href={bgId ? `/studio?bg=${bgId}` : '/studio'}
              target="_blank"
              rel="noreferrer"
              className="no-underline hover:no-underline flex items-center text-foreground"
            >
              Open Studio
              <ExternalLink className="w-3.5 h-3.5 ml-1.5 shrink-0 text-purple-600 dark:text-purple-400" />
            </a>
          </Button>

          {tab === 'code' && (
            <Button
              onClick={copyToClipboard}
              variant="outline"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground cursor-pointer rounded-md"
              title="Copy code"
            >
              {copied ? (
                <CheckIcon className="h-4 w-4 text-emerald-500" />
              ) : (
                <CopyIcon className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="relative rounded-lg border shadow-sm overflow-hidden border-zinc-200 dark:border-border bg-white dark:bg-zinc-950 transition-colors duration-200">
        {tab === 'preview' && (
          <div className="flex flex-col">
            {/* Visual Canvas Block (Uses dynamic canvasBg style) */}
            <div
              className="relative h-[400px] w-full items-center justify-center overflow-hidden flex select-none transition-colors duration-300"
              style={{ backgroundColor: canvasBg }}
            >
              <div className="absolute inset-0 z-0">{preview}</div>
              {showDemoContent && (
                <div className="relative z-10 text-zinc-900 dark:text-white font-extrabold text-2xl tracking-tight select-none opacity-90 drop-shadow-md">
                  VibeUIJS
                </div>
              )}
            </div>

            {/* Sandbox Panel Grid Header with Demo Content Toggle Switch */}
            <div className="p-6 pb-2 flex items-center justify-between border-t border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-zinc-950/40 transition-colors duration-200">
              <div className="flex items-center gap-3">
                <h3 className="text-sm font-bold tracking-wide uppercase text-zinc-900 dark:text-white leading-none m-0 pt-1">
                  Sandbox
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 select-none">
                  Demo Content
                </span>
                <Switch
                  checked={showDemoContent}
                  onCheckedChange={setShowDemoContent}
                />
              </div>
            </div>

            {/* Customizer Panel Options Grid */}
            <div className="p-6 pt-2 bg-zinc-50 dark:bg-zinc-950/40 transition-colors duration-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {children}
              </div>
            </div>
          </div>
        )}

        {tab === 'code' && (
          <div className="relative overflow-hidden bg-zinc-950">
            <Highlight
              theme={isDark ? themes.vsDark : themes.vsLight}
              code={activeCode}
              language="tsx"
            >
              {({ className, style, tokens, getLineProps, getTokenProps }) => (
                <pre
                  className={cn(
                    'overflow-x-auto p-5 text-sm font-mono leading-relaxed',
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
                      <span
                        className={cn(
                          'table-cell select-none text-right pr-4 text-xs w-6 align-top pt-0.5',
                          isDark ? 'text-zinc-600' : 'text-zinc-400'
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="table-cell align-top whitespace-pre">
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
        )}
      </div>
    </div>
  )
}

// ── 1. LIGHT TUNNEL CUSTOMIZER ──
export function LightTunnelCustomizer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const [canvasBg, setCanvasBg] = useState('#120f17')
  const [cableColor, setCableColor] = useState('#8b5cf6')
  const [pulseColor, setPulseColor] = useState('#c084fc')
  const [speed, setSpeed] = useState(0.15)
  const [flowDirection, setFlowDirection] = useState<'outward' | 'inward'>(
    'outward'
  )

  // Auto transition defaults between light and dark themes
  useEffect(() => {
    if (!mounted) return
    if (resolvedTheme === 'light') {
      if (canvasBg === '#120f17') setCanvasBg('#ffffff')
      if (cableColor === '#8b5cf6') setCableColor('#4f46e5')
      if (pulseColor === '#c084fc') setPulseColor('#06b6d4')
    } else {
      if (canvasBg === '#ffffff') setCanvasBg('#120f17')
      if (cableColor === '#4f46e5') setCableColor('#8b5cf6')
      if (pulseColor === '#06b6d4') setPulseColor('#c084fc')
    }
  }, [resolvedTheme, mounted])

  const code = (showDemo: boolean) => `import { LightTunnel } from '@/components/ui/light-tunnel'

export default function LightTunnelDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <LightTunnel
          cableColor="${cableColor}"
          pulseColor="${pulseColor}"
          speed={${speed}}
          flowDirection="${flowDirection}"
        />
      </div>
      ${
        showDemo
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="light-tunnel"
      code={code}
      preview={
        <LightTunnel
          key={`${cableColor}-${pulseColor}-${speed}-${flowDirection}`}
          cableColor={cableColor}
          pulseColor={pulseColor}
          speed={speed}
          flowDirection={flowDirection}
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Cable">
        <PlaygroundColorPicker value={cableColor} onChange={setCableColor} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Pulse">
        <PlaygroundColorPicker value={pulseColor} onChange={setPulseColor} />
      </PlaygroundParameterCard>
      <DialSlider
        label="Speed"
        min={0.01}
        max={0.5}
        step={0.01}
        value={speed}
        onChange={setSpeed}
      />
      <PlaygroundParameterCard label="Dir">
        <ButtonGroup
          value={flowDirection}
          onValueChange={(val) => setFlowDirection(val as any)}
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
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 2. WEB THREADS CUSTOMIZER ──
export function WebThreadsCustomizer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const [canvasBg, setCanvasBg] = useState('#120f17')
  const [color1, setColor1] = useState('#5227FF')
  const [color2, setColor2] = useState('#FF9FFC')
  const [speed, setSpeed] = useState(0.2)
  const [threadCount, setThreadCount] = useState(6)
  const [fanMode, setFanMode] = useState<'center' | 'left' | 'right'>('center')

  // Auto transition defaults between light and dark themes
  useEffect(() => {
    if (!mounted) return
    if (resolvedTheme === 'light') {
      if (canvasBg === '#120f17') setCanvasBg('#ffffff')
      if (color1 === '#5227FF') setColor1('#3b82f6')
      if (color2 === '#FF9FFC') setColor2('#8b5cf6')
    } else {
      if (canvasBg === '#ffffff') setCanvasBg('#120f17')
      if (color1 === '#3b82f6') setColor1('#5227FF')
      if (color2 === '#8b5cf6') setColor2('#FF9FFC')
    }
  }, [resolvedTheme, mounted])

  const code = (showDemo: boolean) => `import { WebThreads } from '@/components/ui/web-threads'

export default function WebThreadsDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <WebThreads
          color1="${color1}"
          color2="${color2}"
          speed={${speed}}
          threadCount={${threadCount}}
          fanMode="${fanMode}"
        />
      </div>
      ${
        showDemo
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="web-threads"
      code={code}
      preview={
        <WebThreads
          key={`${color1}-${color2}-${speed}-${threadCount}-${fanMode}`}
          color1={color1}
          color2={color2}
          speed={speed}
          threadCount={threadCount}
          fanMode={fanMode}
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 1">
        <PlaygroundColorPicker value={color1} onChange={setColor1} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 2">
        <PlaygroundColorPicker value={color2} onChange={setColor2} />
      </PlaygroundParameterCard>
      <DialSlider
        label="Speed"
        min={0.01}
        max={1.0}
        step={0.01}
        value={speed}
        onChange={setSpeed}
      />
      <DialSlider
        label="Count"
        min={1}
        max={10}
        step={1}
        value={threadCount}
        onChange={setThreadCount}
      />
      <PlaygroundParameterCard label="Fan">
        <ButtonGroup
          value={fanMode}
          onValueChange={(val) => setFanMode(val as any)}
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
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 3. SLICED WAVES CUSTOMIZER ──
export function SlicedWavesCustomizer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const [canvasBg, setCanvasBg] = useState('#120f17')
  const [color1, setColor1] = useState('#FF9FFC')
  const [color2, setColor2] = useState('#5227FF')
  const [color3, setColor3] = useState('#B497CF')
  const [columns, setColumns] = useState(14)
  const [rows, setRows] = useState(8)
  const [barThickness, setBarThickness] = useState(0.1)
  const [speed, setSpeed] = useState(0.35)
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>(
    'horizontal'
  )

  // Auto transition defaults between light and dark themes
  useEffect(() => {
    if (!mounted) return
    if (resolvedTheme === 'light') {
      if (canvasBg === '#120f17') setCanvasBg('#ffffff')
      if (color1 === '#FF9FFC') setColor1('#4f46e5')
      if (color2 === '#5227FF') setColor2('#06b6d4')
      if (color3 === '#B497CF') setColor3('#10b981')
    } else {
      if (canvasBg === '#ffffff') setCanvasBg('#120f17')
      if (color1 === '#4f46e5') setColor1('#FF9FFC')
      if (color2 === '#06b6d4') setColor2('#5227FF')
      if (color3 === '#10b981') setColor3('#B497CF')
    }
  }, [resolvedTheme, mounted])

  const code = (showDemo: boolean) => `import { SlicedWaves } from '@/components/ui/sliced-waves'

export default function SlicedWavesDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <SlicedWaves
          color1="${color1}"
          color2="${color2}"
          color3="${color3}"
          columns={${columns}}
          rows={${rows}}
          barThickness={${barThickness}}
          speed={${speed}}
          orientation="${orientation}"
        />
      </div>
      ${
        showDemo
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="sliced-waves"
      code={code}
      preview={
        <SlicedWaves
          key={`${color1}-${color2}-${color3}-${columns}-${rows}-${barThickness}-${speed}-${orientation}`}
          color1={color1}
          color2={color2}
          color3={color3}
          columns={columns}
          rows={rows}
          barThickness={barThickness}
          speed={speed}
          orientation={orientation}
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 1">
        <PlaygroundColorPicker value={color1} onChange={setColor1} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 2">
        <PlaygroundColorPicker value={color2} onChange={setColor2} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 3">
        <PlaygroundColorPicker value={color3} onChange={setColor3} />
      </PlaygroundParameterCard>
      <DialSlider
        label="Columns"
        min={1}
        max={30}
        step={1}
        value={columns}
        onChange={setColumns}
      />
      <DialSlider
        label="Rows"
        min={1}
        max={30}
        step={1}
        value={rows}
        onChange={setRows}
      />
      <DialSlider
        label="Thickness"
        min={0.01}
        max={0.5}
        step={0.01}
        value={barThickness}
        onChange={setBarThickness}
      />
      <DialSlider
        label="Speed"
        min={0.01}
        max={1.5}
        step={0.01}
        value={speed}
        onChange={setSpeed}
      />
      <PlaygroundParameterCard label="Dir">
        <ButtonGroup
          value={orientation}
          onValueChange={(val) => setOrientation(val as any)}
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
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 4. SCANNER CUSTOMIZER ──
export function ScannerCustomizer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const [canvasBg, setCanvasBg] = useState('#120f17')
  const [color1, setColor1] = useState('#5227FF')
  const [color2, setColor2] = useState('#FF9FFC')
  const [color3, setColor3] = useState('#FFFFFF')
  const [speed, setSpeed] = useState(0.5)
  const [sweepSpeed, setSweepSpeed] = useState(0.25)
  const [sweepWidth, setSweepWidth] = useState(1.6)
  const [sweepFalloff, setSweepFalloff] = useState(6)
  const [bandDensity, setBandDensity] = useState(11)
  const [lineSharpness, setLineSharpness] = useState(5.5)
  const [scanDirection, setScanDirection] = useState<
    'vertical' | 'horizontal' | 'diagonal'
  >('vertical')

  // Auto transition defaults between light and dark themes
  useEffect(() => {
    if (!mounted) return
    if (resolvedTheme === 'light') {
      if (canvasBg === '#120f17') setCanvasBg('#ffffff')
      if (color1 === '#5227FF') setColor1('#4f46e5')
      if (color2 === '#FF9FFC') setColor2('#ef4444')
      if (color3 === '#FFFFFF') setColor3('#000000')
    } else {
      if (canvasBg === '#ffffff') setCanvasBg('#120f17')
      if (color1 === '#4f46e5') setColor1('#5227FF')
      if (color2 === '#ef4444') setColor2('#FF9FFC')
      if (color3 === '#000000') setColor3('#FFFFFF')
    }
  }, [resolvedTheme, mounted])

  const code = (showDemo: boolean) => `import { Scanner } from '@/components/ui/scanner'

export default function ScannerDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden border border-white/10"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Scanner
          color1="${color1}"
          color2="${color2}"
          color3="${color3}"
          speed={${speed}}
          sweepSpeed={${sweepSpeed}}
          sweepWidth={${sweepWidth}}
          sweepFalloff={${sweepFalloff}}
          bandDensity={${bandDensity}}
          lineSharpness={${lineSharpness}}
          scanDirection="${scanDirection}"
        />
      </div>
      ${
        showDemo
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="scanner"
      code={code}
      preview={
        <Scanner
          key={`${color1}-${color2}-${color3}-${speed}-${sweepSpeed}-${sweepWidth}-${sweepFalloff}-${bandDensity}-${lineSharpness}-${scanDirection}`}
          color1={color1}
          color2={color2}
          color3={color3}
          speed={speed}
          sweepSpeed={sweepSpeed}
          sweepWidth={sweepWidth}
          sweepFalloff={sweepFalloff}
          bandDensity={bandDensity}
          lineSharpness={lineSharpness}
          scanDirection={scanDirection}
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 1">
        <PlaygroundColorPicker value={color1} onChange={setColor1} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 2">
        <PlaygroundColorPicker value={color2} onChange={setColor2} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 3">
        <PlaygroundColorPicker value={color3} onChange={setColor3} />
      </PlaygroundParameterCard>
      <DialSlider
        label="Noise"
        min={0.01}
        max={2.0}
        step={0.01}
        value={speed}
        onChange={setSpeed}
      />
      <DialSlider
        label="Sweep"
        min={0.01}
        max={1.0}
        step={0.01}
        value={sweepSpeed}
        onChange={setSweepSpeed}
      />
      <DialSlider
        label="Width"
        min={0.1}
        max={3.0}
        step={0.1}
        value={sweepWidth}
        onChange={setSweepWidth}
      />
      <DialSlider
        label="Falloff"
        min={1}
        max={12}
        step={1}
        value={sweepFalloff}
        onChange={setSweepFalloff}
      />
      <DialSlider
        label="Density"
        min={1}
        max={30}
        step={1}
        value={bandDensity}
        onChange={setBandDensity}
      />
      <DialSlider
        label="Sharpness"
        min={0.5}
        max={15}
        step={0.5}
        value={lineSharpness}
        onChange={setLineSharpness}
      />
      <PlaygroundParameterCard label="Dir">
        <ButtonGroup
          value={scanDirection}
          onValueChange={(val) => setScanDirection(val as any)}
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
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 5. LIGHTFALL CUSTOMIZER ──
export function LightfallCustomizer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const [canvasBg, setCanvasBg] = useState('#080515')
  const [color1, setColor1] = useState('#A6C8FF')
  const [color2, setColor2] = useState('#5227FF')
  const [color3, setColor3] = useState('#FF9FFC')
  
  const [speed, setSpeed] = useState(0.4)
  const [streakCount, setStreakCount] = useState(3)
  const [streakWidth, setStreakWidth] = useState(1.5)
  const [streakLength, setStreakLength] = useState(1.2)
  const [density, setDensity] = useState(0.5)
  const [glow, setGlow] = useState(1.2)
  const [twinkle, setTwinkle] = useState(1.0)
  const [zoom, setZoom] = useState(3.5)
  const [backgroundGlow, setBackgroundGlow] = useState(0.6)

  // Auto transition defaults between light and dark themes
  useEffect(() => {
    if (!mounted) return
    if (resolvedTheme === 'light') {
      if (canvasBg === '#080515') setCanvasBg('#fcfcfd')
      if (color1 === '#A6C8FF') setColor1('#2563eb')
      if (color2 === '#5227FF') setColor2('#7c3aed')
      if (color3 === '#FF9FFC') setColor3('#db2777')
    } else {
      if (canvasBg === '#fcfcfd') setCanvasBg('#080515')
      if (color1 === '#2563eb') setColor1('#A6C8FF')
      if (color2 === '#7c3aed') setColor2('#5227FF')
      if (color3 === '#db2777') setColor3('#FF9FFC')
    }
  }, [resolvedTheme, mounted])

  const code = (showDemo: boolean) => `import { Lightfall } from '@/components/ui/lightfall'

export default function LightfallDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Lightfall
          colors={['${color1}', '${color2}', '${color3}']}
          backgroundColor="${canvasBg}"
          speed={${speed}}
          streakCount={${streakCount}}
          streakWidth={${streakWidth}}
          streakLength={${streakLength}}
          density={${density}}
          glow={${glow}}
          twinkle={${twinkle}}
          zoom={${zoom}}
          backgroundGlow={${backgroundGlow}}
        />
      </div>
      ${
        showDemo
          ? `<div className="relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="lightfall"
      code={code}
      preview={
        <Lightfall
          key={`${canvasBg}-${color1}-${color2}-${color3}-${speed}-${streakCount}-${streakWidth}-${streakLength}-${density}-${glow}-${twinkle}-${zoom}-${backgroundGlow}`}
          colors={[color1, color2, color3]}
          backgroundColor={canvasBg}
          speed={speed}
          streakCount={streakCount}
          streakWidth={streakWidth}
          streakLength={streakLength}
          density={density}
          glow={glow}
          twinkle={twinkle}
          zoom={zoom}
          backgroundGlow={backgroundGlow}
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 1">
        <PlaygroundColorPicker value={color1} onChange={setColor1} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 2">
        <PlaygroundColorPicker value={color2} onChange={setColor2} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 3">
        <PlaygroundColorPicker value={color3} onChange={setColor3} />
      </PlaygroundParameterCard>
      <DialSlider
        label="Speed"
        min={0.05}
        max={2.0}
        step={0.05}
        value={speed}
        onChange={setSpeed}
      />
      <DialSlider
        label="Streaks"
        min={1}
        max={16}
        step={1}
        value={streakCount}
        onChange={setStreakCount}
      />
      <DialSlider
        label="Width"
        min={0.1}
        max={5.0}
        step={0.1}
        value={streakWidth}
        onChange={setStreakWidth}
      />
      <DialSlider
        label="Length"
        min={0.1}
        max={5.0}
        step={0.1}
        value={streakLength}
        onChange={setStreakLength}
      />
      <DialSlider
        label="Density"
        min={0.05}
        max={2.0}
        step={0.05}
        value={density}
        onChange={setDensity}
      />
      <DialSlider
        label="Glow"
        min={0.1}
        max={3.0}
        step={0.1}
        value={glow}
        onChange={setGlow}
      />
      <DialSlider
        label="Twinkle"
        min={0.0}
        max={2.0}
        step={0.1}
        value={twinkle}
        onChange={setTwinkle}
      />
      <DialSlider
        label="Zoom"
        min={0.5}
        max={8.0}
        step={0.1}
        value={zoom}
        onChange={setZoom}
      />
      <DialSlider
        label="Bg Glow"
        min={0.0}
        max={2.0}
        step={0.1}
        value={backgroundGlow}
        onChange={setBackgroundGlow}
      />
    </CustomizerWrapper>
  )
}

// ── 6. LINE SPIRAL CUSTOMIZER ──
export function LineSpiralCustomizer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const [canvasBg, setCanvasBg] = useState('#030712')
  const [color1, setColor1] = useState('#f2f5ff')
  const [color2, setColor2] = useState('#7fb2ff')
  const [color3, setColor3] = useState('#2f6bff')

  const [lines, setLines] = useState(14)
  const [layers, setLayers] = useState(3)
  const [twist, setTwist] = useState(2.4)
  const [thickness, setThickness] = useState(1.0)
  const [speed, setSpeed] = useState(1.0)
  const [spin, setSpin] = useState(0.4)
  const [warp, setWarp] = useState(0.35)
  const [streaks, setStreaks] = useState(0.75)
  const [colorSpread, setColorSpread] = useState(1.0)
  const [colorSpeed, setColorSpeed] = useState(0.4)
  const [glow, setGlow] = useState(1.2)
  const [blur, setBlur] = useState(0.25)
  const [brightness, setBrightness] = useState(1.0)
  const [grain, setGrain] = useState(false)
  const [clickBurst, setClickBurst] = useState(true)
  const [mouseInteraction, setMouseInteraction] = useState(true)

  useEffect(() => {
    if (!mounted) return
    if (resolvedTheme === 'light') {
      if (canvasBg === '#030712') setCanvasBg('#f8fafc')
      if (color1 === '#f2f5ff') setColor1('#1d4ed8')
      if (color2 === '#7fb2ff') setColor2('#3b82f6')
      if (color3 === '#2f6bff') setColor3('#60a5fa')
    } else {
      if (canvasBg === '#f8fafc') setCanvasBg('#030712')
      if (color1 === '#1d4ed8') setColor1('#f2f5ff')
      if (color2 === '#3b82f6') setColor2('#7fb2ff')
      if (color3 === '#60a5fa') setColor3('#2f6bff')
    }
  }, [resolvedTheme, mounted])

  const code = (showDemo: boolean) => `import { LineSpiral } from '@/components/ui/line-spiral'

export default function LineSpiralDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <LineSpiral
          colors={['${color1}', '${color2}', '${color3}']}
          backgroundColor="${canvasBg}"
          lines={${lines}}
          layers={${layers}}
          twist={${twist}}
          thickness={${thickness}}
          speed={${speed}}
          spin={${spin}}
          warp={${warp}}
          streaks={${streaks}}
          colorSpread={${colorSpread}}
          colorSpeed={${colorSpeed}}
          glow={${glow}}
          blur={${blur}}
          brightness={${brightness}}
          grain={${grain}}
          clickBurst={${clickBurst}}
          mouseInteraction={${mouseInteraction}}
        />
      </div>
      ${
        showDemo
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="line-spiral"
      code={code}
      preview={
        <LineSpiral
          colors={[color1, color2, color3]}
          backgroundColor={canvasBg}
          lines={lines}
          layers={layers}
          twist={twist}
          thickness={thickness}
          speed={speed}
          spin={spin}
          warp={warp}
          streaks={streaks}
          colorSpread={colorSpread}
          colorSpeed={colorSpeed}
          glow={glow}
          blur={blur}
          brightness={brightness}
          grain={grain}
          clickBurst={clickBurst}
          mouseInteraction={mouseInteraction}
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 1">
        <PlaygroundColorPicker value={color1} onChange={setColor1} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 2">
        <PlaygroundColorPicker value={color2} onChange={setColor2} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 3">
        <PlaygroundColorPicker value={color3} onChange={setColor3} />
      </PlaygroundParameterCard>
      <DialSlider
        label="Lines"
        min={4}
        max={32}
        step={1}
        value={lines}
        onChange={setLines}
      />
      <DialSlider
        label="Layers"
        min={1}
        max={4}
        step={1}
        value={layers}
        onChange={setLayers}
      />
      <DialSlider
        label="Twist"
        min={0.0}
        max={6.0}
        step={0.1}
        value={twist}
        onChange={setTwist}
      />
      <DialSlider
        label="Thickness"
        min={0.2}
        max={3.0}
        step={0.1}
        value={thickness}
        onChange={setThickness}
      />
      <DialSlider
        label="Speed"
        min={0.1}
        max={3.0}
        step={0.1}
        value={speed}
        onChange={setSpeed}
      />
      <DialSlider
        label="Spin"
        min={-2.0}
        max={2.0}
        step={0.1}
        value={spin}
        onChange={setSpin}
      />
      <DialSlider
        label="Warp"
        min={0.0}
        max={1.5}
        step={0.05}
        value={warp}
        onChange={setWarp}
      />
      <DialSlider
        label="Streaks"
        min={0.0}
        max={1.5}
        step={0.05}
        value={streaks}
        onChange={setStreaks}
      />
      <DialSlider
        label="Color Spread"
        min={0.2}
        max={3.0}
        step={0.1}
        value={colorSpread}
        onChange={setColorSpread}
      />
      <DialSlider
        label="Color Speed"
        min={0.0}
        max={2.0}
        step={0.1}
        value={colorSpeed}
        onChange={setColorSpeed}
      />
      <DialSlider
        label="Glow"
        min={0.0}
        max={2.5}
        step={0.1}
        value={glow}
        onChange={setGlow}
      />
      <DialSlider
        label="Blur"
        min={0.0}
        max={1.0}
        step={0.05}
        value={blur}
        onChange={setBlur}
      />
      <DialSlider
        label="Brightness"
        min={0.3}
        max={2.0}
        step={0.05}
        value={brightness}
        onChange={setBrightness}
      />
      <PlaygroundParameterCard label="Grain">
        <Switch checked={grain} onCheckedChange={setGrain} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Click Burst">
        <Switch checked={clickBurst} onCheckedChange={setClickBurst} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Mouse Hover">
        <Switch
          checked={mouseInteraction}
          onCheckedChange={setMouseInteraction}
        />
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 7. ACID SQUARES CUSTOMIZER ──
export function AcidSquaresCustomizer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const [canvasBg, setCanvasBg] = useState('#07060d')
  const [color1, setColor1] = useState('#38bdf8')
  const [color2, setColor2] = useState('#a855f7')
  const [color3, setColor3] = useState('#ec4899')

  const [tileSize, setTileSize] = useState(42)
  const [gap, setGap] = useState(0.14)
  const [roundness, setRoundness] = useState(0.28)
  const [softness, setSoftness] = useState(0.25)
  const [bulge, setBulge] = useState(0.85)
  const [rotation, setRotation] = useState(0)
  const [gloss, setGloss] = useState(1.2)
  const [waveScale, setWaveScale] = useState(1.1)
  const [speed, setSpeed] = useState(0.85)
  const [lightSplit, setLightSplit] = useState(1.0)
  const [introAnimation, setIntroAnimation] = useState(true)
  const [grain, setGrain] = useState(false)
  const [clickPulse, setClickPulse] = useState(true)

  useEffect(() => {
    if (!mounted) return
    if (resolvedTheme === 'light') {
      if (canvasBg === '#07060d') setCanvasBg('#f8fafc')
      if (color1 === '#38bdf8') setColor1('#0284c7')
      if (color2 === '#a855f7') setColor2('#7c3aed')
      if (color3 === '#ec4899') setColor3('#db2777')
    } else {
      if (canvasBg === '#f8fafc') setCanvasBg('#07060d')
      if (color1 === '#0284c7') setColor1('#38bdf8')
      if (color2 === '#7c3aed') setColor2('#a855f7')
      if (color3 === '#db2777') setColor3('#ec4899')
    }
  }, [resolvedTheme, mounted])

  const code = (showDemo: boolean) => `import { AcidSquares } from '@/components/ui/acid-squares'

export default function AcidSquaresDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <AcidSquares
          colors={['${color1}', '${color2}', '${color3}']}
          backgroundColor="${canvasBg}"
          tileSize={${tileSize}}
          gap={${gap}}
          roundness={${roundness}}
          softness={${softness}}
          bulge={${bulge}}
          rotation={${rotation}}
          gloss={${gloss}}
          waveScale={${waveScale}}
          speed={${speed}}
          lightSplit={${lightSplit}}
          introAnimation={${introAnimation}}
          grain={${grain}}
          clickPulse={${clickPulse}}
        />
      </div>
      ${
        showDemo
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="acid-squares"
      code={code}
      preview={
        <AcidSquares
          colors={[color1, color2, color3]}
          backgroundColor={canvasBg}
          tileSize={tileSize}
          gap={gap}
          roundness={roundness}
          softness={softness}
          bulge={bulge}
          rotation={rotation}
          gloss={gloss}
          waveScale={waveScale}
          speed={speed}
          lightSplit={lightSplit}
          introAnimation={introAnimation}
          grain={grain}
          clickPulse={clickPulse}
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 1">
        <PlaygroundColorPicker value={color1} onChange={setColor1} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 2">
        <PlaygroundColorPicker value={color2} onChange={setColor2} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 3">
        <PlaygroundColorPicker value={color3} onChange={setColor3} />
      </PlaygroundParameterCard>
      <DialSlider
        label="Tile Size"
        min={18}
        max={96}
        step={2}
        value={tileSize}
        onChange={setTileSize}
      />
      <DialSlider
        label="Gap"
        min={0.02}
        max={0.45}
        step={0.02}
        value={gap}
        onChange={setGap}
      />
      <DialSlider
        label="Roundness"
        min={0.0}
        max={0.9}
        step={0.05}
        value={roundness}
        onChange={setRoundness}
      />
      <DialSlider
        label="Softness"
        min={0.0}
        max={1.0}
        step={0.05}
        value={softness}
        onChange={setSoftness}
      />
      <DialSlider
        label="Bulge"
        min={0.0}
        max={2.0}
        step={0.05}
        value={bulge}
        onChange={setBulge}
      />
      <DialSlider
        label="Rotation"
        min={-45}
        max={45}
        step={1}
        value={rotation}
        onChange={setRotation}
      />
      <DialSlider
        label="Gloss"
        min={0.1}
        max={2.5}
        step={0.1}
        value={gloss}
        onChange={setGloss}
      />
      <DialSlider
        label="Wave Scale"
        min={0.3}
        max={3.0}
        step={0.1}
        value={waveScale}
        onChange={setWaveScale}
      />
      <DialSlider
        label="Speed"
        min={0.1}
        max={2.5}
        step={0.05}
        value={speed}
        onChange={setSpeed}
      />
      <DialSlider
        label="Light Split"
        min={0.0}
        max={2.5}
        step={0.1}
        value={lightSplit}
        onChange={setLightSplit}
      />
      <PlaygroundParameterCard label="Intro Wave">
        <Switch checked={introAnimation} onCheckedChange={setIntroAnimation} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Grain">
        <Switch checked={grain} onCheckedChange={setGrain} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Click Pulse">
        <Switch checked={clickPulse} onCheckedChange={setClickPulse} />
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 8. ANTIGRAVITY CUSTOMIZER ──
export function AntigravityCustomizer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const [canvasBg, setCanvasBg] = useState('#09090b')
  const [color1, setColor1] = useState('#2C64ED')
  const [color2, setColor2] = useState('#F84240')
  const [color3, setColor3] = useState('#FFD200')

  const [count, setCount] = useState(420)
  const [particleSize, setParticleSize] = useState(2.2)
  const [particleShape, setParticleShape] = useState<
    'capsule' | 'sphere' | 'box' | 'tetrahedron'
  >('capsule')
  const [fieldMode, setFieldMode] = useState<'attract' | 'repel'>('attract')
  const [colorMode, setColorMode] = useState<
    'conic' | 'flow' | 'radial' | 'random'
  >('conic')
  const [magnetRadius, setMagnetRadius] = useState(180)
  const [ringRadius, setRingRadius] = useState(110)
  const [fieldStrength, setFieldStrength] = useState(1.0)
  const [waveSpeed, setWaveSpeed] = useState(1.0)
  const [rotationSpeed, setRotationSpeed] = useState(0.55)
  const [colorSpeed, setColorSpeed] = useState(0.6)
  const [depthFactor, setDepthFactor] = useState(1.0)
  const [clickBurst, setClickBurst] = useState(true)

  useEffect(() => {
    if (!mounted) return
    if (resolvedTheme === 'light') {
      if (canvasBg === '#09090b') setCanvasBg('#fafafa')
    } else {
      if (canvasBg === '#fafafa') setCanvasBg('#09090b')
    }
  }, [resolvedTheme, mounted])

  const code = (showDemo: boolean) => `import { Antigravity } from '@/components/ui/antigravity'

export default function AntigravityDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Antigravity
          colors={['${color1}', '${color2}', '${color3}']}
          colorMode="${colorMode}"
          colorSpeed={${colorSpeed}}
          count={${count}}
          particleSize={${particleSize}}
          particleShape="${particleShape}"
          fieldMode="${fieldMode}"
          magnetRadius={${magnetRadius}}
          ringRadius={${ringRadius}}
          fieldStrength={${fieldStrength}}
          waveSpeed={${waveSpeed}}
          rotationSpeed={${rotationSpeed}}
          depthFactor={${depthFactor}}
          clickBurst={${clickBurst}}
        />
      </div>
      ${
        showDemo
          ? `<div className="pointer-events-none relative z-10 text-zinc-900 dark:text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="antigravity"
      code={code}
      preview={
        <Antigravity
          colors={[color1, color2, color3]}
          colorMode={colorMode}
          colorSpeed={colorSpeed}
          count={count}
          particleSize={particleSize}
          particleShape={particleShape}
          fieldMode={fieldMode}
          magnetRadius={magnetRadius}
          ringRadius={ringRadius}
          fieldStrength={fieldStrength}
          waveSpeed={waveSpeed}
          rotationSpeed={rotationSpeed}
          depthFactor={depthFactor}
          clickBurst={clickBurst}
          className="bg-transparent"
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 1">
        <PlaygroundColorPicker value={color1} onChange={setColor1} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 2">
        <PlaygroundColorPicker value={color2} onChange={setColor2} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 3">
        <PlaygroundColorPicker value={color3} onChange={setColor3} />
      </PlaygroundParameterCard>
      <DialSlider
        label="Count"
        min={100}
        max={1000}
        step={20}
        value={count}
        onChange={setCount}
      />
      <DialSlider
        label="Size"
        min={1.0}
        max={5.0}
        step={0.1}
        value={particleSize}
        onChange={setParticleSize}
      />
      <DialSlider
        label="Ring Radius"
        min={40}
        max={200}
        step={5}
        value={ringRadius}
        onChange={setRingRadius}
      />
      <DialSlider
        label="Magnet"
        min={80}
        max={320}
        step={10}
        value={magnetRadius}
        onChange={setMagnetRadius}
      />
      <DialSlider
        label="Strength"
        min={0.2}
        max={2.5}
        step={0.1}
        value={fieldStrength}
        onChange={setFieldStrength}
      />
      <DialSlider
        label="Wave Speed"
        min={0.0}
        max={3.0}
        step={0.1}
        value={waveSpeed}
        onChange={setWaveSpeed}
      />
      <DialSlider
        label="Rotation"
        min={-2.0}
        max={2.0}
        step={0.05}
        value={rotationSpeed}
        onChange={setRotationSpeed}
      />
      <DialSlider
        label="Color Speed"
        min={0.0}
        max={2.0}
        step={0.1}
        value={colorSpeed}
        onChange={setColorSpeed}
      />
      <DialSlider
        label="Depth"
        min={0.0}
        max={1.5}
        step={0.1}
        value={depthFactor}
        onChange={setDepthFactor}
      />
      <PlaygroundParameterCard label="Field Mode">
        <ButtonGroup
          value={fieldMode}
          onValueChange={(v) => v && setFieldMode(v as 'attract' | 'repel')}
          className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2.5 cursor-pointer"
        >
          <ButtonGroupItem value="attract">Attract</ButtonGroupItem>
          <ButtonGroupItem value="repel">Repel</ButtonGroupItem>
        </ButtonGroup>
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Shape">
        <ButtonGroup
          value={particleShape}
          onValueChange={(v) =>
            v &&
            setParticleShape(
              v as 'capsule' | 'sphere' | 'box' | 'tetrahedron',
            )
          }
          className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2 cursor-pointer"
        >
          <ButtonGroupItem value="capsule">Cap</ButtonGroupItem>
          <ButtonGroupItem value="sphere">Dot</ButtonGroupItem>
          <ButtonGroupItem value="box">Box</ButtonGroupItem>
          <ButtonGroupItem value="tetrahedron">Tri</ButtonGroupItem>
        </ButtonGroup>
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color Mode">
        <ButtonGroup
          value={colorMode}
          onValueChange={(v) =>
            v &&
            setColorMode(v as 'conic' | 'flow' | 'radial' | 'random')
          }
          className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2 cursor-pointer"
        >
          <ButtonGroupItem value="conic">Conic</ButtonGroupItem>
          <ButtonGroupItem value="flow">Flow</ButtonGroupItem>
          <ButtonGroupItem value="radial">Radial</ButtonGroupItem>
        </ButtonGroup>
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Click Burst">
        <Switch checked={clickBurst} onCheckedChange={setClickBurst} />
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 9. PRISMATIC BURST CUSTOMIZER ──
export function PrismaticBurstCustomizer() {
  const [canvasBg, setCanvasBg] = useState('#04030c')
  const [color1, setColor1] = useState('#ff007a')
  const [color2, setColor2] = useState('#4d3dff')
  const [color3, setColor3] = useState('#00e5ff')
  const [intensity, setIntensity] = useState(1.35)
  const [speed, setSpeed] = useState(0.8)
  const [rayCount, setRayCount] = useState(8)
  const [distort, setDistort] = useState(0.65)
  const [animationType, setAnimationType] = useState<'rotate' | 'rotate3d' | 'hover'>('rotate3d')
  const [clickBurst, setClickBurst] = useState(true)

  const code = (showDemo: boolean) => `import { PrismaticBurst } from '@/components/ui/prismatic-burst'

export default function PrismaticBurstDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <PrismaticBurst
          colors={['${color1}', '${color2}', '${color3}']}
          backgroundColor="${canvasBg}"
          intensity={${intensity}}
          speed={${speed}}
          rayCount={${rayCount}}
          distort={${distort}}
          animationType="${animationType}"
          clickBurst={${clickBurst}}
        />
      </div>
      ${
        showDemo
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="prismatic-burst"
      code={code}
      preview={
        <PrismaticBurst
          colors={[color1, color2, color3]}
          backgroundColor={canvasBg}
          intensity={intensity}
          speed={speed}
          rayCount={rayCount}
          distort={distort}
          animationType={animationType}
          clickBurst={clickBurst}
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 1">
        <PlaygroundColorPicker value={color1} onChange={setColor1} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 2">
        <PlaygroundColorPicker value={color2} onChange={setColor2} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Color 3">
        <PlaygroundColorPicker value={color3} onChange={setColor3} />
      </PlaygroundParameterCard>
      <DialSlider label="Intensity" min={0.4} max={2.5} step={0.05} value={intensity} onChange={setIntensity} />
      <DialSlider label="Speed" min={0.1} max={2.5} step={0.05} value={speed} onChange={setSpeed} />
      <DialSlider label="Rays" min={3} max={20} step={1} value={rayCount} onChange={setRayCount} />
      <DialSlider label="Distort" min={0.0} max={2.0} step={0.05} value={distort} onChange={setDistort} />
      <PlaygroundParameterCard label="Motion Mode">
        <ButtonGroup
          value={animationType}
          onValueChange={(v) => v && setAnimationType(v as 'rotate' | 'rotate3d' | 'hover')}
          className="h-7 p-0.5 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/5 rounded-lg [&_button]:!h-6 [&_button]:!text-[10px] [&_button]:!px-2 cursor-pointer"
        >
          <ButtonGroupItem value="rotate">Rot</ButtonGroupItem>
          <ButtonGroupItem value="rotate3d">3D</ButtonGroupItem>
          <ButtonGroupItem value="hover">Hover</ButtonGroupItem>
        </ButtonGroup>
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Click Burst">
        <Switch checked={clickBurst} onCheckedChange={setClickBurst} />
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 10. AURORA CUSTOMIZER ──
export function AuroraCustomizer() {
  const [canvasBg, setCanvasBg] = useState('#030712')
  const [stop1, setStop1] = useState('#3A29FF')
  const [stop2, setStop2] = useState('#FF94B4')
  const [stop3, setStop3] = useState('#FF3232')
  const [amplitude, setAmplitude] = useState(1.0)
  const [blend, setBlend] = useState(0.5)
  const [speed, setSpeed] = useState(1.0)
  const [mouseInteraction, setMouseInteraction] = useState(true)

  const code = (showDemo: boolean) => `import { Aurora } from '@/components/ui/aurora'

export default function AuroraDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={['${stop1}', '${stop2}', '${stop3}']}
          backgroundColor="${canvasBg}"
          amplitude={${amplitude}}
          blend={${blend}}
          speed={${speed}}
          mouseInteraction={${mouseInteraction}}
        />
      </div>
      ${
        showDemo
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="aurora"
      code={code}
      preview={
        <Aurora
          colorStops={[stop1, stop2, stop3]}
          backgroundColor={canvasBg}
          amplitude={amplitude}
          blend={blend}
          speed={speed}
          mouseInteraction={mouseInteraction}
        />
      }
    >
      <PlaygroundParameterCard label="Sky BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Stop 1">
        <PlaygroundColorPicker value={stop1} onChange={setStop1} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Stop 2">
        <PlaygroundColorPicker value={stop2} onChange={setStop2} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Stop 3">
        <PlaygroundColorPicker value={stop3} onChange={setStop3} />
      </PlaygroundParameterCard>
      <DialSlider label="Amplitude" min={0.2} max={2.0} step={0.05} value={amplitude} onChange={setAmplitude} />
      <DialSlider label="Blend" min={0.1} max={1.0} step={0.05} value={blend} onChange={setBlend} />
      <DialSlider label="Speed" min={0.1} max={2.5} step={0.05} value={speed} onChange={setSpeed} />
      <PlaygroundParameterCard label="Mouse Parallax">
        <Switch checked={mouseInteraction} onCheckedChange={setMouseInteraction} />
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 11. GALAXY CUSTOMIZER ──
export function GalaxyCustomizer() {
  const [canvasBg, setCanvasBg] = useState('#02030a')
  const [density, setDensity] = useState(1.0)
  const [speed, setSpeed] = useState(1.0)
  const [glowIntensity, setGlowIntensity] = useState(0.75)
  const [saturation, setSaturation] = useState(0.75)
  const [hueShift, setHueShift] = useState(140)
  const [rotationSpeed, setRotationSpeed] = useState(0.6)
  const [twinkleIntensity, setTwinkleIntensity] = useState(0.55)
  const [mouseRepulsion, setMouseRepulsion] = useState(true)
  const [clickWarp, setClickWarp] = useState(true)

  const code = (showDemo: boolean) => `import { Galaxy } from '@/components/ui/galaxy'

export default function GalaxyDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <Galaxy
          backgroundColor="${canvasBg}"
          density={${density}}
          speed={${speed}}
          glowIntensity={${glowIntensity}}
          saturation={${saturation}}
          hueShift={${hueShift}}
          rotationSpeed={${rotationSpeed}}
          twinkleIntensity={${twinkleIntensity}}
          mouseRepulsion={${mouseRepulsion}}
          clickWarp={${clickWarp}}
        />
      </div>
      ${
        showDemo
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="galaxy"
      code={code}
      preview={
        <Galaxy
          backgroundColor={canvasBg}
          density={density}
          speed={speed}
          glowIntensity={glowIntensity}
          saturation={saturation}
          hueShift={hueShift}
          rotationSpeed={rotationSpeed}
          twinkleIntensity={twinkleIntensity}
          mouseRepulsion={mouseRepulsion}
          clickWarp={clickWarp}
        />
      }
    >
      <PlaygroundParameterCard label="Space BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <DialSlider label="Density" min={0.2} max={1.5} step={0.05} value={density} onChange={setDensity} />
      <DialSlider label="Speed" min={0.1} max={2.5} step={0.05} value={speed} onChange={setSpeed} />
      <DialSlider label="Glow" min={0.2} max={1.5} step={0.05} value={glowIntensity} onChange={setGlowIntensity} />
      <DialSlider label="Saturation" min={0.0} max={1.0} step={0.05} value={saturation} onChange={setSaturation} />
      <DialSlider label="Hue Shift" min={0} max={360} step={5} value={hueShift} onChange={setHueShift} />
      <DialSlider label="Rotation" min={-2.0} max={2.0} step={0.05} value={rotationSpeed} onChange={setRotationSpeed} />
      <DialSlider label="Twinkle" min={0.0} max={1.0} step={0.05} value={twinkleIntensity} onChange={setTwinkleIntensity} />
      <PlaygroundParameterCard label="Repulsion">
        <Switch checked={mouseRepulsion} onCheckedChange={setMouseRepulsion} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Click Warp">
        <Switch checked={clickWarp} onCheckedChange={setClickWarp} />
      </PlaygroundParameterCard>
    </CustomizerWrapper>
  )
}

// ── 12. LASER FLOW CUSTOMIZER ──
export function LaserFlowCustomizer() {
  const [canvasBg, setCanvasBg] = useState('#06030f')
  const [beamColor, setBeamColor] = useState('#ff79c6')
  const [horizontalBeamOffset, setHorizontalBeamOffset] = useState(0.0)
  const [verticalBeamOffset, setVerticalBeamOffset] = useState(-0.1)
  const [beamWidth, setBeamWidth] = useState(1.0)
  const [fogIntensity, setFogIntensity] = useState(0.85)
  const [flowSpeed, setFlowSpeed] = useState(1.0)
  const [wiggleStrength, setWiggleStrength] = useState(0.7)
  const [dustStrength, setDustStrength] = useState(0.75)

  const code = (showDemo: boolean) => `import { LaserFlow } from '@/components/ui/laser-flow'

export default function LaserFlowDemo() {
  return (
    <div
      className="relative w-full h-[400px] flex items-center justify-center rounded-xl overflow-hidden"
      style={{ backgroundColor: '${canvasBg}' }}
    >
      <div className="absolute inset-0 z-0">
        <LaserFlow
          color="${beamColor}"
          backgroundColor="${canvasBg}"
          horizontalBeamOffset={${horizontalBeamOffset}}
          verticalBeamOffset={${verticalBeamOffset}}
          beamWidth={${beamWidth}}
          fogIntensity={${fogIntensity}}
          flowSpeed={${flowSpeed}}
          wiggleStrength={${wiggleStrength}}
          dustStrength={${dustStrength}}
        />
      </div>
      ${
        showDemo
          ? `<div className="pointer-events-none relative z-10 text-white font-extrabold text-xl">
        VibeUIJS
      </div>`
          : ''
      }
    </div>
  )
}`

  return (
    <CustomizerWrapper
      canvasBg={canvasBg}
      bgId="laser-flow"
      code={code}
      preview={
        <LaserFlow
          color={beamColor}
          backgroundColor={canvasBg}
          horizontalBeamOffset={horizontalBeamOffset}
          verticalBeamOffset={verticalBeamOffset}
          beamWidth={beamWidth}
          fogIntensity={fogIntensity}
          flowSpeed={flowSpeed}
          wiggleStrength={wiggleStrength}
          dustStrength={dustStrength}
        />
      }
    >
      <PlaygroundParameterCard label="Canvas BG">
        <PlaygroundColorPicker value={canvasBg} onChange={setCanvasBg} />
      </PlaygroundParameterCard>
      <PlaygroundParameterCard label="Beam Color">
        <PlaygroundColorPicker value={beamColor} onChange={setBeamColor} />
      </PlaygroundParameterCard>
      <DialSlider label="Horiz Offset" min={-0.4} max={0.4} step={0.02} value={horizontalBeamOffset} onChange={setHorizontalBeamOffset} />
      <DialSlider label="Vert Horizon" min={-0.4} max={0.3} step={0.02} value={verticalBeamOffset} onChange={setVerticalBeamOffset} />
      <DialSlider label="Beam Width" min={0.3} max={2.2} step={0.05} value={beamWidth} onChange={setBeamWidth} />
      <DialSlider label="Fog" min={0.0} max={1.8} step={0.05} value={fogIntensity} onChange={setFogIntensity} />
      <DialSlider label="Flow Speed" min={0.1} max={2.5} step={0.05} value={flowSpeed} onChange={setFlowSpeed} />
      <DialSlider label="Wiggle" min={0.0} max={1.5} step={0.05} value={wiggleStrength} onChange={setWiggleStrength} />
      <DialSlider label="Dust" min={0.0} max={1.5} step={0.05} value={dustStrength} onChange={setDustStrength} />
    </CustomizerWrapper>
  )
}

