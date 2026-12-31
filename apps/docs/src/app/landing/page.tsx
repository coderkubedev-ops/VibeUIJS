'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Layers } from 'lucide-react'
import { Header } from '../../components/header'
import { Footer } from '../../components/footer'
import { Announcement } from './components/announcement'
import { HeroRibbon } from './components/hero-ribbon'
import { HeroComponentSearch } from './components/hero-search'
import { CardsDemo } from './components/cards-demo'
import { PlatformStats } from './components/platform-stats'
import { BrowseByTags } from './components/browse-by-tags'
import { BrowseByCategories } from './components/browse-by-categories'
import { DeveloperExperience } from './components/developer-experience'
import { WhyVibeuijs } from './components/why-vibeuijs'
import { FaqSection } from './components/faq-section'

export default function LandingPage() {
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] flex flex-col relative overflow-x-clip">
      {/* Floating Capsule Navigation */}
      <Header />

      {/* Main Content Area */}
      <main className="flex flex-1 flex-col">
        {/* Hero Banner with Iridescent Flowing Liquid-Glass Ribbon */}
        <section
          aria-label="Hero"
          className="relative -mt-[76px] pt-[152px] sm:pt-[172px] lg:pt-[192px] pb-24 sm:pb-32 border-b border-white/[0.07] bg-[#050505] overflow-hidden"
        >
          <HeroRibbon />

          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            <Announcement />

            <h1 className="mt-7 max-w-4xl text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-[-0.035em] text-[#F5F5F5] leading-[1.05] text-balance">
              Build Better Interfaces.{' '}
              <span className="block sm:inline">Faster with React.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed text-balance">
              Beautifully crafted components. Powerful UI blocks. Faster
              development.
            </p>

            <div className="mt-8 w-full">
              <HeroComponentSearch />
            </div>

            <div className="mt-8 flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center gap-3.5">
              <Link
                href="/docs/components/accordion"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#F5F5F5] px-6 text-sm font-semibold text-[#050505] hover:bg-white shadow-sm transition-all duration-200"
              >
                <span>Explore Components</span>
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="/blocks"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.05] px-6 text-sm font-semibold text-[#F5F5F5] backdrop-blur-md hover:bg-white/[0.1] hover:border-white/[0.22] transition-all duration-200"
              >
                <Layers className="size-4 text-[#A1A1AA]" />
                <span>Browse UI Blocks</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Remaining Homepage Sections (Unmodified) */}
        <div className="mx-auto w-full flex-grow">
          <CardsDemo />
        </div>

        {/* Platform Statistics */}
        <PlatformStats />

        {/* Browse by Tags */}
        <BrowseByTags />

        {/* Browse by Categories */}
        <BrowseByCategories />

        {/* Developer Experience */}
        <DeveloperExperience />

        {/* Why Vibeuijs */}
        <WhyVibeuijs />

        {/* FAQ */}
        <FaqSection />
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  )
}
