import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { VibeuijsLogo } from './vibeuijs-logo'

interface FooterLinkItem {
  label: string
  href: string
  external?: boolean
}

const FOOTER_COLUMNS: { title: string; links: FooterLinkItem[] }[] = [
  {
    title: 'PRODUCT',
    links: [
      { label: 'Components', href: '/docs/components/accordion' },
      { label: 'UI Blocks', href: '/blocks' },
      { label: 'Charts', href: '/charts' },
      { label: 'Animations', href: '/docs/animations' },
    ],
  },
  {
    title: 'RESOURCES',
    links: [
      { label: 'Documentation', href: '/docs/introduction' },
      { label: 'Getting Started', href: '/docs/installation' },
      {
        label: 'Changelog',
        href: 'https://github.com/coderkubedev-ops/VibeUIJS/releases',
        external: true,
      },
      { label: 'Tutorials', href: '/docs/installation/next' },
    ],
  },
  {
    title: 'COMMUNITY',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/coderkubedev-ops/VibeUIJS',
        external: true,
      },
      {
        label: 'Discord',
        href: 'https://discord.gg',
        external: true,
      },
      {
        label: 'Contribute',
        href: 'https://github.com/coderkubedev-ops/VibeUIJS/issues',
        external: true,
      },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'About', href: '/docs/introduction' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/' },
      { label: 'Terms of Service', href: '/' },
    ],
  },
]

const linkClassName =
  'relative inline-block py-0.5 text-sm text-[#999999] transition-colors duration-200 hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:text-[#F5F5F5] after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:via-blue-400 after:to-violet-400 after:transition-all after:duration-200 hover:after:w-full focus-visible:after:w-full'

