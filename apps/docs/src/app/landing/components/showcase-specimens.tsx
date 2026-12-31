'use client'

import * as React from 'react'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Command as CommandIcon,
  Copy,
  Layers,
  Loader2,
  Lock,
  Search,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'
import {
  Badge,
  Button,
  Checkbox,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  FloatingInput,
  Input,
  Kbd,
  Slider,
  SpotlightCard,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipProvider,
} from '@vibeuijs/ui'
import { cn } from '../../../lib/utils'

/* -------------------------------------------------------------------------- */
/* 1. BUTTONS: Real @vibeuijs/ui Button Variants & Interactive States         */
/* -------------------------------------------------------------------------- */
export function ButtonStudioSpecimen() {
  const [deployState, setDeployState] = React.useState<
    'idle' | 'loading' | 'success'
  >('idle')
  const [disabledMode, setDisabledMode] = React.useState(false)

  const handleDeploy = () => {
    if (disabledMode || deployState === 'loading') return
    setDeployState('loading')
    setTimeout(() => {
      setDeployState('success')
      setTimeout(() => setDeployState('idle'), 1800)
    }, 1100)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="relative rounded-xl border border-[#292929] bg-[#0a0a0c] p-5 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="gradient"
            size="sm"
            disabled={disabledMode}
            className="h-10 rounded-full px-5 text-xs font-semibold"
          >
            <Sparkles className="size-3.5" />
            <span>Gradient Action</span>
          </Button>

          <Button
            variant="liquid-glass"
            size="sm"
            disabled={disabledMode}
            className="h-10 rounded-full px-5 text-xs font-medium text-[#F5F5F5]"
          >
            Liquid Glass
          </Button>

          <Button
            variant="spin-border"
            size="sm"
            disabled={disabledMode}
            className="h-10 rounded-full px-5 text-xs font-medium"
          >
            Orbit Border
          </Button>

          <Button
            variant={deployState === 'success' ? 'glow' : 'shimmer'}
            size="sm"
            onClick={handleDeploy}
            disabled={disabledMode}
            className="h-10 min-w-[138px] rounded-full px-4 text-xs font-semibold"
          >
            {deployState === 'loading' && (
              <>
                <Loader2 className="size-3.5 animate-spin text-violet-400" />
                <span>Building…</span>
              </>
            )}
            {deployState === 'success' && (
              <>
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                <span>Shipped</span>
              </>
            )}
            {deployState === 'idle' && (
              <>
                <span>Trigger Build</span>
                <ArrowRight className="size-3.5" />
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#999999]">
        <span>Using @vibeuijs/ui Button variants</span>
        <Button
          variant={disabledMode ? 'glow' : 'outline'}
          size="sm"
          onClick={() => setDisabledMode((v) => !v)}
          className="h-7 rounded-full px-3 text-[11px]"
        >
          {disabledMode ? 'Disabled: ON' : 'Test Disabled'}
        </Button>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. INPUTS: Real @vibeuijs/ui FloatingInput & Glass Input                   */
/* -------------------------------------------------------------------------- */
export function GlassInputSpecimen() {
  const [email, setEmail] = React.useState('alex@vibeui.dev')
  const [filterQuery, setFilterQuery] = React.useState('')

  const isEmpty = email.trim().length === 0
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <div className="relative">
          <FloatingInput
            id="specimen-floating-email"
            type="email"
            variant="glass"
            label="Developer Email"
            value={email}
            error={!isEmpty && !isValid}
            onChange={(e) => setEmail(e.target.value)}
            className="pr-9 text-[#F5F5F5]"
          />
          {!isEmpty && isValid && (
            <CheckCircle2 className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-emerald-400" />
          )}
        </div>
        <p
          className={cn(
            'text-[11px] pl-1',
            isEmpty
              ? 'text-[#999999]'
              : isValid
                ? 'text-emerald-400'
                : 'text-rose-400',
          )}
        >
          {isEmpty
            ? 'Enter an email to test live validation'
            : isValid
              ? 'Valid workspace address'
              : 'Please enter a valid email format'}
        </p>
      </div>

      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 size-3.5 text-[#999999]" />
        <Input
          type="text"
          variant="glass"
          value={filterQuery}
          onChange={(e) => setFilterQuery(e.target.value)}
          placeholder="Filter tokens..."
          aria-label="Filter tokens"
          className="h-10 rounded-xl pl-9 pr-12 text-xs text-[#F5F5F5]"
        />
        <span className="absolute right-2.5">
          {filterQuery ? (
            <button
              type="button"
              onClick={() => setFilterQuery('')}
              className="text-[10px] text-[#999999] hover:text-white cursor-pointer"
            >
              Clear
            </button>
          ) : (
            <Kbd className="text-[10px]">/</Kbd>
          )}
        </span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. CARDS: Real @vibeuijs/ui SpotlightCard                                  */
/* -------------------------------------------------------------------------- */
const METRICS_BY_RANGE = {
  '7D': { requests: '1.42M', latency: '18ms', delta: '+14.2%' },
  '30D': { requests: '6.18M', latency: '16ms', delta: '+28.6%' },
  '90D': { requests: '19.4M', latency: '15ms', delta: '+41.0%' },
} as const

export function LayeredGlassCardSpecimen() {
  const [range, setRange] = React.useState<'7D' | '30D' | '90D'>('30D')
  const current = METRICS_BY_RANGE[range]

  return (
    <SpotlightCard variant="glass" className="rounded-2xl p-5">
      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/15 text-violet-300">
              <Zap className="size-3.5" />
            </span>
            <div>
              <div className="text-xs font-semibold text-[#F5F5F5]">
                SpotlightCard
              </div>
              <div className="text-[11px] text-[#999999]">
                Cursor-tracked refraction
              </div>
            </div>
          </div>

          <ToggleGroup
            type="single"
            value={range}
            onValueChange={(val) => {
              if (val) setRange(val as '7D' | '30D' | '90D')
            }}
            size="sm"
            variant="glass"
            className="gap-0.5"
          >
            {(['7D', '30D', '90D'] as const).map((r) => (
              <ToggleGroupItem
                key={r}
                value={r}
                className="h-7 px-2.5 text-[11px]"
              >
                {r}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
          <div>
            <div className="text-[10px] font-mono uppercase text-[#999999]">
              Requests
            </div>
            <div className="mt-1 text-lg font-bold tracking-tight text-[#F5F5F5]">
              {current.requests}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-[#999999]">
              P95 Latency
            </div>
            <div className="mt-1 text-lg font-bold tracking-tight text-cyan-300">
              {current.latency}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-[#999999]">
              Growth
            </div>
            <div className="mt-1 text-lg font-bold tracking-tight text-emerald-400">
              {current.delta}
            </div>
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}

/* -------------------------------------------------------------------------- */
/* 4. NAVIGATION: Real @vibeuijs/ui Tabs Component                            */
/* -------------------------------------------------------------------------- */
const NAV_TABS = [
  { id: 'primitives', label: 'Primitives', detail: '73 accessible Radix UI primitives' },
  { id: 'motion', label: 'Motion', detail: '28 high-performance Motion effects' },
  { id: 'shaders', label: 'Shaders', detail: '9 GPU-accelerated WebGL backgrounds' },
  { id: 'blocks', label: 'Blocks', detail: '9 full-page application layouts' },
] as const

export function AnimatedNavSpecimen() {
  return (
    <Tabs defaultValue="primitives" variant="glass" className="w-full">
      <TabsList className="grid w-full grid-cols-4 h-9">
        {NAV_TABS.map((tab) => (
          <TabsTrigger key={tab.id} value={tab.id} className="text-[11px]">
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {NAV_TABS.map((tab) => (
        <TabsContent
          key={tab.id}
          value={tab.id}
          className="mt-3 rounded-xl border border-[#292929] bg-[#0c0c0f] p-3.5"
        >
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-2 font-medium text-[#F5F5F5]">
              <Layers className="size-3.5 text-violet-400" />
              {tab.label}
            </span>
            <Badge variant="secondary" className="text-[10px]">
              @vibeuijs/ui
            </Badge>
          </div>
          <p className="mt-1.5 text-[11px] text-[#999999]">{tab.detail}</p>
        </TabsContent>
      ))}
    </Tabs>
  )
}

/* -------------------------------------------------------------------------- */
/* 5. CONTROLS: Real @vibeuijs/ui Switch, Checkbox, Slider & ToggleGroup      */
/* -------------------------------------------------------------------------- */
export function TactileControlsSpecimen() {
  const [glowEnabled, setGlowEnabled] = React.useState(true)
  const [blurLevel, setBlurLevel] = React.useState([16])
  const [density, setDensity] = React.useState<string>('md')
  const [checked, setChecked] = React.useState(true)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#292929] bg-[#0c0c0f] px-3.5 py-3">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <Switch
            variant="glow"
            checked={glowEnabled}
            onCheckedChange={setGlowEnabled}
            aria-label="Ambient Refraction"
          />
          <span className="text-xs font-medium text-[#F5F5F5]">
            Ambient Glow
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <Checkbox
            variant="glow"
            checked={checked}
            onCheckedChange={(v) => setChecked(Boolean(v))}
            aria-label="Strict A11y"
          />
          <span className="text-xs text-[#999999]">Strict A11y</span>
        </label>
      </div>

      <div className="space-y-2.5 rounded-xl border border-[#292929] bg-[#0c0c0f] px-3.5 py-3">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 text-[#F5F5F5] font-medium">
            <SlidersHorizontal className="size-3.5 text-violet-400" />
            Glass Blur
          </span>
          <span className="font-mono text-[11px] text-violet-300">
            {blurLevel[0]}px
          </span>
        </div>
        <Slider
          value={blurLevel}
          onValueChange={setBlurLevel}
          max={32}
          step={1}
          aria-label="Glass blur intensity"
        />
      </div>

      <ToggleGroup
        type="single"
        value={density}
        onValueChange={(v) => {
          if (v) setDensity(v)
        }}
        variant="glass"
        className="grid w-full grid-cols-3 gap-1"
      >
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <ToggleGroupItem
            key={size}
            value={size}
            className="h-8 text-xs uppercase tracking-wider"
          >
            {size}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 6. BADGES & TOOLTIPS: Real @vibeuijs/ui Badge & Tooltip                    */
/* -------------------------------------------------------------------------- */
export function StatusBadgesSpecimen() {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText('npx vibeuijs@latest init').catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <TooltipProvider delayDuration={120}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          <Tooltip content="Zero peer-dependency warnings">
            <button
              type="button"
              className="cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <Badge variant="glow" className="px-3 py-1 text-xs">
                <span className="mr-1.5 size-1.5 rounded-full bg-violet-400" />
                React 19 Ready
              </Badge>
            </button>
          </Tooltip>

          <Tooltip content="CSS-first @theme design tokens">
            <button
              type="button"
              className="cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Badge variant="glass" className="px-3 py-1 text-xs">
                Tailwind v4
              </Badge>
            </button>
          </Tooltip>

          <Tooltip content="Full keyboard & screen-reader support">
            <button
              type="button"
              className="cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Badge variant="secondary" className="px-3 py-1 text-xs">
                WAI-ARIA
              </Badge>
            </button>
          </Tooltip>
        </div>

        <Button
          variant="outline"
          onClick={handleCopy}
          className="h-10 w-full justify-between rounded-xl border-[#292929] bg-[#0a0a0c] px-3.5 font-mono text-xs text-[#F5F5F5]"
        >
          <span className="flex items-center gap-2 truncate">
            <Terminal className="size-3.5 text-violet-400 shrink-0" />
            <span className="truncate">npx vibeuijs@latest init</span>
          </span>
          <span className="ml-2 inline-flex items-center gap-1 text-[11px] text-[#999999] shrink-0">
            {copied ? (
              <>
                <Check className="size-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>Copy</span>
              </>
            )}
          </span>
        </Button>
      </div>
    </TooltipProvider>
  )
}

/* -------------------------------------------------------------------------- */
/* 7. DIALOGS & MODALS: Real @vibeuijs/ui Dialog                              */
/* -------------------------------------------------------------------------- */
export function ModalTriggerSpecimen() {
  const [saved, setSaved] = React.useState(false)

  return (
    <div className="flex flex-col justify-between gap-4">
      <p className="text-xs text-[#999999] leading-relaxed">
        Accessible Radix dialog with focus trapping, Esc dismissal, and dark
        glass surface styling.
      </p>

      <div className="flex flex-wrap items-center gap-2.5">
        <Dialog>
          <DialogTrigger asChild>
            <Button
              size="sm"
              className="h-9 rounded-full bg-[#F5F5F5] px-4 text-xs font-semibold text-[#080808] hover:bg-white"
            >
              <Lock className="size-3.5" />
              <span>Open Modal</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="border-[#292929] bg-[#141414] text-[#F5F5F5] sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-base font-bold">
                Export Component Token
              </DialogTitle>
              <DialogDescription className="text-xs text-[#999999]">
                Confirm copying the Vibeuijs dark glass theme preset into your
                workspace.
              </DialogDescription>
            </DialogHeader>
            <div className="rounded-xl border border-[#292929] bg-[#0a0a0c] p-3 font-mono text-xs text-violet-300">
              --vibe-surface: #141414; --vibe-border: #292929;
            </div>
            <DialogFooter className="gap-2">
              <Button
                size="sm"
                onClick={() => setSaved(true)}
                className="rounded-full bg-violet-600 hover:bg-violet-500 text-white text-xs"
              >
                {saved ? 'Applied ✓' : 'Apply Preset'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {saved && (
          <span className="text-[11px] font-medium text-emerald-400">
            Preset active
          </span>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 8. INTERACTIVE ELEMENTS: Real @vibeuijs/ui Command Palette                 */
/* -------------------------------------------------------------------------- */
export function CommandDockSpecimen() {
  const [selected, setSelected] = React.useState<string>('Button')

  return (
    <div className="flex flex-col gap-3">
      <Command
        label="Interactive component command"
        className="rounded-xl border border-[#292929] bg-[#0a0a0c] text-[#F5F5F5]"
      >
        <CommandInput
          aria-label="Filter command actions"
          placeholder="Type a component or action..."
          className="text-xs"
        />
        <CommandList className="max-h-[168px]">
          <CommandEmpty className="py-4 text-center text-xs text-[#999999]">
            No matching command.
          </CommandEmpty>
          <CommandGroup heading="Quick Actions">
            {[
              { name: 'Button', hint: 'Liquid Glass & Gradient' },
              { name: 'SpotlightCard', hint: 'Cursor Refraction' },
              { name: 'Command', hint: 'Fuzzy Filter Palette' },
              { name: 'FloatingInput', hint: 'Glass & Validation' },
            ].map((item) => (
              <CommandItem
                key={item.name}
                onSelect={() => setSelected(item.name)}
                className="flex items-center justify-between text-xs cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <CommandIcon className="size-3.5 text-violet-400" />
                  <span>{item.name}</span>
                </span>
                <span className="text-[10px] font-mono text-[#999999]">
                  {item.hint}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>

      <div className="flex items-center justify-between px-1 text-[11px] text-[#999999]">
        <span>Selected primitive:</span>
        <span className="font-mono text-violet-300">{selected}</span>
      </div>
    </div>
  )
}
