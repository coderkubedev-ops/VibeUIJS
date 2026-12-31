'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { cn } from '../../../lib/utils'
import { docsConfig } from '../../../config/docs'
import {
  AnimatedNavSpecimen,
  ButtonStudioSpecimen,
  CommandDockSpecimen,
  GlassInputSpecimen,
  LayeredGlassCardSpecimen,
  ModalTriggerSpecimen,
  StatusBadgesSpecimen,
  TactileControlsSpecimen,
} from './showcase-specimens'
import { VerificationCodeCard } from './cards/verification-code'
import { TeamMembers } from './cards/team-members'
import { FileUploadCard } from './cards/file-upload'
import { NotificationSettings } from './cards/notification-settings'
import { AccountAccess } from './cards/account-access'
import { SavingsTargets } from './cards/savings-targets'
import { PayoutThreshold } from './cards/payout-threshold'

const LIBRARY_COUNTS = (() => {
  const sections = docsConfig.sidebarNav
  const countSection = (title: string) =>
    sections.find((s) => s.title === title)?.items.length ?? 0

  const components = countSection('Components')
  const animations = countSection('Animations')
  const backgrounds = countSection('Backgrounds')
  const blocks = countSection('Blocks')

  return {
    componentsTotal: components + animations + backgrounds,
    blocksTotal: blocks,
  }
})()

interface ShowcaseTileProps {
  category: string
  title: string
  href: string
  surface?: 'obsidian' | 'glass' | 'elevated'
  className?: string
  children: React.ReactNode
}

