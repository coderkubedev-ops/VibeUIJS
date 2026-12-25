'use client'

import React from 'react'
import {
  Aurora,
  Badge,
  Button,
  ElectricBorder,
  Galaxy,
  LaserFlow,
  PrismaticBurst,
} from '@vibeuijs/ui'

// ── 1. PRISMATIC BURST DEMOS ──
export function PrismaticBurstPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <PrismaticBurst variant="glass" rayCount={8} intensity={1.25} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          Glass
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <PrismaticBurst variant="glow" rayCount={10} distort={0.85} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-purple-200 backdrop-blur-sm">
          Glow
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <PrismaticBurst variant="retro" rayCount={6} animationType="rotate" />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-foreground bg-background/90 px-2.5 py-1 text-[11px] font-bold text-foreground">
          Retro
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <PrismaticBurst variant="cyberpunk" rayCount={12} speed={1.15} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-emerald-500/60 bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          Cyberpunk
        </div>
      </div>
    </div>
  )
}

export function PrismaticBurstRealWorldDemo() {
  const [prismMode, setPrismMode] = React.useState<'rotate3d' | 'hover'>('rotate3d')

  return (
    <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden bg-[#04030c]">
      <div className="absolute inset-0 z-0">
        <PrismaticBurst
          colors={['#ff007a', '#4d3dff', '#00e5ff']}
          backgroundColor="#04030c"
          animationType={prismMode}
          rayCount={8}
          intensity={1.35}
          distort={0.7}
          clickBurst={true}
        />
      </div>
      <div className="pointer-events-none relative z-10 mx-4 max-w-md rounded-2xl border border-white/15 bg-zinc-950/60 p-6 text-center backdrop-blur-xl shadow-2xl">
        <Badge variant="glass" className="mb-3">
          Move Cursor & Click
        </Badge>
        <h3 className="text-xl font-extrabold tracking-tight text-white">
          Chromatic Light Dispersion
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
          Spectral rays bend dynamically toward your cursor and emit a prism
          shockwave on click.
        </p>
        <div className="pointer-events-auto mt-4 flex items-center justify-center gap-2.5">
          <Button
            size="sm"
            variant={prismMode === 'hover' ? 'glow' : 'default'}
            onClick={() =>
              setPrismMode((m) => (m === 'rotate3d' ? 'hover' : 'rotate3d'))
            }
          >
            {prismMode === 'hover' ? 'Enable 3D Auto' : 'Cursor Track Only'}
          </Button>
          <Button size="sm" variant="glass" asChild>
            <a href="/studio?bg=prismatic-burst">Open Studio</a>
          </Button>
        </div>
      </div>
    </div>
  )
}

// ── 2. AURORA DEMOS ──
export function AuroraPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Aurora variant="glass" amplitude={1.1} blend={0.55} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          Glass
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Aurora variant="glow" amplitude={1.25} speed={1.1} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-purple-200 backdrop-blur-sm">
          Glow
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Aurora variant="retro" amplitude={0.95} blend={0.4} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-foreground bg-background/90 px-2.5 py-1 text-[11px] font-bold text-foreground">
          Retro
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Aurora variant="cyberpunk" amplitude={1.3} speed={1.3} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-emerald-500/60 bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          Cyberpunk
        </div>
      </div>
    </div>
  )
}

