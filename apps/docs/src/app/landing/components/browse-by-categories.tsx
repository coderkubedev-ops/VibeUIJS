'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Badge, Button, Checkbox, Input, Progress, Skeleton, Spinner, Switch } from '@vibeuijs/ui'

interface CategoryCardConfig {
  title: string
  description: string
  href: string
  preview: React.ReactNode
}

const CATEGORIES: CategoryCardConfig[] = [
  {
    title: 'Loading UI',
    description: 'Spinners, skeletons, and smooth progress indicators.',
    href: '/docs/components/spinner',
    preview: (
      <div className="grid grid-cols-2 gap-2.5 w-full">
        <div className="flex items-center justify-center rounded-lg border border-white/[0.07] bg-[#141418] p-3">
          <Spinner className="size-5 text-violet-400" />
        </div>
        <div className="flex flex-col justify-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#141418] p-3">
          <Skeleton className="h-2 w-12 bg-white/[0.12]" />
          <Skeleton className="h-2 w-8 bg-white/[0.08]" />
        </div>
        <div className="col-span-2 flex flex-col gap-2 rounded-lg border border-white/[0.07] bg-[#141418] p-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#999999]">
            <span>Syncing</span>
            <span className="text-violet-300">68%</span>
          </div>
          <Progress value={68} className="h-1.5" />
        </div>
      </div>
    ),
  },
  {
    title: 'Button Effects',
    description: 'Liquid glass, shimmer, gradient, and border-animated triggers.',
    href: '/docs/components/button',
    preview: (
      <div className="grid grid-cols-2 gap-2 w-full">
        <Button
          size="sm"
          variant="liquid-glass"
          tabIndex={-1}
          className="h-8 rounded-lg text-[11px] text-[#F5F5F5] pointer-events-none"
        >
          Liquid Glass
        </Button>
        <Button
          size="sm"
          variant="gradient"
          tabIndex={-1}
          className="h-8 rounded-lg text-[11px] pointer-events-none"
        >
          Gradient
        </Button>
        <Button
          size="sm"
          variant="shimmer"
          tabIndex={-1}
          className="h-8 rounded-lg text-[11px] pointer-events-none"
        >
          Shimmer
        </Button>
        <Button
          size="sm"
          variant="outline"
          tabIndex={-1}
          className="h-8 rounded-lg border-white/[0.12] bg-[#141418] text-[11px] text-[#F5F5F5] pointer-events-none"
        >
          Outline
        </Button>
      </div>
    ),
  },
  {
    title: 'Card Components',
    description: 'Elevated surfaces, spotlight cards, and bento layouts.',
    href: '/docs/components/card',
    preview: (
      <div className="grid grid-cols-3 gap-2 w-full">
        <div className="col-span-2 flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#141418] p-2.5">
          <div className="flex items-center justify-between">
            <span className="size-4 rounded bg-violet-500/25 border border-violet-400/40" />
            <Badge className="h-4 px-1.5 text-[9px] bg-emerald-500/15 text-emerald-300 border-none">
              +18%
            </Badge>
          </div>
          <div className="mt-3 space-y-1">
            <div className="h-2 w-16 rounded bg-white/80" />
            <div className="h-1.5 w-10 rounded bg-white/25" />
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#141418] p-2.5">
          <div className="size-5 rounded-full bg-blue-500/20 border border-blue-400/35" />
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-white/30" />
            <div className="h-1.5 w-2/3 rounded bg-white/15" />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'Forms & Inputs',
    description: 'Accessible inputs, OTP fields, switches, and validation.',
    href: '/docs/components/form',
    preview: (
      <div className="flex flex-col gap-2.5 w-full">
        <Input
          readOnly
          tabIndex={-1}
          value="team@vibeui.dev"
          aria-label="Preview email input"
          className="h-8 rounded-lg border-white/[0.1] bg-[#141418] text-[11px] text-[#F5F5F5] pointer-events-none"
        />
        <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-[#141418] px-3 py-2">
          <div className="flex items-center gap-2">
            <Checkbox
              checked
              tabIndex={-1}
              aria-hidden="true"
              className="pointer-events-none size-3.5"
            />
            <span className="text-[11px] text-[#D4D4D8]">Remember</span>
          </div>
          <Switch
            checked
            tabIndex={-1}
            aria-hidden="true"
            className="pointer-events-none scale-75"
          />
        </div>
      </div>
    ),
  },
  {
    title: 'Modern Styles',
    description: 'Glassmorphism, motion presets, and kinetic typography.',
    href: '/docs/animations',
    preview: (
      <div className="flex flex-col gap-2.5 w-full">
        <div className="flex items-center justify-between rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 backdrop-blur-md">
          <span className="bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-300 bg-clip-text text-[11px] font-semibold text-transparent">
            Glass &amp; Motion
          </span>
          <span className="size-2 rounded-full bg-violet-400" />
        </div>
        <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-white/[0.07] bg-[#141418] p-1">
          <span className="rounded bg-white/[0.1] py-1 text-center text-[10px] font-medium text-[#F5F5F5]">
            Glass
          </span>
          <span className="py-1 text-center text-[10px] text-[#999999]">
            Glow
          </span>
          <span className="py-1 text-center text-[10px] text-[#999999]">
            Retro
          </span>
        </div>
      </div>
    ),
  },
  {
    title: 'Patterns & Backgrounds',
    description: 'Dot grids, WebGL shaders, and atmospheric canvases.',
    href: '/docs/backgrounds',
    preview: (
      <div className="grid grid-cols-2 gap-2 w-full">
        <div className="h-12 rounded-lg border border-white/[0.08] bg-[#121216] bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:8px_8px]" />
        <div className="h-12 rounded-lg border border-white/[0.08] bg-[#121216] bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:10px_10px]" />
        <div
          className="col-span-2 h-10 rounded-lg border border-white/[0.08]"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.32), rgba(59,130,246,0.18) 55%, #121216 90%)',
          }}
        />
      </div>
    ),
  },
]

export function BrowseByCategories() {
  return (
    <section
      aria-label="Browse by Categories"
      className="w-full bg-[#080808] pb-20 sm:pb-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10 sm:mb-12 space-y-2.5 text-left">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
            Browse by what you&apos;re building
          </h2>
          <p className="text-sm sm:text-base text-[#999999] max-w-2xl leading-relaxed">
            Explore carefully crafted components for every part of your
            interface.
          </p>
        </div>

        {/* 3-Column Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CATEGORIES.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111115] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/45 hover:bg-[#14141a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              {/* Unique Multi-Component Visual Preview Area */}
              <div className="mb-5 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#09090c] p-4">
                {category.preview}
              </div>

              {/* Title, Description & Subtle Arrow */}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold tracking-tight text-[#F5F5F5] group-hover:text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-[#999999] leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-[#71717A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

