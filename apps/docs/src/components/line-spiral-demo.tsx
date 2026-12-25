'use client'

import React from 'react'
import { Badge, Button, LineSpiral } from '@vibeuijs/ui'

export function LineSpiralPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <LineSpiral variant="glass" lines={12} layers={3} twist={2.2} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          Glass
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <LineSpiral variant="glow" lines={16} layers={3} twist={2.8} glow={1.5} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-purple-200 backdrop-blur-sm">
          Glow
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <LineSpiral variant="retro" lines={10} layers={2} twist={1.8} warp={0.5} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-foreground bg-background/90 px-2.5 py-1 text-[11px] font-bold text-foreground">
          Retro
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <LineSpiral variant="cyberpunk" lines={18} layers={4} twist={3.2} streaks={1.0} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-emerald-500/60 bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          Cyberpunk
        </div>
      </div>
    </div>
  )
}

export function LineSpiralRealWorldDemo() {
  const [hyperdrive, setHyperdrive] = React.useState(false)

  return (
    <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden bg-[#030712]">
      <div className="absolute inset-0 z-0">
        <LineSpiral
          colors={
            hyperdrive
              ? ['#ecfeff', '#38bdf8', '#818cf8']
              : ['#f2f5ff', '#7fb2ff', '#2f6bff']
          }
          backgroundColor="#030712"
          lines={hyperdrive ? 20 : 14}
          layers={hyperdrive ? 4 : 3}
          twist={hyperdrive ? 3.4 : 2.4}
          speed={hyperdrive ? 2.1 : 1.0}
          spin={hyperdrive ? 0.85 : 0.4}
          glow={hyperdrive ? 1.65 : 1.25}
          mouseInteraction={true}
          clickBurst={true}
        />
      </div>

      <div className="pointer-events-none relative z-10 mx-4 max-w-md rounded-2xl border border-white/15 bg-zinc-950/55 p-6 text-center backdrop-blur-xl shadow-2xl">
        <Badge
          variant="glass"
          className="mb-3 border-sky-400/30 bg-sky-500/15 text-sky-200"
        >
          Click Anywhere to Pulse
        </Badge>
        <h3 className="text-xl font-extrabold tracking-tight text-white">
          Endless Tunnel Telemetry
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
          Move your cursor to illuminate nearby spiral ribbons or click the
          canvas to trigger a high-energy light wave down all depth layers.
        </p>
        <div className="pointer-events-auto mt-4 flex items-center justify-center gap-2.5">
          <Button
            size="sm"
            variant={hyperdrive ? 'glow' : 'default'}
            onClick={() => setHyperdrive((prev) => !prev)}
          >
            {hyperdrive ? 'Cruise Speed' : 'Engage Hyperdrive'}
          </Button>
          <Button size="sm" variant="glass" asChild>
            <a href="/studio?bg=line-spiral">Open Studio</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
