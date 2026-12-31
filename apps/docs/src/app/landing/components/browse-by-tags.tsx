'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Tag } from 'lucide-react'
import { SEARCH_ITEMS } from '../../../components/search'
import { cn } from '../../../lib/utils'

interface TagItem {
  label: string
  keywords: string[]
  fallbackHref: string
  featured?: boolean
}

const BROWSE_TAGS: TagItem[] = [
  { label: 'Minimal', keywords: ['accordion', 'card', 'separator', 'empty'], fallbackHref: '/docs/components/card' },
  { label: 'Modern', keywords: ['bento', 'spotlight', 'command', 'dock'], fallbackHref: '/docs/components/bento-grid', featured: true },
  { label: 'Gradient', keywords: ['gradient', 'aurora', 'border-beam', 'shine'], fallbackHref: '/docs/animations/animated-gradient-text' },
  { label: 'Animated', keywords: ['animated', 'blur-fade', 'kinetic', 'morphing'], fallbackHref: '/docs/animations/animated-beam', featured: true },
  { label: 'Button', keywords: ['button', 'shimmer', 'toggle'], fallbackHref: '/docs/components/button' },
  { label: 'Card', keywords: ['card', 'hover-card', 'magic-card', 'spotlight'], fallbackHref: '/docs/components/card' },
  { label: 'Glassmorphism', keywords: ['glass', 'theme', 'dock', 'spotlight'], fallbackHref: '/docs/dark-mode', featured: true },
  { label: 'Dark', keywords: ['dark', 'theme', 'light-tunnel', 'meteors'], fallbackHref: '/docs/dark-mode' },
  { label: 'Light', keywords: ['light', 'theme-switcher', 'sparkles'], fallbackHref: '/docs/components/theme-switcher' },
  { label: 'Hover Effects', keywords: ['hover', 'magic-card', 'spotlight', 'shine'], fallbackHref: '/docs/components/hover-card' },
  { label: 'Interactive', keywords: ['interactive', 'command', 'carousel', 'tabs'], fallbackHref: '/docs/components/command', featured: true },
  { label: 'Loading', keywords: ['spinner', 'skeleton', 'progress'], fallbackHref: '/docs/components/spinner' },
  { label: 'Input', keywords: ['input', 'input-otp', 'textarea', 'combobox'], fallbackHref: '/docs/components/input' },
  { label: 'Form', keywords: ['form', 'field', 'select', 'checkbox'], fallbackHref: '/docs/components/form' },
  { label: 'Navigation', keywords: ['navigation', 'sidebar', 'menubar', 'breadcrumb', 'tabs'], fallbackHref: '/docs/components/navigation-menu' },
  { label: 'Tooltip', keywords: ['tooltip', 'popover', 'hover-card'], fallbackHref: '/docs/components/tooltip' },
  { label: 'Shadow', keywords: ['line-shadow', 'card', 'dialog'], fallbackHref: '/docs/animations/line-shadow-text' },
  { label: 'Neon', keywords: ['border-beam', 'shine-border', 'scanner'], fallbackHref: '/docs/components/border-beam' },
  { label: '3D', keywords: ['3d', 'orbit', 'light-tunnel', 'carousel'], fallbackHref: '/docs/animations/text-3d-flip', featured: true },
  { label: 'Background', keywords: ['particles', 'meteors', 'lightfall', 'sliced-waves', 'web-threads'], fallbackHref: '/docs/backgrounds/particles' },
  { label: 'Pattern', keywords: ['pattern', 'dot-pattern', 'grid-pattern'], fallbackHref: '/docs/backgrounds/grid-pattern' },
  { label: 'Micro-interactions', keywords: ['number-ticker', 'switch', 'slider', 'sonner'], fallbackHref: '/docs/animations/number-ticker' },
]

export function BrowseByTags() {
  const [selectedTag, setSelectedTag] = React.useState<string>('Modern')

  const activeTagObj = React.useMemo(
    () => BROWSE_TAGS.find((t) => t.label === selectedTag) ?? BROWSE_TAGS[0],
    [selectedTag],
  )

  const matchedItems = React.useMemo(() => {
    const matches = SEARCH_ITEMS.filter((item) => {
      const haystack = `${item.title} ${item.subtitle ?? ''} ${item.href}`.toLowerCase()
      return activeTagObj.keywords.some((kw) => haystack.includes(kw))
    })

    // Deduplicate by href and limit to 6 clean results
    const seen = new Set<string>()
    const unique = []
    for (const item of matches) {
      if (!seen.has(item.href)) {
        seen.add(item.href)
        unique.push(item)
      }
      if (unique.length >= 6) break
    }
    return unique
  }, [activeTagObj])

  return (
    <section
      aria-label="Browse by Tags"
      className="w-full bg-[#080808] pb-20 sm:pb-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-[#0e0e12] p-6 sm:p-10 lg:p-12">
          {/* Soft ambient gradient behind the tags */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[320px] w-[680px] rounded-full blur-[96px] opacity-60"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.14) 0%, rgba(59, 130, 246, 0.09) 48%, transparent 78%)',
            }}
          />

          <div className="relative z-10 flex flex-col gap-7">
            {/* Heading */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
                  Browse by Tags
                </h2>
                <p className="text-sm text-[#999999]">
                  Select a tag to filter matching components and effects from the
                  library.
                </p>
              </div>
              <Link
                href={activeTagObj.fallbackHref}
                className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-medium text-violet-300 hover:text-violet-200 transition-colors"
              >
                <span>Open {activeTagObj.label} docs</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            {/* Interactive Tag Chips */}
            <div
              role="group"
              aria-label="Component tags"
              className="flex flex-wrap gap-2.5 sm:gap-3"
            >
              {BROWSE_TAGS.map((tag) => {
                const isSelected = selectedTag === tag.label
                return (
                  <button
                    key={tag.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTag(tag.label)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400',
                      isSelected
                        ? 'border-violet-400/60 bg-violet-500/15 text-[#F5F5F5] shadow-[0_0_20px_-6px_rgba(139,92,246,0.45)]'
                        : tag.featured
                          ? 'border-blue-400/25 bg-[#14141a] text-[#E4E4E7] hover:border-violet-400/45 hover:bg-[#1a1a22]'
                          : 'border-white/[0.08] bg-[#141416] text-[#999999] hover:border-white/[0.2] hover:bg-[#1a1a1e] hover:text-[#F5F5F5]',
                    )}
                  >
                    <Tag
                      className={cn(
                        'size-3 shrink-0',
                        isSelected
                          ? 'text-violet-300'
                          : tag.featured
                            ? 'text-blue-400/80'
                            : 'text-[#71717A]',
                      )}
                      aria-hidden="true"
                    />
                    <span>{tag.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Live Filtered Results from Existing SEARCH_ITEMS */}
            {matchedItems.length > 0 && (
              <div className="border-t border-white/[0.08] pt-6">
                <div className="mb-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#999999]">
                  Matching &ldquo;{activeTagObj.label}&rdquo;
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {matchedItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#141416]/90 px-4 py-3 text-sm transition-colors hover:border-violet-400/40 hover:bg-[#18181d]"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-medium text-[#F5F5F5]">
                          {item.subtitle ?? item.title}
                        </div>
                        <div className="truncate text-[11px] text-[#999999]">
                          {item.category}
                        </div>
                      </div>
                      <ArrowUpRight className="size-4 shrink-0 text-[#71717A] group-hover:text-violet-300 transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