export function AuroraRealWorldDemo() {
  const [intense, setIntense] = React.useState(false)

  return (
    <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden bg-[#030712]">
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={
            intense
              ? ['#00f5d4', '#7b2cbf', '#f72585']
              : ['#3A29FF', '#FF94B4', '#FF3232']
          }
          backgroundColor="#030712"
          amplitude={intense ? 1.45 : 1.0}
          blend={0.5}
          speed={intense ? 1.5 : 1.0}
        />
      </div>
      <div className="pointer-events-none relative z-10 mx-4 max-w-md rounded-2xl border border-white/15 bg-zinc-950/55 p-6 text-center backdrop-blur-xl shadow-2xl">
        <Badge variant="glass" className="mb-3">
          Simplex Sky Shader
        </Badge>
        <h3 className="text-xl font-extrabold tracking-tight text-white">
          Atmospheric Northern Lights
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
          Multi-octave simplex curtains drift seamlessly above real content with
          subtle pointer parallax.
        </p>
        <div className="pointer-events-auto mt-4 flex items-center justify-center gap-2.5">
          <Button
            size="sm"
            variant={intense ? 'glow' : 'default'}
            onClick={() => setIntense((prev) => !prev)}
          >
            {intense ? 'Calm Horizon' : 'Solar Storm'}
          </Button>
          <Button size="sm" variant="glass" asChild>
            <a href="/studio?bg=aurora">Open Studio</a>
          </Button>
        </div>
      </div>
    </div>
  )
}

// ── 3. GALAXY DEMOS ──
export function GalaxyPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Galaxy variant="glass" density={1.0} glowIntensity={0.8} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          Glass
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Galaxy variant="glow" density={1.2} twinkleIntensity={0.75} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-purple-200 backdrop-blur-sm">
          Glow
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Galaxy variant="retro" density={0.95} saturation={0.95} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-foreground bg-background/90 px-2.5 py-1 text-[11px] font-bold text-foreground">
          Retro
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Galaxy variant="cyberpunk" density={1.15} speed={1.25} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-emerald-500/60 bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          Cyberpunk
        </div>
      </div>
    </div>
  )
}

export function GalaxyRealWorldDemo() {
  const [repel, setRepel] = React.useState(true)

  return (
    <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden bg-[#02030a]">
      <div className="absolute inset-0 z-0">
        <Galaxy
          backgroundColor="#02030a"
          density={1.1}
          hueShift={210}
          glowIntensity={0.85}
          mouseRepulsion={repel}
          repulsionStrength={1.6}
          clickWarp={true}
        />
      </div>
      <div className="pointer-events-none relative z-10 mx-4 max-w-md rounded-2xl border border-white/15 bg-zinc-950/60 p-6 text-center backdrop-blur-xl shadow-2xl">
        <Badge variant="glass" className="mb-3">
          Click for Warp Jump
        </Badge>
        <h3 className="text-xl font-extrabold tracking-tight text-white">
          Deep Space Starfield
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
          Four parallax star layers twinkle smoothly, bend around cursor
          gravity, and surge into warp speed on click.
        </p>
        <div className="pointer-events-auto mt-4 flex items-center justify-center gap-2.5">
          <Button
            size="sm"
            variant={repel ? 'glow' : 'default'}
            onClick={() => setRepel((prev) => !prev)}
          >
            {repel ? 'Repulsion: On' : 'Repulsion: Off'}
          </Button>
          <Button size="sm" variant="glass" asChild>
            <a href="/studio?bg=galaxy">Open Studio</a>
          </Button>
        </div>
      </div>
    </div>
  )
}

// ── 4. LASER FLOW DEMOS ──
export function LaserFlowPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <LaserFlow variant="glass" verticalBeamOffset={-0.12} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          Glass
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <LaserFlow variant="glow" fogIntensity={1.0} verticalBeamOffset={-0.12} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-purple-200 backdrop-blur-sm">
          Glow
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <LaserFlow variant="retro" beamWidth={1.25} verticalBeamOffset={-0.12} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-foreground bg-background/90 px-2.5 py-1 text-[11px] font-bold text-foreground">
          Retro
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <LaserFlow variant="cyberpunk" flowSpeed={1.3} verticalBeamOffset={-0.12} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-emerald-500/60 bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          Cyberpunk
        </div>
      </div>
    </div>
  )
}

