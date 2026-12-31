'use client'

import * as React from 'react'

interface BenefitCard {
  title: string
  description: string
  accent: 'violet' | 'blue' | 'cyan'
  offset?: boolean
  preview: React.ReactNode
}

const BENEFITS: BenefitCard[] = [
  {
    title: 'Developer Friendly',
    description:
      'Clean, reusable components designed to fit naturally into your development workflow.',
    accent: 'violet',
    preview: (
      <div className="rounded-xl border border-white/[0.07] bg-[#09090c] p-3 font-mono text-[11px] leading-relaxed text-[#A1A1AA]">
        <div>
          <span className="text-violet-400">import</span>{' '}
          <span className="text-[#F5F5F5]">{'{ Button, Card }'}</span>{' '}
          <span className="text-violet-400">from</span>{' '}
          <span className="text-cyan-300">&apos;@vibeuijs/ui&apos;</span>
        </div>
        <div className="mt-1 text-[#71717A]">
          {'<Button variant="liquid-glass" />'}
        </div>
      </div>
    ),
  },
  {
    title: 'Easy to Customize',
    description:
      'Adapt colors, layouts, styles and interactions to match your product.',
    accent: 'blue',
    offset: true,
    preview: (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#09090c] p-3">
        <div className="flex items-center gap-2">
          <span className="size-5 rounded-full bg-violet-500 ring-2 ring-white/10" />
          <span className="size-5 rounded-full bg-blue-500 ring-2 ring-white/10" />
          <span className="size-5 rounded-full bg-cyan-400 ring-2 ring-white/10" />
        </div>
        <span className="rounded-md border border-white/[0.08] bg-[#141418] px-2 py-1 font-mono text-[10px] text-[#D4D4D8]">
          --radius: 0.625rem
        </span>
      </div>
    ),
  },
  {
    title: 'Designed for Interaction',
    description:
      'Thoughtful hover states, transitions and micro-interactions that make interfaces feel alive.',
    accent: 'cyan',
    preview: (
      <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#09090c] px-3.5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-cyan-400 transition-transform duration-300 group-hover:scale-125" />
          <span className="text-xs font-medium text-[#F5F5F5]">
            Spring Transition
          </span>
        </div>
        <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300 transition-transform duration-300 group-hover:translate-x-0.5">
          200ms ease-out
        </span>
      </div>
    ),
  },
  {
    title: 'Responsive by Design',
    description:
      'Components designed to work across desktop, tablet and mobile layouts.',
    accent: 'violet',
    offset: true,
    preview: (
      <div className="flex items-end gap-2.5 rounded-xl border border-white/[0.07] bg-[#09090c] p-3">
        {/* Desktop wireframe */}
        <div className="flex-1 rounded-md border border-white/[0.08] bg-[#141418] p-1.5">
          <div className="grid grid-cols-3 gap-1">
            <span className="h-3 rounded-sm bg-white/15" />
            <span className="h-3 rounded-sm bg-white/15" />
            <span className="h-3 rounded-sm bg-violet-500/35" />
          </div>
        </div>
        {/* Tablet wireframe */}
        <div className="w-12 rounded-md border border-white/[0.08] bg-[#141418] p-1.5">
          <div className="grid grid-cols-2 gap-1">
            <span className="h-3 rounded-sm bg-white/15" />
            <span className="h-3 rounded-sm bg-blue-500/35" />
          </div>
        </div>
        {/* Mobile wireframe */}
        <div className="w-7 rounded-md border border-white/[0.08] bg-[#141418] p-1">
          <span className="block h-3 rounded-sm bg-cyan-400/35" />
        </div>
      </div>
    ),
  },
]

export function WhyVibeuijs() {
  return (
    <section
      aria-label="Why Vibeuijs"
      className="relative w-full overflow-hidden bg-[#080808] pb-24 sm:pb-32"
    >
      {/* Controlled ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-1/2 -translate-y-1/2 h-[360px] w-[540px] rounded-full blur-[110px] opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.16) 0%, rgba(59, 130, 246, 0.1) 50%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left-Side Editorial Content Area */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-violet-400">
              <span className="size-1.5 rounded-full bg-violet-500" />
              WHY VIBEUIJS
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#F5F5F5] leading-[1.1] text-balance">
              Why developers choose Vibeuijs.
            </h2>

            <p className="text-sm sm:text-base text-[#999999] leading-relaxed max-w-md">
              Thoughtfully crafted React components that help you build
              interfaces with less effort and more creative freedom.
            </p>
          </div>

          {/* Right-Side Asymmetric 2x2 Composition */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-start">
            {BENEFITS.map((benefit) => (
              <article
                key={benefit.title}
                className={`group flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-[#111115] p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-[#14141a] ${
                  benefit.offset ? 'sm:mt-6' : ''
                }`}
              >
                {benefit.preview}

                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold tracking-tight text-[#F5F5F5]">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#999999] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

