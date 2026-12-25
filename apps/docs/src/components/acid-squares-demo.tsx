'use client'

import React from 'react'
import { AcidSquares, Badge, Button } from '@vibeuijs/ui'

export function AcidSquaresPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <AcidSquares variant="glass" tileSize={38} gap={0.14} gloss={1.3} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          Glass
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <AcidSquares variant="glow" tileSize={42} bulge={1.1} gloss={1.5} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-purple-200 backdrop-blur-sm">
          Glow
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <AcidSquares variant="retro" tileSize={40} rotation={8} gap={0.18} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-foreground bg-background/90 px-2.5 py-1 text-[11px] font-bold text-foreground">
          Retro
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <AcidSquares variant="cyberpunk" tileSize={34} waveScale={1.4} lightSplit={1.3} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-emerald-500/60 bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          Cyberpunk
        </div>
      </div>
    </div>
  )
}

export function AcidSquaresRealWorldDemo() {
  const [rotated, setRotated] = React.useState(false)

  return (
    <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden bg-[#07060d]">
      <div className="absolute inset-0 z-0">
        <AcidSquares
          colors={
            rotated
              ? ['#22d3ee', '#818cf8', '#f472b6']
              : ['#38bdf8', '#a855f7', '#ec4899']
          }
          backgroundColor="#07060d"
          tileSize={44}
          gap={0.14}
          roundness={0.28}
          bulge={0.95}
          gloss={1.35}
          rotation={rotated ? 18 : 0}
          waveScale={1.15}
          clickPulse={true}
          mouseInteraction={true}
        />
      </div>

      <div className="pointer-events-none relative z-10 mx-4 max-w-md rounded-2xl border border-white/15 bg-zinc-950/60 p-6 text-center backdrop-blur-xl shadow-2xl">
        <Badge
          variant="glow"
          className="mb-3 border-fuchsia-400/30 bg-fuchsia-500/15 text-fuchsia-200"
        >
          Click Tiles to Ripple
        </Badge>
        <h3 className="text-xl font-extrabold tracking-tight text-white">
          Glossy 3D Tile Matrix
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
          Procedural rounded squares illuminated by drifting specular lights.
          Hover to tilt nearby tiles or click anywhere for a shockwave pulse.
        </p>
        <div className="pointer-events-auto mt-4 flex items-center justify-center gap-2.5">
          <Button
            size="sm"
            variant={rotated ? 'glow' : 'default'}
            onClick={() => setRotated((prev) => !prev)}
          >
            {rotated ? 'Reset Grid Angle' : 'Tilt Matrix 18deg'}
          </Button>
          <Button size="sm" variant="glass" asChild>
            <a href="/studio?bg=acid-squares">Open Studio</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
