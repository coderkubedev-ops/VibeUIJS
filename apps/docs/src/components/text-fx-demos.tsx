'use client'

import React from 'react'
import {
  Badge,
  Button,
  CurvedLoop,
  DecryptedText,
  FuzzyText,
  TrueFocus,
  VariableProximity,
} from '@vibeuijs/ui'

// ── 1. CURVED LOOP ──
export function CurvedLoopBasicDemo() {
  return (
    <div className="flex w-full items-center justify-center py-8 overflow-hidden">
      <CurvedLoop
        marqueeText="VibeUIJS Design System"
        speed={1.6}
        curveAmount={180}
        interactive={true}
      />
    </div>
  )
}

export function CurvedLoopPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="rounded-xl border border-border bg-card p-4 overflow-hidden">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">Glass</span>
        <CurvedLoop variant="glass" marqueeText="VibeUIJS Glass" curveAmount={150} speed={1.2} />
      </div>
      <div className="rounded-xl border border-border bg-zinc-950 p-4 overflow-hidden">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">Glow</span>
        <CurvedLoop variant="glow" marqueeText="VibeUIJS Glow" curveAmount={-140} speed={1.4} />
      </div>
      <div className="rounded-none border-2 border-foreground bg-background p-4 overflow-hidden">
        <span className="text-[10px] font-bold uppercase tracking-wider text-foreground">Retro</span>
        <CurvedLoop variant="retro" marqueeText="VIBEUIJS RETRO" curveAmount={120} speed={1.5} />
      </div>
      <div className="rounded-none border border-emerald-500/50 bg-[#020c08] p-4 overflow-hidden">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">Cyberpunk</span>
        <CurvedLoop variant="cyberpunk" marqueeText="VIBEUIJS_NET" curveAmount={-130} speed={1.8} />
      </div>
    </div>
  )
}

export function CurvedLoopRealWorldDemo() {
  const [dir, setDir] = React.useState<'left' | 'right'>('left')
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 py-8 overflow-hidden">
      <CurvedLoop
        marqueeText="Drag to Steer • VibeUIJS Motion"
        variant="glow"
        curveAmount={dir === 'left' ? 190 : -190}
        direction={dir}
        speed={1.8}
      />
      <div className="flex items-center gap-3">
        <Badge variant="glass">Interactive SVG Path</Badge>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setDir((d) => (d === 'left' ? 'right' : 'left'))}
        >
          Flip Curve ({dir})
        </Button>
      </div>
    </div>
  )
}

// ── 2. FUZZY TEXT ──
export function FuzzyTextBasicDemo() {
  return (
    <div className="flex w-full items-center justify-center py-8 bg-zinc-950 rounded-xl">
      <FuzzyText baseIntensity={0.2} hoverIntensity={0.75} rgbSplit={true}>
        VibeUIJS
      </FuzzyText>
    </div>
  )
}

export function FuzzyTextPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-slate-950 p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">Glass</span>
        <FuzzyText variant="glass" fontSize={36} baseIntensity={0.14} hoverIntensity={0.55}>
          ICE
        </FuzzyText>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-[#0b0419] p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">Glow</span>
        <FuzzyText variant="glow" fontSize={36} baseIntensity={0.2} hoverIntensity={0.65}>
          PULSE
        </FuzzyText>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-none border-2 border-foreground bg-[#120a04] p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Retro</span>
        <FuzzyText variant="retro" fontSize={36} baseIntensity={0.22} hoverIntensity={0.7}>
          VHS
        </FuzzyText>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-none border border-emerald-500/50 bg-[#020c08] p-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">Cyberpunk</span>
        <FuzzyText variant="cyberpunk" fontSize={36} baseIntensity={0.24} hoverIntensity={0.8}>
          404
        </FuzzyText>
      </div>
    </div>
  )
}

export function FuzzyTextRealWorldDemo() {
  const [highFuzz, setHighFuzz] = React.useState(false)
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 rounded-xl bg-zinc-950 p-8 text-center">
      <FuzzyText
        variant={highFuzz ? 'cyberpunk' : 'glow'}
        fontSize={64}
        baseIntensity={highFuzz ? 0.55 : 0.18}
        hoverIntensity={0.85}
      >
        404
      </FuzzyText>
      <p className="max-w-sm text-xs text-zinc-400">
        Hover over the signal text to spike scanline displacement, or toggle
        signal interference below.
      </p>
      <Button
        size="sm"
        variant={highFuzz ? 'glow' : 'glass'}
        onClick={() => setHighFuzz((v) => !v)}
      >
        {highFuzz ? 'Stabilize Signal' : 'Boost Static'}
      </Button>
    </div>
  )
}

// ── 3. TRUE FOCUS ──
export function TrueFocusBasicDemo() {
  return (
    <div className="flex w-full items-center justify-center py-10">
      <TrueFocus
        sentence="VibeUIJS True Focus"
        blurAmount={5}
        animationDuration={0.45}
        pauseBetweenAnimations={1.1}
      />
    </div>
  )
}

