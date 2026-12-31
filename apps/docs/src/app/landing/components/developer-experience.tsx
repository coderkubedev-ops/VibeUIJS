'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check, Copy, Search, Sliders, Terminal } from 'lucide-react'
import { Button } from '@vibeuijs/ui'
import { SEARCH_ITEMS } from '../../../components/search'
import { cn } from '../../../lib/utils'

type PreviewVariant = 'liquid-glass' | 'gradient' | 'shimmer' | 'outline'
type PreviewSize = 'sm' | 'default' | 'lg'
type PreviewRadius = 'md' | 'lg' | 'full'

export function DeveloperExperience() {
  /* Step 01: Real Search & Category Discovery */
  const [searchQuery, setSearchQuery] = React.useState('')
  const [categoryFilter, setCategoryFilter] = React.useState<
    'All' | 'Components' | 'Blocks'
  >('All')

  const discoveredItems = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return SEARCH_ITEMS.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) {
        return false
      }
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q))
      )
    }).slice(0, 5)
  }, [searchQuery, categoryFilter])

  /* Step 02: Real Component Customizer State */
  const [variant, setVariant] = React.useState<PreviewVariant>('liquid-glass')
  const [size, setSize] = React.useState<PreviewSize>('default')
  const [radius, setRadius] = React.useState<PreviewRadius>('full')
  const [disabled, setDisabled] = React.useState(false)

  /* Step 03: Live Synced Code & Copy Interaction */
  const [codeTab, setCodeTab] = React.useState<'tsx' | 'cli'>('tsx')
  const [copied, setCopied] = React.useState(false)

  const radiusClass =
    radius === 'full'
      ? 'rounded-full'
      : radius === 'lg'
        ? 'rounded-xl'
        : 'rounded-md'

  const generatedTsx = `import { Button } from '@vibeuijs/ui'

export function ActionTrigger() {
  return (
    <Button
      variant="${variant}"
      size="${size}"${disabled ? '\n      disabled' : ''}
      className="${radiusClass}"
    >
      Deploy Interface
    </Button>
  )
}`

  const generatedCli = `npx vibeuijs@latest add button`
  const activeCode = codeTab === 'tsx' ? generatedTsx : generatedCli

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeCode).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section
      aria-label="Developer Experience"
      className="relative w-full overflow-hidden bg-[#080808] pb-24 sm:pb-32"
    >
      {/* Subtle violet-blue ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 h-[420px] w-[780px] rounded-full blur-[110px] opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.16) 0%, rgba(59, 130, 246, 0.1) 50%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 sm:mb-16 max-w-2xl space-y-3 text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#F5F5F5] leading-[1.12]">
            From idea to interface, faster.
          </h2>
          <p className="text-sm sm:text-base text-[#999999] leading-relaxed">
            Discover, customize and integrate beautifully crafted components
            into your React projects.
          </p>
        </div>

        {/* Three-Step Connected Experience */}
        <div className="relative space-y-8 lg:space-y-10">
          {/* Subtle vertical connecting line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute left-[23px] top-8 bottom-8 w-px bg-gradient-to-b from-violet-500/40 via-blue-500/35 to-transparent"
          />

          {/* STEP 01: Discover Components */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex items-start gap-4">
              <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-violet-400/35 bg-[#121218] font-mono text-xs font-bold text-violet-300 shadow-[0_0_24px_-6px_rgba(139,92,246,0.45)]">
                01
              </div>
              <div className="space-y-2 pt-1">
                <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F5]">
                  Discover Components
                </h3>
                <p className="text-sm text-[#999999] leading-relaxed">
                  Search across 110+ primitives, motion effects, and application
                  blocks with instant category filtering.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#111115] p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.07] pb-3.5">
                <div className="flex h-9 flex-1 items-center gap-2 rounded-lg border border-white/[0.08] bg-[#09090c] px-3 focus-within:border-violet-400/50">
                  <Search className="size-3.5 text-[#71717A] shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter library (e.g. button, chart, dialog)..."
                    aria-label="Filter library components"
                    className="w-full bg-transparent text-xs text-[#F5F5F5] placeholder:text-[#71717A] outline-none"
                  />
                </div>

                <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#09090c] p-0.5 self-start sm:self-auto">
                  {(['All', 'Components', 'Blocks'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={cn(
                        'rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                        categoryFilter === cat
                          ? 'bg-white/[0.1] text-[#F5F5F5]'
                          : 'text-[#999999] hover:text-[#F5F5F5]',
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                {discoveredItems.length === 0 ? (
                  <div className="py-6 text-center text-xs text-[#999999]">
                    No matching components for &ldquo;{searchQuery}&rdquo;.
                  </div>
                ) : (
                  discoveredItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center justify-between rounded-lg border border-transparent px-3 py-2 text-xs transition-colors hover:border-white/[0.07] hover:bg-[#17171d]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="size-1.5 rounded-full bg-violet-400/75 shrink-0" />
                        <span className="truncate font-medium text-[#F5F5F5]">
                          {item.subtitle ?? item.title}
                        </span>
                        <span className="text-[11px] text-[#71717A]">
                          {item.category}
                        </span>
                      </div>
                      <ArrowUpRight className="size-3.5 text-[#71717A] group-hover:text-violet-300 transition-colors shrink-0" />
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* STEP 02: Customize Your UI */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex items-start gap-4">
              <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-blue-400/35 bg-[#121218] font-mono text-xs font-bold text-blue-300 shadow-[0_0_24px_-6px_rgba(59,130,246,0.45)]">
                02
              </div>
              <div className="space-y-2 pt-1">
                <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F5]">
                  Customize Your UI
                </h3>
                <p className="text-sm text-[#999999] leading-relaxed">
                  Tune variants, sizing, radius, and interactive states live—every
                  change updates the generated JSX below.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#111115] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              {/* Live Interactive Component Stage */}
              <div className="flex h-44 items-center justify-center rounded-xl border border-white/[0.06] bg-[#09090c] bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:14px_14px] p-4">
                <Button
                  variant={variant}
                  size={size}
                  disabled={disabled}
                  className={cn(radiusClass)}
                >
                  Deploy Interface
                </Button>
              </div>

              {/* Real Customization Controls */}
              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#999999]">
                  <Sliders className="size-3 text-blue-400" />
                  <span>Props</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-[#999999]">Variant</span>
                  <div className="grid grid-cols-2 gap-1">
                    {(
                      [
                        'liquid-glass',
                        'gradient',
                        'shimmer',
                        'outline',
                      ] as const
                    ).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVariant(v)}
                        className={cn(
                          'rounded-md border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                          variant === v
                            ? 'border-violet-400/50 bg-violet-500/15 text-[#F5F5F5]'
                            : 'border-white/[0.07] bg-[#09090c] text-[#999999] hover:text-[#F5F5F5]',
                        )}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <span className="text-[11px] text-[#999999]">Size</span>
                    <div className="grid grid-cols-3 gap-1">
                      {(['sm', 'default', 'lg'] as const).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSize(s)}
                          className={cn(
                            'rounded-md border py-1 text-[10px] font-mono transition-colors cursor-pointer',
                            size === s
                              ? 'border-blue-400/50 bg-blue-500/15 text-[#F5F5F5]'
                              : 'border-white/[0.07] bg-[#09090c] text-[#999999] hover:text-[#F5F5F5]',
                          )}
                        >
                          {s === 'default' ? 'md' : s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] text-[#999999]">Radius</span>
                    <div className="grid grid-cols-3 gap-1">
                      {(['md', 'lg', 'full'] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRadius(r)}
                          className={cn(
                            'rounded-md border py-1 text-[10px] font-mono transition-colors cursor-pointer',
                            radius === r
                              ? 'border-blue-400/50 bg-blue-500/15 text-[#F5F5F5]'
                              : 'border-white/[0.07] bg-[#09090c] text-[#999999] hover:text-[#F5F5F5]',
                          )}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setDisabled((d) => !d)}
                  className={cn(
                    'w-full rounded-md border py-1.5 text-[11px] font-medium transition-colors cursor-pointer',
                    disabled
                      ? 'border-violet-400/50 bg-violet-500/15 text-violet-200'
                      : 'border-white/[0.07] bg-[#09090c] text-[#999999] hover:text-[#F5F5F5]',
                  )}
                >
                  {disabled ? 'Disabled: true' : 'Disabled: false'}
                </button>
              </div>
            </div>
          </div>

          {/* STEP 03: Copy & Integrate */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex items-start gap-4">
              <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-cyan-400/35 bg-[#121218] font-mono text-xs font-bold text-cyan-300 shadow-[0_0_24px_-6px_rgba(34,211,238,0.4)]">
                03
              </div>
              <div className="space-y-2 pt-1">
                <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F5]">
                  Copy &amp; Integrate
                </h3>
                <p className="text-sm text-[#999999] leading-relaxed">
                  Install via CLI or copy clean TypeScript source directly into
                  your React and Next.js codebase.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0b0e]">
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#111115] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCodeTab('tsx')}
                    className={cn(
                      'rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
                      codeTab === 'tsx'
                        ? 'bg-white/[0.1] text-[#F5F5F5]'
                        : 'text-[#999999] hover:text-[#F5F5F5]',
                    )}
                  >
                    ActionTrigger.tsx
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeTab('cli')}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
                      codeTab === 'cli'
                        ? 'bg-white/[0.1] text-[#F5F5F5]'
                        : 'text-[#999999] hover:text-[#F5F5F5]',
                    )}
                  >
                    <Terminal className="size-3" />
                    <span>CLI</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#F5F5F5] hover:bg-white/[0.09] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="size-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3 text-[#999999]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="overflow-x-auto p-4 sm:p-5 font-mono text-xs leading-relaxed text-[#E4E4E7]">
                <code>{activeCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