export function LaserFlowRealWorldDemo() {
  const [beamColor, setBeamColor] = React.useState('#ff79c6')

  return (
    <div className="relative flex h-[400px] w-full flex-col justify-end overflow-hidden bg-[#06030f] p-6">
      <div className="absolute inset-0 z-0">
        <LaserFlow
          color={beamColor}
          backgroundColor="#06030f"
          verticalBeamOffset={-0.06}
          beamWidth={1.05}
          fogIntensity={0.95}
        />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-2xl rounded-2xl border border-white/15 bg-zinc-950/75 p-5 backdrop-blur-xl shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Badge variant="glow" className="mb-2">
              Edge Splash Horizon
            </Badge>
            <h3 className="text-lg font-extrabold text-white">
              Concentrated Energy Flow
            </h3>
            <p className="mt-1 text-xs text-zinc-300">
              Position verticalBeamOffset along card tops so light splashes onto
              your content border.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button
              size="sm"
              variant="default"
              onClick={() =>
                setBeamColor((c) => (c === '#ff79c6' ? '#38bdf8' : '#ff79c6'))
              }
            >
              Switch Spectrum
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── 5. ELECTRIC BORDER DEMOS ──
export function ElectricBorderBasicDemo() {
  return (
    <ElectricBorder
      variant="default"
      color="#7df9ff"
      chaos={0.45}
      speed={1.0}
      className="w-full max-w-sm border border-border/40 bg-zinc-950 p-6 text-white"
    >
      <div className="space-y-2">
        <span className="inline-block rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
          High Voltage
        </span>
        <h3 className="text-lg font-bold tracking-tight">Electric Border Card</h3>
        <p className="text-xs leading-relaxed text-zinc-300">
          Dynamic plasma arcs crackle smoothly along the rounded perimeter and
          surge brighter near your cursor.
        </p>
      </div>
    </ElectricBorder>
  )
}

export function ElectricBorderPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <ElectricBorder variant="glass" className="p-5">
        <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
          Glass
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Frosted ice cyan lightning silhouette.
        </p>
      </ElectricBorder>
      <ElectricBorder variant="glow" className="p-5">
        <div className="text-xs font-bold uppercase tracking-wider text-purple-400">
          Glow
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Violet plasma aura with ambient bloom.
        </p>
      </ElectricBorder>
      <ElectricBorder variant="retro" className="p-5">
        <div className="text-xs font-bold uppercase tracking-wider text-amber-500">
          Retro
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Crisp cornered brutalist amber charge.
        </p>
      </ElectricBorder>
      <ElectricBorder variant="cyberpunk" className="p-5">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
          Cyberpunk
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Matrix emerald perimeter current.
        </p>
      </ElectricBorder>
    </div>
  )
}

export function ElectricBorderRealWorldDemo() {
  const [overdrive, setOverdrive] = React.useState(false)

  return (
    <ElectricBorder
      variant={overdrive ? 'glow' : 'glass'}
      color={overdrive ? '#f472b6' : '#38bdf8'}
      chaos={overdrive ? 0.8 : 0.4}
      speed={overdrive ? 1.8 : 1.0}
      thickness={overdrive ? 2.5 : 2}
      className="w-full max-w-md border border-border/60 p-6"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Badge variant={overdrive ? 'glow' : 'glass'}>
            {overdrive ? 'Overdrive Active' : 'Nominal Load'}
          </Badge>
          <span className="font-mono text-xs text-muted-foreground">
            {overdrive ? '2.4 kV' : '1.1 kV'}
          </span>
        </div>
        <h3 className="text-lg font-extrabold text-foreground">
          Pro Compute Node
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Hover along any edge to trigger localized plasma surges, or toggle
          Overdrive to amplify arc chaos and frequency.
        </p>
        <div className="pt-1 flex gap-2">
          <Button
            size="sm"
            variant={overdrive ? 'glow' : 'default'}
            onClick={() => setOverdrive((v) => !v)}
          >
            {overdrive ? 'Stabilize Voltage' : 'Boost Voltage'}
          </Button>
        </div>
      </div>
    </ElectricBorder>
  )
}