export function TrueFocusPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">Glass</span>
        <TrueFocus variant="glass" sentence="Craft Clear" className="[&>span]:text-2xl" />
      </div>
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-zinc-950 p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">Glow</span>
        <TrueFocus variant="glow" sentence="Ship Fast" className="[&>span]:text-2xl" />
      </div>
      <div className="flex flex-col items-center justify-center gap-3 rounded-none border-2 border-foreground bg-background p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-foreground">Retro</span>
        <TrueFocus variant="retro" sentence="BOLD UI" className="[&>span]:text-2xl" />
      </div>
      <div className="flex flex-col items-center justify-center gap-3 rounded-none border border-emerald-500/50 bg-[#020c08] p-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">Cyberpunk</span>
        <TrueFocus variant="cyberpunk" sentence="SYNC NODE" className="[&>span]:text-2xl" />
      </div>
    </div>
  )
}

export function TrueFocusRealWorldDemo() {
  const [manual, setManual] = React.useState(false)
  return (
    <div className="flex w-full flex-col items-center justify-center gap-5 py-8">
      <TrueFocus
        sentence="Design Build Deploy"
        manualMode={manual}
        variant="glass"
        blurAmount={6}
      />
      <div className="flex items-center gap-2.5">
        <Badge variant="glass">{manual ? 'Hover Words' : 'Auto Focus'}</Badge>
        <Button size="sm" variant="outline" onClick={() => setManual((m) => !m)}>
          Switch to {manual ? 'Auto Cycle' : 'Manual Hover'}
        </Button>
      </div>
    </div>
  )
}

// ── 4. VARIABLE PROXIMITY ──
export function VariableProximityBasicDemo() {
  return (
    <div className="flex w-full items-center justify-center py-10">
      <VariableProximity
        label="Hover VibeUIJS"
        radius={130}
        falloff="gaussian"
        minWeight={350}
        maxWeight={900}
      />
    </div>
  )
}

export function VariableProximityPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">Glass</span>
        <VariableProximity variant="glass" label="Frosted" className="text-3xl" />
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-zinc-950 p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">Glow</span>
        <VariableProximity variant="glow" label="Radiant" className="text-3xl" />
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-none border-2 border-foreground bg-background p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-foreground">Retro</span>
        <VariableProximity variant="retro" label="BRUTAL" className="text-3xl" />
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-none border border-emerald-500/50 bg-[#020c08] p-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">Cyberpunk</span>
        <VariableProximity variant="cyberpunk" label="MATRIX" className="text-3xl" />
      </div>
    </div>
  )
}

export function VariableProximityRealWorldDemo() {
  const [falloff, setFalloff] = React.useState<'gaussian' | 'linear' | 'exponential'>('gaussian')
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 py-8 text-center">
      <VariableProximity
        label="Fluid Typography"
        variant="glow"
        falloff={falloff}
        radius={150}
        scaleBoost={0.28}
      />
      <div className="flex items-center gap-2">
        <Badge variant="glow">Falloff: {falloff}</Badge>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            setFalloff((f) =>
              f === 'gaussian' ? 'linear' : f === 'linear' ? 'exponential' : 'gaussian',
            )
          }
        >
          Cycle Curve
        </Button>
      </div>
    </div>
  )
}

// ── 5. DECRYPTED TEXT ──
export function DecryptedTextBasicDemo() {
  return (
    <div className="flex w-full items-center justify-center py-10">
      <DecryptedText
        text="Hover to Decrypt VibeUIJS"
        speed={40}
        sequential={true}
        revealDirection="start"
        animateOn="both"
        className="text-2xl sm:text-3xl font-extrabold tracking-tight"
      />
    </div>
  )
}

export function DecryptedTextPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">Glass</span>
        <DecryptedText variant="glass" text="Encrypted Key" className="text-xl" animateOn="hover" />
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-zinc-950 p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">Glow</span>
        <DecryptedText variant="glow" text="Access Granted" className="text-xl" animateOn="hover" />
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-none border-2 border-foreground bg-background p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-foreground">Retro</span>
        <DecryptedText variant="retro" text="DECODE 84" className="text-xl" animateOn="hover" />
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-none border border-emerald-500/50 bg-[#020c08] p-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">Cyberpunk</span>
        <DecryptedText variant="cyberpunk" text="SYS_UNLOCK" className="text-xl" animateOn="hover" />
      </div>
    </div>
  )
}

export function DecryptedTextRealWorldDemo() {
  const [seed, setSeed] = React.useState(0)
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card p-8 text-center">
      <Badge variant="cyberpunk">Zero-Knowledge Channel</Badge>
      <DecryptedText
        key={seed}
        text="VIBE-API-KEY-9842-PROD"
        variant="cyberpunk"
        revealDirection="center"
        sequential={true}
        speed={35}
        animateOn="both"
        className="text-xl sm:text-2xl tracking-wider"
      />
      <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
        Re-Run Decryption
      </Button>
    </div>
  )
}