function ShowcaseTile({
  category,
  title,
  href,
  surface = 'obsidian',
  className,
  children,
}: ShowcaseTileProps) {
  return (
    <div
      className={cn(
        'group relative flex flex-col rounded-2xl border p-5 sm:p-6 transition-all duration-200',
        surface === 'glass' &&
          'border-white/[0.09] bg-[#0f0f13]/75 backdrop-blur-xl hover:border-violet-400/40',
        surface === 'elevated' &&
          'border-[#292929] bg-gradient-to-b from-[#17171b] to-[#111114] hover:border-white/20',
        surface === 'obsidian' &&
          'border-[#292929] bg-[#141414] hover:border-violet-500/40',
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#999999]">
            {category}
          </span>
          <span className="text-[#292929]">·</span>
          <span className="truncate text-xs font-semibold text-[#F5F5F5]">
            {title}
          </span>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#999999] group-hover:text-violet-400 transition-colors shrink-0"
        >
          <span>Docs</span>
          <ArrowUpRight className="size-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
      <div className="flex-1 flex flex-col justify-between gap-4">
        {children}
      </div>
    </div>
  )
}

export function CardsDemo({
  embedded = false,
  hideFeatured = false,
  isAuthenticated = false,
}: {
  embedded?: boolean
  hideFeatured?: boolean
  isAuthenticated?: boolean
}) {
  const publicGrid = (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch',
        embedded
          ? 'w-full pb-4'
          : 'mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8',
      )}
    >
      {/* 1. Buttons & Actions (2-col wide stage) */}
      <ShowcaseTile
        category="Buttons & Actions"
        title="Magnetic, Liquid Glass & Async States"
        href="/docs/components/button"
        surface="elevated"
        className="md:col-span-2 lg:col-span-2"
      >
        <ButtonStudioSpecimen />
      </ShowcaseTile>

      {/* 2. Form Inputs */}
      <ShowcaseTile
        category="Form Inputs"
        title="Floating Label & Glass Search"
        href="/docs/components/input"
        surface="glass"
      >
        <GlassInputSpecimen />
      </ShowcaseTile>

      {/* 3. Cards (3D Tilt + Cursor Spotlight) */}
      <ShowcaseTile
        category="Cards"
        title="Layered 3D Glass Telemetry"
        href="/docs/components/spotlight-card"
        surface="obsidian"
      >
        <LayeredGlassCardSpecimen />
      </ShowcaseTile>

      {/* 4. Navigation (Sliding Indicator + Expandable Context) */}
      <ShowcaseTile
        category="Navigation"
        title="Floating Pill Dock"
        href="/docs/components/tabs"
        surface="glass"
      >
        <AnimatedNavSpecimen />
      </ShowcaseTile>

      {/* 5. Controls (Spring Switch, Blur Slider, Segmented Control) */}
      <ShowcaseTile
        category="Controls"
        title="Tactile Switches & Sliders"
        href="/docs/components/slider"
        surface="obsidian"
      >
        <TactileControlsSpecimen />
      </ShowcaseTile>

      {/* 6. Badges & Tooltips */}
      <ShowcaseTile
        category="Badges & Tooltips"
        title="Status Pills & CLI Copy"
        href="/docs/components/tooltip"
        surface="obsidian"
      >
        <StatusBadgesSpecimen />
      </ShowcaseTile>

      {/* 7. Dialogs & Modals */}
      <ShowcaseTile
        category="Dialogs & Modals"
        title="Glass Modal Trigger"
        href="/docs/components/dialog"
        surface="glass"
      >
        <ModalTriggerSpecimen />
      </ShowcaseTile>

      {/* 8. Interactive Elements (Live Command Palette) */}
      <ShowcaseTile
        category="Interactive Elements"
        title="Command Palette"
        href="/docs/components/command"
        surface="elevated"
      >
        <CommandDockSpecimen />
      </ShowcaseTile>
    </div>
  )

  const extendedGrid = (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch',
        embedded
          ? 'w-full pb-4'
          : 'mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8',
      )}
    >
      <ShowcaseTile
        category="Form Inputs"
        title="OTP Verification"
        href="/docs/components/input-otp"
      >
        <VerificationCodeCard />
      </ShowcaseTile>

      <ShowcaseTile
        category="Cards"
        title="Team Collaboration"
        href="/docs/components/avatar"
      >
        <TeamMembers />
      </ShowcaseTile>

      <ShowcaseTile
        category="Form Inputs"
        title="File Uploader"
        href="/docs/components/uploader"
      >
        <FileUploadCard />
      </ShowcaseTile>

      {!hideFeatured && (
        <>
          <ShowcaseTile
            category="Controls"
            title="Notification Preferences"
            href="/docs/components/switch"
          >
            <NotificationSettings />
          </ShowcaseTile>

          <ShowcaseTile
            category="Cards"
            title="Account Access"
            href="/docs/components/card"
          >
            <AccountAccess />
          </ShowcaseTile>

          <ShowcaseTile
            category="Cards"
            title="Savings & Thresholds"
            href="/docs/components/progress"
          >
            <SavingsTargets />
            <PayoutThreshold />
          </ShowcaseTile>
        </>
      )}
    </div>
  )

  if (embedded) {
    return (
      <div className="space-y-5">
        {publicGrid}
        {extendedGrid}
      </div>
    )
  }

  return (
    <section
      aria-label="Component Showcase"
      className="w-full py-16 sm:py-24 bg-[#080808]"
    >
      {/* Section Introduction */}
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2.5 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-violet-400">
            <span className="size-1.5 rounded-full bg-violet-500" />
            EXPLORE THE LIBRARY
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
            Everything you need to build better UI.
          </h2>
          <p className="text-sm sm:text-base text-[#999999] max-w-2xl leading-relaxed">
            Explore beautifully crafted React components, interactive elements
            and ready-to-use UI patterns.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5]">
            <span className="size-1.5 rounded-full bg-violet-400" />
            {LIBRARY_COUNTS.componentsTotal} Components &amp; Effects
          </span>
          {LIBRARY_COUNTS.blocksTotal > 0 && (
            <span className="inline-flex items-center rounded-full border border-[#292929] bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-[#999999]">
              {LIBRARY_COUNTS.blocksTotal} UI Blocks
            </span>
          )}
        </div>
      </div>

      {/* Curated Asymmetric 3-Column Showcase */}
      {publicGrid}

      {/* Locked Component Preview (Logged-out) or Full Collection (Authenticated) */}
      {isAuthenticated ? (
        <div className="mt-5">{extendedGrid}</div>
      ) : (
        <div className="relative mt-5 max-h-[360px] sm:max-h-[400px] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none opacity-65"
          >
            {extendedGrid}
          </div>

          {/* Dark Gradient Overlay */}
          <div
            className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-10 sm:pb-14 px-4 text-center backdrop-blur-[3px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,8,8,0.12) 0%, rgba(8,8,8,0.78) 42%, #080808 88%)',
            }}
          >
            <div className="max-w-md flex flex-col items-center">
              <div className="mb-4 flex size-11 items-center justify-center rounded-full border border-[#292929] bg-[#141414] text-violet-400 shadow-lg">
                <Lock className="size-4.5" aria-hidden="true" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F5]">
                Unlock the Complete Library
              </h3>

              <p className="mt-2 text-sm text-[#999999] leading-relaxed">
                Sign in to explore all components, discover more UI patterns and
                access the complete collection.
              </p>

              <Link
                href="/blocks/auth-01"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#F5F5F5] px-6 text-sm font-semibold text-[#080808] hover:bg-white shadow-lg transition-all duration-150"
              >
                <span>Sign in to Unlock All</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
export default CardsDemo