export function Footer() {
  return (
    <footer
      data-slot="site-footer"
      className="relative w-full overflow-hidden bg-[#080808] text-[#F5F5F5]"
    >
      {/* Full-bleed Footer Composition (no outer left/right/bottom borders) */}
      <div className="relative w-full bg-[#050507]">
        {/* TOP CTA AREA WITH BROAD FLARING LUMINOUS LIGHT EFFECT */}
        <div className="relative overflow-hidden pt-20 sm:pt-24 pb-28 sm:pb-36">
          {/* Broad Flaring Light Effect */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          >
            {/* Layer 1: Outer Violet & Purple Flaring Bell */}
            <svg
              viewBox="0 0 1440 500"
              fill="none"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full blur-[54px] opacity-90"
            >
              <defs>
                <linearGradient
                  id="footer-bell-violet"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.45" />
                  <stop offset="35%" stopColor="#3B82F6" stopOpacity="0.55" />
                  <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.65" />
                  <stop offset="65%" stopColor="#6366F1" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#9333EA" stopOpacity="0.45" />
                </linearGradient>
              </defs>
              <path
                d="M 590 0 L 850 0 C 865 240, 1020 400, 1340 500 L 100 500 C 420 400, 575 240, 590 0 Z"
                fill="url(#footer-bell-violet)"
              />
            </svg>

            {/* Layer 2: Mid Cyan & Electric Blue Flaring Bell */}
            <svg
              viewBox="0 0 1440 500"
              fill="none"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full blur-[28px] opacity-95"
            >
              <defs>
                <linearGradient
                  id="footer-bell-cyan"
                  x1="20%"
                  y1="0%"
                  x2="80%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.55" />
                  <stop offset="38%" stopColor="#3B82F6" stopOpacity="0.7" />
                  <stop offset="55%" stopColor="#E0F2FE" stopOpacity="0.85" />
                  <stop offset="75%" stopColor="#8B5CF6" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#A855F7" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <path
                d="M 635 0 L 805 0 C 820 240, 950 390, 1210 500 L 230 500 C 490 390, 620 240, 635 0 Z"
                fill="url(#footer-bell-cyan)"
              />
            </svg>

            {/* Layer 3: Bright White Central Core Flaring into Wide Horizon */}
            <svg
              viewBox="0 0 1440 500"
              fill="none"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full blur-[16px]"
            >
              <defs>
                <linearGradient
                  id="footer-bell-white"
                  x1="50%"
                  y1="0%"
                  x2="50%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
                  <stop offset="45%" stopColor="#E0F2FE" stopOpacity="0.65" />
                  <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
                </linearGradient>
              </defs>
              <path
                d="M 675 0 L 765 0 C 780 250, 865 405, 1060 500 L 380 500 C 575 405, 660 250, 675 0 Z"
                fill="url(#footer-bell-white)"
              />
            </svg>

            {/* Layer 4: Subtle Fluted Glass Prism Ribbing */}
            <div
              className="absolute inset-0 opacity-35 mix-blend-overlay"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.04) 24px, rgba(0,0,0,0.45) 48px, rgba(255,255,255,0.18) 72px)',
              }}
            />

            {/* Top & Side Smooth Fade into Deep Black */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #050507 0%, rgba(5,5,7,0.35) 26%, rgba(5,5,7,0) 60%)',
              }}
            />
          </div>

          {/* CTA Content positioned cleanly above the bright central light */}
          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            <h2 className="max-w-2xl text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] text-[#F5F5F5] leading-[1.08] text-balance">
              Build something extraordinary.
            </h2>
            <p className="mt-4 max-w-lg text-sm sm:text-base text-[#D4D4D8] leading-relaxed text-balance">
              Beautifully crafted components. Powerful possibilities.
            </p>
            <div className="mt-8">
              <Link
                href="/docs/components/accordion"
                className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-full bg-[#F5F5F5] px-7 text-sm font-semibold text-[#050507] hover:bg-white shadow-[0_8px_30px_rgba(255,255,255,0.25)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Explore Components</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* LOWER NAVIGATION & BRAND AREA */}
        <div className="relative overflow-hidden bg-[#080808] pt-28 sm:pt-36 lg:pt-44 pb-12">
          {/* LAYER 1: Subtle navy and violet ambient lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-[8%] h-[320px] w-[540px] rounded-full blur-[84px] opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(30, 58, 138, 0.22) 0%, rgba(109, 40, 217, 0.14) 50%, transparent 78%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-[8%] h-[300px] w-[500px] rounded-full blur-[84px] opacity-65"
            style={{
              background:
                'radial-gradient(circle, rgba(139, 92, 246, 0.16) 0%, rgba(30, 64, 175, 0.1) 50%, transparent 78%)',
            }}
          />

          {/* Subtle geometric background details */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 360"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
          >
            <defs>
              <pattern
                id="footer-geo-grid"
                width="72"
                height="72"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 72 0 L 0 0 0 72"
                  stroke="#FFFFFF"
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>
            <rect width="1200" height="360" fill="url(#footer-geo-grid)" />
          </svg>

          {/* LAYER 2: Oversized charcoal/grey Vibeuijs background typography fading into footer */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 -top-2 sm:-top-4 lg:-top-6 z-[1] flex justify-center overflow-hidden"
          >
            <span
              className="block whitespace-nowrap font-sans font-black tracking-[-0.045em] leading-[0.85] bg-clip-text text-transparent text-[22vw] sm:text-[19vw] lg:text-[17rem]"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.025) 55%, rgba(8,8,8,0) 95%)',
              }}
            >
              Vibeuijs
            </span>
          </div>

          {/* LAYER 3: Footer Brand, Navigation, Copyright & Legal Links */}
          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
              {/* Brand Area aligned to left content edge */}
              <div className="lg:col-span-4 space-y-5">
                <Link
                  href="/"
                  aria-label="Vibeuijs home"
                  className="inline-flex items-center focus-visible:outline-none"
                >
                  <VibeuijsLogo size="footer" />
                </Link>
                <p className="text-sm text-[#999999] max-w-xs leading-relaxed">
                  Beautiful components. Powerful possibilities.
                </p>

                {/* Social Media Icons */}
                <div className="flex items-center gap-4 pt-1">
                  <Link
                    href="https://github.com/coderkubedev-ops/VibeUIJS"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Vibeuijs on GitHub"
                    className="inline-flex items-center justify-center text-[#999999] hover:text-[#F5F5F5] transition-colors duration-200"
                  >
                    <svg
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4.5"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </Link>

                  <Link
                    href="https://twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Vibeuijs on X"
                    className="inline-flex items-center justify-center text-[#999999] hover:text-[#F5F5F5] transition-colors duration-200"
                  >
                    <svg
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-4"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </Link>

                  <Link
                    href="https://discord.gg"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Vibeuijs Discord"
                    className="inline-flex items-center justify-center text-[#999999] hover:text-[#F5F5F5] transition-colors duration-200"
                  >
                    <svg
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-4.5"
                    >
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z" />
                    </svg>
                  </Link>
                </div>
              </div>

              {/* 4 Navigation Columns evenly distributed to right boundary */}
              <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10">
                {FOOTER_COLUMNS.map((column) => (
                  <div key={column.title}>
                    <h3 className="text-[11px] font-mono font-semibold tracking-[0.16em] uppercase text-[#F5F5F5]/90">
                      {column.title}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {column.links.map((item) => (
                        <li key={item.label}>
                          {item.external ? (
                            <Link
                              href={item.href}
                              target="_blank"
                              rel="noreferrer"
                              className={linkClassName}
                            >
                              {item.label}
                            </Link>
                          ) : (
                            <Link href={item.href} className={linkClassName}>
                              {item.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Bar aligned to exact same container boundaries */}
            <div className="mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#999999]">
              <p>© {new Date().getFullYear()} Vibeuijs. All rights reserved.</p>

              <div className="flex items-center gap-5">
                <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
