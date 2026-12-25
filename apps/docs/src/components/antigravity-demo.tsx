'use client'

import React from 'react'
import { Antigravity, Badge, Button } from '@vibeuijs/ui'

export function AntigravityPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Antigravity variant="glass" count={260} ringRadius={72} magnetRadius={140} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-background/75 px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur-sm border border-border/60">
          Glass
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Antigravity variant="glow" count={280} particleShape="sphere" ringRadius={70} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-purple-200 backdrop-blur-sm">
          Glow
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Antigravity variant="retro" count={240} particleShape="box" ringRadius={68} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-foreground bg-background/90 px-2.5 py-1 text-[11px] font-bold text-foreground">
          Retro
        </div>
      </div>
      <div className="relative h-52 w-full rounded-xl overflow-hidden border border-border">
        <Antigravity variant="cyberpunk" count={280} particleShape="tetrahedron" ringRadius={72} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 border border-emerald-500/60 bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          Cyberpunk
        </div>
      </div>
    </div>
  )
}

export function AntigravityRealWorldDemo() {
  const [repelMode, setRepelMode] = React.useState(false)

  return (
    <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <Antigravity
          colors={['#2C64ED', '#F84240', '#FFD200', '#16A34A']}
          count={420}
          particleShape="capsule"
          fieldMode={repelMode ? 'repel' : 'attract'}
          colorMode="conic"
          ringRadius={115}
          magnetRadius={185}
          clickBurst={true}
        />
      </div>

      <div className="pointer-events-none relative z-10 mx-4 max-w-md rounded-2xl border border-border/80 bg-card/80 p-6 text-center backdrop-blur-xl shadow-xl">
        <Badge variant="glass" className="mb-3">
          Move Cursor & Click
        </Badge>
        <h3 className="text-xl font-extrabold tracking-tight text-foreground">
          Orbital Magnetic Field
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Capsules align toward the focal ring under cursor magnetism. Switch
          between Attract and Repel or click anywhere for a radial burst.
        </p>
        <div className="pointer-events-auto mt-4 flex items-center justify-center gap-2.5">
          <Button
            size="sm"
            variant={repelMode ? 'destructive' : 'default'}
            onClick={() => setRepelMode((prev) => !prev)}
          >
            {repelMode ? 'Mode: Repel' : 'Mode: Attract'}
          </Button>
          <Button size="sm" variant="outline" asChild>
            <a href="/studio?bg=antigravity">Open Studio</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
