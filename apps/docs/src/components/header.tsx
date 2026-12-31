'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { VibeuijsLogo } from './vibeuijs-logo'
import dynamic from 'next/dynamic'

const Sidebar = dynamic(() => import('./sidebar').then((mod) => mod.Sidebar), {
  ssr: false,
})

const NAV_ITEMS = [
  { name: 'Docs', href: '/docs/introduction' },
  { name: 'Blocks', href: '/blocks' },
  { name: 'Components', href: '/docs/components/accordion' },
  { name: 'Charts', href: '/charts' },
  { name: 'Create', href: '/create' },
]

export function Header() {
  const pathname = usePathname()
  const [mounted, setMounted] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  React.useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  React.useEffect(() => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        data-slot="site-header"
        className={cn(
          'sticky z-50 w-full px-3 sm:px-6 pointer-events-none transition-[top] duration-300 ease-out',
          scrolled ? 'top-2.5 sm:top-3' : 'top-3 sm:top-4',
        )}
      >
        <div
          className={cn(
            'pointer-events-auto relative mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 rounded-[100px] border px-3.5 sm:px-5 backdrop-blur-[20px] transition-all duration-300 ease-out',
            scrolled
              ? 'h-14 border-white/[0.14] bg-[#0c0c10]/90 shadow-[0_16px_48px_-10px_rgba(0,0,0,0.85),0_0_56px_-14px_rgba(139,92,246,0.28),inset_0_1px_0_rgba(255,255,255,0.09)]'
              : 'h-16 border-white/[0.09] bg-[#0c0c10]/75 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.75),0_0_48px_-16px_rgba(139,92,246,0.22),inset_0_1px_0_rgba(255,255,255,0.07)]',
          )}
        >
          {/* Subtle ambient capsule rim glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[100px] bg-gradient-to-r from-violet-500/[0.08] via-transparent to-blue-500/[0.08] opacity-70"
          />

          {/* LEFT: Mobile Trigger + VibeUI.JS Logo */}
          <div className="relative z-10 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-[#F5F5F5]/80 hover:bg-white/[0.08] hover:text-white md:hidden cursor-pointer transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link
              href="/"
              aria-label="Vibeuijs home"
              className="flex items-center group shrink-0 pl-0.5 sm:pl-1"
            >
              <VibeuijsLogo size="header" />
            </Link>
          </div>

          {/* CENTER: Navigation Links */}
          <nav
            aria-label="Primary"
            className="relative z-10 hidden md:flex items-center gap-0.5 lg:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname.startsWith(item.href) ||
                (item.name === 'Docs' && pathname === '/docs/introduction') ||
                (item.name === 'Components' &&
                  pathname.startsWith('/docs/components'))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-slot="nav-item"
                  data-active={isActive ? 'true' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-150',
                    isActive
                      ? 'bg-white/[0.1] text-white border border-white/[0.08]'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.05]',
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* RIGHT: GitHub, Login, Signup */}
          <div className="relative z-10 flex items-center gap-1.5 sm:gap-2">
            <Link
              href="https://github.com/coderkubedev-ops/VibeUIJS"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              data-slot="header-action"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-[#A1A1AA] hover:bg-white/[0.1] hover:text-white transition-colors duration-150"
            >
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </Link>

            <Link
              href="/blocks/auth-01"
              className="hidden sm:inline-flex h-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.06] px-4 text-[13px] font-medium text-[#F5F5F5] hover:bg-white/[0.12] hover:border-white/[0.18] transition-all duration-150"
            >
              Login
            </Link>

            <Link
              href="/create"
              className="inline-flex h-9 items-center justify-center rounded-full bg-[#F5F5F5] px-4 text-[13px] font-semibold text-[#080808] hover:bg-white shadow-sm transition-all duration-150"
            >
              Signup
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-[100] md:hidden flex transition-all duration-300 ease-in-out',
          mobileOpen
            ? 'visible opacity-100 pointer-events-auto'
            : 'invisible opacity-0 pointer-events-none',
        )}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-md cursor-pointer"
          onClick={() => setMobileOpen(false)}
        />
        {/* Sliding Content Panel */}
        <div
          className={cn(
            'relative flex h-full w-full max-w-[280px] flex-col bg-[#0c0c10] p-6 shadow-2xl border-r border-white/[0.08] text-[#F5F5F5] transition-transform duration-300 ease-out',
            mobileOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              aria-label="Vibeuijs home"
              className="flex items-center"
            >
              <VibeuijsLogo size="header" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded-full p-1.5 hover:bg-white/[0.08] text-[#A1A1AA] hover:text-white cursor-pointer"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            id="docs-sidebar-mobile-aside"
            className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-4"
          >
            <nav className="flex flex-col gap-1.5 border-b border-white/[0.08] pb-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 text-sm font-medium rounded-lg hover:bg-white/[0.06] text-[#A1A1AA] hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 pt-2">
                <Link
                  href="/blocks/auth-01"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.06] text-xs font-medium text-[#F5F5F5]"
                >
                  Login
                </Link>
                <Link
                  href="/create"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 items-center justify-center rounded-full bg-[#F5F5F5] text-xs font-semibold text-[#080808]"
                >
                  Signup
                </Link>
              </div>
            </nav>

            <div className="pt-2">
              {mounted && <Sidebar open={mobileOpen} />}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
