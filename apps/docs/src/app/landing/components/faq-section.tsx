'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { cn } from '../../../lib/utils'

interface FaqItem {
  id: string
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-vibeuijs',
    question: 'What is Vibeuijs?',
    answer:
      'Vibeuijs is a collection of 110+ accessible React and Next.js components, Motion animations, WebGL background shaders, and full application blocks built on Radix UI primitives and Tailwind CSS.',
  },
  {
    id: 'built-for-react',
    question: 'Is Vibeuijs built for React?',
    answer:
      'Yes. Every component is written in React and TypeScript and works across React, Next.js, Vite, and Remix applications with Tailwind CSS v4 and v3 compatibility.',
  },
  {
    id: 'how-to-use',
    question: 'How do I use a component in my project?',
    answer:
      'Initialize your workspace with `npx vibeuijs init` and add components directly into your codebase using `npx vibeuijs add <component>`, or copy and paste the component source from the documentation.',
  },
  {
    id: 'customize-components',
    question: 'Can I customize the components?',
    answer:
      'Yes. Components are installed directly as source files in your repository, so you have full control over markup, Tailwind classes, CSS variables, and multi-aesthetic presets like glass, glow, retro, and cyberpunk.',
  },
  {
    id: 'responsive-components',
    question: 'Are the components responsive?',
    answer:
      'Yes. All components, layouts, and application blocks are built to adapt cleanly across desktop, tablet, and mobile viewports.',
  },
  {
    id: 'install-package',
    question: 'Do I need to install a package?',
    answer:
      'You can install components directly into your project via the `npx vibeuijs` CLI (with any required Radix UI or Motion peer dependencies) or use the `@vibeuijs/ui` package depending on your workflow.',
  },
  {
    id: 'commercial-projects',
    question: 'Can I use Vibeuijs for commercial projects?',
    answer:
      'Yes. Vibeuijs is released under the MIT License, which permits use, modification, and distribution in both personal and commercial projects.',
  },
  {
    id: 'free-to-use',
    question: 'Is Vibeuijs free to use?',
    answer:
      'Yes. The open-source Vibeuijs component library and CLI are free to use under the MIT License.',
  },
]

export function FaqSection() {
  const [openId, setOpenId] = React.useState<string | null>(FAQ_ITEMS[0].id)

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      aria-label="Frequently Asked Questions"
      className="w-full bg-[#080808] pb-24 sm:pb-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading, Description & Contact Link */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-violet-400">
              <span className="size-1.5 rounded-full bg-violet-500" />
              FAQ
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5] leading-[1.12] text-balance">
              Got questions? We&apos;ve got answers.
            </h2>

            <p className="text-sm sm:text-base text-[#999999] leading-relaxed max-w-md">
              Everything you need to know about using Vibeuijs and building
              better interfaces.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors focus-visible:outline-none focus-visible:underline"
              >
                <span>Still have questions? Contact us</span>
                <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Accessible Single-Open Accordion */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id
              const triggerId = `faq-trigger-${item.id}`
              const panelId = `faq-panel-${item.id}`

              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left text-sm sm:text-base font-medium text-[#F5F5F5] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:text-violet-300"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex size-6 shrink-0 items-center justify-center rounded-full transition-colors duration-200',
                          isOpen
                            ? 'text-violet-400'
                            : 'text-[#999999]',
                        )}
                      >
                        {isOpen ? (
                          <Minus className="size-4" />
                        ) : (
                          <Plus className="size-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={cn(
                      'grid transition-all duration-250 ease-out motion-reduce:transition-none',
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 pb-5'
                        : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm text-[#999999] leading-relaxed pr-8">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

