'use client'

import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, ArrowRight, Component, Layers, FileText } from 'lucide-react'
import { SEARCH_ITEMS, type SearchItem } from '../../../components/search'
import { cn } from '../../../lib/utils'

const POPULAR_SUGGESTIONS = [
  { label: 'Buttons', href: '/docs/components/button' },
  { label: 'Cards', href: '/docs/components/card' },
  { label: 'Forms', href: '/docs/components/form' },
  { label: 'Navigation', href: '/docs/components/navigation-menu' },
  { label: 'Charts', href: '/charts' },
]

export function HeroComponentSearch() {
  const [query, setQuery] = React.useState('')
  const [open, setOpen] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(0)
  const containerRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const router = useRouter()

  const results = React.useMemo<SearchItem[]>(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) {
      return SEARCH_ITEMS.filter((item) => item.category === 'Components').slice(
        0,
        6,
      )
    }
    const terms = trimmed.split(/\s+/)
    return SEARCH_ITEMS.filter((item) =>
      terms.every(
        (term) =>
          item.title.toLowerCase().includes(term) ||
          (item.subtitle && item.subtitle.toLowerCase().includes(term)) ||
          item.category.toLowerCase().includes(term),
      ),
    ).slice(0, 8)
  }, [query])

  React.useEffect(() => {
    setActiveIndex(0)
  }, [query])

  React.useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
      }
    }
    document.addEventListener('keydown', handleGlobalKeyDown)
    return () => document.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navigateTo = (href: string) => {
    setOpen(false)
    setQuery('')
    router.push(href)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setOpen(true)
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0,
      )
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault()
      navigateTo(results[activeIndex].href)
    } else if (e.key === 'Escape') {
      setOpen(false)
      inputRef.current?.blur()
    }
  }

  const renderCategoryIcon = (category: SearchItem['category']) => {
    if (category === 'Blocks') return <Layers className="size-3.5 shrink-0" />
    if (category === 'Documentation')
      return <FileText className="size-3.5 shrink-0" />
    return <Component className="size-3.5 shrink-0" />
  }

  return (
    <div ref={containerRef} className="w-full max-w-[620px] mx-auto">
      <div className="relative">
        <div className="flex h-[60px] items-center rounded-2xl border border-white/[0.12] bg-[#0d0d12]/75 px-4 sm:px-5 backdrop-blur-[20px] shadow-[0_10px_36px_-10px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 focus-within:border-violet-400/60 focus-within:ring-2 focus-within:ring-violet-500/25">
          <Search
            className="size-[18px] shrink-0 text-[#A1A1AA] mr-3.5"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value)
              setOpen(true)
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search components, blocks, charts..."
            aria-label="Search components, blocks, charts"
            aria-expanded={open}
            aria-autocomplete="list"
            className="flex-1 bg-transparent text-sm sm:text-[15px] text-[#F5F5F5] placeholder:text-[#71717A] outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              className="text-xs font-medium text-[#A1A1AA] hover:text-white px-2 py-1 rounded-md cursor-pointer transition-colors"
            >
              Clear
            </button>
          ) : (
            <kbd className="pointer-events-none hidden sm:inline-flex h-7 select-none items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.05] px-2 font-mono text-[11px] font-medium text-[#A1A1AA]">
              <span>⌘</span>
              <span>K</span>
            </kbd>
          )}
        </div>

        {open && (
          <div
            role="listbox"
            className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-40 rounded-2xl border border-white/[0.12] bg-[#0e0e13]/95 p-1.5 backdrop-blur-[20px] shadow-2xl text-left"
          >
            {results.length === 0 ? (
              <div className="px-3 py-6 text-center text-xs text-[#A1A1AA]">
                No results found for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <div className="max-h-72 overflow-y-auto space-y-0.5 no-scrollbar">
                {results.map((item, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={`${item.href}-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigateTo(item.href)}
                      className={cn(
                        'w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors cursor-pointer text-left',
                        isActive
                          ? 'bg-white/[0.08] text-white'
                          : 'text-[#A1A1AA] hover:bg-white/[0.05] hover:text-white',
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={cn(
                            'flex size-7 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04]',
                            isActive
                              ? 'text-violet-300 border-violet-400/40'
                              : 'text-[#A1A1AA]',
                          )}
                        >
                          {renderCategoryIcon(item.category)}
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="truncate font-medium text-[#F5F5F5]">
                            {item.subtitle ?? item.title}
                          </span>
                          <span className="text-[11px] text-[#71717A] truncate">
                            {item.subtitle
                              ? `${item.title} · ${item.category}`
                              : item.category}
                          </span>
                        </div>
                      </div>
                      <ArrowRight
                        className={cn(
                          'size-3.5 shrink-0 transition-opacity',
                          isActive
                            ? 'opacity-100 text-violet-300'
                            : 'opacity-0',
                        )}
                      />
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Popular search suggestions */}
      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5 text-xs">
        <span className="text-[#71717A] mr-1">Popular:</span>
        {POPULAR_SUGGESTIONS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-full border border-white/[0.09] bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#A1A1AA] backdrop-blur-md hover:border-violet-400/40 hover:bg-white/[0.08] hover:text-white transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
