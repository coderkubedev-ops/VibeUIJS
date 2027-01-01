import React from 'react'
import Link from 'next/link'
import { Heart } from 'lucide-react'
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
        label: 'npm',
        href: 'https://www.npmjs.com/package/vibeuijs',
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
        {/* LOWER NAVIGATION & BRAND AREA */}
        <div className="relative overflow-hidden bg-[#080808] pt-24 sm:pt-28 lg:pt-36 pb-12">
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
                    href="https://www.npmjs.com/package/vibeuijs"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Vibeuijs on npm"
                    className="inline-flex items-center justify-center text-[#999999] hover:text-[#F5F5F5] transition-colors duration-200"
                  >
                    <svg
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" />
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

              <p className="text-center">
                Created with{' '}
                <Heart
                  aria-hidden="true"
                  className="inline-block size-3.5 align-[-2px] fill-current text-rose-500 mx-0.5"
                />{' '}
                by{' '}
                <a
                  href="https://www.linkedin.com/in/jenish-sabhadiya-b6b9a4222?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-[#F5F5F5] hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
                >
                  Jenish Sabhadiya
                </a>
              </p>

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
